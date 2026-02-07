const blogs = [
    {
        id: "java-oops-dsa-intro",
        title: "The Ultimate Guide to Java, OOP, and DSA",
        excerpt: "A deep dive into the Java ecosystem, mastering Object-Oriented Programming principles, and building a foundation in Data Structures & Algorithms.",
        date: "2025-08-13",
        readTime: "25 min read",
        author: "Muhammad Shayan",
        tags: ["Java", "OOP", "DSA", "Backend"],
        thumbnail: "https://placehold.co/600x400/1a1a1a/00ff00?text=Java+OOP",
        content: `
            <div class="blog-content-body">
                <section>
                    <h2>1. Java: The Backbone of Enterprise Software</h2>
                    <p>
                        Java remains one of the most dominant programming languages in the world, powering everything from Android apps to large-scale banking systems. Developed by <strong>Sun Microsystems</strong> in 1995 and now stewarded by Oracle, Java's philosophy of <em>"Write Once, Run Anywhere" (WORA)</em> revolutionized how we think about cross-platform development.
                    </p>
                    <p>
                        Unlike C++, where code is compiled into machine-specific instructions, Java compiles into <strong>Bytecode</strong>. This bytecode is then interpreted by the <strong>Java Virtual Machine (JVM)</strong>, which acts as a bridge between the code and the hardware. This architecture ensures that a Java program written on Windows runs seamlessly on Linux or macOS without modification.
                    </p>

                    <h3>1.1 The Java Ecosystem (JDK, JRE, JVM)</h3>
                    <div class="highlight-box">
                        <ul>
                            <li><strong>JDK (Java Development Kit):</strong> The toolbox for developers. It contains the compiler (javac), the JRE, and debugging tools.</li>
                            <li><strong>JRE (Java Runtime Environment):</strong> The environment required to <em>run</em> Java applications. It contains libraries and the JVM.</li>
                            <li><strong>JVM (Java Virtual Machine):</strong> The engine that loads code, verifies it, executes it, and manages memory (Garbage Collection).</li>
                        </ul>
                    </div>
                </section>

                <hr/>

                <section>
                    <h2>2. Mastering Object-Oriented Programming (OOP)</h2>
                    <p>
                        OOP is not just syntax; it is a way of thinking. It models real-world entities using <strong>Classes</strong> (blueprints) and <strong>Objects</strong> (instances). Java is strictly object-oriented, meaning you cannot write a runnable program without at least one class.
                    </p>

                    <div class="content-block">
                        <h3>2.1 Encapsulation: Data Security</h3>
                        <p>
                            Encapsulation is the practice of bundling data (variables) and methods (functions) together and restricting direct access to some of an object's components. This prevents accidental data modification.
                        </p>
                        <pre><code>public class BankAccount {
    private double balance; // Hidden from outside world

    public BankAccount(double initialBalance) {
        if (initialBalance > 0) this.balance = initialBalance;
    }

    // Controlled access via methods
    public void deposit(double amount) {
        if (amount > 0) {
            balance += amount;
            System.out.println("Deposited: " + amount);
        }
    }

    public double getBalance() {
        return balance;
    }
}</code></pre>
                    </div>

                    <div class="content-block">
                        <h3>2.2 Polymorphism: Flexibility</h3>
                        <p>
                            Polymorphism allows methods to do different things based on the object it is acting upon. In Java, this is achieved via <strong>Method Overloading</strong> (compile-time) and <strong>Method Overriding</strong> (runtime).
                        </p>
                        <pre><code>class Payment {
    void pay() { System.out.println("Processing payment..."); }
}

class CreditCard extends Payment {
    @Override
    void pay() { System.out.println("Paying via Credit Card..."); }
}

class PayPal extends Payment {
    @Override
    void pay() { System.out.println("Paying via PayPal..."); }
}

// Usage
Payment p = new CreditCard();
p.pay(); // Output: Paying via Credit Card...</code></pre>
                    </div>
                </section>
            </div>
        `
    },
    {
        id: "javascript-tips",
        title: "20+ Advanced JavaScript Tips & Tricks for 2025",
        excerpt: "Move beyond the basics. Explore closures, async/await patterns, currying, generators, and modern ES6+ features to write professional-grade JavaScript.",
        date: "2025-09-01",
        readTime: "15 min read",
        author: "Muhammad Shayan",
        tags: ["JavaScript", "Web Dev", "ES6"],
        thumbnail: "https://placehold.co/600x400/1a1a1a/00ff00?text=JS+Tips",
        content: `
            <div class="blog-content-body">
                <p class="intro">
                    JavaScript allows for many ways to solve a single problem, but the difference between <em>working</em> code and <em>clean, efficient</em> code is vast. Below is a comprehensive collection of patterns used by senior developers.
                </p>

                <section>
                    <h2>1. Mastering Asynchronous JS</h2>
                    <div class="highlight-box">
                        <h3>Promise.allSettled() vs Promise.all()</h3>
                        <p>
                            Promise.all fails if <em>one</em> promise fails. Promise.allSettled waits for all to finish, regardless of status.
                        </p>
                        <pre><code>const p1 = new Promise((resolve) => setTimeout(resolve, 100, 'Success'));
const p2 = new Promise((_, reject) => setTimeout(reject, 200, 'Error'));

// Promise.all would throw an error here immediately.
// Promise.allSettled returns status for both:
Promise.allSettled([p1, p2]).then((results) => {
    results.forEach((result) => console.log(result.status));
});
// Output: "fulfilled", "rejected"</code></pre>
                    </div>
                </section>

                <section>
                    <h2>2. The Power of Closures</h2>
                    <div class="highlight-box">
                        <p>
                            Closures allow a function to remember the scope in which it was created, even after that scope has finished executing. This is crucial for data privacy.
                        </p>
                        <pre><code>function createCounter() {
    let count = 0; // Private variable
    return {
        increment: () => ++count,
        getValue: () => count
    };
}

const counter = createCounter();
console.log(counter.increment()); // 1
console.log(counter.increment()); // 2
console.log(counter.count); // undefined (cannot access directly)</code></pre>
                    </div>
                </section>
            </div>
        `
    },
    {
        id: "oops-dsa",
        title: "Advanced CS Fundamentals: System Design & Algorithms",
        excerpt: "Moving from theory to practice. How to apply OOP design patterns and complex algorithms to solve Scalability and System Design problems.",
        date: "2025-09-10",
        readTime: "20 min read",
        author: "Muhammad Shayan",
        tags: ["Architecture", "System Design", "Algorithms"],
        thumbnail: "https://placehold.co/600x400/1a1a1a/00ff00?text=System+Design",
        content: `
            <div class="blog-content-body">
                <section>
                    <h2>1. Design Patterns in OOP</h2>
                    <p>
                        Design patterns are typical solutions to commonly occurring problems in software design. They are like pre-made blueprints that you can customize to solve a recurring design problem in your code.
                    </p>
                    
                    <div class="grid-2">
                        <div class="highlight-box">
                            <h3>Singleton Pattern</h3>
                            <p>Ensures a class has only one instance and provides a global point of access to it. Used for Database Connections, Loggers, or Configuration Managers.</p>
                        </div>

                        <div class="highlight-box">
                            <h3>Factory Pattern</h3>
                            <p>Creates objects without specifying the exact class of object that will be created. Great for scalability when adding new types.</p>
                        </div>
                    </div>
                </section>

                <section>
                    <h2>2. Advanced Data Structures</h2>
                    <p>
                        Beyond arrays and linked lists lie structures that power the internet.
                    </p>

                    <div class="content-block">
                        <h3>Hash Maps (Hash Tables)</h3>
                        <p>
                            Used everywhere (JSON objects, Database Indexing, Caches). It maps keys to values using a hash function.
                        </p>
                        <p><strong>Time Complexity: O(1) average case.</strong></p>
                    </div>

                    <div class="content-block">
                        <h3>Graphs (BFS & DFS)</h3>
                        <p>Graphs model relationships (Social Networks, GPS Navigation).</p>
                        <ul>
                            <li><strong>BFS (Breadth-First Search):</strong> Explores neighbors first. Good for finding the shortest path (e.g., GPS).</li>
                            <li><strong>DFS (Depth-First Search):</strong> Explores as deep as possible. Good for solving mazes or puzzles.</li>
                        </ul>
                    </div>
                </section>
            </div>
        `
    },
    {
        id: "web-development-roadmap",
        title: "The Comprehensive 2025 Web Development Roadmap",
        excerpt: "From HTML tags to Kubernetes clusters. A granular roadmap for Full Stack Developers aiming for senior roles.",
        date: "2025-01-01",
        readTime: "30 min read",
        author: "Muhammad Shayan",
        tags: ["Career", "Full Stack", "DevOps"],
        thumbnail: "https://placehold.co/600x400/1a1a1a/00ff00?text=Roadmap",
        content: `
            <div class="blog-content-body">
                <section>
                    <h2>Why Web Development?</h2>
                    <p>
                        The web is the platform of the future. It is no longer just about static pages; it is about complex applications, real-time data streaming, and 3D rendering in the browser.
                    </p>
                </section>

                <section>
                    <div class="roadmap-step">
                        <h3>01. Frontend Fundamentals</h3>
                        <p>Do not rush this. This is your foundation.</p>
                        <ul>
                            <li><strong>Semantic HTML5:</strong> Accessibility (ARIA), Forms, SEO structure.</li>
                            <li><strong>Modern CSS:</strong> Flexbox, Grid, Custom Properties (Variables), Responsive Design.</li>
                            <li><strong>JavaScript (ES6+):</strong> DOM Manipulation, Fetch API, Event Bubbling, Modules.</li>
                        </ul>
                    </div>

                    <div class="roadmap-step">
                        <h3>02. Frontend Frameworks & State</h3>
                        <p>Once you know JS, use tools to manage complexity.</p>
                        <ul>
                            <li><strong>React Core:</strong> Hooks (useState, useEffect, useMemo).</li>
                            <li><strong>Routing:</strong> React Router or Next.js App Router.</li>
                            <li><strong>State Management:</strong> Redux Toolkit, Zustand, or Context API.</li>
                        </ul>
                    </div>

                    <div class="roadmap-step">
                        <h3>03. Backend & DevOps</h3>
                        <p>You build the API, you deploy the API.</p>
                        <ul>
                            <li><strong>Server Side:</strong> Node.js (Express/NestJS) or Python (Django/FastAPI). Learn REST vs GraphQL.</li>
                            <li><strong>Databases:</strong> Relational (PostgreSQL, MySQL) vs Non-Relational (MongoDB, Redis). Learn ORMs like Prisma.</li>
                            <li><strong>DevOps Basics:</strong> Docker (Containerization), CI/CD (GitHub Actions), AWS/Vercel (Deployment).</li>
                        </ul>
                    </div>
                </section>
            </div>
        `
    },
    {
        id: "intro-to-ai-ml",
        title: "Artificial Intelligence & Machine Learning: The Complete Beginner's Guide",
        excerpt: "Demystifying AI. A comprehensive look at the history, types, and mathematical foundations of Machine Learning, Deep Learning, and Neural Networks.",
        date: "2025-10-05",
        readTime: "40 min read",
        author: "Muhammad Shayan",
        tags: ["AI", "Machine Learning", "Data Science", "Deep Learning"],
        thumbnail: "https://placehold.co/600x400/1a1a1a/00ff00?text=AI+Guide",
        content: `
             <div class="blog-content-body">
                <section>
                    <h2>1. What is Artificial Intelligence?</h2>
                    <p>
                        At its core, **Artificial Intelligence (AI)** is the branch of computer science dedicated to creating systems capable of performing tasks that typically require human intelligence. These tasks include recognizing speech, making decisions, translating languages, and identifying patterns.
                    </p>
                    <div class="grid-3">
                        <div class="box">
                            <h3>ANI (Narrow AI)</h3>
                            <p>Artificial Narrow Intelligence. AI designed for a specific task. Examples: Siri, Google Search, Chess bots.</p>
                        </div>
                        <div class="box">
                            <h3>AGI (General AI)</h3>
                            <p>Artificial General Intelligence. AI that possesses the ability to understand, learn, and apply knowledge across a wide variety of tasks, much like a human.</p>
                        </div>
                         <div class="box">
                            <h3>ASI (Super AI)</h3>
                            <p>Artificial Super Intelligence. Hypothetical AI that surpasses human intellect in every possible way.</p>
                        </div>
                    </div>
                </section>

                <section>
                    <h2>2. Understanding Machine Learning (ML)</h2>
                    <p>Machine Learning is a subset of AI. We feed the computer data and let it figure out the rules itself.</p>
                    <div class="grid-2">
                        <div class="box">
                            <h3>Supervised Learning</h3>
                            <p>The model is trained on labeled data.</p>
                        </div>
                        <div class="box">
                            <h3>Unsupervised Learning</h3>
                            <p>The model is given unstructured, unlabeled data.</p>
                        </div>
                    </div>
                </section>
            </div>
        `
    },
    {
        id: "generative-ai-llms",
        title: "The Era of Generative AI: LLMs, Transformers & GPT",
        excerpt: "How did ChatGPT change the world? An extensive breakdown of Large Language Models, the Transformer architecture, and the future of Prompt Engineering.",
        date: "2025-10-12",
        readTime: "35 min read",
        author: "Muhammad Shayan",
        tags: ["Generative AI", "LLM", "GPT", "NLP"],
        thumbnail: "https://placehold.co/600x400/1a1a1a/00ff00?text=GenAI",
        content: `
            <div class="blog-content-body">
                <section>
                    <p>
                        In late 2022, the release of ChatGPT took the world by storm. It didn't appear out of thin air. It is the culmination of decades of research in <strong>Natural Language Processing (NLP)</strong>.
                    </p>
                </section>

                <section>
                    <h2>1. What is Generative AI?</h2>
                    <p>
                        Traditional AI is <strong>Discriminative</strong> (e.g., "Is this email spam or not?"). <strong>Generative AI</strong> creates <em>new</em> data. It can generate text, images, code, or audio.
                    </p>
                </section>

                <section>
                    <h2>2. The Transformer Architecture</h2>
                    <p>
                        In 2017, Google researchers published the paper <em>"Attention Is All You Need,"</em> introducing the <strong>Transformer</strong>.
                    </p>
                    <h3>The "Attention" Mechanism</h3>
                    <p>
                        The <strong>Self-Attention</strong> mechanism allows the model to look at every word in a sentence simultaneously and calculate "attention scores" between them.
                    </p>
                </section>

                <section>
                    <h2>3. Large Language Models (LLMs)</h2>
                    <p>
                        LLMs like GPT-4, Claude, and Llama are simply Transformers trained on massive amounts of text data.
                    </p>
                </section>
            </div>
        `
    }
];
