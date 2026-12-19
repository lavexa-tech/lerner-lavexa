export const caseStudies = [
  {
    slug: 'demo-aws-cloud-infrastructure',
    status: 'published',
    label: 'Illustrative Demo Concept',
    title: 'AWS Cloud Infrastructure Foundation',
    category: 'AWS Cloud Infrastructure',
    industry: 'Cloud architecture',
    excerpt:
      'A teaching scenario for designing a secure, observable cloud foundation for a small web service before any cloud resources are provisioned.',
    description:
      'Illustrative AWS cloud infrastructure concept covering identity, network boundaries, application flow, observability, recovery, and cost review.',
    overview:
      'This hypothetical project explores how to translate a small web-service requirement into a cloud architecture diagram and a reviewable infrastructure plan. It is an educational design exercise—not a deployed system or client engagement.',
    challenge:
      'A fictional product team needs a clear starting architecture for a public web interface and a private application API. The team must understand the trust boundaries, recovery assumptions, and operating responsibilities before choosing a deployment approach.',
    objectives: [
      'Describe the user request path and identify public and private components.',
      'Separate workload identities and document the minimum required permissions.',
      'Make monitoring, backup, recovery, and cost review explicit design tasks.',
    ],
    solution:
      'Create a service-independent diagram first, then map its responsibilities to candidate AWS services. Keep the application and data tiers private where possible, use a managed edge for public delivery, and document which controls remain the application team’s responsibility.',
    technologyStack: [
      { name: 'Amazon S3 and CloudFront', purpose: 'Example static asset storage and content delivery options.' },
      { name: 'Amazon API Gateway and AWS Lambda', purpose: 'Candidate managed API and compute services for a small request flow.' },
      { name: 'Amazon RDS for PostgreSQL', purpose: 'Example relational persistence option; data and recovery needs must be validated.' },
      { name: 'AWS IAM and CloudWatch', purpose: 'Identity policy and operational telemetry concepts.' },
      { name: 'Terraform', purpose: 'A possible way to describe infrastructure changes as reviewed code.' },
    ],
    architecture: [
      { name: 'Users and browser', role: 'Send HTTPS requests to the documented public entry point.' },
      { name: 'Delivery and API boundary', role: 'Serve static assets and route API requests through explicitly controlled interfaces.' },
      { name: 'Application tier', role: 'Validate requests, apply business rules, and use a workload identity for downstream calls.' },
      { name: 'Private data tier', role: 'Store application records with defined backup, retention, and access policies.' },
      { name: 'Operations layer', role: 'Collect health and audit signals, define alerts, and record a tested recovery procedure.' },
    ],
    implementation: [
      'Write down availability, data classification, recovery, and cost assumptions.',
      'Draw request and data flows, then annotate trust boundaries and identity ownership.',
      'Compare candidate managed services against the workload and provider documentation.',
      'Produce a Terraform plan or equivalent review artifact without applying it to a paid account.',
      'Present open risks, monitoring signals, backup ownership, and next validation steps.',
    ],
    learningOutcomes: [
      'Explain how AWS service selection follows workload requirements.',
      'Identify trust boundaries and least-privilege identity needs in a cloud diagram.',
      'Recognize that managed services still require customer-side monitoring, recovery, and cost controls.',
    ],
    relatedSlugs: ['demo-devops-cicd-automation', 'demo-enterprise-web-application'],
  },
  {
    slug: 'demo-devops-cicd-automation',
    status: 'published',
    label: 'Illustrative Demo Concept',
    title: 'DevOps CI/CD Automation',
    category: 'DevOps and CI/CD',
    industry: 'Software delivery',
    excerpt:
      'A hypothetical delivery pipeline that demonstrates fast verification, traceable build artifacts, protected release steps, and an explicit recovery path.',
    description:
      'Illustrative DevOps CI/CD concept showing pull-request checks, reproducible builds, artifact promotion, approvals, and post-release monitoring.',
    overview:
      'This fictional scenario demonstrates how a small engineering team could make routine software changes easier to review and safer to release. It describes a pipeline design, not an operating production system.',
    challenge:
      'A hypothetical team has inconsistent manual checks and cannot easily tell which source revision produced a build. The exercise is to create repeatable feedback without making deployment or approval decisions invisible.',
    objectives: [
      'Run consistent quality checks before changes are merged.',
      'Build once and retain the artifact identity used for later environments.',
      'Protect release credentials and document approval and rollback responsibilities.',
    ],
    solution:
      'Use a pull-request workflow for linting, tests, and build verification. Store the resulting artifact with its source revision, then promote that same artifact through a protected staging step. Keep production deployment optional and separately approved.',
    technologyStack: [
      { name: 'Git', purpose: 'Versioned changes, branches, and review history.' },
      { name: 'GitHub Actions', purpose: 'Example automation runner for repository checks.' },
      { name: 'Docker', purpose: 'Optional packaging format when the application requires a container.' },
      { name: 'Artifact or container registry', purpose: 'A controlled location for traceable build outputs.' },
      { name: 'Terraform', purpose: 'Optional infrastructure change workflow, reviewed separately from application changes.' },
    ],
    architecture: [
      { name: 'Source change', role: 'A pull request records the intended change and reviewer context.' },
      { name: 'Verification workflow', role: 'Runs deterministic checks and stops when required checks fail.' },
      { name: 'Build artifact', role: 'Receives a revision identifier and is retained for promotion.' },
      { name: 'Protected environment', role: 'Requires the configured approval before a release action.' },
      { name: 'Health and recovery signals', role: 'Verify service health and point to a known prior artifact or rollback plan.' },
    ],
    implementation: [
      'Choose a small sample application and identify its existing lint, test, and build commands.',
      'Add pull-request checks with the minimum workflow permissions required.',
      'Record the source revision with the build artifact and avoid rebuilding between stages.',
      'Add a protected staging gate and document who may approve promotion.',
      'Demonstrate a failing check and explain how a failed release would be contained or reversed.',
    ],
    learningOutcomes: [
      'Distinguish continuous integration, delivery, and deployment.',
      'Explain artifact provenance and why promotion should use the tested build.',
      'Identify risks in workflow permissions, secrets, approvals, and rollback design.',
    ],
    relatedSlugs: ['demo-aws-cloud-infrastructure', 'demo-enterprise-web-application'],
  },
  {
    slug: 'demo-enterprise-web-application',
    status: 'published',
    label: 'Illustrative Demo Concept',
    title: 'Enterprise Web Application',
    category: 'Web Application Engineering',
    industry: 'Enterprise software',
    excerpt:
      'A conceptual internal portal focused on accessible workflows, clear authorization boundaries, reliable data access, and maintainable frontend structure.',
    description:
      'Illustrative enterprise web application concept covering React UI boundaries, API authorization, relational data, accessibility, and testing.',
    overview:
      'This fictional portal is a teaching example for organizing a browser interface and service boundary around a small set of business workflows. It includes no real organization, users, or measured results.',
    challenge:
      'A hypothetical operations group needs a web interface to review and update records. The design must make permissions understandable, keep the interface accessible, and prevent the browser from becoming the source of truth for authorization.',
    objectives: [
      'Separate presentation, API, and data responsibilities.',
      'Provide keyboard-accessible forms with validation and clear error states.',
      'Enforce identity and resource-level authorization at the server boundary.',
    ],
    solution:
      'Build a responsive React client that communicates with a versioned API. The API authenticates requests, checks authorization for each record, validates data, and uses parameterized database operations. Add audit events that record necessary actions without storing credentials or excessive personal information.',
    technologyStack: [
      { name: 'React', purpose: 'Component-based browser interface.' },
      { name: 'Node.js API', purpose: 'Example server boundary for validation and authorization.' },
      { name: 'PostgreSQL', purpose: 'Example relational persistence for structured records.' },
      { name: 'OIDC-compatible identity provider', purpose: 'A standards-based identity integration point selected only after requirements review.' },
      { name: 'Automated tests', purpose: 'Exercise business rules, API permissions, accessibility, and UI states.' },
    ],
    architecture: [
      { name: 'Browser client', role: 'Renders accessible pages and submits user actions over HTTPS.' },
      { name: 'API boundary', role: 'Authenticates the caller, validates input, and checks access to the requested resource.' },
      { name: 'Business services', role: 'Apply workflow rules independently of page rendering.' },
      { name: 'Relational data store', role: 'Persists records with defined constraints and backup requirements.' },
      { name: 'Audit and operations', role: 'Captures minimal security-relevant events and reports service health.' },
    ],
    implementation: [
      'Map the user journey and identify roles, permissions, and expected error cases.',
      'Define API contracts and data constraints before building the main screens.',
      'Implement semantic React components and accessible form feedback.',
      'Add server-side authorization tests for allowed and denied record operations.',
      'Review responsive behavior, privacy-safe logs, backup requirements, and operational ownership.',
    ],
    learningOutcomes: [
      'Explain why client-side visibility is not an authorization control.',
      'Design clear boundaries between a React client, API, business logic, and persistence.',
      'Test accessibility, permissions, validation, and failure states as part of feature work.',
    ],
    relatedSlugs: ['demo-ai-business-automation', 'demo-devops-cicd-automation'],
  },
  {
    slug: 'demo-ai-business-automation',
    status: 'published',
    label: 'Illustrative Demo Concept',
    title: 'AI-Assisted Business Document Triage',
    category: 'AI Business Automation',
    industry: 'Workflow automation',
    excerpt:
      'A model-agnostic concept for routing sample documents through validation, classification, confidence checks, and human review.',
    description:
      'Illustrative AI business automation concept with privacy-aware intake, classification, confidence thresholds, human review, and auditability.',
    overview:
      'This fictional workflow explores how an AI-assisted component might help categorize non-sensitive sample documents. It is not a deployed product, client solution, or claim of automated business results.',
    challenge:
      'A hypothetical team receives documents that need to be sorted into a small number of work queues. The design challenge is to reduce repetitive triage while keeping uncertain decisions visible and protecting sensitive information.',
    objectives: [
      'Define labels, acceptable error types, and a human escalation path.',
      'Minimize data collection and use synthetic or explicitly approved examples.',
      'Make model version, confidence, review decisions, and failure handling traceable.',
    ],
    solution:
      'Validate files before processing, extract only the fields needed for classification, and compare a simple baseline with a model-assisted approach. Route low-confidence or unsupported inputs to a reviewer. Store a minimal audit record and provide a way to correct a misclassification.',
    technologyStack: [
      { name: 'Python', purpose: 'Example language for preprocessing and model evaluation.' },
      { name: 'Scikit-learn or an approved model API', purpose: 'Interchangeable candidate for a controlled classification experiment.' },
      { name: 'Relational database', purpose: 'Stores workflow status and review decisions with defined retention.' },
      { name: 'Object storage', purpose: 'Optional controlled storage for approved sample files.' },
      { name: 'Metrics and audit events', purpose: 'Track input quality, uncertainty, review, and system health.' },
    ],
    architecture: [
      { name: 'Sample intake', role: 'Accepts only documented file types and applies server-side size and access controls.' },
      { name: 'Validation and preprocessing', role: 'Rejects unsupported input and removes unnecessary data before model use.' },
      { name: 'Classifier and policy layer', role: 'Produces a candidate category and checks confidence and allowed actions.' },
      { name: 'Human review queue', role: 'Handles low-confidence cases and records a reviewer correction when appropriate.' },
      { name: 'Audit and monitoring', role: 'Tracks model version, outcome categories, errors, and retention without storing unnecessary content.' },
    ],
    implementation: [
      'Create synthetic examples and define the permitted categories and error costs.',
      'Build a deterministic rules baseline before adding a machine-learning component.',
      'Compare candidate approaches on a held-out dataset and document limitations.',
      'Implement an explicit confidence threshold and human-review path.',
      'Review privacy, access, retention, monitoring, and rollback before any real-data trial.',
    ],
    learningOutcomes: [
      'Frame an automation task around a measurable decision and safe fallback.',
      'Compare a baseline with a model while guarding against data leakage.',
      'Design human oversight, privacy controls, and monitoring for uncertain predictions.',
    ],
    relatedSlugs: ['demo-enterprise-web-application', 'demo-aws-cloud-infrastructure'],
  },
]

export const publishedCaseStudies = caseStudies.filter(
  (caseStudy) => caseStudy.status === 'published',
)

export function getPublishedCaseStudy(slug) {
  return publishedCaseStudies.find((caseStudy) => caseStudy.slug === slug)
}
