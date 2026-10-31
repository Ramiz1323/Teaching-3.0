<div align="center">

# 🚀 Full-Stack Web & AI Engineering Master Roadmap
### *The Complete Production Syllabus: From JavaScript Foundations to Distributed Cloud & Autonomous AI Agents*

[![Mentee: Srijan](https://img.shields.io/badge/Mentee-Srijan-007ACC?style=for-the-badge&logo=google-classroom&logoColor=white)](https://github.com)
[![Mentor: Ramiz](https://img.shields.io/badge/Mentor-Ramiz-6f42c1?style=for-the-badge&logo=github&logoColor=white)](https://github.com)
[![Total Phases](https://img.shields.io/badge/Phases-11_Modules-2ea44f?style=for-the-badge&logo=gitbook&logoColor=white)](https://github.com)
[![Topics Count](https://img.shields.io/badge/Curriculum-157_Topics-ea6000?style=for-the-badge&logo=buffer&logoColor=white)](https://github.com)
[![Status](https://img.shields.io/badge/Status-Active_Mentorship-brightgreen?style=for-the-badge&logo=checkmarx&logoColor=white)](https://github.com)

<br/>

> 🎯 **Master Learning Objective:** Build full-stack production-grade applications with enterprise-level security, DevOps pipelines, containerized microservices, modern real-time WebSockets, and state-of-the-art Generative AI agentic workflows.

</div>

---

## 🗺️ Master Curriculum Flowchart

```mermaid
flowchart TD
    classDef foundations fill:#e1f5fe,stroke:#0288d1,stroke-width:2px,color:#01579b;
    classDef networking fill:#e8f5e9,stroke:#388e3c,stroke-width:2px,color:#1b5e20;
    classDef backend fill:#fff3e0,stroke:#f57c00,stroke-width:2px,color:#e65100;
    classDef security fill:#fce4ec,stroke:#c2185b,stroke-width:2px,color:#880e4f;
    classDef enterprise fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px,color:#4a148c;
    classDef realtime fill:#e0f2f1,stroke:#00796b,stroke-width:2px,color:#004d40;
    classDef ai fill:#fff8e1,stroke:#ffa000,stroke-width:2px,color:#ff6f00;
    classDef devops fill:#eceff1,stroke:#455a64,stroke-width:2px,color:#263238;

    P1["📘 Phase 01: JavaScript & Web Core (Topics 1-12)"]:::foundations
    P2["🌐 Phase 02: Networking, Servers & VPS (Topics 13-24)"]:::networking
    P3["⚙️ Phase 03: Backend, MongoDB & REST (Topics 26-38)"]:::backend
    P4["🛡️ Phase 04: Auth, JWT, Nginx & PM2 (Topics 39-50)"]:::security
    P5["🚀 Phase 05: Enterprise Hardening & Redis (Topics 51-61)"]:::enterprise
    P6["🔄 Phase 06: Redux Toolkit & Git Mastery (Topics 62-68)"]:::foundations
    P7["⚡ Phase 07: Real-Time Systems & Socket.IO (Topics 69-94)"]:::realtime
    P8["🧠 Phase 08: GenAI, LLMs, LangChain & RAG (Topics 95-114)"]:::ai
    P9["💎 Phase 09: TypeScript, LangGraph & Payments (Topics 115-125)"]:::ai
    P10["🐳 Phase 10: Docker, AWS & Microservices (Topics 126-147)"]:::devops
    P11["🔮 Phase 11: Sandboxes, Next.js 15, MCP & Web3 (Topics 148-157)"]:::enterprise

    P1 --> P2 --> P3 --> P4 --> P5 --> P6 --> P7 --> P8 --> P9 --> P10 --> P11
```

---

## 📑 Fast Navigation & Phase Matrix

| Phase | Core Domain | Level | Milestone Capstone | Topic Range |
| :---: | :--- | :---: | :--- | :---: |
| [**Phase 01**](#phase-01) | `Frontend & JS Core` | `Beginner` | Interactive Vanilla Client App | **01 – 12** |
| [**Phase 02**](#phase-02) | `Networking & Hosting` | `Intermediate` | Node Server & VPS Cloud Setup | **13 – 24** |
| [**Phase 03**](#phase-03) | `Backend Architecture` | `Intermediate` | Express & MongoDB REST API | **26 – 38** |
| [**Phase 04**](#phase-04) | `Security & Auth` | `Intermediate` | Multi-Role Auth & VPS Nginx | **39 – 50** |
| [**Phase 05**](#phase-05) | `Enterprise Backend` | `Advanced` | Redis Caching & Hardened API | **51 – 61** |
| [**Phase 06**](#phase-06) | `Global Client State` | `Intermediate` | Redux Toolkit Full-Stack App | **62 – 68** |
| [**Phase 07**](#phase-07) | `Real-Time Systems` | `Advanced` | Real-Time Chat & Redis Adapter | **69 – 94** |
| [**Phase 08**](#phase-08) | `Generative AI & LLMs` | `Advanced` | AI Code Reviewer & RAG Assistant | **95 – 114** |
| [**Phase 09**](#phase-09) | `Autonomous AI & TS` | `Advanced` | LangGraph Multi-Agents & E-Com | **115 – 125** |
| [**Phase 10**](#phase-10) | `Cloud DevOps` | `Expert` | Microservices & Docker Cluster | **126 – 147** |
| [**Phase 11**](#phase-11) | `Modern Frontiers` | `Expert` | Sandboxes, Next.js 15 & Web3 | **148 – 157** |
| [**Capstones**](#capstone-projects) | `Portfolio Summary` | `All Levels` | **16 Real-World Portfolio Projects** | **All Phases** |

---

<a id="phase-01"></a>
# 📘 Phase 01: Core Foundations — Git, JavaScript & Web Basics

> [!NOTE]
> **Goal:** Master core language semantics, the browser execution model, memory layout, DOM manipulation, and fundamental version control workflows.

### 1. Github `🏷️ Version Control`
- [ ] **Git Fundamentals vs GitHub:** Distributed VCS architecture vs remote repository hosting platform.
- [ ] **Repository Setup & Tracking:**
  - `git init`, `.gitignore` configuration (excluding `node_modules`, `.env`).
  - Staging and committing: `git status`, `git add .`, `git commit -m "feat: description"`.
- [ ] **Remote Collaboration:**
  - Connecting remotes: `git remote add origin <url>`, `git push -u origin main`, `git pull origin main`, `git clone <url>`.
- [ ] **Branching & Merging:**
  - Feature branches: `git checkout -b feature/name` (or `git switch -c`).
  - Merging branches, fast-forward vs merge commits, handling merge conflicts step-by-step.
- [ ] **GitHub Workflows:** Issues, Pull Requests (PRs), code review comments, and structured `README.md` documentation.

### 2. JS intro `🏷️ JavaScript Core`
- [ ] **The JavaScript Engine & Runtime:** How V8 engine parses and executes JS (Compilation vs Interpretation, JIT Compiler).
- [ ] **Client-Side vs Server-Side:** Role of JavaScript in the browser vs standalone runtime in Node.js.
- [ ] **Development Environment Setup:** VS Code extensions, Node.js installation, Browser Developer Tools (Elements, Console, Sources, Network).
- [ ] **Execution in HTML:** `<script>` tag placement (`head` vs `body`), `async` and `defer` attributes.
- [ ] **Developer Logging:** `console.log()`, `console.error()`, `console.warn()`, `console.table()`, `console.time()`.

### 3. JS Basics `🏷️ JavaScript Syntax`
- [ ] **Syntax & Structure:** Statements, expressions, semicolons, case sensitivity, and whitespace rules.
- [ ] **Variable Declarations:**
  - Difference between `var`, `let`, and `const`.
  - Reassignment vs Mutability.
- [ ] **Scoping Mechanism:**
  - Global scope, Function (local) scope, and Block scope (`{}`).
- [ ] **Hoisting & Temporal Dead Zone (TDZ):**
  - Variable hoisting behavior of `var` vs `let`/`const`.
  - Function declaration hoisting vs Function expression behavior.
- [ ] **Strict Mode:** Enabling `"use strict"` and preventing accidental global leakages.

### 4. Data Types `🏷️ Type System`
- [ ] **Primitive Data Types (Immutable, Stack-allocated):**
  - `string`, `number` (IEEE 754 float, NaN, Infinity), `bigint`, `boolean`, `undefined`, `null`, `symbol`.
- [ ] **Non-Primitive (Reference) Data Types (Heap-allocated):**
  - `Object`, `Array`, `Function`, `Date`, `RegExp`.
- [ ] **Type Inspection:** Using `typeof` and understanding its quirks (e.g., `typeof null === 'object'`).
- [ ] **Type Conversion & Coercion:**
  - Explicit conversion (`Number()`, `String()`, `Boolean()`).
  - Implicit type coercion in comparisons and arithmetic (`+`, `-`, `==`).
  - Truthy and Falsy values (`false`, `0`, `""`, `null`, `undefined`, `NaN`).

### 5. Operators `🏷️ Logic & Math`
- [ ] **Arithmetic Operators:** Addition (`+`), subtraction (`-`), multiplication (`*`), division (`/`), modulo (`%`), exponentiation (`**`), increment/decrement (`++`, `--`).
- [ ] **Assignment Operators:** Simple (`=`) and compound assignment (`+=`, `-=`, `*=`, `/=`).
- [ ] **Comparison Operators:** Loose equality (`==`) vs Strict equality (`===`), inequality (`!=`, `!==`), relational (`>`, `<`, `>=`, `<=`).
- [ ] **Logical Operators & Short-Circuit Evaluation:**
  - Logical AND (`&&`), Logical OR (`||`), Logical NOT (`!`).
  - Short-circuiting behavior in fallback evaluations.
- [ ] **Modern Operators:**
  - Nullish Coalescing Operator (`??`) vs OR (`||`).
  - Optional Chaining Operator (`?.`).
  - Ternary conditional operator (`condition ? exprIfTrue : exprIfFalse`).

### 6. Loops `🏷️ Control Flow`
- [ ] **Standard Loops:** `for` loop syntax, loop counters, iteration steps, nested loops.
- [ ] **Condition-Driven Loops:** `while` loops vs `do...while` loops (guaranteed single execution).
- [ ] **Collection Iterators:**
  - `for...of` loop for iterating values of iterables (Arrays, Strings, Sets, Maps).
  - `for...in` loop for iterating enumerable keys of Objects (and prototype caveats).
- [ ] **Loop Control Flow:** `break` (exit loop) and `continue` (skip iteration), labeled statements.
- [ ] **Loop Performance & Memory:** Avoiding infinite loops and optimizing boundary evaluations.

### 7. Functions `🏷️ Functional JS`
- [ ] **Function Syntax Variants:** Function declarations vs Function expressions vs Arrow functions (`() => {}`).
- [ ] **Parameters & Arguments:** Default parameters, Rest parameters (`...args`), legacy `arguments` object.
- [ ] **Arrow Functions Deep Dive:** Concise return syntax, lexical `this` binding (no own `this`, `arguments`, or `super`).
- [ ] **Execution Mechanics:** Call Stack, Execution Context (Creation & Execution phases).
- [ ] **Closures & Scope Chaining:** Lexical environment, practical closure patterns (data privacy, factory functions).
- [ ] **Higher-Order Functions:** First-class citizen concepts, passing functions as arguments, returning functions from functions.

### 8. Arrays `🏷️ Data Structures`
- [ ] **Array Basics:** Creation, 0-based indexing, `.length` property.
- [ ] **Mutating Methods:** `push()`, `pop()`, `shift()`, `unshift()`, `splice()`, `reverse()`, `sort()`.
- [ ] **Non-Mutating Methods:** `slice()`, `concat()`, Spread syntax (`[...arr]`).
- [ ] **Functional Iteration Methods:**
  - Transforming: `map()`.
  - Filtering: `filter()`.
  - Aggregating: `reduce()`, `reduceRight()`.
  - Iterating: `forEach()`.
  - Searching: `find()`, `findIndex()`, `some()`, `every()`, `includes()`, `indexOf()`.
  - Flattening: `flat()`, `flatMap()`.
- [ ] **Array Destructuring:** Extracting elements, swapping variables, rest elements in arrays.

### 9. Objects `🏷️ Data Structures`
- [ ] **Object Structure:** Key-value pairs, string/symbol keys, methods inside objects.
- [ ] **Property Access & Modification:** Dot notation (`obj.prop`) vs Bracket notation (`obj['prop']`).
- [ ] **Destructuring & Rest/Spread:** Object destructuring, alias names, default values, shallow cloning (`{ ...obj }`).
- [ ] **Built-in Object Methods:** `Object.keys()`, `Object.values()`, `Object.entries()`, `Object.assign()`, `Object.freeze()`, `Object.seal()`.
- [ ] **The `this` Keyword:** Dynamic binding in normal functions vs lexical binding in arrow functions.
- [ ] **Prototypal Inheritance:** Prototypes (`__proto__` and `.prototype`), prototype chain traversal.
- [ ] **Deep vs Shallow Copy:** Reference sharing pitfalls, `JSON.parse(JSON.stringify(obj))` vs `structuredClone()`.

### 10. DOM `🏷️ Browser API`
- [ ] **DOM Architecture:** The DOM tree, Document, Nodes vs Elements.
- [ ] **Element Selection:** `document.getElementById()`, `document.querySelector()`, `document.querySelectorAll()`.
- [ ] **DOM Manipulation:**
  - Content: `textContent`, `innerText`, `innerHTML`.
  - Attributes: `getAttribute()`, `setAttribute()`, `removeAttribute()`, dataset (`data-*`).
  - Styling & Classes: `element.style`, `classList.add()`, `classList.remove()`, `classList.toggle()`.
- [ ] **Creating & Removing Elements:** `document.createElement()`, `appendChild()`, `append()`, `remove()`, `removeChild()`, `cloneNode()`.
- [ ] **Event System:**
  - `addEventListener('click', handler)`.
  - Event Object properties (`target`, `currentTarget`, `type`).
  - `e.preventDefault()` and `e.stopPropagation()`.
  - Event Bubbling vs Event Capturing, Event Delegation pattern.

### 11. Project `🏷️ Milestone 01`
> [!TIP]
> **Deliverable: Interactive Vanilla JavaScript Web Application**
- [ ] Build a complete Vanilla JS project (e.g. Kanban Task Board / Expense Tracker / Interactive Quiz App).
- [ ] Implement state management in memory synchronized with browser `localStorage`.
- [ ] Use event delegation for dynamic lists and action triggers.
- [ ] Implement robust form validation and user feedback toasts.

### 12. Video Suggestions `🏷️ Learning Track`
- [ ] *Namaste JavaScript* by Akshay Saini (Event loop, closures, microtask queue).
- [ ] *Chai aur Code* by Hitesh Choudhary (JavaScript deep dive and hands-on DOM).
- [ ] *What the heck is the event loop anyway?* by Philip Roberts (JSConf EU).
- [ ] *MDN Web Docs* — Daily reference guide.

---

<a id="phase-02"></a>
# 🌐 Phase 02: Web Networking, Servers & Production Hosting

```mermaid
flowchart LR
    Browser["Client Browser"] -->|"1. DNS Resolution"| DNS["DNS Server (A Record)"]
    DNS -->|"2. Resolves IP Address"| Browser
    Browser -->|"3. HTTPS Handshake (SSL/TLS)"| WebServer["VPS Server (Port 443)"]
    WebServer -->|"4. Serves Static Dist Bundle"| Browser
```

### 13. web3,http `🏷️ Networking & Protocols`
- [ ] **The Evolution of the Web:**
  - Web 1.0 (Static, Read-only content).
  - Web 2.0 (Dynamic, Interactive, Centralized Read-Write platforms).
  - Web 3.0 (Decentralized, Peer-to-Peer, Tokenized, Cryptographic verification).
- [ ] **The HTTP Protocol (Hypertext Transfer Protocol):**
  - Client-Server Architecture and the Request-Response cycle.
  - Anatomy of an HTTP Request: Method, URL, Version, Headers, Payload (Body).
  - Anatomy of an HTTP Response: Status Code, Status Message, Headers, Body.
  - HTTP Status Code Families: `1xx`, `2xx` (`200 OK`, `201 Created`, `204 No Content`), `3xx` (`301`, `302`), `4xx` (`400`, `401`, `403`, `404`, `422`), `5xx` (`500`, `502`, `503`).
  - HTTP Methods & Semantics: `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `OPTIONS`, `HEAD`.
- [ ] **HTTP vs Web3 Paradigm Comparison:**
  - Centralized DNS/IP servers vs Distributed hash addressing (IPFS, Swarm).
  - Centralized database state vs Blockchain consensus state.

### 14. Programming Server `🏷️ Server Runtime`
- [ ] **What is a Web Server?** Hardware machine vs Software program listening on a network socket (IP + Port).
- [ ] **Node.js Server Runtime:** Single-threaded event loop, libuv, non-blocking asynchronous I/O.
- [ ] **Building a Native Node HTTP Server:**
  - Using the built-in `http` module: `http.createServer((req, res) => { ... })`.
  - Reading request properties: `req.url`, `req.method`, `req.headers`.
  - Writing responses: `res.writeHead()`, `res.setHeader()`, `res.end()`.
  - Parsing streaming request bodies via chunks (`req.on('data')`, `req.on('end')`).
- [ ] **Why Bare Node HTTP is Not Enough:** Routing complexities, parsing boilerplate, and the necessity of frameworks (Express).

### 16. npm run build(Explanation) `🏷️ Build Tools`
- [ ] **What is a "Build" Step?** Difference between source code (developer-friendly) and production artifacts (browser-optimized).
- [ ] **Package Management Mechanics:**
  - `package.json` vs `package-lock.json`.
  - `dependencies` (production runtime) vs `devDependencies` (build-time tooling).
  - The `scripts` section (`"build": "vite build"`, `"start": "node server.js"`).
- [ ] **Bundling & Optimization Tasks:**
  - Transpilation (Babel/SWC: Modern JS/TS down to compatible JS).
  - Bundling (Rollup/Webpack/Vite: Resolving module dependency graph into chunks).
  - Minification (Uglify/Terser/esbuild: Stripping whitespace, mangling variable names).
  - Tree-shaking: Dead-code elimination.
  - Asset hashing for cache busting (e.g. `main.[hash].js`).
- [ ] **The Output:** The generated `dist/` or `build/` folder containing static HTML, CSS, and JS ready for production serving.

### 18. Deployment `🏷️ DevOps Concepts`
- [ ] **The Deployment Lifecycle:** Local development (`localhost`) -> Staging / Preview environment -> Production environment.
- [ ] **Deployment Flavors:**
  - Static Site Hosting (HTML/CSS/JS bundles delivered via CDN).
  - Dynamic Server Hosting (Persistent process running Node/Express).
- [ ] **Environment Configuration:** Managing runtime variables (`.env`, `process.env`) without committing secrets to Git.
- [ ] **Zero-Downtime Deployment Concept:** Keeping the current version active until the new version passes health checks.

### 19. VPS `🏷️ Cloud Infrastructure`
- [ ] **Infrastructure Models:** Shared Hosting vs Virtual Private Server (VPS) vs Dedicated Metal vs Serverless.
- [ ] **Virtualization Fundamentals:** Hypervisors, KVM, containerized slices of hardware resources (vCPU, RAM, SSD).
- [ ] **VPS Providers:** DigitalOcean Droplets, Hetzner Cloud, AWS Lightsail, Linode/Akamai.
- [ ] **Connecting via SSH (Secure Shell):**
  - Generating SSH key pairs (`ssh-keygen -t ed25519`).
  - Adding public key to VPS (`~/.ssh/authorized_keys`).
  - Connecting securely: `ssh user@your-vps-ip`.
- [ ] **Basic Linux Server Administration:**
  - Updating packages: `apt update && apt upgrade -y`.
  - Creating a non-root user with `sudo` privileges.
  - Basic UFW (Uncomplicated Firewall) rules: `ufw allow OpenSSH`, `ufw allow 80/tcp`, `ufw allow 443/tcp`, `ufw enable`.

### 20. DNS `🏷️ Web Networking`
- [ ] **How DNS Resolution Works:** Client -> Recursive Resolver -> Root Nameserver -> TLD Nameserver -> Authoritative Nameserver.
- [ ] **Core DNS Record Types:**
  - `A` Record: Maps domain/subdomain to IPv4 address.
  - `AAAA` Record: Maps domain to IPv6 address.
  - `CNAME` (Canonical Name): Alias for another domain name.
  - `TXT` Record: Verification tokens, SPF, DKIM records.
  - `MX` Record: Mail exchange routing.
  - `NS` Record: Authoritative nameservers for the domain.
- [ ] **TTL (Time to Live) & DNS Propagation:** Cache expiration and propagation latency across global ISP resolvers.

### 21. Domain `🏷️ Domain Systems`
- [ ] **Domain Hierarchy:** Top-Level Domain (TLD: `.com`, `.org`, `.dev`), Second-Level Domain (SLD: `example`), Subdomain (`api`, `blog`, `app`).
- [ ] **Domain Registration:** Purchasing a domain from Registrars (Namecheap, Porkbun, Cloudflare Registrar, GoDaddy).
- [ ] **Configuring Custom Nameservers:** Pointing registrar nameservers to Cloudflare or VPS DNS management.
- [ ] **Subdomain Routing Strategy:** Setting up `api.domain.com` for backend APIs and `domain.com` for frontend clients.

### 22. SSL `🏷️ Security & TLS`
- [ ] **SSL vs TLS Fundamentals:** Transport Layer Security, public-key cryptography, symmetric vs asymmetric encryption.
- [ ] **The TLS Handshake:** Negotiating cipher suites, validating certificate chain, establishing encrypted session keys.
- [ ] **Why SSL is Mandatory:** Preventing eavesdropping, Man-in-the-Middle (MITM) attacks, browser security warnings, and SEO penalties.
- [ ] **Let's Encrypt & Certbot:**
  - Automated certificate issuance via ACME protocol.
  - Installing and running `certbot --nginx` to automatically provision and configure SSL.
  - Testing automated renewal with `certbot renew --dry-run` and systemd timers.
- [ ] **HTTP to HTTPS Redirection:** Forcing all port 80 traffic to port 443.

### 23. Hosting `🏷️ Infrastructure`
- [ ] **Types of Web Hosting Decoded:**
  - Static Edge Hosting (CDN-first).
  - Platform-as-a-Service (PaaS: containerized app runners).
  - Infrastructure-as-a-Service (IaaS: self-managed VPS/Cloud).
- [ ] **System Resource Planning:** CPU bottlenecks (compute/parsing) vs Memory bottlenecks (Node heap space) vs Disk I/O vs Bandwidth quotas.
- [ ] **Uptime & Service Level Agreements (SLAs):** Calculating 99.9% ("three nines") uptime allowances and outage costs.

### 24. Explore Hosting `🏷️ Practical Setup`
- [ ] **Hands-on Platform Comparison:**
  - **Vercel / Netlify:** Edge-ready frontend hosting, continuous preview deployments, serverless functions.
  - **Render / Railway / Fly.io:** Managed backend container runners, automatic Git deployment, managed databases.
  - **Self-Hosted VPS (Hetzner / DigitalOcean):** Complete root control, cost-efficient long-running processes, manual configuration required.
- [ ] **Selection Strategy:** Choosing the optimal hosting platform based on budget, project type (static vs stateful), and operational overhead.

---

<a id="phase-03"></a>
# ⚙️ Phase 03: Backend Architecture — Express, MongoDB & Integration

```mermaid
flowchart TD
    Client["Client (Browser / Postman)"] -->|"HTTP Request"| Router["Express Router (/api/v1/...)"]
    Router -->|"Middlewares (CORS, JSON Parser)"| Controller["Controller (Business Logic)"]
    Controller <-->|"Mongoose Queries"| Model["Mongoose Model (Schema & Validation)"]
    Model <-->|"BSON Read/Write"| MongoDB[("MongoDB Atlas Database")]
    Controller -->|"Formatted JSON Response"| Client
```

### 26. CRUD Operations `🏷️ Backend Core`
- [ ] **CRUD Architecture:**
  - **C**reate: Persisting new records (HTTP `POST`).
  - **R**ead: Querying records by ID or list (HTTP `GET`).
  - **U**pdate: Replacing (HTTP `PUT`) or partially modifying (HTTP `PATCH`) records.
  - **D**elete: Removing records (HTTP `DELETE`).
- [ ] **Idempotence & Safety:**
  - Safe methods (`GET`, `HEAD` do not mutate state).
  - Idempotent methods (`GET`, `PUT`, `DELETE` result in the same server state when repeated).
  - Non-idempotent methods (`POST` creates additional records on duplicate calls).

### 27. REST API `🏷️ API Design`
- [ ] **RESTful Design Principles:**
  - Statelessness: Each request carries all context necessary for processing.
  - Resource-Based URLs: Nouns, plural naming (`/api/v1/courses`, `/api/v1/courses/:id/lessons`).
  - Uniform Interface: Standard HTTP verbs, consistent JSON response shapes.
- [ ] **Request Parameter Patterns:**
  - Route Parameters (`req.params`): Resource identification (`/users/:userId`).
  - Query String Parameters (`req.query`): Filtering, pagination, sorting (`/products?category=tech&page=2&sort=-price`).
  - Request Body (`req.body`): JSON payload for mutations.
- [ ] **API Versioning:** Why and how to prefix routes with `/api/v1/`.

### 28. Postman `🏷️ API Testing`
- [ ] **Postman Workspace Setup:** Creating workspaces, collections, and organizing requests into feature folders.
- [ ] **Variables in Postman:**
  - Global vs Collection vs Environment variables (e.g. `{{BASE_URL}}`, `{{ACCESS_TOKEN}}`).
- [ ] **Request Configuration:** Setting custom headers (`Content-Type: application/json`, `Authorization: Bearer {{token}}`), body payloads.
- [ ] **Automated Tests & Scripts:**
  - Writing test scripts in `Tests` tab: checking status codes `pm.response.to.have.status(200)`.
  - Capturing JWT from login response and auto-saving to environment variables:
    ```javascript
    const jsonData = pm.response.json();
    pm.environment.set("ACCESS_TOKEN", jsonData.token);
    ```
- [ ] **Exporting & Sharing:** Exporting collections as JSON for repository inclusion.

### 29. Express `🏷️ Backend Framework`
- [ ] **Express Core Architecture:** Minimalist web framework built on top of Node HTTP.
- [ ] **Application Initialization:** `const app = express(); app.listen(PORT);`.
- [ ] **Built-in Middlewares:**
  - `express.json()`: Parsing incoming JSON request bodies.
  - `express.urlencoded({ extended: true })`: Parsing URL-encoded forms.
  - `express.static('public')`: Serving static assets.
- [ ] **Middleware Pipeline Concept:**
  - The `(req, res, next) => { ... }` signature.
  - Calling `next()` to pass control to the subsequent middleware.
  - Halting execution by sending a response early.
- [ ] **Third-Party Middlewares:** `cors` (enabling cross-origin access), `morgan` (HTTP request logging).

### 30. Database `🏷️ Data Storage`
- [ ] **Database Paradigms:**
  - Relational (SQL: PostgreSQL, MySQL): Tables, rows, columns, strict schema, ACID compliance, relational joins.
  - Non-Relational (NoSQL: MongoDB): Collections, JSON-like BSON documents, dynamic schema, horizontal scalability.
- [ ] **Data Modeling Strategies:**
  - Embedding documents (Denormalization: 1-to-Few relationships, fast single-query reads).
  - Referencing documents (Normalization with ObjectIds: 1-to-Many / Many-to-Many relationships, smaller documents).
- [ ] **ACID vs BASE:** Understanding eventual consistency in distributed databases.

### 31. MongoDB `🏷️ NoSQL Database`
- [ ] **MongoDB Architecture:** Clusters -> Databases -> Collections -> BSON Documents.
- [ ] **Deployment Options:**
  - Local MongoDB Community Server.
  - MongoDB Atlas Cloud (Creating a cluster, database user, and configuring IP Whitelist `0.0.0.0/0`).
- [ ] **MongoDB Compass GUI:** Connecting via connection URI, exploring databases, running visual queries and index inspections.
- [ ] **Native BSON Types:** `ObjectId` (`_id`), ISODate, Booleans, Numbers, Embedded sub-documents.

### 32. Model `🏷️ Mongoose ODM`
- [ ] **Mongoose ODM (Object Data Modeling):** Connecting Mongoose to MongoDB (`mongoose.connect(URI)`).
- [ ] **Defining Schemas (`mongoose.Schema`):**
  - Field data types (`String`, `Number`, `Boolean`, `Date`, `Array`, `ObjectId`).
  - Schema validations: `required`, `unique`, `min`, `max`, `minlength`, `enum`, `default`.
  - Schema Timestamps: `{ timestamps: true }` (automatic `createdAt` & `updatedAt`).
- [ ] **Mongoose Hooks (Middleware):**
  - Pre-save hooks (`schema.pre('save', function(next) { ... })`) for hashing passwords or generating slugs.
- [ ] **Compiling Models:** `const User = mongoose.model('User', userSchema);`.

### 33. Controller `🏷️ MVC Pattern`
- [ ] **MVC Architecture (Model-View-Controller):** Separating data (Model), presentation/responses (View), and business logic (Controller).
- [ ] **Controller Function Structure:**
  - Writing asynchronous controller handlers using `async/await`.
  - Wrapping in `try/catch` or an async error utility wrapper.
- [ ] **Standardized Controller Response Format:**
  ```json
  {
    "success": true,
    "message": "Resource created successfully",
    "data": { ... }
  }
  ```
- [ ] **Separation of Concerns:** Keeping controllers lean by moving complex operations to service functions or model methods.

### 34. Router `🏷️ Express Routing`
- [ ] **Express Router (`express.Router()`):** Isolating endpoints into modular router files (e.g., `userRouter.js`, `productRouter.js`).
- [ ] **Mounting Routers:** `app.use('/api/v1/users', userRouter)`.
- [ ] **Route Chaining:**
  ```javascript
  router.route('/')
    .get(getUsers)
    .post(createUser);
  router.route('/:id')
    .get(getUserById)
    .patch(updateUser)
    .delete(deleteUser);
  ```
- [ ] **Route-Specific Middleware Injection:** Passing authentication or validation middleware before controller execution: `router.post('/', authenticate, createItem);`.

### 35. Notes on Express `🏷️ Best Practices`
- [ ] **Recommended Production Folder Structure:**
  ```
  src/
  ├── config/       # Database, environment configurations
  ├── controllers/  # Request handlers / business logic
  ├── middlewares/  # Auth, validation, error handler
  ├── models/       # Mongoose schemas
  ├── routes/       # Express router definitions
  ├── utils/        # Helper functions, AppError class
  ├── app.js        # Express app configuration
  └── server.js     # Entry point (listens on PORT)
  ```
- [ ] Environment variable encapsulation using `dotenv`.
- [ ] Cleaner asynchronous handling without redundant `try/catch` blocks.

### 36. Task with Express and MongoDB `🏷️ Milestone 02`
> [!TIP]
> **Deliverable: End-to-End RESTful CRUD API**
- [ ] Model a comprehensive Mongoose schema with custom validation constraints.
- [ ] Implement full CRUD operations (Create, Filtered Read, Parametric Read, Update, Delete).
- [ ] Export a complete Postman collection verifying all HTTP endpoints with test assertions.

### 37. Integration of Frontend and Backend `🏷️ Full-Stack`
- [ ] **Connecting Client to Server:**
  - Fetching API data from frontend (Vanilla JS `fetch` or `axios`).
  - Handling Cross-Origin Resource Sharing (CORS): configuring `cors({ origin: 'http://localhost:5173', credentials: true })`.
- [ ] **Frontend State Synchronization:**
  - Managing loading spinners, success toasts, and error alerts.
  - Optimistic UI updates vs pessimistic UI updates.
- [ ] **Network Error Handling:** Catching failed HTTP requests (`500 Server Error`, `404 Not Found`) and rendering friendly fallback states.

### 38. Integration Deployment `🏷️ Deployment`
- [ ] **Deploying the Integrated Full-Stack Application:**
  - Configuring frontend API base URLs via environment variables (`VITE_API_URL` vs `process.env.PORT`).
  - Testing end-to-end communication over the live network.
  - Verifying CORS headers in production to allow the production frontend origin.

---

<a id="phase-04"></a>
# 🛡️ Phase 04: Security, Authentication & Production VPS Hardening

```mermaid
flowchart LR
    Internet["Public Internet"] -->|"Port 80 / 443"| Nginx["Nginx Reverse Proxy & SSL"]
    Nginx -->|"Static Files"| StaticDir["/var/www/dist"]
    Nginx -->|"Proxy Pass /api to :5000"| PM2["PM2 Process Cluster"]
    PM2 --> NodeWorker1["Worker 1 (Node)"]
    PM2 --> NodeWorker2["Worker 2 (Node)"]
    NodeWorker1 & NodeWorker2 --> MongoDB[("MongoDB Atlas")]
```

### 39. Authentication `🏷️ Security Fundamentals`
- [ ] **Authentication vs Authorization:**
  - *Authentication (AuthN):* Who are you? (Identity verification).
  - *Authorization (AuthZ):* What permissions do you have? (Access rights).
- [ ] **Authentication Architectures:**
  - Stateful Authentication: Server-side sessions (session IDs in database/memory store + session cookie).
  - Stateless Authentication: JSON Web Tokens (self-contained cryptographic token).
- [ ] **Credentials Flow:** Secure transmission of credentials over HTTPS; never logging raw passwords.

### 40. JWT `🏷️ Token Auth`
- [ ] **Anatomy of a JWT:**
  - Header: Token type and signing algorithm (e.g. `{"alg": "HS256", "typ": "JWT"}`).
  - Payload: Claims / data (e.g. `userId`, `role`, `iat`, `exp`). Never store sensitive secrets here!
  - Signature: `HMACSHA256(base64UrlEncode(header) + "." + base64UrlEncode(payload), secret)`.
- [ ] **JWT Lifecycle:**
  - Generating tokens: `jwt.sign(payload, secretKey, { expiresIn: '1h' })`.
  - Verifying tokens in middleware: `jwt.verify(token, secretKey)`.
- [ ] **Auth Middleware Implementation:** Extracting token from `Authorization: Bearer <token>` header, attaching decoded user to `req.user`.

### 41. Cookies `🏷️ Browser Security`
- [ ] **How HTTP Cookies Work:** The server sets cookies via the `Set-Cookie` header; browser automatically attaches them to subsequent requests.
- [ ] **Crucial Security Cookie Flags:**
  - `httpOnly: true`: Inaccessible to client-side JavaScript (prevents XSS token theft).
  - `secure: true`: Sent only over encrypted HTTPS connections (set conditionally in production).
  - `sameSite: 'Strict' | 'Lax' | 'None'`: Defends against Cross-Site Request Forgery (CSRF).
- [ ] **Express Cookie Handling:** Using `cookie-parser` middleware to read `req.cookies`.

### 42. Server `🏷️ Process Management`
- [ ] **Production Node.js Server Management:**
  - The Event Loop under load: CPU-intensive operations vs I/O-intensive operations.
  - Handling unhandled rejections: `process.on('unhandledRejection', handler)`.
  - Handling uncaught exceptions: `process.on('uncaughtException', handler)`.
- [ ] **Graceful Shutdown Pattern:**
  - Listening for `SIGTERM` and `SIGINT`.
  - Closing HTTP server to stop accepting new requests, finishing active requests, closing MongoDB connection, exiting cleanly.

### 43. Hashing `🏷️ Cryptography`
- [ ] **Cryptographic Hash Functions:** One-way mathematical function; impossible to reverse back to plaintext.
- [ ] **Why MD5 and SHA256 are Broken for Passwords:** Fast computation allows high-speed brute force and rainbow table lookups.
- [ ] **Salting & Work Factors:** Adding cryptographically random salt per user to defeat rainbow tables.
- [ ] **Using `bcryptjs` / `bcrypt`:**
  - Hashing: `await bcrypt.hash(password, saltRounds)` (standard cost factor 10–12).
  - Verifying: `await bcrypt.compare(inputPassword, hashedPassword)`.

### 44. Encryption `🏷️ Cryptography`
- [ ] **Encryption vs Hashing:** Encryption is a two-way function designed for secure reversible communication using a secret key.
- [ ] **Symmetric Encryption (AES-256-GCM):** Single shared secret key for encryption and decryption; Initialization Vector (IV) randomness.
- [ ] **Asymmetric Encryption (RSA, ECC):** Public key for encryption, private key for decryption.
- [ ] **Node.js `crypto` Module:** Using `crypto.createCipheriv()` to encrypt sensitive fields in database (e.g., API keys, personally identifiable information).

### 45. Decryption `🏷️ Cryptography`
- [ ] **Reversing Encrypted Payloads:** Using `crypto.createDecipheriv()` with matching key, IV, and auth tag.
- [ ] **Error Handling in Decryption:** Catching corrupted ciphertext, invalid authentication tags, or wrong keys gracefully without crashing.
- [ ] **Key Management Hygiene:** Storing encryption master keys securely in `.env` / Cloud KMS; rotating keys without data loss.

### 46. Project(with Auth and Frontend) `🏷️ Milestone 03`
> [!TIP]
> **Deliverable: Authenticated Full-Stack Application**
- [ ] User registration with salted `bcrypt` password hashing.
- [ ] Login endpoint issuing signed JWTs into secure `HttpOnly` cookies.
- [ ] Protected backend routes (verifying token and user existence).
- [ ] Protected frontend views with redirect mechanisms for unauthenticated visitors.

### 47. Deployment with VPS `🏷️ Production VPS`
- [ ] **Provisioning & Setting Up Server:**
  - Provisioning Ubuntu VPS on Cloud Provider.
  - Installing Node.js via NVM (Node Version Manager).
  - Installing Git and cloning project repository into `/var/www/`.
  - Creating production `.env` securely on the server.
  - Installing production dependencies: `npm install --omit=dev`.

### 48. How pm2 and nginx work together `🏷️ Architecture`
- [ ] **PM2 (Process Manager 2):**
  - Keeps Node processes alive forever; restarts on uncaught crash.
  - Starting app: `pm2 start server.js --name "api-backend"`.
  - Cluster mode: `pm2 start server.js -i max` (utilizing all CPU cores).
  - Persistence across server reboots: `pm2 save && pm2 startup`.
  - Log inspection: `pm2 logs`, `pm2 status`, `pm2 monit`.
- [ ] **Nginx (Reverse Proxy):**
  - Terminating SSL certificates.
  - Forwarding incoming HTTP requests to internal PM2 port via `proxy_pass http://localhost:5000;`.
  - Gzip compression, request buffering, and static file acceleration.

### 49. Frontend and Backend Deployment with VPS `🏷️ Full-Stack VPS`
- [ ] Build frontend static bundle locally or on server: `npm run build`.
- [ ] Configure Nginx to serve static frontend files directly:
  ```nginx
  root /var/www/frontend/dist;
  index index.html;
  location / {
      try_files $uri $uri/ /index.html;
  }
  ```
- [ ] Proxy all API requests to the PM2 backend process:
  ```nginx
  location /api/ {
      proxy_pass http://127.0.0.1:5000;
      proxy_http_version 1.1;
      proxy_set_header Host $host;
      proxy_set_header X-Real-IP $remote_addr;
      proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
  }
  ```
- [ ] Test SPA route reloads and backend API responses over the custom domain with SSL.

### 50. Only Backend Deployment with Render `🏷️ PaaS Deployment`
- [ ] Deploy Express backend to Render Web Services connected to GitHub.
- [ ] Configure environment variables in Render dashboard (`MONGO_URI`, `JWT_SECRET`, `PORT`).
- [ ] Handle Render free-tier cold starts and configure health checks.

---

<a id="phase-05"></a>
# 🚀 Phase 05: Enterprise Backend Engineering, Optimization & Career Launch

```mermaid
flowchart TD
    Req["Incoming API Request"] --> RateLimit["1. Rate Limiting Check"]
    RateLimit --> BlacklistCheck["2. Token Blacklist Check (Redis)"]
    BlacklistCheck --> CacheCheck{"3. Redis Cache Hit?"}
    CacheCheck -- Yes --> CachedResp["Return Cached JSON (1ms)"]
    CacheCheck -- No --> MongoQuery["Query MongoDB Database"]
    MongoQuery --> SaveCache["Store in Redis with TTL"]
    SaveCache --> FreshResp["Return Fresh Data"]
```

### 51. Unknown Code Review `🏷️ Engineering Practices`
- [ ] **Codebase Onboarding Strategy:**
  - Reading `package.json` to identify dependencies and scripts.
  - Locating entry points (`server.js`, `index.js`, `app.js`).
  - Tracing route definitions -> middleware chain -> controller logic -> database models.
- [ ] **Auditing Code Quality:**
  - Spotting security flaws (SQL/NoSQL injection, missing auth checks, unhandled promise rejections).
  - Identifying code smells (god functions, deeply nested callbacks, tight coupling).
  - Documenting findings and creating a structured refactoring roadmap.

### 52. Blacklisting `🏷️ Token Revocation`
- [ ] **The Stateless JWT Revocation Dilemma:** Standard JWTs remain valid until their expiration timestamp even after user logout or password changes.
- [ ] **Token Blacklist Implementation:**
  - Storing revoked token signatures or `jti` (JWT ID) in Redis or MongoDB.
  - Setting TTL (Time-to-Live) on the blacklist entry equal to the remaining token lifetime.
  - Auth middleware checks if incoming token exists in blacklist before granting access.
- [ ] **Security Scenarios:** Immediate session revocation on password reset or account compromise.

### 53. Caching `🏷️ Performance`
- [ ] **Caching Fundamentals:** In-memory key-value lookups (sub-millisecond latency) vs disk-based database queries.
- [ ] **Redis for Application Caching:**
  - Connecting Redis client (`redis` / `ioredis`).
  - The Cache-Aside Pattern:
    1. Check if key exists in Redis cache (`redis.get(key)`).
    2. If cache hit: return cached data immediately.
    3. If cache miss: query MongoDB, store result in Redis with TTL (`redis.setex(key, 3600, JSON.stringify(data))`), return result.
- [ ] **Cache Invalidation:** Purging stale cache keys on data mutation (Create, Update, Delete).

### 54. Authorisation `🏷️ Access Control`
- [ ] **Role-Based Access Control (RBAC):** Defining user roles (`user`, `moderator`, `admin`, `superadmin`).
- [ ] **Authorization Middleware Factory:**
  ```javascript
  const restrictTo = (...roles) => {
    return (req, res, next) => {
      if (!roles.includes(req.user.role)) {
        return res.status(403).json({ message: "Forbidden: Insufficient permissions" });
      }
      next();
    };
  };
  ```
- [ ] **Resource Ownership Checks:** Ensuring users can only edit or delete their own data unless possessing admin privileges (`resource.user.toString() === req.user._id.toString()`).

### 55. Error Handling `🏷️ Production Hardening`
- [ ] **Centralized Error Handling Architecture:**
  - Creating a custom `AppError` class extending native `Error`:
    ```javascript
    class AppError extends Error {
      constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
        this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
        this.isOperational = true;
      }
    }
    ```
- [ ] **Global Error Handling Middleware:**
  ```javascript
  app.use((err, req, res, next) => {
    err.statusCode = err.statusCode || 500;
    res.status(err.statusCode).json({
      success: false,
      status: err.status,
      message: err.message,
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
  });
  ```
- [ ] **Operational Errors vs Programmer Bugs:** Graceful handling of database duplicate keys (code 11000), cast errors, and validation errors.

### 56. Validator `🏷️ Data Validation`
- [ ] **Request Payload Sanitization & Validation:** Never trusting client-side input.
- [ ] **Validation Libraries:** Using **Zod** or **Joi** or `express-validator`.
- [ ] **Schema Definition with Zod:**
  ```typescript
  const registerSchema = z.object({
    email: z.string().email(),
    password: z.string().min(8),
    username: z.string().min(3).max(20)
  });
  ```
- [ ] **Validation Middleware Pipeline:** Intercepting invalid requests before hitting controllers and returning formatted `400 Bad Request` or `422 Unprocessable Entity` details.

### 57. Apply for internships `🏷️ Career Acceleration`
- [ ] **Developer Resume Construction:** Highlighting production projects, tech stack badges, and live deployed URLs (VPS/Render).
- [ ] **GitHub Profile Optimization:** Pinned repositories with detailed READMEs, architecture diagrams, and clean commit history.
- [ ] **Outreach & Application Strategy:** Cold emailing engineering leads and connecting with tech founders on LinkedIn with personalized demos.
- [ ] **Interview Preparation:** Reviewing core JS concepts (event loop, closures, promises) and backend design fundamentals (REST, DB indexes).

### 58. Email Verification(OAuth2) `🏷️ Transactional Email`
- [ ] **Transactional Email Setup:** Using `nodemailer` with Google OAuth2 credentials or transactional email APIs (Resend, SendGrid).
- [ ] **Verification Token Flow:**
  - Generating cryptographically secure random token (`crypto.randomBytes(32).toString('hex')`).
  - Hashing token and saving to user document with 10-minute expiry (`emailVerificationToken`, `emailVerificationExpires`).
  - Sending verification link: `https://domain.com/verify-email?token=<unhashedToken>`.
- [ ] **Verification Endpoint:** Verifying token match and expiry, updating `isVerified: true`, invalidating token fields.

### 59. Project (With Above) `🏷️ Milestone 04`
> [!TIP]
> **Deliverable: Production-Grade Hardened Backend Application**
- [ ] Complete JWT auth with Redis token blacklisting upon logout.
- [ ] Account email verification pipeline with time-sensitive signed tokens.
- [ ] RBAC authorization checks and resource ownership protection.
- [ ] Zod schema validation middleware across all input endpoints.
- [ ] Centralized operational error logging and Redis cache-aside implementation.

### 60. Deployment with VPS `🏷️ Production Redis VPS`
- [ ] Installing and securing Redis server on Ubuntu: `apt install redis-server`.
- [ ] Updating `.env` with production Redis host, port, and password.
- [ ] Setting up PM2 ecosystem config (`ecosystem.config.js`) with memory restart limits.
- [ ] Verifying email dispatch and Redis cache invalidation in production.

### 61. How to deploy multiple projects in a single VPS `🏷️ Multi-Tenant VPS`
- [ ] Running multiple PM2 apps on isolated internal ports (e.g. `:3000`, `:4000`, `:5000`).
- [ ] Setting up separate Nginx server blocks in `/etc/nginx/sites-available/` mapped to distinct domains.
- [ ] Managing multi-domain SSL certificates with `certbot --nginx -d app1.com -d app2.com`.
- [ ] Monitoring CPU and RAM using `htop` to prevent resource exhaustion.

---

<a id="phase-06"></a>
# 🔄 Phase 06: Advanced State Management — Redux & Redux Toolkit

```mermaid
flowchart LR
    UI["React Component"] -->|"dispatch(action)"| Store["Redux Store"]
    Store --> Reducer["Root Reducer / Slices"]
    Reducer --> NewState["Updated State Tree"]
    NewState -->|"useSelector"| UI
    UI -->|"dispatch(asyncThunk)"| API["Backend Express REST API"]
    API -->|"Response"| Store
```

### 62. Redux `🏷️ State Architecture`
- [ ] **The Need for Global State Management:** Prop drilling challenges, state synchronization across deeply nested component trees.
- [ ] **Redux Core Principles:**
  1. Single Source of Truth (The Store holds the entire application state tree).
  2. State is Read-Only (State can only be mutated by dispatching Actions).
  3. Changes are Made with Pure Reducer Functions (`(previousState, action) => newState`).
- [ ] **The Unidirectional Data Flow:** UI Dispatches Action -> Reducer Computes New State -> Store Updates -> UI Re-renders.

### 63. Redux Toolkit `🏷️ Modern Redux`
- [ ] **Why Redux Toolkit is the Modern Standard:** Eliminates Redux boilerplate, standardizes store configuration, integrates Immer.
- [ ] **`configureStore`:** Creating the central store with preconfigured middlewares (thunk, serializable check).
- [ ] **`createSlice`:**
  - Defining slice name, initial state, and reducer functions.
  - Mutating state syntax enabled by Immer under the hood (e.g., `state.count += 1`).
  - Auto-generated action creators (`slice.actions`).
- [ ] **`createAsyncThunk`:** Handling asynchronous lifecycles (`pending`, `fulfilled`, `rejected`) for backend API requests.
- [ ] **RTK Query Introduction:** Declarative data fetching, caching, polling, and cache revalidation.

### 64. Redux with Extensions `🏷️ Debugging`
- [ ] **Redux DevTools Extension Setup:** Inspecting action logs, payload data, and state tree diffs.
- [ ] **Time-Travel Debugging:** Stepping backwards and forwards through dispatched actions.
- [ ] **Middleware Logging:** Using `redux-logger` in development mode for detailed console action tracking.

### 65. Redux with React `🏷️ React-Redux`
- [ ] **React-Redux Bindings:** Wrapping the root application with `<Provider store={store}>`.
- [ ] **The `useSelector` Hook:** Selecting specific slices of state with selector functions.
- [ ] **The `useDispatch` Hook:** Dispatching actions from components.
- [ ] **Performance Optimization:** Avoiding unnecessary re-renders using shallow comparisons and memoized selectors (`createSelector` via Reselect).

### 66. Full Stack Project with Redux `🏷️ Milestone 05`
> [!TIP]
> **Deliverable: Full-Stack React + Redux Toolkit + Express Application**
- [ ] Manage global state for authentication, product catalog, cart items, and UI alerts.
- [ ] Synchronize client state with Express backend REST endpoints using `createAsyncThunk`.
- [ ] Persist shopping cart items in `localStorage` with automatic hydration on startup.

### 67. Deployment with VPS `🏷️ Frontend VPS`
- [ ] Building production bundle (`npm run build`) and serving via Nginx.
- [ ] Configuring Nginx caching headers for static chunks.
- [ ] Testing client state persistence and multi-tab synchronization in live production.

### 68. Github Mastering `🏷️ Advanced Git`
- [ ] **Advanced Git Operations:**
  - Interactive Rebase: `git rebase -i HEAD~N` (squashing commits, editing messages, cleaning history).
  - Cherry-picking: `git cherry-pick <commit-hash>` to bring specific fixes into a branch.
  - Stashing workflows: `git stash`, `git stash pop`, `git stash list`.
- [ ] **GitHub Actions CI/CD Pipeline:**
  - Creating `.github/workflows/deploy.yml`.
  - Triggering automated linting and tests on Pull Requests.
  - Automated deployment to VPS via SSH action upon merging into `main`.
- [ ] **Repository Governance:** Branch protection rules (requiring PR reviews and passing CI checks before merging).

---

<a id="phase-07"></a>
# ⚡ Phase 07: Real-Time Event-Driven Systems — Socket.IO

```mermaid
flowchart TD
    Client1["Client 1 (Web)"] <-->|"WebSocket"| Node1["Node.js Server 1"]
    Client2["Client 2 (Web)"] <-->|"WebSocket"| Node2["Node.js Server 2"]
    Node1 <-->|"Publish Event"| RedisPubSub[("Redis Adapter (Pub/Sub)")]
    Node2 <-->|"Subscribe Event"| RedisPubSub
    RedisPubSub -->|"Broadcast to Room"| Client2
```

### 69. Socket.IO `🏷️ Real-Time Architecture`
- [ ] **HTTP vs WebSockets Protocol:**
  - HTTP Polling / Long-Polling limitations (high latency, header overhead).
  - WebSockets (`ws://`, `wss://`): Full-duplex, persistent single-TCP connection.
- [ ] **Socket.IO Framework Architecture:** Engine.IO transport fallback (HTTP long-polling fallback to WebSocket), automatic reconnection, packet serialization.
- [ ] **Server & Client Setup:** Initializing `socket.io` server on Node HTTP server and connecting client instance.

### 70. Socket Events `🏷️ Event Core`
#### 71. Connection + Disconnection
- [ ] `io.on('connection', (socket) => { ... })`: Detecting when a new client connects.
- [ ] Accessing unique socket identifiers: `socket.id`.
- [ ] `socket.on('disconnect', () => { ... })`: Cleaning up active user sessions and updating online status.

#### 72. socket.on + socket.emit
- [ ] Emitting and listening to custom events with JSON payloads:
  ```javascript
  // Client emits
  socket.emit('chat_message', { text: 'Hello', time: Date.now() });
  // Server listens
  socket.on('chat_message', (data) => { ... });
  ```

#### 73. io.emit
- [ ] Emitting messages to **all** connected sockets across the entire server (`io.emit('announcement', msg)`).

#### 74. socket.broadcast.emit
- [ ] Emitting messages to all connected sockets **except** the sending socket (`socket.broadcast.emit('user_typing', { userId })`).

### 75. Ack + Rooms + privateMessage `🏷️ Channels & Routing`
#### 76. Acknowledgement
- [ ] Request-Response pattern over WebSockets with callback functions:
  ```javascript
  socket.emit('send_msg', payload, (response) => {
    console.log('Server confirmed:', response.status);
  });
  ```

#### 77. Rooms
- [ ] Server-only room abstraction for grouping sockets into logical channels.

#### 78. join + leave + room events
- [ ] Joining a room: `socket.join('room_id')`.
- [ ] Leaving a room: `socket.leave('room_id')`.
- [ ] Managing room membership dynamically.

#### 79. io.to(room).emit
- [ ] Emitting to **all** sockets inside a specific room, including the sender: `io.to('general').emit('msg', data)`.

#### 80. socket.to(room).emit
- [ ] Emitting to all sockets inside a specific room **excluding** the sender: `socket.to('general').emit('msg', data)`.

#### 81. Private Message
- [ ] Implementing direct 1-on-1 private messaging via dedicated room hashes (`[userA, userB].sort().join('-')`).

### 82. Namespaces + Namespace Events `🏷️ Namespaces`
#### 83. Chat Events
- [ ] Isolating chat logic into `/chat` namespace: `const chatIo = io.of('/chat')`.

#### 84. Admin Events
- [ ] Isolating administrative metrics and moderation into `/admin` namespace.

### 85. Middleware `🏷️ Socket Middlewares`
#### 86. Socket Middleware
- [ ] Intercepting connection handshakes for rate limiting or logging: `io.use((socket, next) => next())`.

#### 87. Authorization Middleware
- [ ] Authenticating WebSocket connections using JWT passed in `auth`:
  ```javascript
  io.use((socket, next) => {
    const token = socket.handshake.auth.token;
    try {
      socket.user = jwt.verify(token, process.env.JWT_SECRET);
      next();
    } catch {
      next(new Error("Unauthorized"));
    }
  });
  ```

### 88. Adapters `🏷️ Multi-Node Scaling`
#### 89. Redis Adapter
- [ ] Scaling Socket.IO across multiple cluster processes using `@socket.io/redis-adapter` and Redis Pub/Sub.

### 90. Client Socket Instance `🏷️ Frontend React`
- [ ] Initializing socket instance in React Context with token authentication.
- [ ] Managing cleanup on component unmount (`socket.disconnect()`).

### 91. Client Events + Client Middleware `🏷️ Error Handling`
- [ ] Handling `connect_error` events and implementing exponential backoff reconnection policies.

### 92. Chat Architecture(Optional) `🏷️ System Design`
- [ ] Full system design: Message schemas, read receipts, offline notifications, and S3 media storage.

### 93. Project with Socket.IO `🏷️ Milestone 06`
> [!TIP]
> **Deliverable: Production Real-Time Collaborative Team Chat**
- [ ] Multi-room support with authenticated user connections.
- [ ] Direct 1-on-1 private messaging + public channels.
- [ ] Typing indicators, active user lists, and message history loading from MongoDB.

### 94. Deployment with VPS `🏷️ WebSocket VPS`
- [ ] Configure Nginx reverse proxy headers for WebSocket upgrade (`Upgrade $http_upgrade`, `Connection "upgrade"`).
- [ ] Configure PM2 cluster mode with sticky sessions using `ip_hash` in Nginx upstream.

---

<a id="phase-08"></a>
# 🧠 Phase 08: Modern AI Engineering — GenAI, LLMs, LangChain & RAG

```mermaid
flowchart LR
    subgraph Ingestion["Document Ingestion"]
        Docs["PDF / Text / Code"] --> Split["Text Splitter (Chunks)"]
        Split --> Embed["Embedding Model"]
        Embed --> VectorDB[("Vector DB (Pinecone / Chroma)")]
    end
    subgraph Retrieval["RAG Execution"]
        UserQ["User Query"] --> QEmbed["Query Embedding"]
        QEmbed --> SimSearch["Cosine Similarity Search"]
        VectorDB --> SimSearch
        SimSearch --> Context["Top Relevant Chunks"]
        Context & UserQ --> LLM["LLM (Gemini / Claude)"]
        LLM --> Stream["Streaming Markdown UI"]
    end
```

### 95. GenAI `🏷️ Artificial Intelligence`
- [ ] Generative vs Discriminative AI models.
- [ ] Core modalities: Text, Code, Vision, Multimodal.
- [ ] Sampling parameters: Temperature, Top-P, Top-K, Token windows.

### 96. LLMs `🏷️ Large Language Models`
- [ ] Transformer architecture core concepts (Self-Attention, Embeddings).
- [ ] Prompt Engineering: Zero-shot, Few-shot, Chain-of-Thought (CoT).
- [ ] Guardrails and minimizing hallucinations.

### 97. Introduction to GenAI `🏷️ API Integration`
- [ ] Managing API keys securely (Google Gemini API, OpenAI).
- [ ] Consuming LLM endpoints via official SDKs (`@google/genai`).

### 98. Langchain `🏷️ AI Framework`
- [ ] Core abstractions: Models, PromptTemplates, OutputParsers.
- [ ] LangChain Expression Language (LCEL): `chain = prompt.pipe(model).pipe(parser)`.

### 99. Langchain with GenAI `🏷️ Structured Chains`
- [ ] Prompt templates with dynamic variable interpolation.
- [ ] Output parsing with Zod schemas for deterministic JSON generation.

### 100. Langchain with React `🏷️ Streaming UI`
- [ ] Streaming tokens in real time via Server-Sent Events (SSE) / ReadableStream.
- [ ] Building ChatGPT-style typewriter user interfaces.

### 101. Project with Langchain and GenAI `🏷️ Milestone 07`
> [!TIP]
> **Deliverable: AI Code Reviewer & Explainer Application**
- [ ] Submits code snippets to LangChain backend.
- [ ] Streams line-by-line syntax, bug, and security analysis with markdown formatting.

### 102. Deployment with VPS `🏷️ AI Deployment`
- [ ] Disabling Nginx proxy buffering (`proxy_buffering off;`) for seamless token streaming.
- [ ] Extending timeouts for long-running LLM inferences (`proxy_read_timeout 300s;`).

### 103. Email Verification `🏷️ Hardening`
- [ ] Reviewing email delivery metrics and responsive HTML email designs.

### 104. Email Verification with GenAI(OAuth2) `🏷️ Smart Onboarding`
- [ ] Generating personalized onboarding emails tailored to user interests captured at sign-up.

### 105. Tools in GenAI `🏷️ Function Calling`
- [ ] Tool Calling / Function Calling concept: Giving LLMs hands to interact with systems.
- [ ] Declaring tool definitions using JSON schemas.
- [ ] Autonomous execution loop: Model selects tool -> Server executes -> Result fed back to model.

### 106. Project with GenAI Tools(ChatBot) `🏷️ Milestone 08`
> [!TIP]
> **Deliverable: Autonomous Tool-Augmented AI Chatbot**
- [ ] Custom tools for database lookups, live calculations, and weather/news API calls.

### 107. Chat Integration with GenAI `🏷️ Memory Management`
- [ ] Multi-turn conversation history management.
- [ ] Context window budgeting: message sliding windows and summarization.

### 108. Ai message formatting `🏷️ UI Rendering`
- [ ] Rendering Markdown, syntax-highlighted code blocks, and LaTeX math.
- [ ] XSS sanitization of AI outputs using `DOMPurify`.

### 109. Integrate `🏷️ Unified System`
- [ ] Integrating AI chatbot, database models, and real-time Socket.IO events into a single product.

### 110. RAG `🏷️ Retrieval-Augmented Generation`
- [ ] Vector Embeddings: Converting text into high-dimensional vectors.
- [ ] Vector Databases: Pinecone, ChromaDB, PGVector, Qdrant.
- [ ] Building the complete ingestion, chunking, indexing, and retrieval pipeline.

### 111. How to convert a normal project to advanced project/Production Ready Product `🏷️ Production Audit`
- [ ] Resilience: Fallback LLM providers, circuit breakers, structured logging (Pino/Winston).

### 112. Deployment with VPS `🏷️ RAG on VPS`
- [ ] Deploying RAG backend service on VPS with persistent vector database connectivity.

### 113. Execution & Pitfalls of Deployment `🏷️ Incident Response`
- [ ] Mitigating Node OOM crashes, vector search timeouts, and unhandled promise rejections.

### 114. Development Approach for Production Ready Product `🏷️ Engineering Standards`
- [ ] Test-Driven Development (TDD) and OpenAPI/Swagger documentation.

---

<a id="phase-09"></a>
# 💎 Phase 09: Type Safety, LangGraph & Production E-Commerce

```mermaid
stateDiagram-v2
    [*] --> Planner
    Planner --> Researcher
    Researcher --> Writer
    Writer --> Reviewer
    Reviewer --> Researcher: Missing Facts
    Reviewer --> Writer: Style Revisions
    Reviewer --> [*]: Publish Document
```

### 115. Typescript `🏷️ Static Typing`
- [ ] TypeScript compiler (`tsc`), `tsconfig.json` strict settings.
- [ ] Primitive types, interfaces, type aliases, unions, and intersections.
- [ ] Generics (`<T>`), type narrowing, and custom type guards.

### 116. Small Project with Typescript `🏷️ Milestone 09`
> [!TIP]
> **Deliverable: Fully Type-Safe Express REST API**
- [ ] Strictly typed Express request handlers, Mongoose models, and API responses.

### 117. Deployment with VPS `🏷️ TypeScript VPS`
- [ ] Compiling TS to JS (`npm run build`) and executing `dist/server.js` with PM2.

### 118. Langgraph `🏷️ Agent Graphs`
- [ ] Cyclical agent workflows vs linear chains.
- [ ] `StateGraph`, Nodes, Edges, Conditional branching, and Human-in-the-loop checkpoints.

### 119. Project with Langraph `🏷️ Milestone 10`
> [!TIP]
> **Deliverable: Multi-Agent Research & Fact-Checking System**
- [ ] Coordinated Planner, Researcher, Writer, and Reviewer agent nodes.

### 120. Deployment with VPS `🏷️ LangGraph VPS`
- [ ] Deploying LangGraph agent service to production VPS.

### 121. Work On Open Source Projects and Unknown Code `🏷️ Open Source`
- [ ] Finding `good-first-issue` bugs, branching, writing unit tests, and submitting clean PRs.

### 122. Google OAuth `🏷️ Social Auth`
- [ ] OAuth 2.0 Authorization Code flow with Google Cloud Console credentials.
- [ ] Account linking with existing MongoDB user documents.

### 123. ECommerce Project with Google OAuth and Payment Integration Production Ready `🏷️ Milestone 11`
> [!TIP]
> **Deliverable: Production E-Commerce Platform**
- [ ] Google OAuth + JWT credentials.
- [ ] Product catalog, cart, and Stripe / Razorpay payment gateway integration.
- [ ] Secure payment webhook listeners with signature verification and invoice emails.

### 124. Deployment with VPS `🏷️ E-Commerce VPS`
- [ ] Deploying live e-commerce application with HTTPS webhook listeners on VPS.

### 125. HelmetJS `🏷️ HTTP Security Headers`
- [ ] Securing Express headers: CSP, HSTS, X-Frame-Options, X-Content-Type-Options.

---

<a id="phase-10"></a>
# 🐳 Phase 10: Containerization, Cloud Infrastructure & Microservices

```mermaid
flowchart TD
    subgraph MultiContainer["Docker Compose / AWS Cluster"]
        Frontend["Frontend Container (Nginx)"]
        Backend["API Gateway / Node Container"]
        DB[("MongoDB Container")]
        Redis[("Redis Container")]
    end
    Public["Public Traffic"] -->|"Port 80/443"| Frontend
    Frontend -->|"Reverse Proxy /api"| Backend
    Backend --> DB
    Backend --> Redis
```

### 126. Docker `🏷️ Containerization`
- [ ] Virtual Machines vs Containers; Docker Daemon and Docker Hub.
- [ ] Docker CLI: `docker build`, `docker run`, `docker ps`, `docker logs`, `docker exec`.
- [ ] Dockerfile directives: `FROM`, `WORKDIR`, `COPY`, `RUN`, `CMD`, `EXPOSE`.

### 127. Docker with NodeJS `🏷️ Node Containers`
- [ ] Layer caching, Alpine base images, multi-stage builds, and `.dockerignore`.

### 128. Docker with React `🏷️ React Containers`
- [ ] Multi-stage build: Node build stage -> Lightweight Nginx Alpine serving static `dist/`.

### 129. Docker Compose `🏷️ Multi-Container`
- [ ] Declarative multi-container configurations using `docker-compose.yml`.
- [ ] Services, ports, networks, named volumes, and restart policies.

### 130. Docker with Full Stack Project `🏷️ Milestone 12`
> [!TIP]
> **Deliverable: Complete Containerized Full-Stack Application**
- [ ] Frontend + Express Backend + MongoDB + Redis orchestrated in a single `docker-compose.yml`.

### 131. Development with Docker `🏷️ Dev Containers`
- [ ] Local hot-reloading using bind mounts without image rebuilding.

### 132. Docker Production Deployment `🏷️ Registry & VPS`
- [ ] Pushing version-tagged images to Docker Hub and running them in production VPS.

### 133. Collaborate with Other Developers `🏷️ Team Workflows`
- [ ] Trunk-based development, Semantic Versioning (`v1.2.0`), and Agile sprint hygiene.

### 134. AWS `🏷️ Cloud Architecture`
- [ ] Cloud computing fundamentals (IaaS, PaaS), AWS Regions and Availability Zones.
- [ ] Securing root account with MFA; creating least-privilege IAM users and policies.

### 135. Different Services in AWS `🏷️ AWS Services`
- [ ] **Compute:** EC2, Lambda.
- [ ] **Storage:** S3 (Simple Storage Service).
- [ ] **Database:** RDS (PostgreSQL/MySQL), DynamoDB.
- [ ] **Networking:** VPC, Route 53, CloudFront CDN.

### 136. How to use AWS Services `🏷️ AWS SDK`
- [ ] AWS Console navigation, AWS CLI configuration (`aws configure`), and Node SDK S3 uploads.

### 137. How it works `🏷️ VPC & Networking`
- [ ] VPC architecture: Public vs Private Subnets, Internet Gateways, NAT Gateways, Security Groups.

### 138. Deployment with AWS `🏷️ AWS Deployment`
- [ ] Hosting static frontend on AWS S3 + CloudFront CDN with SSL.
- [ ] Running backend services on EC2 with S3 presigned URLs for user media.

### 139. Microservices `🏷️ Distributed Systems`
- [ ] Monolith vs Microservices trade-offs; Domain-Driven Design (DDD) bounded contexts.
- [ ] Inter-service communication: REST/gRPC vs Message Brokers (RabbitMQ / Kafka).

### 140. Microservices with NodeJS `🏷️ Service Decoupling`
- [ ] Decoupling backend into `auth-service`, `product-service`, and `order-service`.
- [ ] Building a centralized API Gateway.

### 141. Microservices with React `🏷️ Micro-Frontends`
- [ ] Consuming microservices through an API Gateway; Module Federation overview.

### 142. Microservices with Docker `🏷️ Docker Microservices`
- [ ] Containerizing each microservice independently and orchestrating via Docker Compose.

### 143. Microservices with AWS `🏷️ Cloud Containers`
- [ ] Running containerized services on AWS ECS with AWS Fargate; AWS SQS queues.

### 144. Microservices Architecture `🏷️ Resilience Patterns`
- [ ] Circuit Breaker pattern, Saga pattern (Distributed Transactions), and Distributed Tracing.

### 145. Kuber `🏷️ Orchestration Intro`
- [ ] Limitations of Docker Compose in multi-node clusters; Kubernetes core vision.

### 146. Kubernetes `🏷️ Kubernetes (K8s)`
- [ ] Architecture: Control Plane (API Server, etcd) vs Worker Nodes (Kubelet, containerd).
- [ ] Objects: Pods, Deployments, Services (ClusterIP, NodePort, LoadBalancer), ConfigMaps, Secrets, Ingress.
- [ ] `kubectl apply -f manifest.yaml`, `kubectl get pods`, `kubectl logs`.

### 147. Project `🏷️ Milestone 13`
> [!TIP]
> **Deliverable: Containerized Microservices Deployment**
- [ ] Microservices cluster running with API Gateway, service discovery, and persistent storage.

---

<a id="phase-11"></a>
# 🔮 Phase 11: Advanced Sandboxing, AI Agents, Testing & Modern Full-Stack

```mermaid
flowchart TD
    UserCode["Untrusted User Code"] --> Jails["Sandbox Environment (Wasm / Firecracker / gVisor)"]
    Jails --> Limits["Enforce Strict CPU / RAM / Timeout Limits"]
    Limits --> Output["Return Sanitized Execution Result"]
```

### 148. Sandbox `🏷️ Code Isolation`
- [ ] Securely executing untrusted user code (LeetCode-style online judge).
- [ ] Linux cgroups, namespaces, Firecracker microVMs, and WebAssembly (Wasm) runtimes.

### 149. AI Agents `🏷️ Autonomous Systems`
- [ ] Perception -> Reasoning -> Action -> Reflection loop.
- [ ] Multi-agent collaboration: Hierarchical manager-worker patterns and agent handoffs.

### 150. Redis.RateLimting.Jest `🏷️ Testing & Protection`
- [ ] Redis sliding-window rate limiting to prevent API abuse (`rate-limiter-flexible`).
- [ ] Unit and Integration testing using **Jest** and **Supertest** with code coverage reports.

### 151. Access and Refresh Tokens `🏷️ Dual-Token Auth`
- [ ] Short-lived Access Token (15 mins) + Long-lived Refresh Token (7 days) in `HttpOnly` cookie.
- [ ] Silent refresh flow via Axios interceptors and token rotation with reuse detection.

### 152. NextJS `🏷️ Meta-Framework`
- [ ] App Router architecture: Server Components (RSC) vs Client Components (`'use client'`).
- [ ] Rendering modes: SSR, SSG, ISR, and Server Actions.

### 153. NextJS Project with TypeScript `🏷️ Milestone 14`
> [!TIP]
> **Deliverable: Production Next.js 15 Full-Stack Application**
- [ ] Strictly typed with Tailwind CSS, Server Actions, dynamic SEO metadata, and optimized fonts/images.

### 154. NextJS Deployment with VPS `🏷️ Next.js VPS`
- [ ] Next.js `output: 'standalone'` build, PM2 cluster execution, and Nginx reverse proxy caching.

### 155. MCP Servers `🏷️ Model Context Protocol`
- [ ] Anthropic Model Context Protocol (MCP) architecture: Host, Client, Server.
- [ ] Building custom MCP servers in Node/TypeScript using `@modelcontextprotocol/sdk`.

### 156. PWA `🏷️ Progressive Web Apps`
- [ ] Web App Manifest, Service Worker lifecycle (cache-first, network-first, stale-while-revalidate).
- [ ] Offline operation and achieving a 100% Google Lighthouse score.

### 157. Solidity `🏷️ Web3 & Smart Contracts`
- [ ] Ethereum Virtual Machine (EVM), gas optimization, smart contract syntax.
- [ ] Testing and deploying contracts using Hardhat / Foundry to Sepolia testnet.
- [ ] Interacting with smart contracts from web frontend using `ethers.js` / `viem` / `wagmi`.

---

<a id="capstone-projects"></a>
## 🏆 Master Capstone Portfolio Matrix

| Project # | Project Focus | Key Technologies | Core Deliverable |
| :---: | :--- | :--- | :--- |
| **01** | **Interactive Vanilla Client** | JS Core, DOM, LocalStorage | Dynamic task board / expense calculator |
| **02** | **RESTful Service Architecture** | Node.js, Express, MongoDB, Postman | CRUD API with schemas & tests |
| **03** | **Hardened Production Auth** | JWT, HttpOnly Cookies, Bcrypt | Multi-role user system with protected views |
| **04** | **Enterprise Hardened Backend** | Redis Caching, Blacklist, Zod, RBAC | High-performance, validated API with rate limits |
| **05** | **Scalable Global State App** | React, Redux Toolkit, Express | E-commerce state store with local persistence |
| **06** | **Real-Time Collaboration** | Socket.IO, Rooms, Redis Adapter | Live multi-room team chat & private messages |
| **07** | **Streaming AI Code Assistant** | LangChain, Gemini API, React SSE | Typewriter-style code auditor & explainer |
| **08** | **Autonomous Tool Chatbot** | Function Calling, Tool Schemas | AI chatbot querying databases & live APIs |
| **09** | **End-to-End Type-Safe API** | TypeScript, Express, Mongoose | Shared type contracts & strict compile-time checks |
| **10** | **Multi-Agent Research Graph** | LangGraph, Multi-Actor Nodes | Autonomous planner, writer & critic pipeline |
| **11** | **Production E-Commerce Platform** | Google OAuth, Stripe Webhooks, VPS | Complete storefront with automated billing |
| **12** | **Containerized Full-Stack Stack** | Docker, Docker Compose, Nginx | Multi-service stack running in unified network |
| **13** | **Microservices Deployment** | Node, Docker, API Gateway, AWS | Decoupled microservices cluster |
| **14** | **Production Next.js 15 Platform** | Next.js 15, TypeScript, Tailwind | Modern web app with Server Actions & SEO |
| **15** | **Model Context Protocol Server** | MCP SDK, TypeScript, Stdio/SSE | Custom MCP tool server for AI assistants |
| **16** | **Decentralized Web3 App** | Solidity, Hardhat, Ethers.js | Deployed smart contract with frontend wallet sync |

---

<div align="center">

*Curated with precision for **Srijan** by **Ramiz** • Maintained in `Teaching-Srijan`*

</div>
