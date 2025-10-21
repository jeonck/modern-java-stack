document.addEventListener('DOMContentLoaded', function() {
    // Add the Java libraries data
    const libraries = [
        {
            number: 1,
            title: "Project Lombok (The Boilerplate Killer)",
            purpose: "To drastically reduce boilerplate code like getters, setters, constructors, toString, equals, and hashCode methods.",
            whyEssential: [
                "Java is notorious for verbose classes. Lombok uses annotations to generate this code at compile time, making your code cleaner, more readable, and easier to maintain."
            ],
            keyAnnotations: [
                "@Data: Generates getters, setters, toString, equals, and hashCode for all fields.",
                "@Getter / @Setter: Generates getters/setters.",
                "@NoArgsConstructor, @AllArgsConstructor, @RequiredArgsConstructor: Generates constructors.",
                "@Builder: Implements the Builder pattern for object creation.",
                "@Slf4j: Injects a logger named log."
            ],
            beforeExample: `public class User {
    private Long id;
    private String name;
    private String email;

    // Getters and Setters for all fields... (30+ lines of code)
    // toString... 
    // equals and hashCode...
}`,
            afterExample: `@Data @Builder @AllArgsConstructor @NoArgsConstructor
public class User {
    private Long id;
    private String name;
    private String email;
    // That's it! All methods are auto-generated.
}`
        },
        {
            number: 2,
            title: "MapStruct (The Mapper Guru)",
            purpose: "To generate type-safe and fast mapping code between Java beans (e.g., between a DTO and an Entity).",
            whyEssential: [
                "Manually writing code to copy data from one object to another (e.g., UserEntity to UserDTO) is tedious and error-prone. MapStruct automatically generates this code at compile time, ensuring performance as good as hand-written code and full type-safety."
            ],
            howItWorks: [
                "You define a mapper interface, and MapStruct implements it."
            ],
            example: `@Mapper
public interface UserMapper {
    UserMapper INSTANCE = Mappers.getMapper(UserMapper.class);

    // Maps User entity to UserDTO
    UserDTO userToUserDTO(User user);

    // Maps UserDTO to User entity, ignoring the 'id' field
    @Mapping(target = "id", ignore = true)
    User userDTOToUser(UserDTO userDTO);
}

// Usage:
User userEntity = new User(1L, "John", "john @example.com");
UserDTO userDTO = UserMapper.INSTANCE.userToUserDTO(userEntity);`
        },
        {
            number: 3,
            title: "JUnit 5 & Mockito (The Testing Duo)",
            purpose: "JUnit 5 is the standard framework for unit testing. Mockito is the standard library for creating mocks (fake objects) to isolate the code you are testing.",
            whyEssential: [
                "Writing tests is non-negotiable for professional software development. This duo allows you to write clean, maintainable, and reliable unit and integration tests."
            ],
            keyFeatures: [
                "JUnit 5 (@Test, @BeforeEach, @ParameterizedTest): Provides the structure for defining and running tests.",
                "Mockito (@Mock, @InjectMocks, when().thenReturn()): Allows you to mock dependencies and define their behavior."
            ],
            example: `@ExtendWith(MockitoExtension.class)
class UserServiceTest {

    @Mock
    private UserRepository userRepository; // Mock the dependency

    @InjectMocks
    private UserService userService; // Inject mocks into this

    @Test
    void shouldReturnUserWhenFound() {
        // 1. Arrange: Define mock behavior
        User expectedUser = new User(1L, "Jane");
        when(userRepository.findById(1L)).thenReturn(Optional.of(expectedUser));

        // 2. Act: Call the method under test
        User result = userService.getUserById(1L);

        // 3. Assert: Check the result
        assertEquals("Jane", result.getName());
        verify(userRepository).findById(1L); // Verify interaction
    }
}`
        },
        {
            number: 4,
            title: "SLF4J with Logback (The Logging Masters)",
            purpose: "SLF4J is a facade (abstraction) for various logging frameworks. Logback is a modern, high-performance implementation. You code against the SLF4J API, and Logback does the actual logging.",
            whyEssential: [
                "System.out.println is not suitable for production. A proper logging library gives you control over log levels (DEBUG, INFO, WARN, ERROR), output destinations (console, file, database), and formats."
            ],
            keyConcepts: [
                "SLF4J API: Use Logger and LoggerFactory from SLF4J.",
                "Logback: The implementation, configured via logback.xml."
            ],
            example: `import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class MyService {
    // Create a logger for the class
    private static final Logger log = LoggerFactory.getLogger(MyService.class);

    public void processUser(String username) {
        log.info("Starting to process user: {}", username); // Use parameterized logging
        try {
            // ... business logic
            log.debug("Detailed debug information");
        } catch (Exception e) {
            log.error("Failed to process user: " + username, e); // Log exception with context
        }
    }
}`
        },
        {
            number: 5,
            title: "Apache Commons Lang & Google Guava (The Swiss Army Knives)",
            purpose: "These libraries provide a vast set of utility classes for everyday tasks that are missing from the core Java SDK.",
            whyEssential: [
                "They prevent you from reinventing the wheel for common operations like string manipulation, object utilities, and collections."
            ],
            keyUtilities: [
                "Apache Commons Lang: StringUtils (isBlank, isEmpty), ObjectUtils (null-safe comparisons), RandomStringUtils.",
                "Google Guava: Immutable Collections, Preconditions (for argument validation), powerful Caches, Joiner/Splitter."
            ],
            examples: [
                "// Apache Commons Lang\nif (StringUtils.isNotBlank(input)) { // null-safe check\n    String safeString = StringUtils.defaultIfEmpty(input, "default");\n}",
                "// Google Guava\n// Argument validation\npublic void process(List<String> list) {\n    this.list = Preconditions.checkNotNull(list, "List must not be null");\n}\n// Creating an immutable list\nImmutableList<String> immutableList = ImmutableList.of("a", "b", "c");"
            ]
        },
        {
            number: 6,
            title: "Jackson (The JSON King)",
            purpose: "The standard library for serializing Java objects to JSON and deserializing JSON back to Java objects.",
            whyEssential: [
                "JSON is the lingua franca of web APIs (REST, GraphQL) and data exchange. Jackson is the de-facto standard used by Spring Boot and other frameworks."
            ],
            coreUsage: [
                "ObjectMapper mapper = new ObjectMapper();",
                "// Serialize to JSON\nUser user = new User(1L, "Alice");\nString json = mapper.writeValueAsString(user); // {"id":1, "name":"Alice"}",
                "// Deserialize from JSON\nString jsonInput = "{"id":1, "name":"Alice"}";\nUser deserializedUser = mapper.readValue(jsonInput, User.class);"
            ]
        },
        {
            number: 7,
            title: "Hibernate Validator (The Bean Validator)",
            purpose: "The reference implementation of the Bean Validation API (Jakarta Bean Validation). It allows you to declare constraints on your Java beans via annotations.",
            whyEssential: [
                "It provides a clean, declarative way to validate data before it's processed, which is crucial for API inputs, forms, and business logic."
            ],
            example: `public class UserRegistrationDto {

    @NotBlank(message = "Name is mandatory")
    private String name;

    @Email(message = "Email should be valid")
    @NotBlank
    private String email;

    @Min(18)
    @Max(100)
    private int age;

    // getters and setters
}

// Usage (e.g., in a Spring Controller)
public ResponseEntity<?> registerUser(@Valid @RequestBody UserRegistrationDto dto) {
    // If the dto is invalid, a MethodArgumentNotValidException is thrown
    // automatically by Spring, which you can handle.
    userService.register(dto);
    return ResponseEntity.ok().build();
}`
        },
        {
            number: 8,
            title: "Spring Framework (The Ecosystem)",
            purpose: "A comprehensive programming and configuration model for modern Java-based enterprise applications. While it's a framework, its core concepts (IoC, DI, AOP) are library-like.",
            whyEssential: [
                "It's the most popular Java framework for a reason. Its Dependency Injection (DI) and Inversion of Control (IoC) container promote loose coupling and testability. Understanding its core is vital for most Java jobs."
            ],
            keyConcepts: [
                "@Component, @Service, @Repository: Stereotype annotations to define beans.",
                "@Autowired: For dependency injection.",
                "@Configuration & @Bean: For Java-based configuration."
            ]
        },
        {
            number: 9,
            title: "Apache HttpClient / OkHttp (The HTTP Clients)",
            purpose: "Robust libraries for making HTTP requests to other services (REST APIs, etc.).",
            whyEssential: [
                "The built-in HttpURLConnection is low-level and cumbersome. These libraries provide a fluent, feature-rich API for handling all aspects of HTTP communication."
            ],
            okHttpExample: `OkHttpClient client = new OkHttpClient();

Request request = new Request.Builder()
        .url("https://api.github.com/users/octocat")
        .build();

// Synchronous call
try (Response response = client.newCall(request).execute()) {
    if (!response.isSuccessful()) throw new IOException("Unexpected code " + response);
    String responseBody = response.body().string();
    System.out.println(responseBody);
}`
        },
        {
            number: 10,
            title: "Liquibase or Flyway (The Database Migrators)",
            purpose: "Version control for your database schema. They manage incremental, versioned changes to your database.",
            whyEssential: [
                "Manually running SQL scripts on different environments (dev, staging, prod) is error-prone and unsustainable. These tools ensure everyone's database schema is consistent and can be reliably updated."
            ],
            howItWorks: [
                "You create SQL files (or Java-based migrations) with a specific naming convention:",
                "V1__Create_user_table.sql",
                "V2__Add_email_to_user.sql",
                "Flyway keeps track of which migrations have been applied and automatically runs the new ones in order."
            ]
        }
    ];

    // Function to highlight code syntax
    function highlightCode(code) {
        return code
            .replace(/(@[a-zA-Z0-9_]+)/g, '<span class="code-annotation">$1</span>')
            .replace(/(\/\/.*)/g, '<span class="code-comment">$1</span>')
            .replace(/(".*?")/g, '<span class="code-string">$1</span>')
            .replace(/\b(public|private|protected|static|final|class|interface|extends|implements|import|package|void|int|long|double|float|boolean|char|byte|short|true|false|null|new|this|super|if|else|for|while|do|switch|case|default|break|continue|return|try|catch|finally|throw|throws|assert|synchronized|transient|volatile|native|strictfp|enum|const|goto)\b/g, '<span class="code-keyword">$1</span>');
    }

    // Function to create a library card
    function createLibraryCard(library) {
        const card = document.createElement('div');
        card.className = 'library-card';
        
        let content = `
            <h2 class="library-title">
                <span class="library-number">${library.number}</span>
                ${library.title}
            </h2>
            <div class="library-section">
                <h3>Purpose:</h3>
                <p>${library.purpose}</p>
            </div>
            <div class="library-section">
                <h3>Why it's essential:</h3>
        `;
        
        if (library.whyEssential) {
            library.whyEssential.forEach(p => {
                content += `<p>${p}</p>`;
            });
        }
        
        if (library.keyAnnotations) {
            content += `<h3>Key Annotations:</h3><ul>`;
            library.keyAnnotations.forEach(item => {
                content += `<li>${item}</li>`;
            });
            content += `</ul>`;
        }
        
        if (library.keyFeatures) {
            content += `<h3>Key Features:</h3><ul>`;
            library.keyFeatures.forEach(item => {
                content += `<li>${item}</li>`;
            });
            content += `</ul>`;
        }
        
        if (library.keyConcepts) {
            content += `<h3>Key Concepts:</h3><ul>`;
            library.keyConcepts.forEach(item => {
                content += `<li>${item}</li>`;
            });
            content += `</ul>`;
        }
        
        if (library.keyUtilities) {
            content += `<h3>Key Utilities:</h3><ul>`;
            library.keyUtilities.forEach(item => {
                content += `<li>${item}</li>`;
            });
            content += `</ul>`;
        }
        
        if (library.howItWorks) {
            content += `<h3>How it works:</h3><ul>`;
            library.howItWorks.forEach(item => {
                content += `<li>${item}</li>`;
            });
            content += `</ul>`;
        }
        
        if (library.examples) {
            content += `<h3>Examples:</h3>`;
            library.examples.forEach(example => {
                content += `<div class="code-block">${highlightCode(example)}</div>`;
            });
        }
        
        if (library.beforeExample) {
            content += `<h3>Before Lombok:</h3>`;
            content += `<div class="code-block">${highlightCode(library.beforeExample)}</div>`;
        }
        
        if (library.afterExample) {
            content += `<h3>After Lombok:</h3>`;
            content += `<div class="code-block">${highlightCode(library.afterExample)}</div>`;
        }
        
        if (library.example) {
            content += `<h3>Example:</h3>`;
            content += `<div class="code-block">${highlightCode(library.example)}</div>`;
        }
        
        if (library.coreUsage) {
            content += `<h3>Core Usage:</h3><ul>`;
            library.coreUsage.forEach(item => {
                content += `<li>${item}</li>`;
            });
            content += `</ul>`;
        }
        
        if (library.okHttpExample) {
            content += `<h3>OkHttp Example:</h3>`;
            content += `<div class="code-block">${highlightCode(library.okHttpExample)}</div>`;
        }
        
        content += `</div>`;
        
        card.innerHTML = content;
        return card;
    }

    // Add the libraries to the page
    const container = document.querySelector('.libraries-container');
    libraries.forEach(library => {
        const card = createLibraryCard(library);
        container.appendChild(card);
    });

    // Add smooth scrolling for better navigation
    document.querySelectorAll('h2').forEach(title => {
        title.style.cursor = 'pointer';
        title.addEventListener('click', () => {
            title.scrollIntoView({ behavior: 'smooth' });
        });
    });
});