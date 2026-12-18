export const learningMethodology = [
  {
    title: 'Learn',
    body: 'Build foundations from structured topics and trusted documentation.',
  },
  {
    title: 'Practice',
    body: 'Apply each concept through guided exercises and useful feedback.',
  },
  {
    title: 'Build',
    body: 'Build one focused project in stages, layering advanced functionality onto the same foundation.',
  },
  {
    title: 'Present',
    body: 'Explain decisions, demonstrate the work, and be transparent about limitations.',
  },
]

export const internshipBenefits = [
  {
    title: 'Practical Technical Training',
    body: 'Learn modern technologies through structured technical training, guided explanations, hands-on exercises and practical assignments. Develop a strong understanding of concepts and learn how to apply them in engineering scenarios.',
  },
  {
    title: 'Real-World Project Experience',
    body: 'Apply the knowledge gained during training by developing one structured project in your selected technology track. Progress through Beginner, Intermediate and Advanced stages while strengthening your technical understanding, implementation skills and problem-solving abilities.',
  },
  {
    title: 'Internship Certificate',
    body: 'Eligible interns will receive an internship completion certificate from LAVEXA after successfully completing the applicable training, project and program requirements.',
  },
  {
    title: 'Placement Assistance',
    body: 'LAVEXA provides placement assistance to support eligible interns in preparing for career opportunities. This includes resume guidance, interview preparation, technical interview support and job opportunity guidance. Placement or employment is not guaranteed.',
  },
  {
    title: 'Mentorship & Career Guidance',
    body: 'Receive technical guidance, learning support and career-oriented direction throughout the internship journey. Develop confidence in understanding technical problems, presenting solutions and explaining your project work.',
  },
]

export const internshipProfessionalNote =
  'At LAVEXA, we focus on practical technical learning, real-time project development and career readiness. Internship certificates are provided upon successful completion of the applicable program requirements. Placement assistance is provided to support career preparation and professional opportunities, but employment is not guaranteed.'

