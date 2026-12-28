(() => {
  const translations = {
    es: {
      "a11y.skipToContent": "Saltar al contenido principal",
      "nav.projects": "Proyectos Java",
      "nav.architecture": "Arquitectura",
      "nav.stack": "Stack Técnico",
      "nav.ecosystem": "Más Repositorios",
      "nav.contact": "Contacto",

      "hero.badge": "Backend Developer · Colombia · Disponible para roles Java",
      "hero.subtitle": "Ingeniero Backend Java & Sistemas Distribuidos",
      "hero.description":
        "Desarrollo microservicios y APIs resilientes en <strong>Java 17/21</strong> y <strong>Spring Boot 3</strong>, aplicando <strong>Arquitectura Hexagonal</strong>, <strong>DDD</strong>, consistencia transaccional (Transactional Outbox, bloqueos pesimistas), caché con <strong>Redis</strong>, persistencia en <strong>PostgreSQL</strong> y observabilidad en producción.",
      "hero.ctaProjects": "Explorar Proyectos Java",
      "hero.ctaArch": "Ver Arquitectura & Código",
      "hero.m1": "Records, Streams, Concurrencia",
      "hero.m2": "JPA, Security JWT, Actuator",
      "hero.m3": "Ports & Adapters, Outbox, CQRS",

      "projects.eyebrow": "Repositorios en GitHub · Backend Java",
      "projects.title": "Proyectos Java & Arquitectura Enterprise",
      "projects.subtitle":
        "Proyectos reales publicados en GitHub con código limpio, migraciones Flyway, tests automatizados y Docker.",
      "common.viewRepo": "Ver repositorio",

      "p1.summary":
        "Microservicio de referencia con <strong>Arquitectura Hexagonal (Ports &amp; Adapters)</strong>, <strong>Domain-Driven Design (DDD)</strong>, <strong>CQRS</strong> y <strong>Transactional Outbox</strong> para garantizar publicación confiable de eventos sin inconsistencias dual-write.",
      "p1.h1Title": "Dominio 100% Desacoplado",
      "p1.h1Desc":
        "El paquete <code>domain</code> (<code>Order</code>, <code>OrderItem</code>, <code>Money</code>, <code>OrderCreatedEvent</code>) usa Java 21 puro sin dependencias ni anotaciones de Spring o JPA.",
      "p1.h2Title": "Transactional Outbox & CQRS",
      "p1.h2Desc":
        "Separación explícita de puertos <code>CreateOrderUseCase</code> y <code>GetOrderQuery</code>. <code>OutboxPublisherScheduler</code> procesa eventos <code>PENDING</code> con replay DLQ y bloqueo optimista <code>@Version</code>.",
      "p1.h3Title": "Observabilidad, Docs & Testing",
      "p1.h3Desc":
        "SpringDoc OpenAPI 3 (Swagger UI), Actuator + Micrometer Prometheus, migraciones Flyway (<code>V1__init_schema.sql</code>), JUnit 5 y Testcontainers (PostgreSQL).",

      "p2.summary":
        "Sistema distribuido de gestión de pedidos e inventario e-commerce en Spring Boot 3, diseñado para evitar sobreventa bajo concurrencia y acelerar lecturas del catálogo con Redis y seguridad JWT stateless.",
      "p2.f1":
        "<strong>Concurrencia Segura:</strong> Bloqueos pesimistas de escritura (<code>findAllByIdWithLock</code> / <code>findByIdWithLock</code>) en órdenes y cancelaciones concurrentes sobre PostgreSQL 16.",
      "p2.f2":
        "<strong>Caché Cache-Aside con Redis:</strong> Catálogo de productos cacheado con Lettuce y TTL de 10 min, con invalidación automática en mutaciones.",
      "p2.f3":
        "<strong>Seguridad Stateless JWT:</strong> Spring Security + JJWT (<code>JwtAuthenticationFilter</code>, <code>JwtTokenProvider</code>) y manejo global en <code>GlobalExceptionHandler</code>.",
      "p2.f4":
        "<strong>Procesamiento Asíncrono &amp; Tests:</strong> Pool <code>@Async</code> (<code>orderTaskExecutor</code>) para notificaciones y tests con JUnit 5, Mockito y MockMvc.",

      "p3.summary":
        "Topología distribuida de procesamiento de flujos en tiempo real sobre la JVM usando Apache Storm, implementando un pipeline paralelo de Spouts y Bolts con estrategias de agrupación <code>shuffleGrouping</code> y <code>fieldsGrouping</code>.",
      "p3.f1":
        "<strong>Pipeline Paralelo:</strong> <code>SendPhrasesSpout</code> (10) &rarr; <code>PhraseToWordsBolt</code> (15) &rarr; <code>ToLowerCaseBolt</code> (40) &rarr; <code>FilterWordsBolt</code> (20) &rarr; <code>WordCountBolt</code> (10).",
      "p3.f2":
        "<strong>Particionamiento de Flujos:</strong> Uso de <code>fieldsGrouping</code> por clave de palabra para agregación determinística concurrente sin estado compartido.",

      "arch.eyebrow": "Decisiones de Ingeniería",
      "arch.title": "Arquitectura & Patrones Aplicados en Java",
      "arch.subtitle":
        "Cómo estructuro servicios Spring Boot mantenibles, testables y preparados para concurrencia real.",
      "arch.tab1": "1. Arquitectura Hexagonal",
      "arch.tab2": "2. Transactional Outbox",
      "arch.tab3": "3. Locks & Redis Cache-Aside",

      "arch.h1Title": "¿Por qué Hexagonal en Spring Boot?",
      "arch.h1Desc":
        "Acoplar las reglas de negocio con anotaciones <code>@Entity</code> o repositorios JPA dificulta las pruebas unitarias y encarece los cambios de infraestructura.",
      "arch.h1L1":
        "El núcleo de dominio (<code>Order</code>, <code>Money</code>) valida invariantes con JUnit puro en milisegundos.",
      "arch.h1L2":
        "Los puertos de entrada (<code>CreateOrderUseCase</code>, <code>GetOrderQuery</code>) aplican CQRS desde la interfaz.",
      "arch.h1L3":
        "Los adaptadores de salida implementan interfaces SPI, facilitando mocks y cambio de proveedores.",

      "arch.oStep1": "El controlador valida el DTO y delega al caso de uso.",
      "arch.oStep2":
        "Guarda el agregado <code>orders</code> y el evento en <code>outbox_events (PENDING)</code> en la misma transacción.",
      "arch.oStep3":
        "Poller asíncrono lee lotes pendientes cada 5s, despacha al broker y marca <code>PROCESSED</code>.",
      "arch.oTitle": "Eliminando el problema Dual-Write",
      "arch.oDesc":
        "Publicar a Kafka/RabbitMQ directamente dentro de un método <code>@Transactional</code> puede dejar inconsistencia si la base de datos falla al hacer commit o si el broker cae después de guardar.",
      "arch.oL1":
        "Garantía at-least-once: si la orden se persiste, su <code>OrderCreatedEvent</code> también queda guardado.",
      "arch.oL2":
        "Implementación limpia en <code>OutboxPublisherScheduler.java</code> con batching paginado (<code>PageRequest.of(0, 50)</code>).",
      "arch.oL3":
        "Desacopla latencia de red del broker de la respuesta HTTP <code>201 Created</code>.",

      "arch.cStep1":
        "Adquiere bloqueo pesimista de escritura en PostgreSQL antes de validar y descontar inventario.",
      "arch.cStep2":
        "Máquina de estados explícita: <code>PENDING &rarr; PROCESSING &rarr; COMPLETED / CANCELLED</code>.",
      "arch.cStep3":
        "Lecturas rápidas del catálogo en Redis con evicción consistente al actualizar productos.",
      "arch.cTitle": "Integridad de Datos bajo Carga",
      "arch.cDesc":
        "En sistemas de órdenes e inventario, dos requests concurrentes pueden leer el mismo stock disponible si no se sincronizan adecuadamente.",
      "arch.cL1":
        "Evita overselling con bloqueos pesimistas transaccionales en <code>OrderServiceImpl</code>.",
      "arch.cL2":
        "Snapshots de precio unitario en <code>OrderItem</code> para preservar integridad histórica contable.",
      "arch.cL3":
        "Notificaciones ejecutadas en pool dedicado <code>@Async(\"orderTaskExecutor\")</code>.",

      "stack.eyebrow": "Competencias Técnicas",
      "stack.title": "Stack Backend Java, Cloud & Observabilidad",
      "stack.c1": "Lenguajes & Runtime",
      "stack.c2": "Ecosistema Spring & JVM",
      "stack.c3": "Arquitectura & Patrones",
      "stack.c4": "Datos, Caché & Mensajería",
      "stack.c5": "Testing & Build",
      "stack.c6": "Cloud & Observabilidad",

      "eco.eyebrow": "Más Repositorios en GitHub",
      "eco.title": "Sistemas Distribuidos, Go & Concurrencia",
      "eco.subtitle":
        "Proyectos complementarios publicados en mis cuentas de GitHub que demuestran arquitectura de microservicios, concurrencia y despliegue en la nube.",
      "eco.g1":
        "Suite con benchmarks y tests de 17 patrones de concurrencia y resiliencia: Worker Pool con backpressure, Circuit Breaker, Saga Orchestrator, Rate Limiter, LMAX Disruptor y Actor Model.",
      "eco.g2":
        "Microservicio de gestión de horarios para AIMS (Academic Information Management System) con Gin, PostgreSQL, Docker, CI/CD en GitHub Actions y despliegue en Google Cloud.",
      "eco.g3":
        "Motor concurrente de simulación Monte Carlo capaz de ejecutar 100 torneos completos en paralelo mediante pools de goroutines, canales y frontend analítico en React/TypeScript.",

      "contact.eyebrow": "Conectemos",
      "contact.title": "¿Buscas un Ingeniero Backend Java / Spring Boot?",
      "contact.desc":
        "Disponible para entrevistas técnicas, revisión de código de estos proyectos y roles de desarrollo backend con Java, Spring Boot 3, PostgreSQL y arquitecturas distribuidas.",
      "footer.note": "GitHub Pages Portfolio · Java Backend & Distributed Systems"
    },
    en: {
      "a11y.skipToContent": "Skip to main content",
      "nav.projects": "Java Projects",
      "nav.architecture": "Architecture",
      "nav.stack": "Tech Stack",
      "nav.ecosystem": "More Repos",
      "nav.contact": "Contact",

      "hero.badge": "Backend Developer · Colombia · Open to Java Backend Roles",
      "hero.subtitle": "Java Backend & Distributed Systems Engineer",
      "hero.description":
        "I design and build resilient microservices and APIs in <strong>Java 17/21</strong> and <strong>Spring Boot 3</strong>, applying <strong>Hexagonal Architecture</strong>, <strong>DDD</strong>, transactional consistency (Transactional Outbox, pessimistic locks), <strong>Redis</strong> caching, <strong>PostgreSQL</strong>, and production observability.",
      "hero.ctaProjects": "Explore Java Projects",
      "hero.ctaArch": "View Architecture & Code",
      "hero.m1": "Records, Streams, Concurrency",
      "hero.m2": "JPA, Security JWT, Actuator",
      "hero.m3": "Ports & Adapters, Outbox, CQRS",

      "projects.eyebrow": "GitHub Repositories · Java Backend",
      "projects.title": "Java Projects & Enterprise Architecture",
      "projects.subtitle":
        "Real public repositories on GitHub featuring clean code, Flyway migrations, automated tests, and Docker.",
      "common.viewRepo": "View repository",

      "p1.summary":
        "Reference enterprise microservice implementing <strong>Hexagonal Architecture (Ports &amp; Adapters)</strong>, <strong>Domain-Driven Design (DDD)</strong>, <strong>CQRS</strong>, and the <strong>Transactional Outbox</strong> pattern for reliable event publishing without dual-write issues.",
      "p1.h1Title": "100% Decoupled Domain Core",
      "p1.h1Desc":
        "The <code>domain</code> package (<code>Order</code>, <code>OrderItem</code>, <code>Money</code>, <code>OrderCreatedEvent</code>) uses pure Java 21 with zero Spring or JPA annotations.",
      "p1.h2Title": "Transactional Outbox & CQRS",
      "p1.h2Desc":
        "Explicit separation of <code>CreateOrderUseCase</code> and <code>GetOrderQuery</code> ports. <code>OutboxPublisherScheduler</code> processes <code>PENDING</code> events with DLQ replay and <code>@Version</code> optimistic locking.",
      "p1.h3Title": "Observability, Docs & Testing",
      "p1.h3Desc":
        "SpringDoc OpenAPI 3 (Swagger UI), Actuator + Micrometer Prometheus, Flyway migrations (<code>V1__init_schema.sql</code>), JUnit 5, and Testcontainers (PostgreSQL).",

      "p2.summary":
        "Distributed e-commerce order and inventory management API in Spring Boot 3, engineered to prevent overselling under concurrent load and accelerate catalog reads with Redis and stateless JWT security.",
      "p2.f1":
        "<strong>Safe Concurrency:</strong> Pessimistic write locks (<code>findAllByIdWithLock</code> / <code>findByIdWithLock</code>) on stock allocation and concurrent cancellations in PostgreSQL 16.",
      "p2.f2":
        "<strong>Redis Cache-Aside:</strong> Product catalog cached via Lettuce with a 10-minute TTL and automatic eviction on mutations.",
      "p2.f3":
        "<strong>Stateless JWT Security:</strong> Spring Security + JJWT (<code>JwtAuthenticationFilter</code>, <code>JwtTokenProvider</code>) and centralized <code>GlobalExceptionHandler</code>.",
      "p2.f4":
        "<strong>Async Processing &amp; Tests:</strong> Dedicated <code>@Async</code> pool (<code>orderTaskExecutor</code>) for notifications plus unit &amp; integration tests (JUnit 5, Mockito, MockMvc).",

      "p3.summary":
        "Distributed real-time stream processing topology on the JVM using Apache Storm, implementing a parallel Spout &amp; Bolt pipeline with <code>shuffleGrouping</code> and <code>fieldsGrouping</code>.",
      "p3.f1":
        "<strong>Parallel Pipeline:</strong> <code>SendPhrasesSpout</code> (10) &rarr; <code>PhraseToWordsBolt</code> (15) &rarr; <code>ToLowerCaseBolt</code> (40) &rarr; <code>FilterWordsBolt</code> (20) &rarr; <code>WordCountBolt</code> (10).",
      "p3.f2":
        "<strong>Stream Partitioning:</strong> Key-based <code>fieldsGrouping</code> per word for deterministic concurrent aggregation with no shared mutable state.",

      "arch.eyebrow": "Engineering Decisions",
      "arch.title": "Architecture & Patterns Applied in Java",
      "arch.subtitle":
        "How I structure Spring Boot services to stay maintainable, testable, and safe under real concurrency.",
      "arch.tab1": "1. Hexagonal Architecture",
      "arch.tab2": "2. Transactional Outbox",
      "arch.tab3": "3. Locks & Redis Cache-Aside",

      "arch.h1Title": "Why Hexagonal in Spring Boot?",
      "arch.h1Desc":
        "Coupling business rules to <code>@Entity</code> annotations or JPA repositories slows down unit tests and makes infrastructure changes costly.",
      "arch.h1L1":
        "The domain core (<code>Order</code>, <code>Money</code>) validates invariants in milliseconds with pure JUnit.",
      "arch.h1L2":
        "Inbound ports (<code>CreateOrderUseCase</code>, <code>GetOrderQuery</code>) enforce CQRS at the boundary.",
      "arch.h1L3":
        "Outbound adapters implement SPI interfaces, simplifying mocking and provider swaps.",

      "arch.oStep1": "Controller validates the DTO and delegates to the inbound use case.",
      "arch.oStep2":
        "Persists the <code>orders</code> aggregate and the event into <code>outbox_events (PENDING)</code> in one ACID transaction.",
      "arch.oStep3":
        "Async poller reads pending batches every 5s, dispatches to the broker, and marks <code>PROCESSED</code>.",
      "arch.oTitle": "Eliminating the Dual-Write Problem",
      "arch.oDesc":
        "Publishing to Kafka/RabbitMQ directly inside a <code>@Transactional</code> method risks inconsistency if the DB commit fails or the broker is unreachable.",
      "arch.oL1":
        "At-least-once guarantee: if the order is committed, its <code>OrderCreatedEvent</code> is safely stored.",
      "arch.oL2":
        "Cleanly implemented in <code>OutboxPublisherScheduler.java</code> with paginated batching (<code>PageRequest.of(0, 50)</code>).",
      "arch.oL3":
        "Decouples broker network latency from the HTTP <code>201 Created</code> response.",

      "arch.cStep1":
        "Acquires a pessimistic write lock in PostgreSQL before checking and deducting inventory.",
      "arch.cStep2":
        "Explicit state machine: <code>PENDING &rarr; PROCESSING &rarr; COMPLETED / CANCELLED</code>.",
      "arch.cStep3":
        "Low-latency catalog reads in Redis with consistent cache eviction on product updates.",
      "arch.cTitle": "Data Integrity Under Load",
      "arch.cDesc":
        "In order and inventory systems, concurrent checkout requests can read stale stock counts unless properly synchronized.",
      "arch.cL1":
        "Prevents overselling using transactional pessimistic locks in <code>OrderServiceImpl</code>.",
      "arch.cL2":
        "Unit price snapshots in <code>OrderItem</code> preserve historical accounting accuracy.",
      "arch.cL3":
        "Email notifications run on a dedicated <code>@Async(\"orderTaskExecutor\")</code> thread pool.",

      "stack.eyebrow": "Technical Competencies",
      "stack.title": "Java Backend, Cloud & Observability Stack",
      "stack.c1": "Languages & Runtime",
      "stack.c2": "Spring & JVM Ecosystem",
      "stack.c3": "Architecture & Patterns",
      "stack.c4": "Data, Cache & Messaging",
      "stack.c5": "Testing & Build",
      "stack.c6": "Cloud & Observability",

      "eco.eyebrow": "More GitHub Repositories",
      "eco.title": "Distributed Systems, Go & Concurrency",
      "eco.subtitle":
        "Complementary repositories across my GitHub accounts demonstrating microservice architecture, concurrency primitives, and cloud deployment.",
      "eco.g1":
        "Benchmarked & tested suite of 17 concurrency and resilience patterns: bounded Worker Pool, Circuit Breaker, Saga Orchestrator, Rate Limiter, LMAX Disruptor, and Actor Model.",
      "eco.g2":
        "Schedule management microservice for AIMS (Academic Information Management System) built with Go, Gin, PostgreSQL, Docker, GitHub Actions CI/CD, and Google Cloud.",
      "eco.g3":
        "Concurrent Monte Carlo simulation engine executing 100 full tournaments in parallel using goroutine worker pools, channels, and a React/TypeScript analytics dashboard.",

      "contact.eyebrow": "Let's Connect",
      "contact.title": "Looking for a Java / Spring Boot Backend Engineer?",
      "contact.desc":
        "Available for technical interviews, architecture walkthroughs of these repositories, and backend engineering roles with Java, Spring Boot 3, PostgreSQL, and distributed systems.",
      "footer.note": "GitHub Pages Portfolio · Java Backend & Distributed Systems"
    }
  };

  const memoryStorage = new Map();

  function readStorage(key) {
    try {
      return window.localStorage ? window.localStorage.getItem(key) : memoryStorage.get(key) ?? null;
    } catch {
      return memoryStorage.get(key) ?? null;
    }
  }

  function writeStorage(key, value) {
    memoryStorage.set(key, value);
    try {
      if (window.localStorage) {
        window.localStorage.setItem(key, value);
      }
    } catch {
      // Ignore SecurityError / QuotaExceededError in private browsing contexts
    }
  }

  function resolveInitialLang() {
    try {
      const search = window.location && typeof window.location.search === "string" ? window.location.search : "";
      if (search && typeof URLSearchParams === "function") {
        const param = new URLSearchParams(search).get("lang");
        if (param === "en" || param === "es") {
          return param;
        }
      }
    } catch {
      // Ignore malformed query string
    }
    return readStorage("portfolio_lang") === "en" ? "en" : "es";
  }

  let currentLang = resolveInitialLang();
  const htmlEl = document.documentElement;
  const langToggleBtn = document.getElementById("lang-toggle");
  const themeBtn = document.getElementById("theme-toggle");

  function syncControlLabels() {
    if (langToggleBtn) {
      langToggleBtn.setAttribute(
        "aria-label",
        currentLang === "es" ? "Switch language to English" : "Cambiar idioma a español"
      );
    }
    if (themeBtn) {
      const isLight = htmlEl.getAttribute("data-theme") === "light";
      if (currentLang === "es") {
        themeBtn.setAttribute("aria-label", isLight ? "Cambiar a tema oscuro" : "Cambiar a tema claro");
      } else {
        themeBtn.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
      }
    }
  }

  function applyTheme(theme) {
    const resolved = theme === "light" ? "light" : "dark";
    htmlEl.setAttribute("data-theme", resolved);
    if (themeBtn) {
      themeBtn.setAttribute("aria-pressed", resolved === "light" ? "true" : "false");
    }
    syncControlLabels();
  }

  const savedTheme = readStorage("portfolio_theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    applyTheme(savedTheme);
  } else if (typeof window.matchMedia === "function" && window.matchMedia("(prefers-color-scheme: light)").matches) {
    applyTheme("light");
  } else {
    applyTheme(htmlEl.getAttribute("data-theme") || "dark");
  }

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "es";
    htmlEl.setAttribute("lang", currentLang);
    writeStorage("portfolio_lang", currentLang);

    const dict = translations[currentLang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });

    const langBtn = document.querySelector("#lang-toggle .lang-pill");
    if (langBtn) {
      langBtn.textContent = currentLang === "es" ? "ES → EN" : "EN → ES";
    }
    syncControlLabels();
  }

  document.getElementById("lang-toggle")?.addEventListener("click", () => {
    applyLanguage(currentLang === "es" ? "en" : "es");
  });

  themeBtn?.addEventListener("click", () => {
    const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    writeStorage("portfolio_theme", next);
  });

  // WAI-ARIA Architecture tabs with ArrowLeft / ArrowRight / Home / End keyboard navigation
  const tabs = Array.from(document.querySelectorAll(".arch-tab"));
  const panels = Array.from(document.querySelectorAll(".arch-panel"));

  function activateTab(tab, moveFocus) {
    const target = tab.getAttribute("data-tab");

    tabs.forEach((t) => {
      const isSelected = t === tab;
      t.classList.toggle("active", isSelected);
      t.setAttribute("aria-selected", isSelected ? "true" : "false");
      t.setAttribute("tabindex", isSelected ? "0" : "-1");
    });

    panels.forEach((panel) => {
      const matches = panel.getAttribute("data-panel") === target;
      panel.classList.toggle("active", matches);
      if (matches) {
        panel.removeAttribute("hidden");
      } else {
        panel.setAttribute("hidden", "");
      }
    });

    if (moveFocus && typeof tab.focus === "function") {
      tab.focus();
    }
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateTab(tab, false));

    tab.addEventListener("keydown", (event) => {
      if (tabs.length === 0) return;
      let nextIndex = -1;
      if (event.key === "ArrowRight") {
        nextIndex = (index + 1) % tabs.length;
      } else if (event.key === "ArrowLeft") {
        nextIndex = (index - 1 + tabs.length) % tabs.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = tabs.length - 1;
      }

      if (nextIndex !== -1) {
        event.preventDefault();
        activateTab(tabs[nextIndex], true);
      }
    });
  });

  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear().toString();
  }

  applyLanguage(currentLang);
})();
