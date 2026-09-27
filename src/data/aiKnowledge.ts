import config from './config';

export interface TerminalResponse {
  type: 'text' | 'code' | 'table' | 'action' | 'error';
  title?: string;
  content: string;
  metadata?: Record<string, string>;
  suggestedPrompts?: string[];
  actionLink?: {
    label: string;
    href?: string;
    action?: 'speedrun' | 'resume' | 'contact' | 'theme' | 'heist' | 'repl';
  };
}

export interface SlashCommand {
  command: string;
  description: string;
  execute: () => TerminalResponse;
}

export const SLASH_COMMANDS: Record<string, SlashCommand> = {
  '/help': {
    command: '/help',
    description: 'Display all available tactical terminal commands and directives',
    execute: () => ({
      type: 'table',
      title: 'TACTICAL INTELLIGENCE COMMAND DIRECTORY',
      content: `Available Directives:
  /skills      - Complete breakdown of backend, frontend, database & DevOps capabilities
  /projects    - Architectural deep-dive into production systems (HRMS, Diet Planner, etc.)
  /experience  - Verified career timeline (Tridiagona, Bizmo Technologies & A2Z Infotech)
  /education   - Academic credentials (M.Sc. CS at Savitribai Phule Pune University)
  /contact     - Direct contact channels, email copy, and professional networks
  /speedrun    - Launch the 60-Second Recruiter Speed-Run Dashboard
  /heist       - Launch the Interactive Heist Planner & Project Scope Estimator
  /repl        - Launch the Interactive Code REPL & Live Sandbox
  /stats       - System architecture metrics, repository status, and uptime
  /clear       - Flush the tactical terminal buffer

You can also ask open-ended natural language questions like:
  "Explain the HRMS Spring Security architecture"
  "What is Jaydeep's experience with Django and REST APIs?"
  "Why hire Jaydeep for a Full-Stack Engineering role?"`,
      suggestedPrompts: ['/skills', '/projects', '/heist', '/repl'],
    }),
  },

  '/skills': {
    command: '/skills',
    description: 'Matrix of verified technical competencies across the stack',
    execute: () => ({
      type: 'text',
      title: 'CORE TECHNICAL COMPETENCY MATRIX',
      content: `BACKEND & ARCHITECTURE:
• Java & Spring Boot: High-throughput RESTful APIs, Microservices, Spring Security, Hibernate ORM
• Python & Django: Enterprise ORM, Django REST framework, authentication pipelines, MVC patterns
• Relational Databases: MySQL, PostgreSQL, schema design, query optimization, ACID compliance

FRONTEND & CLIENT ENGINEERING:
• React.js: Component architecture, custom hooks, state machines, Framer Motion animations
• Modern Styling: Tailwind CSS, modern responsive design systems, liquid glassmorphism, accessibility (WCAG)
• Core Web: JavaScript (ES6+), TypeScript, HTML5, CSS3

TOOLING & DEVOPS:
• Git & GitHub version control, Postman API testing, Docker containerization, Vite build pipelines`,
      suggestedPrompts: ['Tell me about HRMS', 'Bizmo internship details', '/speedrun'],
    }),
  },

  '/projects': {
    command: '/projects',
    description: 'Architectural specifications of major production repositories',
    execute: () => ({
      type: 'text',
      title: 'PRODUCTION PROJECTS & ARCHITECTURE',
      content: `1. HRMS (Human Resource Management System)
   • Stack: Spring Boot, React.js, MySQL, Spring Security
   • Focus: Role-based access control (RBAC), JWT authentication, leave workflows, employee metrics
   • Repository: https://github.com/jaydeep9881/HRMS

2. Personalized Diet Planner
   • Stack: Python, Django, MySQL, JavaScript, HTML5/CSS3
   • Focus: Dynamic macro calculation, BMI tracking algorithms, personalized meal schedules
   • Repository: https://github.com/jaydeep9881/diet-planner

3. Enterprise E-Commerce Platform
   • Stack: Java, Spring Boot, MySQL, Spring Security
   • Focus: Secure catalog browsing, persistent cart state, transactional payment flow
   • Repository: https://github.com/jaydeep9881/ecommerce

4. BookNest Bookstore
   • Stack: Django, REST APIs, PostgreSQL
   • Focus: High-performance catalog queries, relational book metadata, clean checkout flow
   • Repository: https://github.com/jaydeep9881/booknest`,
      suggestedPrompts: ['Explain HRMS architecture', 'Diet planner algorithm', '/contact'],
    }),
  },

  '/experience': {
    command: '/experience',
    description: 'Verified industry experience and production track record',
    execute: () => ({
      type: 'text',
      title: 'PROFESSIONAL EXPERIENCE TIMELINE',
      content: `MISSION 03 // TRIDIAGONA  [CURRENT]
Role: Full-Stack Developer Intern
Period: Mar 2026 – Present (6 Months) | Remote
• Designing and delivering full-stack enterprise features using Java, Spring Boot, and React.js across production-grade systems.
• Building and consuming RESTful APIs with Spring Boot backends integrated with dynamic React.js frontends.
• Shipping iterative releases in an agile environment with peer code reviews and high code quality standards.

MISSION 02 // BIZMO TECHNOLOGIES PVT. LTD
Role: Junior Developer Intern
Period: Jun 2024 – Dec 2024 (6 Months) | Pune, Maharashtra
• Architected and shipped enterprise features using Django and React.js.
• Built and documented RESTful endpoints facilitating real-time frontend/backend data flow.
• Conducted code reviews, optimized database query latencies, and enforced clean architectural boundaries.

MISSION 01 // A2Z INFOTECH
Role: Software Developer Intern
Period: 2022 – 2023 (6 Months) | Ahmednagar, Maharashtra
• Developed interactive, customer-facing modules with Java, MySQL, JavaScript, and HTML5/CSS3.
• Assisted in system design, component integration, and defect resolution across testing cycles.
• Built deep foundations in object-oriented programming, data structures, and relational modeling.`,
      suggestedPrompts: ['/education', '/speedrun', '/contact'],
    }),
  },

  '/education': {
    command: '/education',
    description: 'Academic background and scientific qualifications',
    execute: () => ({
      type: 'text',
      title: 'ACADEMIC CREDENTIALS',
      content: `DEGREE: Master of Science in Computer Science (M.Sc. CS)
INSTITUTION: Savitribai Phule Pune University
FOCUS AREAS:
• Advanced Algorithms & Data Structures
• Distributed Systems & Cloud Architecture
• Database Management & Optimization
• Software Engineering Methodologies & Clean Code`,
      suggestedPrompts: ['/experience', '/skills', '/contact'],
    }),
  },

  '/contact': {
    command: '/contact',
    description: 'Direct communication channels and professional profiles',
    execute: () => ({
      type: 'action',
      title: 'COMMUNICATION CHANNELS',
      content: `Direct Email: ${config.contact.email}
LinkedIn: ${config.contact.linkedin}
GitHub: ${config.contact.github}
Location: Pune, Maharashtra, India

Status: Available for Full-Stack, Backend, and Software Engineering positions.`,
      actionLink: {
        label: 'DOWNLOAD ATS RESUME (PDF)',
        href: config.contact.resumeUrl,
        action: 'resume',
      },
      suggestedPrompts: ['/speedrun', 'Copy email', 'Ask about skills'],
    }),
  },

  '/speedrun': {
    command: '/speedrun',
    description: 'Trigger the 60-Second Recruiter Speed-Run Executive Dashboard',
    execute: () => ({
      type: 'action',
      title: 'INITIALIZING 60-SECOND RECRUITER SPEED-RUN...',
      content: 'Transitioning interface to executive summary mode. Loading high-density bento grid...',
      actionLink: {
        label: 'LAUNCH SPEED-RUN DASHBOARD',
        action: 'speedrun',
      },
    }),
  },

  '/stats': {
    command: '/stats',
    description: 'System telemetry, codebase health, and operational readiness',
    execute: () => ({
      type: 'text',
      title: 'SYSTEM TELEMETRY & REPOSITORY STATS',
      content: `OPERATIONAL STATUS: Nominal // Online
SYSTEM RUNTIME: React 18 + TypeScript + Vite + Tailwind CSS
EXPERIENCE RATING: 1.5+ Years Enterprise Internships
PRODUCTION REPOSITORIES: 4 Major Systems Active
CODEBASE HEALTH: 100% Type-Checked, Strict Lint Compliance
CURRENT CANDIDATE STATUS: Actively Interviewing for Engineering Roles`,
      suggestedPrompts: ['/skills', '/projects', '/speedrun'],
    }),
  },

  '/heist': {
    command: '/heist',
    description: 'Launch the Interactive Heist Planner & Project Scope Estimator',
    execute: () => ({
      type: 'action',
      title: 'OPENING HEIST SCOPE ESTIMATOR...',
      content: 'Configuring custom architectural tiers, security deliverables, and timeline projections.',
      actionLink: {
        label: 'OPEN HEIST PLANNER (H)',
        action: 'heist',
      },
    }),
  },

  '/repl': {
    command: '/repl',
    description: 'Launch the Interactive Code REPL & Live Sandbox',
    execute: () => ({
      type: 'action',
      title: 'INITIALIZING INTERACTIVE CODE REPL...',
      content: 'Loading live in-memory execution sandbox for Java Spring Boot, Python Django, and React.',
      actionLink: {
        label: 'LAUNCH CODE REPL (C)',
        action: 'repl',
      },
    }),
  },

  '/whoami': {
    command: '/whoami',
    description: 'Identify the active tactical intelligence operator',
    execute: () => ({
      type: 'text',
      content: `You are connected to LESTER // JARVIS TACTICAL INTELLIGENCE HUD.
Operating on behalf of Jaydeep Chaudhari (Full-Stack Architect & Software Engineer).
Authorized for talent acquisition briefings, architecture review, and code inquiry.`,
      suggestedPrompts: ['/help', '/skills', '/speedrun'],
    }),
  },
};