export const internshipTracks = [
  {
    slug: 'software-development',
    title: 'Software Development',
    icon: 'software',
    image: '/images/track-software-development-photo.jpg',
    imageAlt: 'Illustrative stock photo of a software development workspace with a laptop displaying code',
    summary: 'Build dependable software from problem definition through tested, documented delivery.',
    introduction:
      'Learn to turn a problem into a dependable software system, from the first data model to tested features and a clear technical handoff. The track emphasizes readable code, deliberate engineering decisions, and practical feedback.',
    prerequisites: [
      'Basic computer and file-system use; command-line experience is helpful but not required.',
      'Curiosity about programming and willingness to read technical documentation.',
      'A computer able to run a code editor, Git, and a language runtime.',
    ],
    objectives: [
      'Break a requirement into testable behaviors, data rules, and manageable tasks.',
      'Design clear modules, data structures, APIs, and relational models.',
      'Use debugging, automated tests, code review, and version control.',
      'Explain security, reliability, and maintainability trade-offs.',
    ],
    syllabus: [
      {
        level: 'Beginner',
        topics: [
          'Programming fundamentals: values, types, control flow, functions, collections, and errors.',
          'Problem decomposition, basic algorithms, and choosing simple data structures.',
          'Command line, Git commits and branches, and reading API documentation.',
          'Input validation, debugging fundamentals, and writing first automated tests.',
        ],
      },
      {
        level: 'Intermediate',
        topics: [
          'Object-oriented and functional design, interfaces, modules, and separation of concerns.',
          'Relational data modeling, SQL queries, constraints, and transaction fundamentals.',
          'HTTP, REST API design, authentication concepts, and structured error responses.',
          'Unit and integration testing, code review, logging, and maintainable refactoring.',
        ],
      },
      {
        level: 'Advanced',
        topics: [
          'Layered architecture, domain boundaries, dependency inversion, and design trade-offs.',
          'Concurrency, transaction integrity, caching, profiling, and performance analysis.',
          'Secure coding, access-control checks, secrets handling, and privacy-aware data design.',
          'Continuous integration, deployment readiness, observability, and operational handoff.',
        ],
      },
    ],
    assignments: [
      'Implement and test a small domain module, including invalid input and boundary cases.',
      'Design a relational schema and explain its keys, constraints, and transaction needs.',
      'Review a sample API for authorization, validation, and error-handling gaps.',
    ],
    project: {
      title: 'Enterprise Student Management System',
      overview:
        'Build one learning-focused application for a fictional education provider, adding student, course, enrollment and attendance capabilities as the same system progresses through each stage.',
      objective:
        'Develop programming fundamentals into a database-backed application with object-oriented design, backend logic, APIs, validation and testing.',
      industryRelevance:
        'Student information systems use the same application, database, API and access-control patterns found in enterprise software. This is an illustrative learning project, not a client deployment.',
      stages: [
        {
          level: 'Beginner',
          description:
            'Establish the application structure, clarify requirements and implement core student and course workflows using programming fundamentals.',
          deliverables: [
            'A simple, documented application structure and basic student/course operations.',
            'Functions, collections, sample records and initial input checks.',
          ],
        },
        {
          level: 'Intermediate',
          description:
            'Continue the same application with object-oriented design, PostgreSQL persistence, enrollment business rules and a FastAPI interface.',
          deliverables: [
            'Domain models and relational tables for students, courses and enrollments.',
            'Backend endpoints with validation and clear responses for common workflows.',
          ],
        },
        {
          level: 'Advanced',
          description:
            'Strengthen the same system with layered architecture, robust error handling, automated tests, security considerations and performance review.',
          deliverables: [
            'Unit and integration tests for important rules and API behaviors.',
            'Documented access-control decisions, error handling and performance improvements.',
          ],
        },
      ],
    },
    industryApplications: [
      { industry: 'Banking and financial applications', description: 'Manage customer records, accounts, transactions and access-controlled business workflows.' },
      { industry: 'ERP and CRM platforms', description: 'Connect shared records and business processes across departments and customer teams.' },
      { industry: 'Inventory and supply chains', description: 'Track products, orders, stock changes and operational data through dependable systems.' },
      { industry: 'Healthcare management software', description: 'Coordinate administrative records and workflows with careful attention to privacy and permissions.' },
      { industry: 'Business automation', description: 'Replace repetitive manual steps with validated workflows and auditable application logic.' },
      { industry: 'Enterprise backends and APIs', description: 'Provide the data, rules and interfaces that power internal tools and customer-facing products.' },
    ],
    technologies: [
      { name: 'Python', role: 'Application logic and service development.' },
      { name: 'FastAPI', role: 'Example typed HTTP API framework for the learning project.' },
      { name: 'PostgreSQL', role: 'Relational storage, constraints, and transaction practice.' },
      { name: 'Git and pytest', role: 'Version history, collaboration, and automated checks.' },
    ],
    learningOutcomes: [
      'Translate a software requirement into testable behaviors and data rules.',
      'Build a documented API and data model with clear validation and access boundaries.',
      'Use debugging, automated tests, and review to explain the reliability of a change.',
    ],
    whatYouWillLearn: [
      'Write program logic and develop useful application functionality from clear requirements.',
      'Model and query data in a relational database.',
      'Build backend APIs with validation and understandable error responses.',
      'Debug faults and test software behavior, including important edge cases.',
    ],
    resources: [
      { title: 'Python Tutorial', url: 'https://docs.python.org/3/tutorial/' },
      { title: 'FastAPI Tutorial', url: 'https://fastapi.tiangolo.com/tutorial/' },
      { title: 'PostgreSQL Documentation', url: 'https://www.postgresql.org/docs/current/' },
      { title: 'Pro Git Book', url: 'https://git-scm.com/book/en/v2' },
    ],
  },
  {
    slug: 'web-development',
    title: 'Web Development',
    icon: 'web',
    image: '/images/track-web-development-photo.jpg',
    imageAlt: 'Illustrative stock photo of responsive web page wireframes being sketched',
    summary: 'Progress from accessible browser fundamentals to a responsive, full-stack web product.',
    introduction:
      'Progress from accessible browser fundamentals to a full-stack web product. Practice turning user needs into responsive interfaces, connecting them to dependable APIs, and communicating loading, empty, success, and error states clearly.',
    prerequisites: [
      'Basic file and folder navigation and access to a modern web browser.',
      'Willingness to learn HTML, CSS, and JavaScript from the ground up.',
      'No paid hosting, domain, or subscription is required for the learning exercises.',
    ],
    objectives: [
      'Build semantic interfaces that adapt to mobile, tablet, and desktop screens.',
      'Create reusable frontend components with clear state and interaction boundaries.',
      'Connect a browser client to APIs with validation and explicit request states.',
      'Test accessibility, performance, and basic web security.',
    ],
    syllabus: [
      {
        level: 'Beginner',
        topics: [
          'HTML structure, landmarks, headings, links, forms, and semantic elements.',
          'CSS selectors, the box model, typography, responsive units, Flexbox, and Grid.',
          'JavaScript values, functions, arrays, events, DOM updates, and JSON.',
          'Keyboard access, visible focus, labels, image alternatives, and contrast basics.',
        ],
      },
      {
        level: 'Intermediate',
        topics: [
          'React components, props, state, hooks, forms, and client-side routing.',
          'TypeScript types, reusable UI boundaries, and state ownership.',
          'HTTP APIs, asynchronous requests, validation, and loading/error states.',
          'Responsive design, component testing, and accessibility review workflows.',
        ],
      },
      {
        level: 'Advanced',
        topics: [
          'Full-stack architecture, API contracts, authorization, and safe data handling.',
          'Performance profiling, code splitting, caching, and rendering strategies.',
          'Web security fundamentals, output encoding, CSRF awareness, and dependency hygiene.',
          'Automated browser testing, CI checks, deployment configuration, and monitoring.',
        ],
      },
    ],
    assignments: [
      'Build one semantic interface at narrow and wide viewport sizes and document the structure.',
      'Connect a form to a test API and implement accessible validation and failure feedback.',
      'Review a page with keyboard-only navigation and address the most important barriers.',
    ],
    project: {
      title: 'Full-Stack E-commerce Platform',
      overview:
        'Develop one online storefront that grows from a responsive interface into a full-stack application for browsing products and managing a sample order.',
      objective:
        'Progress from HTML, CSS and JavaScript fundamentals to a React frontend connected to APIs and a database, then add secure, tested and deployable workflows.',
      industryRelevance:
        'The same browser, API, database and deployment patterns support e-commerce, SaaS, customer portals and other production web products. The project uses synthetic data and a mock or sandbox payment flow, not real customer transactions.',
      stages: [
        {
          level: 'Beginner',
          description:
            'Build the storefront structure with HTML, CSS and JavaScript, adding responsive layouts and essential product browsing interactions.',
          deliverables: [
            'Semantic product listing and detail views that adapt to narrow and wide screens.',
            'Core interface interactions with accessible labels and visible keyboard focus.',
          ],
        },
        {
          level: 'Intermediate',
          description:
            'Extend the same storefront with reusable React components and connect it to backend APIs and a database of sample products.',
          deliverables: [
            'Interactive catalogue, cart state and clear loading, empty and error feedback.',
            'Validated API requests backed by a sample product and order data model.',
          ],
        },
        {
          level: 'Advanced',
          description:
            'Complete the same platform with authentication, form validation, authorization checks, optimization, automated tests and a deployment workflow.',
          deliverables: [
            'Tested account and order flows using synthetic data and a mock payment adapter.',
            'Documented security boundaries, performance checks and deployment steps.',
          ],
        },
      ],
    },
    industryApplications: [
      { industry: 'E-commerce and online shopping', description: 'Present product catalogues, manage carts and orders, and communicate availability and delivery steps.' },
      { industry: 'Corporate and business websites', description: 'Help organizations publish services, information and accessible customer journeys.' },
      { industry: 'SaaS platforms', description: 'Provide browser-based product features, account controls and subscription workflows.' },
      { industry: 'Booking and reservation systems', description: 'Let users search availability, submit bookings and review confirmations.' },
      { industry: 'Customer portals and dashboards', description: 'Give customers a secure view of relevant account data and service activity.' },
      { industry: 'Online learning platforms', description: 'Deliver course content, progress tracking and interactive learning experiences.' },
      { industry: 'Web-based management systems', description: 'Support staff workflows through forms, searchable records and role-based interfaces.' },
    ],
    technologies: [
      { name: 'React and TypeScript', role: 'Typed, reusable interface components and interactions.' },
      { name: 'Vite and Tailwind CSS', role: 'Frontend development and responsive styling workflow.' },
      { name: 'Node.js API', role: 'Server-side validation, business rules, and order workflows.' },
      { name: 'PostgreSQL and Playwright', role: 'Relational persistence and end-to-end browser testing.' },
    ],
    learningOutcomes: [
      'Deliver responsive and semantic interfaces that work with keyboards and assistive technology.',
      'Connect a client to an API with validated forms and explicit request states.',
      'Explain frontend, server, and persistence responsibilities in a full-stack application.',
    ],
    whatYouWillLearn: [
      'Develop responsive websites and interactive interfaces with semantic HTML, CSS and React.',
      'Connect frontend experiences to backend APIs and handle request states clearly.',
      'Work with application data and understand how web applications use databases.',
      'Apply validation, testing and deployment fundamentals to a complete web product.',
    ],
    resources: [
      {
        title: 'MDN Learn Web Development',
        url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development',
      },
      { title: 'React Learn', url: 'https://react.dev/learn' },
      { title: 'TypeScript Handbook', url: 'https://www.typescriptlang.org/docs/handbook/intro.html' },
      { title: 'W3C Accessibility Fundamentals', url: 'https://www.w3.org/WAI/fundamentals/' },
    ],
  },
  {
    slug: 'ai-machine-learning',
    title: 'AI & Machine Learning',
    icon: 'ai',
    image: '/images/track-ai-machine-learning-photo.jpg',
    imageAlt: 'Illustrative stock photo of blue illuminated circuitry representing AI computing hardware',
    summary: 'Explore data, baseline models, evaluation, and responsible decision support.',
    introduction:
      'Learn to frame an AI problem as a decision, establish a simple baseline, and test whether a model adds value. The track balances practical experimentation with data provenance, uncertainty, privacy, and human oversight.',
    prerequisites: [
      'Basic programming familiarity is useful; Python is used in many examples.',
      'Comfort with simple tables, averages, and charts, or readiness to learn them.',
      'Willingness to inspect errors and question model output rather than treat it as fact.',
    ],
    objectives: [
      'Define a prediction target, intended use, baseline, and evaluation approach.',
      'Prepare data while avoiding leakage between training and evaluation.',
      'Compare models using metrics aligned with the decision being supported.',
      'Document uncertainty, privacy risks, bias, and human-review needs.',
    ],
    syllabus: [
      {
        level: 'Beginner',
        topics: [
          'Python fundamentals, notebooks, variables, collections, functions, and environments.',
          'Data types, tables, missing values, descriptive statistics, and simple charts.',
          'AI, machine learning, and rules-based automation: appropriate use cases.',
          'Features, labels, training data, and the purpose of a simple baseline.',
        ],
      },
      {
        level: 'Intermediate',
        topics: [
          'Data cleaning and exploratory analysis with pandas and NumPy.',
          'Train, validation, and test splits; cross-validation and leakage prevention.',
          'Classification and regression with scikit-learn pipelines.',
          'Metric selection, error analysis, class imbalance, and reproducible experiments.',
        ],
      },
      {
        level: 'Advanced',
        topics: [
          'Feature engineering, model comparison, calibration, and confidence thresholds.',
          'Interpretability, bias checks, privacy risks, data retention, and consent.',
          'Model-serving patterns, API validation, versioning, and reproducible deployment.',
          'Monitoring data and model drift, human review, rollback, and incident response.',
        ],
      },
    ],
    assignments: [
      'Profile a documented public or synthetic dataset and record quality concerns before modeling.',
      'Compare a baseline and a trained model using a metric aligned with the stated decision.',
      'Write a model card covering intended use, evaluation scope, and known limitations.',
    ],
    project: {
      title: 'AI-Based Predictive Analytics System',
      overview:
        'Build one predictive analytics workflow that grows from understanding and preparing a dataset into training, evaluating and presenting a model responsibly.',
      objective:
        'Practice the end-to-end machine learning process: data preparation, analysis, model development, prediction and evaluation using public or synthetic data.',
      industryRelevance:
        'Predictive workflows support planning and decision assistance in finance, healthcare, retail and operations. This is an educational prototype; it is not a validated model for consequential decisions.',
      stages: [
        {
          level: 'Beginner',
          description:
            'Understand the selected dataset, document its source, clean common data issues, explore patterns and create basic visualizations.',
          deliverables: [
            'A reproducible data-quality and cleaning notebook.',
            'Exploratory charts with notes about missing values, limitations and possible bias.',
          ],
        },
        {
          level: 'Intermediate',
          description:
            'Continue the same workflow by selecting suitable algorithms, creating leakage-safe data splits, training candidate models and evaluating predictions.',
          deliverables: [
            'A documented baseline and at least one trained model using a suitable evaluation split.',
            'Metrics and error analysis aligned with the stated prediction task.',
          ],
        },
        {
          level: 'Advanced',
          description:
            'Improve the same model with feature engineering and hyperparameter tuning, then add a practical prediction workflow with uncertainty and human review.',
          deliverables: [
            'A reproducible model comparison and documented tuning approach.',
            'A prediction interface or API that communicates limitations and routes uncertain cases for review.',
          ],
        },
      ],
    },
    industryApplications: [
      { industry: 'Banking fraud detection', description: 'Prioritize unusual transaction patterns for investigation while keeping analysts responsible for decisions.' },
      { industry: 'Financial risk analysis', description: 'Explore data signals that can inform risk assessment, with careful evaluation and governance.' },
      { industry: 'Healthcare decision support', description: 'Help qualified teams review patterns in health data; models require appropriate clinical validation and oversight.' },
      { industry: 'Product recommendations', description: 'Rank relevant items using past interactions and clearly defined recommendation objectives.' },
      { industry: 'Customer behavior analysis', description: 'Study aggregated patterns to understand engagement and improve service planning.' },
      { industry: 'Sales and demand forecasting', description: 'Estimate future demand from historical patterns to support inventory and staffing decisions.' },
      { industry: 'Predictive maintenance', description: 'Identify equipment signals that may warrant inspection before a failure occurs.' },
      { industry: 'Business analytics and automation', description: 'Summarize patterns and assist repeatable workflows while preserving human review where needed.' },
    ],
    technologies: [
      { name: 'Python and Jupyter', role: 'Readable experiments and repeatable analysis.' },
      { name: 'pandas and NumPy', role: 'Tabular data preparation and numerical operations.' },
      { name: 'scikit-learn', role: 'Baseline models, evaluation, and reproducible pipelines.' },
      { name: 'Matplotlib and Git', role: 'Error-analysis visualizations and experiment history.' },
    ],
    learningOutcomes: [
      'Translate a prediction idea into an explicit target, baseline, and evaluation plan.',
      'Detect data leakage and explain how a metric relates to the project’s decision.',
      'Communicate uncertainty and design an appropriate human-review path.',
    ],
    whatYouWillLearn: [
      'Prepare datasets and document data quality and provenance.',
      'Analyze information using exploratory statistics and visualizations.',
      'Build machine learning models and evaluate their predictions with appropriate metrics.',
      'Explain uncertainty and how predictive tools can support—rather than replace—business decisions.',
    ],
    resources: [
      { title: 'Python Tutorial', url: 'https://docs.python.org/3/tutorial/' },
      {
        title: 'Google Machine Learning Crash Course',
        url: 'https://developers.google.com/machine-learning/crash-course',
      },
      { title: 'pandas User Guide', url: 'https://pandas.pydata.org/docs/user_guide/index.html' },
      {
        title: 'scikit-learn Getting Started',
        url: 'https://scikit-learn.org/stable/getting_started.html',
      },
    ],
  },
  {
    slug: 'cloud-computing-aws',
    title: 'Cloud Computing – AWS',
    icon: 'aws',
    image: '/images/track-aws-cloud-photo.jpg',
    imageAlt: 'Illustrative stock photo of blue network cables connected to cloud infrastructure ports',
    summary: 'Plan secure, available AWS workloads with clear operational and cost assumptions.',
    introduction:
      'Learn how to plan an AWS workload around security, availability, and operational needs before selecting services. Start with diagrams and cost estimates; any account-based exercise should happen only in an explicitly approved, budget-controlled sandbox.',
    prerequisites: [
      'Basic computer and command-line familiarity.',
      'Introductory understanding of web requests, files, or networking is helpful.',
      'No AWS account is required for the curriculum; exercises can use diagrams and local examples.',
    ],
    objectives: [
      'Explain regions, Availability Zones, shared responsibility, and service categories.',
      'Draw a request flow and identify public, private, identity, and data boundaries.',
      'Apply least-privilege thinking and plan observability, backup, and recovery.',
      'Estimate cost drivers and explain the assumptions behind a design.',
    ],
    syllabus: [
      {
        level: 'Beginner',
        topics: [
          'Cloud service models, AWS regions and Availability Zones, and shared responsibility.',
          'Core compute, object storage, networking, database, and content-delivery services.',
          'IAM users, roles, policies, MFA, and least-privilege concepts.',
          'AWS Console navigation, AWS CLI orientation, and reading service documentation.',
        ],
      },
      {
        level: 'Intermediate',
        topics: [
          'VPC subnet design, routing, security groups, load balancers, and service boundaries.',
          'EC2, S3, RDS, Lambda, API Gateway, and Route 53 workload patterns.',
          'CloudWatch metrics, logs, alarms, backup plans, and recovery objectives.',
          'AWS Pricing Calculator exercises and introductory infrastructure-as-code plans.',
        ],
      },
      {
        level: 'Advanced',
        topics: [
          'Multi-AZ availability, autoscaling, health checks, and failure-mode analysis.',
          'Well-Architected review across security, reliability, performance, and cost.',
          'Terraform modules, state safety, reviewable plans, and change ownership.',
          'Disaster recovery, observability, account security, and controlled deployments.',
        ],
      },
    ],
    assignments: [
      'Annotate an AWS reference architecture with data flows, exposure boundaries, and identities.',
      'Compare services for one workload and explain the choice using official documentation.',
      'Estimate a hypothetical architecture’s cost drivers without provisioning resources.',
    ],
    project: {
      title: 'Highly Available AWS Web Application',
      overview:
        'Design and progressively extend one cloud-hosted web application, from core AWS resources to a monitored and availability-aware architecture.',
      objective:
        'Practice cloud infrastructure setup, networking, compute, storage, databases, security, monitoring and scalability using AWS documentation and a cost-controlled learning environment.',
      industryRelevance:
        'Organizations use cloud infrastructure to host websites, business applications and data services. This project is an illustrative learning design, not an AWS or client deployment.',
      note:
        'Some AWS resources may incur charges. Use an approved, budget-controlled account, monitor usage and clean up resources after practice.',
      stages: [
        {
          level: 'Beginner',
          description:
            'Understand AWS foundations and plan the first version of the same application using core services such as EC2, S3 and IAM.',
          deliverables: [
            'A basic request-flow diagram and resource plan for compute, storage and identity.',
            'A safe practice checklist covering permissions, budget awareness and cleanup.',
          ],
        },
        {
          level: 'Intermediate',
          description:
            'Extend the design with VPC networking, subnets, security groups, database connectivity and an application hosting path.',
          deliverables: [
            'A network and data-flow diagram showing public and private boundaries.',
            'A deployment plan connecting the application to a managed database with least-privilege access.',
          ],
        },
        {
          level: 'Advanced',
          description:
            'Improve the same application with load balancing, Auto Scaling, monitoring, security controls, availability planning and cost awareness.',
          deliverables: [
            'An availability and monitoring plan using health checks and CloudWatch signals.',
            'A documented recovery approach and cost assumptions for the proposed architecture.',
          ],
        },
      ],
    },
    industryApplications: [
      { industry: 'Website and web application hosting', description: 'Run public and internal applications on managed compute, storage, networking and delivery services.' },
      { industry: 'Banking and financial infrastructure', description: 'Support business workloads with controlled identities, network boundaries, monitoring and recovery planning.' },
      { industry: 'E-commerce platforms', description: 'Scale application components to handle changing demand and connect storefronts to data services.' },
      { industry: 'Enterprise application hosting', description: 'Provide infrastructure for internal systems and customer-facing business applications.' },
      { industry: 'Cloud storage and backups', description: 'Store application assets and backup data with policies matched to access and recovery needs.' },
      { industry: 'Database hosting and management', description: 'Run managed data services and connect applications through controlled network paths.' },
      { industry: 'High-availability infrastructure', description: 'Distribute application components and plan health checks and recovery across failure boundaries.' },
      { industry: 'Disaster recovery and scalable environments', description: 'Prepare repeatable recovery plans and adjust resources as workload needs change.' },
    ],
    technologies: [
      { name: 'AWS IAM, VPC, EC2, S3, and RDS', role: 'Identity, networking, compute, storage, and data concepts.' },
      { name: 'Elastic Load Balancing and Auto Scaling', role: 'Availability and horizontal-scaling patterns.' },
      { name: 'CloudWatch and Route 53', role: 'Operational signals and DNS concepts.' },
      { name: 'Terraform and AWS Pricing Calculator', role: 'Reviewable infrastructure plans and cost estimation.' },
    ],
    learningOutcomes: [
      'Choose AWS services from workload requirements and documented trade-offs.',
      'Design identity, network, data, monitoring, and recovery boundaries for a web workload.',
      'Explain cost assumptions and availability decisions without overstating guarantees.',
    ],
    whatYouWillLearn: [
      'Plan and, only in an approved account, provision AWS resources safely.',
      'Configure cloud networking and understand VPC, subnet and security-group boundaries.',
      'Manage access permissions and connect application, storage and database services.',
      'Monitor infrastructure and explain foundational security, availability and scalability choices.',
    ],
    resources: [
      { title: 'AWS Skill Builder', url: 'https://skillbuilder.aws/' },
      {
        title: 'AWS Well-Architected Framework',
        url: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html',
      },
      {
        title: 'AWS Architecture Center',
        url: 'https://aws.amazon.com/architecture/',
      },
      { title: 'AWS Pricing Calculator', url: 'https://calculator.aws/' },
    ],
  },
  {
    slug: 'devops-engineering',
    title: 'DevOps Engineering',
    icon: 'devops',
    image: '/images/track-devops-photo.jpg',
    imageAlt: 'Illustrative stock photo of source code representing automated DevOps workflows',
    summary: 'Automate software delivery while keeping security, observability, and recovery visible.',
    introduction:
      'Build an end-to-end delivery mindset: make changes reviewable, automate useful checks, package repeatable artifacts, and plan for safe recovery. Practice operational ownership in local or mock environments before any production deployment.',
    prerequisites: [
      'Basic command-line and file-system use.',
      'Some familiarity with programming or reading configuration files.',
      'Interest in testing, automation, and how software behaves after release.',
    ],
    objectives: [
      'Create a verification workflow that gives useful feedback on code changes.',
      'Understand containers, infrastructure-as-code plans, and artifact traceability.',
      'Protect workflow permissions and credentials.',
      'Describe monitoring, rollback, and operational readiness requirements.',
    ],
    syllabus: [
      {
        level: 'Beginner',
        topics: [
          'Linux shell, filesystem navigation, processes, environment variables, and logs.',
          'Git branches, pull requests, code review, YAML, and basic HTTP concepts.',
          'Continuous integration, test automation, build outputs, and pipeline feedback.',
          'Secrets safety, permissions, and the difference between local and hosted runners.',
        ],
      },
      {
        level: 'Intermediate',
        topics: [
          'Dockerfiles, image layers, registries, runtime configuration, and container security.',
          'GitHub Actions workflows, artifact retention, variables, and protected secrets.',
          'Terraform configuration, plans, state, locking, and infrastructure review.',
          'Metrics, logs, health checks, alert design, and basic incident response.',
        ],
      },
      {
        level: 'Advanced',
        topics: [
          'Kubernetes workloads, services, health probes, configuration, and deployment strategies.',
          'Supply-chain integrity, least-privilege pipeline permissions, and dependency controls.',
          'Progressive delivery, rollback criteria, SLO concepts, and operational readiness.',
          'Infrastructure drift, incident learning, runbooks, and disaster-recovery rehearsals.',
        ],
      },
    ],
    assignments: [
      'Write a pull-request workflow that runs formatting, tests, and a production build.',
      'Build a container image, inspect its layers, and document its runtime configuration.',
      'Review an infrastructure plan or mock change and write a release and rollback checklist.',
    ],
    project: {
      title: 'Automated End-to-End CI/CD Deployment Platform',
      overview:
        'Create one delivery workflow for a sample application and progressively automate its source checks, build, container packaging, deployment and operational feedback.',
      objective:
        'Build practical experience with source control, automation, CI/CD, containers, orchestration, infrastructure automation and monitoring.',
      industryRelevance:
        'Engineering teams use these practices to make software delivery repeatable, observable and easier to recover. The project uses a sample application and controlled learning environment, not a production client deployment.',
      stages: [
        {
          level: 'Beginner',
          description:
            'Establish the same project’s source-control workflow with Linux fundamentals, Git, shell commands and basic automation.',
          deliverables: [
            'A version-controlled sample application and documented branch workflow.',
            'A simple repeatable script for a useful local development or verification task.',
          ],
        },
        {
          level: 'Intermediate',
          description:
            'Add a CI/CD workflow in GitHub Actions to automate checks and builds, then package the application in a Docker container.',
          deliverables: [
            'A pipeline that runs tests and build checks on proposed changes.',
            'A traceable container image with documented runtime configuration and health checks.',
          ],
        },
        {
          level: 'Advanced',
          description:
            'Extend the same workflow with a Kubernetes deployment, Terraform infrastructure plan, monitoring and safer release or rollback steps.',
          deliverables: [
            'A deployment plan with permissions, configuration and infrastructure changes reviewable before use.',
            'Monitoring signals, release checks and a rehearsed rollback path in a controlled environment.',
          ],
        },
      ],
    },
    industryApplications: [
      { industry: 'Continuous Integration and Delivery', description: 'Automatically verify code changes and prepare consistent artifacts for release.' },
      { industry: 'Automated testing and deployment', description: 'Run repeatable quality checks and coordinate controlled deployment steps.' },
      { industry: 'Application containerization', description: 'Package application code and runtime dependencies into portable containers.' },
      { industry: 'Kubernetes orchestration', description: 'Manage application workloads, health and configuration across container environments.' },
      { industry: 'Infrastructure automation', description: 'Describe infrastructure changes as reviewable code and apply them consistently.' },
      { industry: 'Cloud infrastructure management', description: 'Coordinate deployment workflows with cloud resources, permissions and operational controls.' },
      { industry: 'Monitoring and logging', description: 'Collect operational signals that help teams understand system health and investigate issues.' },
      { industry: 'Release management and reliability', description: 'Plan promotions, approvals, health checks and recovery actions around software releases.' },
    ],
    technologies: [
      { name: 'Linux and Git', role: 'Shell-based operations, change history, and collaboration.' },
      { name: 'GitHub Actions', role: 'Automated verification and controlled workflow steps.' },
      { name: 'Docker and Kubernetes', role: 'Application packaging and orchestration fundamentals.' },
      { name: 'Terraform and observability tools', role: 'Infrastructure planning, metrics, logs, and operations.' },
    ],
    learningOutcomes: [
      'Build a delivery workflow with traceable artifacts and useful quality gates.',
      'Protect workflow permissions and credentials while keeping deployment decisions visible.',
      'Explain health verification, rollback, and operational feedback for a release.',
    ],
    whatYouWillLearn: [
      'Manage source code with Git and automate repeatable development tasks.',
      'Configure CI/CD pipelines that verify code and create traceable builds.',
      'Package applications with Docker and understand Kubernetes deployment concepts.',
      'Plan infrastructure automation and monitor delivery and application health.',
    ],
    resources: [
      { title: 'GitHub Actions Documentation', url: 'https://docs.github.com/en/actions' },
      { title: 'Docker Get Started', url: 'https://docs.docker.com/get-started/' },
      {
        title: 'Kubernetes Tutorials',
        url: 'https://kubernetes.io/docs/tutorials/',
      },
      { title: 'Terraform Tutorials', url: 'https://developer.hashicorp.com/terraform/tutorials' },
    ],
  },
]

export const internshipHighlights = learningMethodology.map(({ title, body }) => ({
  title,
  body,
}))

export const internshipFaqs = [
  {
    question: 'How are the learning tracks structured?',
    answer:
      'Each track provides a topic-wise syllabus and one illustrative project that progresses through Beginner, Intermediate and Advanced stages.',
  },
  {
    question: 'Will eligible interns receive an internship certificate?',
    answer:
      'Eligible interns receive an internship completion certificate after successfully completing the applicable training, project and program requirements.',
  },
  {
    question: 'What does placement assistance include?',
    answer:
      'Placement assistance supports career preparation through resume guidance, interview preparation, technical interview support and job opportunity guidance. Employment is not guaranteed.',
  },
  {
    question: 'Do I need to create a paid cloud account?',
    answer:
      'The AWS track can be practiced with diagrams and cost estimates. If you use AWS resources, work only in an approved, budget-controlled account, monitor usage and clean up resources after practice.',
  },
  {
    question: 'Can I submit an application now?',
    answer:
      'Online applications are unavailable until a secure application endpoint is configured.',
  },
]
