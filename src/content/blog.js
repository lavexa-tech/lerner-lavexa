export const blogPosts = [
  {
    slug: 'aws-cloud-architecture-fundamentals',
    status: 'draft',
    title: 'AWS Architecture Fundamentals: Start with Boundaries, Not Services',
    category: 'AWS',
    excerpt:
      'A practical way to shape an AWS workload around identity, failure boundaries, data flows, and operating needs before choosing individual services.',
    introduction:
      'Designing on AWS starts with the workload and the people who operate it, not with a catalogue of products. This guide walks through the boundaries, assumptions, and operational questions that make service choices easier to evaluate.',
    description:
      'Learn a service-independent approach to AWS architecture, including account boundaries, identity, reliability, data flows, observability, and cost.',
    readingTime: '8 min read',
    tags: ['AWS', 'architecture', 'IAM', 'reliability', 'cloud'],
    sections: [
      {
        heading: 'Begin with the workload',
        paragraphs: [
          'An AWS design is not a shopping list of service names. Start with the workload: who uses it, what data it handles, what must remain available, and what the team can operate. Record the important flows—request, authentication, business logic, persistence, background work, and response—before selecting a managed service.',
          'Write down constraints that can change the design: data residency, expected traffic shape, recovery objectives, integration points, and the skills of the people on call. Unknowns should be labelled as assumptions and tested, not quietly turned into requirements.',
        ],
      },
      {
        heading: 'Draw trust and failure boundaries',
        paragraphs: [
          'A useful first diagram shows users, public entry points, private application components, data stores, and external dependencies. Mark which components can reach the internet, which identities can call each API, and where sensitive data is stored or transformed.',
          'Availability zones, managed-service limits, quotas, backups, and dependency failures are separate concerns. A multi-zone design can reduce exposure to one zone failure, but it does not replace tested recovery procedures or protection from application-level mistakes.',
        ],
        list: [
          'Use distinct identities for people, workloads, and deployment automation.',
          'Grant only the actions and resources each identity needs.',
          'Document backup ownership, restore steps, and the recovery objective.',
        ],
      },
      {
        heading: 'Make operations and cost part of the design',
        paragraphs: [
          'Choose signals that answer operational questions: request failures, latency, queue age, saturation, and dependency health. Route actionable alerts to an owner and keep enough context to investigate without logging credentials or unnecessary personal data.',
          'Estimate costs from the workload model, then add budgets or alerts before provisioning. Review storage retention, data transfer, idle capacity, and request volume. AWS services are usage-priced; a tutorial or development account can still incur charges.',
        ],
      },
    ],
    examples: [
      {
        title: 'Sketch a small publishing service',
        scenario:
          'For a hypothetical public documentation site, separate the static content path from any authenticated editorial workflow.',
        steps: [
          'List readers, editors, content, and the actions each role can perform.',
          'Draw a public delivery boundary and a private content-management boundary.',
          'Choose candidate services only after recording traffic, recovery, and access assumptions.',
          'Add monitoring, backup, cost-estimate, and rollback notes to the diagram.',
        ],
      },
    ],
    keyTakeaways: [
      'Start with workload requirements and data flows, then map them to services.',
      'Model identity, failure, recovery, observability, and cost as first-class concerns.',
      'Validate assumptions and service limits before deploying resources.',
    ],
    relatedSlugs: ['cloud-computing-fundamentals', 'terraform-infrastructure-as-code'],
    resources: [
      {
        title: 'AWS Well-Architected Framework',
        url: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html',
      },
      {
        title: 'AWS Architecture Center',
        url: 'https://aws.amazon.com/architecture/',
      },
    ],
  },
  {
    slug: 'cloud-computing-fundamentals',
    status: 'draft',
    title: 'Cloud Computing Fundamentals: A Workload-First Guide',
    category: 'Cloud Computing',
    excerpt:
      'Understand shared responsibility, elasticity, managed services, and failure domains—and learn when cloud convenience does not remove operational work.',
    introduction:
      'Cloud computing changes how infrastructure is provisioned and operated, but it does not remove the need for design and ownership. Understanding the responsibility boundary helps teams choose services without assuming the provider handles every risk.',
    description:
      'A workload-first introduction to cloud computing concepts, service models, shared responsibility, resilience, portability, and cost awareness.',
    readingTime: '7 min read',
    tags: ['cloud', 'shared responsibility', 'IaaS', 'PaaS', 'SaaS'],
    sections: [
      {
        heading: 'What changes when infrastructure is rented',
        paragraphs: [
          'Cloud computing gives teams on-demand access to computing, storage, networking, and higher-level services through APIs and managed interfaces. The practical benefit is not simply “someone else’s server”; it is the ability to provision, observe, and change infrastructure using repeatable processes.',
          'Common service models describe how much of the stack a provider operates. With infrastructure services, teams manage more of the operating environment. Platform and software services shift more routine operations to the provider, while leaving customers responsible for configuration, access, data, and appropriate use.',
        ],
      },
      {
        heading: 'Shared responsibility still applies',
        paragraphs: [
          'The provider secures and operates parts of the underlying service; the customer remains responsible for decisions such as identity policy, data classification, application behavior, and network exposure. The exact boundary depends on the service, so consult its current documentation rather than relying on a slogan.',
          'Managed services reduce some maintenance tasks, but do not automatically provide safe authorization, correct backups, privacy controls, or resilient application logic. Teams still need to understand their dependencies and rehearse recovery.',
        ],
      },
      {
        heading: 'Choose for outcomes, not fashion',
        paragraphs: [
          'Elasticity can help when demand changes, but scaling policies need sensible limits and monitoring. Managed databases can remove patching work while introducing service-specific behavior, quotas, and pricing. Portability may be important, but abstracting every provider feature can add complexity without reducing meaningful risk.',
          'A balanced design states what it optimizes for—delivery speed, operational simplicity, resilience, regulatory needs, or cost—and records the trade-offs. Revisit those decisions when usage or team capability changes.',
        ],
        list: [
          'Identify which responsibilities move to the provider and which remain yours.',
          'Check pricing, quotas, data location, and exit paths before adoption.',
          'Use automation and documentation to make environments reproducible.',
        ],
      },
    ],
    examples: [
      {
        title: 'Compare two ways to host a small API',
        scenario:
          'Imagine a team comparing a virtual machine with a managed application platform; the exercise is architectural, not a deployment.',
        steps: [
          'List patching, scaling, backup, monitoring, and access tasks for each option.',
          'Mark which tasks the provider performs and which the team must still configure.',
          'Estimate a low, typical, and peak usage pattern using the current provider calculator.',
          'Choose the simpler option that satisfies the stated requirements, then record the trade-off.',
        ],
      },
    ],
    keyTakeaways: [
      'Cloud is an operating model as well as a collection of infrastructure services.',
      'Provider-managed components do not remove customer responsibility for data and access.',
      'Evaluate a workload against team capability, cost, resilience, and service constraints.',
    ],
    relatedSlugs: ['aws-cloud-architecture-fundamentals', 'devops-principles'],
    resources: [
      {
        title: 'AWS Well-Architected Framework',
        url: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html',
      },
      {
        title: 'AWS Cloud Adoption Framework',
        url: 'https://docs.aws.amazon.com/whitepapers/latest/aws-caf-introduction/welcome.html',
      },
    ],
  },
  {
    slug: 'devops-principles',
    status: 'draft',
    title: 'DevOps Principles: Shorten Feedback Without Skipping Safety',
    category: 'DevOps',
    excerpt:
      'DevOps is a way of improving how development and operations work together—not a job title or a particular toolchain.',
    introduction:
      'DevOps improves the system that carries a change from idea to reliable operation. The most useful starting point is often a shared bottleneck and a faster feedback loop, not a wholesale replacement of tools.',
    description:
      'Explore DevOps practices for shared ownership, automated feedback, small changes, safe releases, observability, and continuous improvement.',
    readingTime: '7 min read',
    tags: ['DevOps', 'feedback', 'automation', 'reliability', 'culture'],
    sections: [
      {
        heading: 'Treat delivery as a shared system',
        paragraphs: [
          'DevOps addresses the friction between creating software and operating it. The goal is shared responsibility for the path from an idea to a dependable service. A tool called a “DevOps platform” cannot resolve unclear ownership, risky release habits, or missing feedback by itself.',
          'Teams benefit when developers understand operational constraints and operators can influence design early. Shared service objectives, clear escalation, and blameless learning after incidents help move the conversation from handoffs to system improvement.',
        ],
      },
      {
        heading: 'Automate repeatable feedback',
        paragraphs: [
          'A healthy delivery path gives quick feedback at several levels: formatting and static checks, unit tests, integration checks, build verification, and post-release health signals. Automate work that is frequent, deterministic, and valuable to repeat; keep human review where context or risk judgment matters.',
          'Start with the slowest or most failure-prone handoff. A small pipeline that consistently runs tests is often more useful than a complex platform no one understands.',
        ],
      },
      {
        heading: 'Release in ways that limit risk',
        paragraphs: [
          'Small changes are easier to inspect and roll back than large batches. Use explicit release gates, health checks, and a known recovery path. Feature flags can separate code deployment from user exposure, but they need owners and expiry plans so temporary controls do not become permanent complexity.',
          'Operational visibility should connect deploys to service behavior. Track reliability and recovery rather than celebrating deployment frequency alone; faster delivery is useful only when changes remain safe and maintainable.',
        ],
        list: [
          'Make the build reproducible and store the artifact that passed checks.',
          'Define who can approve a release and who responds to a failing health check.',
          'Use incident reviews to improve guardrails, documentation, and system design.',
        ],
      },
    ],
    examples: [
      {
        title: 'Improve one slow handoff',
        scenario:
          'A team waits for a manual checklist before every test build. Begin with a narrow experiment rather than replacing the entire release process.',
        steps: [
          'Observe the current steps and identify which are deterministic.',
          'Automate one safe check, such as linting and unit tests on a pull request.',
          'Keep deployment approval explicit and capture the result for reviewers.',
          'Review failures and false positives with the people who use the pipeline.',
        ],
      },
    ],
    keyTakeaways: [
      'DevOps is about shared ownership and feedback, not a specific tool or title.',
      'Automate repeatable work while keeping risk decisions visible.',
      'Measure reliability and recovery alongside delivery speed.',
    ],
    relatedSlugs: ['cicd-pipeline', 'cloud-computing-fundamentals'],
    resources: [
      {
        title: 'Google SRE book: Implementing SLOs',
        url: 'https://sre.google/workbook/implementing-slos/',
      },
      {
        title: 'GitHub Actions documentation',
        url: 'https://docs.github.com/en/actions',
      },
    ],
  },
  {
    slug: 'docker-containers',
    status: 'draft',
    title: 'Docker Containers: Build Reproducible, Smaller Images',
    category: 'Docker',
    excerpt:
      'Learn how images and containers differ, how to make a repeatable Docker build, and why secrets, patching, and runtime limits still matter.',
    introduction:
      'Docker packages an application into images that can be built and run consistently across environments. Understanding the difference between an image and a container makes it easier to create smaller builds and safer runtime configurations.',
    description:
      'A practical introduction to Docker images, containers, layered builds, multi-stage Dockerfiles, and safer container habits.',
    readingTime: '8 min read',
    tags: ['Docker', 'containers', 'images', 'security', 'deployment'],
    sections: [
      {
        heading: 'Image versus container',
        paragraphs: [
          'A container image packages an application and the filesystem layers it needs. A container is a running instance created from an image, with its own process view and configured access to resources. Containers share the host kernel, so they are not equivalent to virtual machines and should not be treated as a complete security boundary.',
          'An image is built from instructions and layers. Reusing layers can make builds faster, while poorly ordered steps can invalidate caches unnecessarily. Pinning dependencies and recording the build context improves repeatability.',
        ],
      },
      {
        heading: 'Keep build tools out of the runtime image',
        paragraphs: [
          'A multi-stage build separates the environment that compiles or bundles an application from the environment that runs it. This can reduce the runtime image surface and avoid shipping compilers or source tooling that the application does not need.',
          'Use a maintained base image, run the process as a non-root user when supported, keep the build context small, and scan images through the team’s approved process. Never copy credentials into an image layer; removing a file later does not erase it from prior layers.',
        ],
      },
      {
        heading: 'Make runtime behavior explicit',
        paragraphs: [
          'Containers should receive configuration at runtime, expose only necessary ports, and have deliberate resource and health-check behavior. Logs should go to the platform’s expected output streams and avoid secrets or unnecessary personal information.',
          'A container may restart successfully while the application remains unhealthy. Define health checks that represent readiness to serve traffic, and document how persistent data is stored and backed up outside the ephemeral container filesystem.',
        ],
        list: [
          'Use a `.dockerignore` file to exclude dependencies, local secrets, and generated files.',
          'Use explicit image versions and rebuild regularly to receive security updates.',
          'Test the exact image that will be promoted between environments.',
        ],
      },
    ],
    examples: [
      {
        title: 'A two-stage static web build',
        scenario:
          'This simplified example builds a frontend in one stage and serves its compiled files from a separate runtime image. Review and pin base-image versions before using it.',
        code: [
          'FROM node:22-alpine AS build',
          'WORKDIR /app',
          'COPY package*.json ./',
          'RUN npm ci',
          'COPY . .',
          'RUN npm run build',
          '',
          'FROM nginx:alpine',
          'COPY --from=build /app/dist /usr/share/nginx/html',
        ].join('\n'),
        language: 'dockerfile',
      },
    ],
    keyTakeaways: [
      'Images are build artifacts; containers are running instances of those artifacts.',
      'Multi-stage builds separate compilation tools from runtime dependencies.',
      'Container security still requires patching, least privilege, secret hygiene, and host protection.',
    ],
    relatedSlugs: ['kubernetes-basics', 'cicd-pipeline'],
    resources: [
      {
        title: 'Docker: Get Started',
        url: 'https://docs.docker.com/get-started/',
      },
      {
        title: 'Dockerfile reference',
        url: 'https://docs.docker.com/reference/dockerfile/',
      },
    ],
  },
  {
    slug: 'kubernetes-basics',
    status: 'draft',
    title: 'Kubernetes Basics: Understand the Desired-State Loop',
    category: 'Kubernetes',
    excerpt:
      'A beginner-friendly map of Pods, Deployments, Services, health checks, and the reconciliation model behind Kubernetes.',
    introduction:
      'Kubernetes is a platform for declaring and reconciling workloads, not a magic layer that removes application operations. These core concepts explain how the platform models desired state, stable access, and health.',
    description:
      'Understand Kubernetes desired state, core workload objects, service discovery, probes, resource requests, and operational trade-offs.',
    readingTime: '9 min read',
    tags: ['Kubernetes', 'containers', 'orchestration', 'probes', 'platform'],
    sections: [
      {
        heading: 'Declare the state you want',
        paragraphs: [
          'Kubernetes accepts declarative descriptions of workloads and continuously reconciles observed state toward the requested state. A Deployment can request a number of Pod replicas; controllers notice changes and take action to converge. This loop is useful, but it is not a guarantee that every application-level dependency is healthy.',
          'Pods are the smallest deployable units and can contain one or more tightly coupled containers. They are replaceable; applications should not rely on a Pod’s identity or local filesystem as durable storage.',
        ],
      },
      {
        heading: 'Separate workload from access',
        paragraphs: [
          'A Deployment manages a set of replaceable Pods. A Service gives a stable way to reach a changing set of Pods selected by labels. ConfigMaps provide non-secret configuration; Secrets hold sensitive configuration but still require careful access control and secure cluster configuration.',
          'Labels and selectors connect objects. A mismatch can leave a Service with no endpoints, so review selectors as carefully as the container image and port configuration.',
        ],
      },
      {
        heading: 'Use health checks and resources deliberately',
        paragraphs: [
          'Readiness probes indicate whether an instance should receive traffic. Liveness probes indicate whether it should be restarted. A startup probe can protect slow-starting applications from premature liveness failures. Poorly chosen probes can cause avoidable restarts or route traffic to an unready dependency.',
          'Resource requests influence scheduling; limits can constrain consumption. Select values from observed behavior and load tests rather than copying arbitrary defaults. Kubernetes adds operational overhead, so first confirm that the workload needs orchestration at this scale.',
        ],
      },
    ],
    examples: [
      {
        title: 'A minimal Deployment shape',
        scenario:
          'This teaching example illustrates a Deployment and readiness probe. It does not configure a Service, image policy, secrets, or production resource limits.',
        code: [
          'apiVersion: apps/v1',
          'kind: Deployment',
          'metadata:',
          '  name: web-demo',
          'spec:',
          '  replicas: 2',
          '  selector:',
          '    matchLabels:',
          '      app: web-demo',
          '  template:',
          '    metadata:',
          '      labels:',
          '        app: web-demo',
          '    spec:',
          '      containers:',
          '        - name: web',
          '          image: nginx:1.27',
          '          ports:',
          '            - containerPort: 80',
          '          readinessProbe:',
          '            httpGet:',
          '              path: /',
          '              port: 80',
        ].join('\n'),
        language: 'yaml',
      },
    ],
    keyTakeaways: [
      'Kubernetes controllers reconcile declared state; they do not replace application design.',
      'Deployments manage Pods, while Services provide stable discovery for selected Pods.',
      'Probes and resource settings must reflect real application behavior.',
    ],
    relatedSlugs: ['docker-containers', 'devops-principles'],
    resources: [
      {
        title: 'Kubernetes Tutorials',
        url: 'https://kubernetes.io/docs/tutorials/',
      },
      {
        title: 'Kubernetes Concepts',
        url: 'https://kubernetes.io/docs/concepts/',
      },
    ],
  },
  {
    slug: 'cicd-pipeline',
    status: 'draft',
    title: 'CI/CD Pipelines: Automate the Path from Change to Release',
    category: 'CI/CD',
    excerpt:
      'Understand continuous integration, delivery, and deployment, then design a pipeline that produces traceable artifacts and a safe recovery path.',
    introduction:
      'A CI/CD pipeline should give developers useful evidence and help a team release changes safely. This guide separates the common CI/CD terms and shows how to design checks, artifacts, and recovery around a real change flow.',
    description:
      'Learn CI/CD pipeline stages, automated checks, artifact promotion, secret handling, approvals, and progressive release practices.',
    readingTime: '8 min read',
    tags: ['CI/CD', 'GitHub Actions', 'testing', 'release', 'automation'],
    sections: [
      {
        heading: 'Separate the three ideas',
        paragraphs: [
          'Continuous integration means frequently merging changes and validating them automatically. Continuous delivery keeps the software in a releasable state, while a human or policy can still decide when to release. Continuous deployment automatically releases changes that satisfy the pipeline’s rules.',
          'These terms describe operating practices, not a guarantee of quality. A pipeline that runs quickly but omits meaningful tests can make defects arrive faster.',
        ],
      },
      {
        heading: 'Design stages around useful evidence',
        paragraphs: [
          'A typical path checks formatting and static rules, runs unit and integration tests, builds an artifact, and performs additional policy or security checks. More expensive checks can run later or on a schedule, depending on risk and feedback time.',
          'Build once and promote the same artifact through environments. Record its version and provenance so the team can answer what was tested and what is running. Keep deployment credentials outside source control and scope them to the smallest required action.',
        ],
      },
      {
        heading: 'Make failure and rollback expected',
        paragraphs: [
          'A reliable pipeline fails clearly, preserves useful logs, and prevents later stages from running when required checks fail. Protect deployment branches, review workflow permissions, and treat third-party actions as dependencies that require pinning and maintenance.',
          'A rollback can mean redeploying a known artifact, disabling a feature, or applying a forward fix. Document which option is safe for the data model and service. Verify health after release rather than treating a green workflow as proof that users are unaffected.',
        ],
        list: [
          'Keep pull-request checks fast enough to encourage frequent use.',
          'Do not print secrets or personal data in workflow logs.',
          'Use approvals and environment protections for higher-risk releases.',
        ],
      },
    ],
    examples: [
      {
        title: 'A small verification workflow',
        scenario:
          'This example demonstrates a pull-request check. Replace the commands with the scripts in your own repository.',
        code: [
          'name: Verify',
          'on:',
          '  pull_request:',
          '  push:',
          '    branches: [main]',
          'jobs:',
          '  checks:',
          '    runs-on: ubuntu-latest',
          '    steps:',
          '      - uses: actions/checkout@v4',
          '      - uses: actions/setup-node@v4',
          '        with:',
          '          node-version: 22',
          '      - run: npm ci',
          '      - run: npm run lint',
          '      - run: npm test --if-present',
        ].join('\n'),
        language: 'yaml',
      },
    ],
    keyTakeaways: [
      'CI/CD is a set of feedback and release practices, not just a workflow file.',
      'Build once, promote traceable artifacts, and keep credentials out of logs and source.',
      'Plan for rejected changes, failed releases, and safe recovery.',
    ],
    relatedSlugs: ['devops-principles', 'terraform-infrastructure-as-code'],
    resources: [
      {
        title: 'GitHub Actions documentation',
        url: 'https://docs.github.com/en/actions',
      },
      {
        title: 'GitHub Actions workflow syntax',
        url: 'https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax',
      },
    ],
  },
  {
    slug: 'terraform-infrastructure-as-code',
    status: 'draft',
    title: 'Terraform and Infrastructure as Code: Review Before Apply',
    category: 'Terraform',
    excerpt:
      'Learn how Terraform configuration, providers, plans, and state work together—and why a reviewed plan is more important than a clever module.',
    introduction:
      'Terraform makes infrastructure changes visible in configuration and produces a plan for review before it acts. Understanding providers, state, and change ownership is essential before using it against shared or paid infrastructure.',
    description:
      'A practical introduction to Terraform configuration, state, plans, provider pinning, reusable modules, and safer infrastructure changes.',
    readingTime: '8 min read',
    tags: ['Terraform', 'IaC', 'state', 'plans', 'infrastructure'],
    sections: [
      {
        heading: 'Describe desired infrastructure',
        paragraphs: [
          'Infrastructure as Code makes infrastructure changes reviewable and repeatable by representing them in files. Terraform configuration describes resources and relationships; providers translate those descriptions into actions for an API or local system.',
          'A plan compares the configuration with known state and observed objects, then summarizes proposed changes. Review it like application code: ask what will be created, replaced, or destroyed, and whether the plan matches the intended change.',
        ],
      },
      {
        heading: 'Treat state as important operational data',
        paragraphs: [
          'Terraform state maps configuration addresses to real resources and may contain sensitive attributes. Protect it with access control, encryption, backup, and the backend’s concurrency controls. Do not edit state by hand or commit a state file containing sensitive values.',
          'Use a lock file to record provider selections, pin compatible provider version ranges, and review upgrades intentionally. Modules can standardize repeated patterns, but they should expose only useful inputs and be tested for the behaviors callers depend on.',
        ],
      },
      {
        heading: 'Make changes small and reversible',
        paragraphs: [
          'Separate environments and ownership boundaries so a routine update cannot unintentionally change unrelated infrastructure. Use review gates for destructive operations and verify backups or recovery steps before applying changes to important data stores.',
          'Drift can result from manual changes, failed runs, or external automation. Investigate it rather than reflexively applying a plan. The correct response may be to update configuration, import a resource, or restore the expected external state.',
        ],
        list: [
          'Keep secrets in an approved secret manager, not in variables committed to Git.',
          'Use remote state only after configuring authentication, access, locking, and recovery.',
          'Run plans in a controlled environment and preserve their review context.',
        ],
      },
    ],
    examples: [
      {
        title: 'A local-only first experiment',
        scenario:
          'Before provisioning cloud resources, use a harmless local provider exercise to learn configuration, plans, and state. Remove the generated file only when you understand the planned action.',
        code: [
          'terraform {',
          '  required_providers {',
          '    local = {',
          '      source  = "hashicorp/local"',
          '      version = ">= 2.5, < 3.0"',
          '    }',
          '  }',
          '}',
          '',
          'resource "local_file" "hello" {',
          '  filename = "hello.txt"',
          '  content  = "Managed by Terraform"',
          '}',
        ].join('\n'),
        language: 'hcl',
      },
    ],
    keyTakeaways: [
      'Use plans to understand and review infrastructure changes before applying them.',
      'Protect state and provider credentials as sensitive operational assets.',
      'Small, tested modules and clear ownership boundaries are safer than abstraction for its own sake.',
    ],
    relatedSlugs: ['aws-cloud-architecture-fundamentals', 'cicd-pipeline'],
    resources: [
      {
        title: 'Terraform Tutorials',
        url: 'https://developer.hashicorp.com/terraform/tutorials',
      },
      {
        title: 'Terraform language documentation',
        url: 'https://developer.hashicorp.com/terraform/language',
      },
    ],
  },
  {
    slug: 'web-development-fundamentals',
    status: 'draft',
    title: 'Web Development Fundamentals: Build for the Browser and the User',
    category: 'Web Development',
    excerpt:
      'A practical map of HTML, CSS, JavaScript, HTTP, accessibility, and browser behavior for developers building dependable web experiences.',
    introduction:
      'Web development is the practice of building interfaces that run in a browser and communicate across a network. Solid HTML, CSS, and JavaScript fundamentals make responsive, accessible, and resilient experiences easier to deliver.',
    description:
      'Learn the browser fundamentals behind web applications: semantic HTML, responsive CSS, JavaScript, HTTP, accessibility, and testing.',
    readingTime: '8 min read',
    tags: ['web development', 'HTML', 'CSS', 'JavaScript', 'accessibility'],
    sections: [
      {
        heading: 'Understand the browser’s job',
        paragraphs: [
          'A browser requests resources, interprets HTML, applies CSS, executes JavaScript, and presents an interface that people use with different devices and input methods. HTML describes meaning and structure; CSS controls presentation; JavaScript adds behavior where it improves the experience.',
          'The browser is also a network client. Requests can fail, be delayed, or return unexpected data. Good interfaces communicate loading, empty, success, and error states instead of assuming every operation completes instantly.',
        ],
      },
      {
        heading: 'Use semantic structure and progressive enhancement',
        paragraphs: [
          'Choose elements for their meaning: headings create a hierarchy, links navigate, buttons trigger actions, and forms collect information. Semantic markup helps keyboard users, assistive technology, search engines, and future maintainers understand the page.',
          'Responsive design should adapt content to available space rather than target only a few device names. Flexible layout, readable line lengths, scalable images, and touch-friendly controls help across viewport sizes.',
        ],
      },
      {
        heading: 'Treat performance and security as user experience',
        paragraphs: [
          'Ship only the JavaScript and media needed for the task. Avoid blocking the main thread with unnecessary work, set image dimensions to reduce layout shifts, and measure real pages instead of optimizing a single benchmark score.',
          'Validate untrusted input at the server boundary, encode content for its output context, use secure transport, and keep sensitive values out of the URL and browser logs. Client-side checks help people correct mistakes but are not a security control by themselves.',
        ],
      },
    ],
    examples: [
      {
        title: 'Start with a meaningful document',
        scenario:
          'An information page can remain understandable before any client-side JavaScript is loaded.',
        code: [
          '<main>',
          '  <h1>Community Workshop</h1>',
          '  <p>Find the schedule and access information.</p>',
          '  <nav aria-label="Workshop sections">',
          '    <a href="#schedule">Schedule</a>',
          '  </nav>',
          '  <section id="schedule" aria-labelledby="schedule-title">',
          '    <h2 id="schedule-title">Schedule</h2>',
          '    <p>Session details go here.</p>',
          '  </section>',
          '</main>',
        ].join('\n'),
        language: 'html',
      },
    ],
    keyTakeaways: [
      'Understand HTML, CSS, JavaScript, and HTTP before adding abstractions.',
      'Prefer semantic structure and responsive behavior over device-specific hacks.',
      'Performance, accessibility, error handling, and security are part of the product.',
    ],
    relatedSlugs: ['react-component-thinking', 'cybersecurity-secure-development'],
    resources: [
      {
        title: 'MDN Learn Web Development',
        url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development',
      },
      {
        title: 'web.dev Learn',
        url: 'https://web.dev/learn/',
      },
    ],
  },
  {
    slug: 'react-component-thinking',
    status: 'draft',
    title: 'React Component Thinking: State, Props, and UI Boundaries',
    category: 'React',
    excerpt:
      'Build clearer React interfaces by choosing useful component boundaries, keeping state close to its owner, and deriving values instead of duplicating them.',
    introduction:
      'React helps developers describe interfaces as components that update as data changes. A clear mental model for props, state, and effects prevents unnecessary complexity as an application grows.',
    description:
      'A practical guide to React components, props, state, keys, effects, and accessible interactions in maintainable user interfaces.',
    readingTime: '8 min read',
    tags: ['React', 'components', 'state', 'hooks', 'frontend'],
    sections: [
      {
        heading: 'Components describe reusable interface units',
        paragraphs: [
          'A React component receives inputs, often called props, and returns a description of UI. Good boundaries make a piece of behavior easier to understand, reuse, or test. Splitting every line into a component is not the goal; extracting a repeated or conceptually independent unit is.',
          'Props flow from a parent to a child. When sibling components need the same changing value, move that state to their nearest common owner and pass the value and actions down deliberately.',
        ],
      },
      {
        heading: 'Keep state minimal and derive what you can',
        paragraphs: [
          'Store information that can change independently, such as a selected tab or a user-entered query. If a value can be calculated from existing props or state, calculate it during rendering rather than storing a second copy that can become inconsistent.',
          'When updating based on the previous value, use a functional state update. Provide stable keys when rendering lists so React can match items as the collection changes.',
        ],
      },
      {
        heading: 'Use effects for external synchronization',
        paragraphs: [
          'An effect is useful when a component must synchronize with something outside React, such as a subscription, timer, or browser API. It should clean up resources that it creates. It is usually unnecessary for copying props into state or computing a value that can be derived during render.',
          'Accessible controls still matter: use a real button for an action, label form fields, expose validation errors, and ensure the interface can be used without a mouse. React helps update the view; it does not replace browser semantics.',
        ],
        list: [
          'Keep state near the components that own and change it.',
          'Use controlled form fields where validation or coordinated behavior is needed.',
          'Test interactions, empty states, loading, and failures—not just the first render.',
        ],
      },
    ],
    examples: [
      {
        title: 'A small controlled search field',
        scenario:
          'The filtered list is derived from the query and source items, so it does not need a second state variable.',
        code: [
          'function ItemSearch({ items }) {',
          '  const [query, setQuery] = useState("");',
          '  const visibleItems = items.filter((item) =>',
          '    item.name.toLowerCase().includes(query.trim().toLowerCase())',
          '  );',
          '',
          '  return (',
          '    <section>',
          '      <label htmlFor="item-search">Search items</label>',
          '      <input',
          '        id="item-search"',
          '        value={query}',
          '        onChange={(event) => setQuery(event.target.value)}',
          '      />',
          '      <ul>{visibleItems.map((item) => <li key={item.id}>{item.name}</li>)}</ul>',
          '    </section>',
          '  );',
          '}',
        ].join('\n'),
        language: 'jsx',
      },
    ],
    keyTakeaways: [
      'Use components to make ownership and behavior clearer, not merely to shrink files.',
      'Keep the state model minimal and derive values when possible.',
      'Effects synchronize with external systems; they are not a general-purpose data-flow tool.',
    ],
    relatedSlugs: ['web-development-fundamentals', 'it-career-foundations'],
    resources: [
      {
        title: 'React Learn',
        url: 'https://react.dev/learn',
      },
      {
        title: 'React: Managing State',
        url: 'https://react.dev/learn/managing-state',
      },
    ],
  },
  {
    slug: 'machine-learning-workflow',
    status: 'draft',
    title: 'A Practical Machine Learning Workflow: Baselines Before Models',
    category: 'AI & Machine Learning',
    excerpt:
      'A reliable ML project starts with a well-defined question, representative data, a simple baseline, and an evaluation plan—not the most complex model.',
    introduction:
      'Machine learning is most useful when it supports a clear decision and can be evaluated against meaningful evidence. Starting with the data, a baseline, and an error plan makes the work more trustworthy than beginning with a complex model.',
    description:
      'Follow an end-to-end machine learning workflow covering problem definition, data quality, leakage, baselines, evaluation, deployment, and responsible use.',
    readingTime: '9 min read',
    tags: ['AI', 'machine learning', 'data', 'evaluation', 'model monitoring'],
    sections: [
      {
        heading: 'Define a decision the model can support',
        paragraphs: [
          'Start with the decision or task: what input is available, what output is useful, who will act on it, and what happens when the model is uncertain? A vague goal such as “use AI” cannot guide data collection or evaluation.',
          'Determine whether a rules-based approach is sufficient. If learning from data is justified, define a measurable objective and a safe fallback. The output should support a human or system decision without overstating certainty.',
        ],
      },
      {
        heading: 'Build a trustworthy data and evaluation path',
        paragraphs: [
          'Inspect data provenance, missing values, duplicates, class balance, and whether the examples represent the intended population. Split data so that information from the evaluation set cannot leak into training. Time-ordered or grouped data may require a split strategy different from random shuffling.',
          'Choose metrics based on the costs of different errors. Accuracy alone can hide poor performance on an important minority class. Compare against a simple baseline and inspect examples where predictions fail.',
        ],
      },
      {
        heading: 'Plan for operation and responsible use',
        paragraphs: [
          'A model can change behavior as input data or the surrounding process changes. Monitor input quality, output distributions, latency, and human override patterns. Define a retraining or rollback trigger before the model is relied on.',
          'Minimize personal data, respect dataset licenses, document limitations, and consider who may be harmed by false positives or false negatives. Generative AI requires additional controls for unsupported output, prompt handling, and sensitive information.',
        ],
        list: [
          'Keep training, validation, and test data roles separate.',
          'Record the baseline, metric choice, model version, and known limitations.',
          'Do not treat a model score as a guarantee or a substitute for review.',
        ],
      },
    ],
    examples: [
      {
        title: 'Evaluate a simple text classifier',
        scenario:
          'Use a small synthetic dataset of sample messages to compare a keyword baseline with a trained classifier. Do not use personal or confidential messages.',
        steps: [
          'Write down the intended labels and create examples that cover ambiguous cases.',
          'Hold out examples before fitting any vocabulary or model parameters.',
          'Compare precision and recall for each label, then inspect representative errors.',
          'Document where the system should abstain and request human review.',
        ],
      },
    ],
    keyTakeaways: [
      'Define the decision, data, and evaluation criteria before selecting a model.',
      'Prevent leakage and compare against a simple baseline.',
      'Plan for monitoring, privacy, limitations, and human oversight.',
    ],
    relatedSlugs: ['cybersecurity-secure-development', 'web-development-fundamentals'],
    resources: [
      {
        title: 'Google Machine Learning Crash Course',
        url: 'https://developers.google.com/machine-learning/crash-course',
      },
      {
        title: 'scikit-learn Getting Started',
        url: 'https://scikit-learn.org/stable/getting_started.html',
      },
    ],
  },
  {
    slug: 'cybersecurity-secure-development',
    status: 'draft',
    title: 'Cybersecurity for Developers: Build a Safer Default',
    category: 'Cybersecurity',
    excerpt:
      'A practical secure-development checklist that starts with threat modeling and continues through authorization, dependency updates, logging, and incident readiness.',
    introduction:
      'Cybersecurity is part of everyday software design, from choosing trust boundaries to deciding what a service records. A small set of defensive habits can make important assumptions visible throughout development and operation.',
    description:
      'Learn defensive cybersecurity practices for software teams: threat modeling, input handling, authorization, secrets, dependencies, monitoring, and recovery.',
    readingTime: '9 min read',
    tags: ['cybersecurity', 'secure development', 'OWASP', 'threat modeling', 'privacy'],
    sections: [
      {
        heading: 'Model assets, actors, and trust boundaries',
        paragraphs: [
          'Security work begins by identifying assets worth protecting, the people and systems that interact with them, and the boundaries where trust changes. A short threat model can reveal risks such as excessive access, exposed administrative functions, untrusted file uploads, or sensitive data in logs.',
          'Prioritize threats by likelihood and impact in the context of the application. The goal is not to predict every attack; it is to make important assumptions visible and attach concrete mitigations to them.',
        ],
      },
      {
        heading: 'Enforce authorization and validate at boundaries',
        paragraphs: [
          'Authentication establishes an identity; authorization decides what that identity may do to a specific resource. Apply access checks on the server for every sensitive action. Hiding a button in the browser is not an authorization control.',
          'Validate input according to its expected type and business rules at trust boundaries, then encode output for the destination context. Parameterized queries prevent data from being interpreted as query syntax. Avoid broad error messages that expose internal details.',
        ],
      },
      {
        heading: 'Protect the software supply and operation',
        paragraphs: [
          'Store secrets in an approved secret manager and provide each workload only the permissions it needs. Track dependencies, review security updates, and pin or verify build inputs according to the project’s risk model.',
          'Logs should help detect and investigate problems without collecting passwords, access tokens, or unnecessary personal data. Backups need access controls and restore tests. An incident plan should name who responds, how access is contained, and how affected users are informed when required.',
        ],
        list: [
          'Use secure defaults and deny access unless a rule grants it.',
          'Keep security checks in normal review and release workflows.',
          'Treat patching, monitoring, backup, and incident practice as ongoing work.',
        ],
      },
    ],
    examples: [
      {
        title: 'Review a file-upload flow',
        scenario:
          'For a hypothetical profile-document upload, map the trust boundary before implementing the feature.',
        steps: [
          'Allow only documented file types and enforce size limits on the server.',
          'Store uploads outside executable web paths and restrict who can retrieve them.',
          'Scan files where appropriate and use safe, generated storage names.',
          'Set retention and deletion rules, and avoid logging file contents or personal details.',
        ],
      },
    ],
    keyTakeaways: [
      'Threat modeling connects security effort to the application’s actual assets and boundaries.',
      'Enforce authorization and input checks on the server, not only in the interface.',
      'Secure development continues through dependency maintenance, monitoring, backups, and response.',
    ],
    relatedSlugs: ['web-development-fundamentals', 'machine-learning-workflow'],
    resources: [
      {
        title: 'OWASP Top 10',
        url: 'https://owasp.org/Top10/',
      },
      {
        title: 'NIST Cybersecurity Framework',
        url: 'https://www.nist.gov/cyberframework',
      },
    ],
  },
  {
    slug: 'it-career-foundations',
    status: 'draft',
    title: 'Building an IT Career: Learn Fundamentals and Show Your Work',
    category: 'IT Careers',
    excerpt:
      'A grounded learning plan for early-career developers: build core skills, practise in small projects, explain trade-offs, and keep learning in public safely.',
    introduction:
      'An IT career develops through steady practice, useful fundamentals, and the ability to explain what you have learned. This guide offers a practical learning approach without promising that a course or portfolio guarantees a job.',
    description:
      'A practical guide to building an IT career through fundamentals, small projects, debugging, collaboration, accessible portfolios, and continuous learning.',
    readingTime: '7 min read',
    tags: ['IT careers', 'learning', 'portfolio', 'Git', 'professional development'],
    sections: [
      {
        heading: 'Choose a foundation before chasing every tool',
        paragraphs: [
          'Technology changes, but many useful skills remain: reading documentation, understanding data and networks, writing clear code, using version control, testing assumptions, and explaining a decision. Pick one learning path for a few weeks rather than switching tools whenever a new trend appears.',
          'A specialty can emerge from practice. Someone interested in web work may deepen HTML, CSS, JavaScript, HTTP, and accessibility; someone drawn to infrastructure may study operating systems, networking, automation, and cloud identity.',
        ],
      },
      {
        heading: 'Build small, explainable evidence',
        paragraphs: [
          'A portfolio project is more useful when it demonstrates problem solving than when it tries to imitate a large commercial platform. State what the project does, the constraints, the design choices, how to run it, what tests exist, and what remains incomplete.',
          'Use synthetic or public data and remove credentials, personal information, and copied code. A short architecture diagram, setup guide, and known-limitations section can make a small project easier to evaluate.',
        ],
      },
      {
        heading: 'Practise professional collaboration',
        paragraphs: [
          'Work includes asking precise questions, narrowing a bug with evidence, reviewing code respectfully, and communicating risk early. Keep a learning log of what you tried, what changed your understanding, and what you would do differently next time.',
          'Interviews and job searches vary by role and region. No portfolio or course guarantees employment. Treat feedback as information, adapt your plan, and confirm the requirements for a specific role from its official description.',
        ],
        list: [
          'Read and summarize official documentation as you learn a tool.',
          'Use Git branches and small commits to make experiments easier to review.',
          'Practise explaining one project’s trade-offs without claiming more than it does.',
        ],
      },
    ],
    examples: [
      {
        title: 'Turn a tutorial exercise into a portfolio note',
        scenario:
          'After completing a small application, write a concise project record that another person can reproduce.',
        steps: [
          'Describe the user problem and the smallest useful feature.',
          'List the technologies and why they were chosen.',
          'Document setup steps, tests, accessibility decisions, and known limitations.',
          'Remove secrets and personal data, then ask a peer to follow the instructions.',
        ],
      },
    ],
    keyTakeaways: [
      'Build transferable fundamentals before collecting tools or certificates.',
      'Prefer small projects with clear documentation, tests, and honest limitations.',
      'Learning activities can support a job search but cannot guarantee placement.',
    ],
    relatedSlugs: ['web-development-fundamentals', 'react-component-thinking'],
    resources: [
      {
        title: 'Pro Git Book',
        url: 'https://git-scm.com/book/en/v2',
      },
      {
        title: 'MDN Learn Web Development',
        url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development',
      },
    ],
  },
]

export const publishedBlogPosts = blogPosts.filter((post) => post.status === 'published')

export function getPublishedBlogPost(slug) {
  return publishedBlogPosts.find((post) => post.slug === slug)
}