/**
 * Natural language heuristic matching engine
 */
export function processQuery(query: string): TerminalResponse {
  const normalized = query.trim().toLowerCase();

  // 1. Direct Slash Command match
  if (normalized.startsWith('/')) {
    const cmd = SLASH_COMMANDS[normalized];
    if (cmd) {
      return cmd.execute();
    }
    // Partial slash command match
    for (const key of Object.keys(SLASH_COMMANDS)) {
      if (key.startsWith(normalized)) {
        return SLASH_COMMANDS[key].execute();
      }
    }
    return {
      type: 'error',
      content: `Command '${query}' not recognized. Type /help to see all available commands.`,
      suggestedPrompts: ['/help', '/skills', '/projects'],
    };
  }

  // 2. Clear command
  if (normalized === 'clear' || normalized === 'cls') {
    return {
      type: 'text',
      content: '__CLEAR__',
    };
  }

  // 3. Speed-run matching
  if (
    normalized.includes('speedrun') ||
    normalized.includes('speed run') ||
    normalized.includes('recruiter') ||
    normalized.includes('60s') ||
    normalized.includes('summary')
  ) {
    return SLASH_COMMANDS['/speedrun'].execute();
  }

  // 3b. Heist Planner matching
  if (
    normalized.includes('heist') ||
    normalized.includes('estimator') ||
    normalized.includes('scope') ||
    normalized.includes('plan project')
  ) {
    return SLASH_COMMANDS['/heist'].execute();
  }

  // 3c. Code REPL matching
  if (
    normalized.includes('repl') ||
    normalized.includes('sandbox') ||
    normalized.includes('run code') ||
    normalized.includes('live code')
  ) {
    return SLASH_COMMANDS['/repl'].execute();
  }

  // 4. Projects matching
  if (
    normalized.includes('project') ||
    normalized.includes('hrms') ||
    normalized.includes('diet') ||
    normalized.includes('ecommerce') ||
    normalized.includes('booknest') ||
    normalized.includes('work') ||
    normalized.includes('portfolio')
  ) {
    if (normalized.includes('hrms')) {
      return {
        type: 'text',
        title: 'PROJECT BRIEFING: HRMS ARCHITECTURE',
        content: `Human Resource Management System (HRMS)
• Technology: Spring Boot, React.js, MySQL, Spring Security
• Architecture:
  - Secure stateless RESTful API layer with JWT authentication.
  - Granular Role-Based Access Control (RBAC) separating Employee, Manager, and HR Administrator privileges.
  - Leave lifecycle management state machine and automated balance recalculations.
  - Interactive React dashboard with dynamic data tables and employee directory.
• Source Code: https://github.com/jaydeep9881/HRMS`,
        suggestedPrompts: ['Tell me about Diet Planner', 'What are Jaydeep\'s backend skills?', '/speedrun'],
      };
    }
    if (normalized.includes('diet')) {
      return {
        type: 'text',
        title: 'PROJECT BRIEFING: PERSONALIZED DIET PLANNER',
        content: `Personalized Diet Planner Application
• Technology: Python, Django, MySQL, JavaScript, HTML5/CSS3
• Architecture:
  - Custom algorithmic calculation of Basal Metabolic Rate (BMR) and Total Daily Energy Expenditure (TDEE).
  - Dynamic meal scheduling engine with macro breakdown (proteins, carbohydrates, fats).
  - Secure Django session handling, CSRF protection, and relational schema for user dietary profiles.
• Source Code: https://github.com/jaydeep9881/diet-planner`,
        suggestedPrompts: ['Tell me about HRMS', 'Why hire Jaydeep?', '/contact'],
      };
    }
    return SLASH_COMMANDS['/projects'].execute();
  }

  // 5. Skills & Tech Stack matching
  if (
    normalized.includes('skill') ||
    normalized.includes('stack') ||
    normalized.includes('tech') ||
    normalized.includes('spring') ||
    normalized.includes('java') ||
    normalized.includes('django') ||
    normalized.includes('react') ||
    normalized.includes('backend') ||
    normalized.includes('frontend') ||
    normalized.includes('database') ||
    normalized.includes('docker')
  ) {
    if (normalized.includes('spring') || normalized.includes('java')) {
      return {
        type: 'text',
        title: 'SPECIALIZATION: JAVA & SPRING BOOT ARCHITECTURE',
        content: `Jaydeep leverages Java and Spring Boot as his core enterprise backend foundation:
• Microservices & REST: Designing scalable APIs adhering to OpenAPI standards and REST principles.
• Security: Implementing Spring Security filters, OAuth2/JWT tokens, and role-based authorization.
• Data Persistence: Hibernate ORM, JPA repositories, transactional integrity, and MySQL/PostgreSQL schema modeling.
• Real-World Track Record: Applied across enterprise HRMS and E-Commerce platforms.`,
        suggestedPrompts: ['What about Django?', 'Tell me about React skills', '/experience'],
      };
    }
    if (normalized.includes('django') || normalized.includes('python')) {
      return {
        type: 'text',
        title: 'SPECIALIZATION: PYTHON & DJANGO FRAMEWORK',
        content: `Jaydeep applied Django during his 6-month internship at Bizmo Technologies and production projects:
• Enterprise Web Applications: Rapid feature velocity using Django ORM and Django REST framework.
• Integration: Seamless RESTful communication with React.js client interfaces.
• Projects Built: Personalized Diet Planner, BookNest online bookstore, and internal Bizmo tooling.`,
        suggestedPrompts: ['Tell me about Bizmo internship', 'Java Spring Boot skills', '/speedrun'],
      };
    }
    return SLASH_COMMANDS['/skills'].execute();
  }

  // 6. Experience & Internships matching
  if (
    normalized.includes('experience') ||
    normalized.includes('intern') ||
    normalized.includes('job') ||
    normalized.includes('company') ||
    normalized.includes('bizmo') ||
    normalized.includes('a2z') ||
    normalized.includes('career')
  ) {
    return SLASH_COMMANDS['/experience'].execute();
  }

  // 7. Education matching
  if (
    normalized.includes('education') ||
    normalized.includes('college') ||
    normalized.includes('degree') ||
    normalized.includes('university') ||
    normalized.includes('msc') ||
    normalized.includes('m.sc') ||
    normalized.includes('pune')
  ) {
    return SLASH_COMMANDS['/education'].execute();
  }

  // 8. Contact & Resume matching
  if (
    normalized.includes('contact') ||
    normalized.includes('email') ||
    normalized.includes('hire') ||
    normalized.includes('resume') ||
    normalized.includes('cv') ||
    normalized.includes('interview') ||
    normalized.includes('linkedin') ||
    normalized.includes('github')
  ) {
    return SLASH_COMMANDS['/contact'].execute();
  }

  // 9. Why Hire Jaydeep matching
  if (
    normalized.includes('why hire') ||
    normalized.includes('why should') ||
    normalized.includes('strengths') ||
    normalized.includes('value')
  ) {
    return {
      type: 'text',
      title: 'CANDIDATE ADVANTAGE & VALUE PROPOSITION',
      content: `Why Jaydeep Chaudhari stands out for Software Engineering teams:
1. Dual Enterprise Backend Mastery:
   Production experience in both Java (Spring Boot) and Python (Django) gives Jaydeep versatility across enterprise codebases.
2. Full-Lifecycle Engineering:
   Proven ability to take projects from system design and database architecture to interactive, accessible React frontends.
3. 1.5+ Years Practical Groundwork:
   Hands-on experience in cross-functional agile teams at Bizmo Technologies and A2Z Infotech, participating in code reviews and debugging under tight deadlines.
4. Strong Academic Core:
   M.Sc. in Computer Science from Savitribai Phule Pune University ensures rigor in algorithms, concurrency, and distributed computing.`,
      suggestedPrompts: ['/speedrun', '/experience', '/contact'],
    };
  }

  // Fallback heuristic response
  return {
    type: 'text',
    title: 'TACTICAL HEURISTIC SEARCH',
    content: `Analyzed query: "${query}"

Here are relevant operational intel topics matching your query:
• Type /skills to view backend, frontend, and cloud competencies.
• Type /projects for deep-dive architectural specifications.
• Type /experience to review Bizmo Technologies and A2Z Infotech milestones.
• Type /speedrun to launch the 60-Second Recruiter Summary.`,
    suggestedPrompts: ['/skills', '/projects', '/experience', '/speedrun'],
  };
}
