(function() {
  // Role data with 60+ careers (10+ per category)
  const roles = [
    // ============ TECHNOLOGY (15 careers) ============
    { id: 'dev', name: 'Developer', icon: 'fa-code', category: 'tech',
      fundamentals: ['HTML5: Semantic HTML, forms, Canvas API', 'CSS3: Flexbox, Grid, animations', 'JavaScript ES6+: Async/await, DOM', 'Git & GitHub: Branching, PRs', 'Command Line: Shell scripting'],
      concepts: ['REST APIs: HTTP methods, authentication (OAuth, JWT)', 'Databases: SQL (PostgreSQL, MySQL), NoSQL (MongoDB)', 'Authentication & Security: JWT, sessions, HTTPS', 'Testing: Unit tests, TDD principles', 'Cloud Basics: AWS/GCP/Azure'],
      topics: ['Frontend: React, Vue, Angular', 'Backend: Node.js, Django, Spring Boot', 'DevOps: Docker, Kubernetes, CI/CD', 'Testing: Jest, Cypress, Selenium', 'Mobile: Flutter, React Native'],
      projects: ['Full-stack e-commerce platform', 'Real-time chat app (Socket.io)', 'Portfolio with CMS', 'Open source contribution'] },

    { id: 'aiml', name: 'AI/ML Engineer', icon: 'fa-brain', category: 'tech',
      fundamentals: ['Python: Data types, OOP, pandas', 'Linear Algebra: Vectors, matrices', 'Statistics: Probability, hypothesis testing', 'Data Cleaning: Missing values, normalization', 'Pandas/NumPy: DataFrames, arrays'],
      concepts: ['Model Evaluation: Accuracy, precision, recall, F1', 'Neural Networks: Backpropagation, activation', 'NLP: Tokenization, transformers', 'Feature Engineering: Selection, PCA', 'Gradient Descent: Batch, stochastic'],
      topics: ['Deep Learning: TensorFlow, PyTorch', 'LLMs: GPT, prompt engineering, RAG', 'MLOps: MLflow, Kubeflow', 'Computer Vision: CNN, YOLO', 'NLP: BERT, transformers'],
      projects: ['Kaggle house price prediction', 'Twitter sentiment classifier', 'Image classifier (CIFAR-10)', 'RAG Chatbot with LangChain'] },

    { id: 'datasci', name: 'Data Scientist', icon: 'fa-chart-line', category: 'tech',
      fundamentals: ['SQL: JOINs, window functions, CTEs', 'Statistics: A/B testing, p-values', 'Python: NumPy, Pandas, Matplotlib', 'EDA: Profiling, correlations', 'Excel: Pivot tables, VLOOKUP'],
      concepts: ['Feature Engineering: Encoding, scaling', 'Predictive Modeling: Regression, classification', 'Data Storytelling: Visualization best practices', 'Big Data: Spark, distributed computing', 'A/B Testing: Design, significance'],
      topics: ['ML Pipelines: Scikit-learn', 'Data Viz: Tableau, Power BI', 'Time Series: ARIMA, Prophet', 'AI Ethics: Bias, fairness', 'Cloud ML: SageMaker, Vertex AI'],
      projects: ['Interactive sales dashboard', 'Customer churn prediction', 'Movie recommendation system', 'COVID-19 trend analyzer'] },

    { id: 'devops', name: 'DevOps Engineer', icon: 'fa-infinity', category: 'tech',
      fundamentals: ['Linux: File system, permissions', 'Scripting: Bash, Python automation', 'Networking: TCP/IP, DNS, firewalls', 'Git: Version control, branching', 'Cloud: AWS/GCP/Azure services'],
      concepts: ['CI/CD: Jenkins, GitHub Actions', 'Containerization: Docker, Docker Compose', 'Orchestration: Kubernetes, helm charts', 'IaC: Terraform, Ansible', 'Monitoring: Logs, metrics'],
      topics: ['Observability: Prometheus, Grafana', 'Cloud: EC2, S3, Lambda, EKS', 'Config Management: Ansible', 'DevSecOps: Security scanning', 'Service Mesh: Istio'],
      projects: ['CI/CD pipeline end-to-end', 'Dockerized web app', 'Kubernetes cluster', 'Monitoring stack'] },

    { id: 'cloud', name: 'Cloud Architect', icon: 'fa-cloud', category: 'tech',
      fundamentals: ['Cloud Models: IaaS, PaaS, SaaS', 'AWS/GCP/Azure: Core services', 'Networking: VPC, subnets, security groups', 'IAM: Users, roles, MFA', 'Storage: S3, Blob, files'],
      concepts: ['Scalability: Auto-scaling', 'Serverless: Lambda, API Gateway', 'Cost Optimization: Reserved instances', 'High Availability: Multi-AZ, failover', 'Disaster Recovery: RTO/RPO'],
      topics: ['Multi-Cloud strategies', 'Cloud Security: CIS benchmarks', 'Automation: Terraform, CloudFormation', 'Microservices: Containers, mesh', 'Serverless architecture'],
      projects: ['Cloud migration plan', 'Serverless API backend', 'Cloud cost analyzer', 'HA web app'] },

    { id: 'dataeng', name: 'Data Engineer', icon: 'fa-database', category: 'tech',
      fundamentals: ['SQL: Window functions, materialized views', 'Python: Pandas, PySpark', 'Data Warehousing: Star schema', 'ETL/ELT: Pipelines, transformations', 'Database Design: Normalization, indexing'],
      concepts: ['Big Data: Hadoop, Spark', 'Streaming: Kafka, Flink', 'Data Lakes: Bronze, silver, gold', 'Orchestration: Airflow DAGs', 'Data Governance: Lineage, quality'],
      topics: ['Cloud Data: BigQuery, Redshift', 'Data Modeling: Kimball', 'dbt: Transformations', 'Real-time: Spark Streaming', 'IaC: Terraform'],
      projects: ['ETL pipeline with dbt', 'Streaming dashboard', 'Data quality framework', 'dbt project'] },

    { id: 'mobile', name: 'Mobile Developer', icon: 'fa-mobile-alt', category: 'tech',
      fundamentals: ['Kotlin/Swift: Language syntax', 'Android/iOS UI: Compose, SwiftUI', 'REST API: Retrofit, URLSession', 'Local Storage: Room, CoreData', 'Debugging: Logcat, Xcode'],
      concepts: ['State Management: ViewModel, LiveData', 'Offline Support: Caching, sync', 'Push Notifications: FCM, APNs', 'Performance: Memory, loading', 'App Publishing: Store guidelines'],
      topics: ['Cross-Platform: Flutter, React Native', 'App Store: TestFlight', 'Mobile Security: SSL pinning', 'Analytics: Firebase', 'Testing: Espresso, XCTest'],
      projects: ['Fitness tracker app', 'E-commerce mobile app', 'Social media clone', 'AR demo'] },

    { id: 'game', name: 'Game Developer', icon: 'fa-gamepad', category: 'tech',
      fundamentals: ['Game Design: Core loops, levels', 'Unity/Unreal: Editor, components', '2D/3D Math: Vectors, matrices', 'Physics: Rigidbodies, forces', 'Asset Pipeline: Models, textures'],
      concepts: ['Scripting: C#, Blueprints', 'Animation: State machines', 'AI: Pathfinding, behavior trees', 'Audio: Effects, spatial', 'Multiplayer: Client-server'],
      topics: ['Networking: Photon, Mirror', 'Shaders: HLSL/GLSL', 'Optimization: Draw calls, LOD', 'Publishing: Steam, stores', 'VR/AR: Unity XR'],
      projects: ['Endless runner game', '3D puzzle platformer', 'Multiplayer battle game', 'VR experience'] },

    { id: 'cyber', name: 'Cyber Security', icon: 'fa-lock', category: 'tech',
      fundamentals: ['Network Protocols: TCP/IP, HTTP/HTTPS', 'OS Security: Windows/Linux hardening', 'Cryptography: Encryption, hashing', 'Threat Landscape: Malware, APT', 'Security Frameworks: CIA triad'],
      concepts: ['SIEM: Log aggregation, detection', 'Vulnerability Assessment: Scanning', 'Incident Response: Containment, recovery', 'IAM: SSO, MFA, RBAC', 'SOC: Threat hunting, forensics'],
      topics: ['Ethical Hacking: CEH, Kali Linux', 'Cloud Security: AWS/Azure', 'Malware Analysis: Sandbox', 'Compliance: ISO 27001, NIST', 'Network Security: Firewalls'],
      projects: ['Honeypot deployment', 'Phishing simulation', 'Packet sniffer (Scapy)', 'Security policy'] },

    { id: 'qa', name: 'QA Engineer', icon: 'fa-bug', category: 'tech',
      fundamentals: ['Testing: Levels, types', 'Test Design: Partitioning, boundaries', 'Bug Tracking: Jira lifecycle', 'SDLC: Agile, waterfall', 'Documentation: Plans, cases'],
      concepts: ['Manual Testing: Exploratory', 'Test Automation: POM framework', 'Performance: Load, stress', 'Security: OWASP Top 10', 'API Testing: REST, GraphQL'],
      topics: ['Selenium: WebDriver', 'API: Postman, Newman', 'CI: Jenkins pipelines', 'Test Management: TestRail', 'Mobile: Appium'],
      projects: ['Automation framework', 'API test suite', 'Performance report', 'Bug tracker setup'] },

    { id: 'fullstack', name: 'Full Stack Dev', icon: 'fa-square-root-alt', category: 'tech',
      fundamentals: ['HTML/CSS/JS: Core web', 'Backend: Server logic, APIs', 'Database: Schema, queries', 'Git & CI/CD: Automation', 'Security: Validation, auth'],
      concepts: ['REST/GraphQL: Design patterns', 'Authentication: JWT, OAuth', 'Frontend: React/Vue/Angular', 'Deployment: Docker, cloud', 'State: Redux, Vuex'],
      topics: ['Frontend architecture', 'Backend frameworks', 'Database: MongoDB/PostgreSQL', 'DevOps basics', 'Testing: Unit, E2E'],
      projects: ['SaaS application', 'Collaboration tool', 'E-commerce platform', 'Social media API'] },

    { id: 'blockchain', name: 'Blockchain Dev', icon: 'fa-link', category: 'tech',
      fundamentals: ['Blockchain: Ledger, consensus', 'Cryptography: Keys, signatures', 'Data Structures: Hash maps', 'Consensus: PoW, PoS', 'Smart Contracts: EVM'],
      concepts: ['Solidity: Contract deployment', 'Web3: Wallet, ethers.js', 'DeFi: Lending, AMMs', 'NFTs: ERC-721, ERC-1155', 'Tokens: ERC-20'],
      topics: ['Ethereum/Solana', 'Smart Contract Auditing', 'DAO Development', 'Tokenomics', 'Layer 2'],
      projects: ['Deploy ERC-20 token', 'NFT marketplace', 'DeFi protocol', 'DAO with voting'] },

    { id: 'iot', name: 'IoT Developer', icon: 'fa-wifi', category: 'tech',
      fundamentals: ['Embedded: Microcontrollers', 'Arduino/RPi: Programming', 'Sensors: Temp, motion, GPS', 'Wireless: WiFi, Bluetooth, LoRa', 'Firmware: C/C++'],
      concepts: ['MQTT: Pub/sub, QoS', 'Edge Computing: Local processing', 'IoT Analytics: Streams', 'IoT Security: Auth, updates', 'Power: Battery, sleep'],
      topics: ['Arduino/RPi OS', 'AWS IoT Greengrass', 'Node-RED', 'OTA Updates', 'Industrial IoT'],
      projects: ['Smart home system', 'Weather station', 'Industrial monitor', 'Wearable device'] },

    { id: 'dba', name: 'Database Admin', icon: 'fa-server', category: 'tech',
      fundamentals: ['SQL: Queries, joins', 'DB Design: ER diagrams, normalization', 'Backup: Full/incremental', 'Performance: Execution plans', 'Security: User management'],
      concepts: ['Replication: Master-slave', 'Indexing: B-tree, hash', 'Query Optimization', 'HA: Failover, pooling', 'Cloud DB: Managed services'],
      topics: ['PostgreSQL/MySQL', 'NoSQL: MongoDB, Redis', 'Cloud: RDS, DynamoDB', 'Automation: Scripts', 'Monitoring: Profiling'],
      projects: ['Database migration', 'Query optimization', 'Backup automation', 'HA cluster setup'] },

    { id: 'sre', name: 'SRE Engineer', icon: 'fa-rocket', category: 'tech',
      fundamentals: ['Linux: Kernel, namespaces', 'Networking: LB, CDN', 'Scripting: Python/Bash', 'Observability: Metrics, logs', 'Incident: On-call, escalation'],
      concepts: ['SRE: Error budgets, SLOs', 'Incident Response', 'Capacity Planning', 'Post-Mortem: RCA', 'Change Management'],
      topics: ['SLO/SLI Design', 'Chaos Engineering', 'OpenTelemetry', 'Service Mesh: Istio', 'Alerting: PagerDuty'],
      projects: ['SLA dashboard', 'Chaos experiment', 'On-call automation', 'Monitoring framework'] },

    // ============ HEALTHCARE (10 careers) ============
    { id: 'dentist', name: 'Dentist', icon: 'fa-tooth', category: 'healthcare',
      fundamentals: ['Oral Anatomy: Teeth, occlusion', 'Radiography: X-ray, CBCT', 'Dental Materials: Composites', 'Patient Communication', 'Medical History'],
      concepts: ['Restorative: Fillings, crowns', 'Endodontics: Root canal', 'Periodontics: Scaling', 'Orthodontics: Braces', 'Oral Surgery: Extractions'],
      topics: ['Digital Dentistry: CAD/CAM', 'Practice Management', 'Laser Dentistry', 'Infection Control', 'Cosmetic Dentistry'],
      projects: ['Treatment plan', 'Dental camp', '3D printed guide', 'Oral health app'] },

    { id: 'medical', name: 'Medical Doctor', icon: 'fa-stethoscope', category: 'healthcare',
      fundamentals: ['Physiology: Cardio, respiratory', 'Anatomy: Gross, histology', 'Pathology: Disease mechanisms', 'Pharmacology: Drug classes', 'Medical Ethics'],
      concepts: ['Clinical Diagnosis', 'Internal Medicine', 'Emergency: ACLS, BLS', 'Patient Examination', 'Differential Diagnosis'],
      topics: ['Specialties: Cardio, neuro', 'Evidence-Based Medicine', 'Healthcare Systems', 'Telemedicine', 'Medical Research'],
      projects: ['Diagnosis tool', 'Health campaign', 'Simulated case', 'EHR mockup'] },

    { id: 'nurse', name: 'Registered Nurse', icon: 'fa-user-nurse', category: 'healthcare',
      fundamentals: ['Anatomy/Physiology', 'Patient Assessment', 'Medication Administration', 'Nursing Ethics', 'Infection Control'],
      concepts: ['Care Plans: NANDA', 'Vital Signs', 'Wound Care', 'Health Education', 'Documentation'],
      topics: ['ICU/ER Nursing', 'Evidence-Based Practice', 'Healthcare Tech', 'Leadership', 'Specialization'],
      projects: ['Care plan', 'Education material', 'Research presentation', 'QI project'] },

    { id: 'pharmacist', name: 'Pharmacist', icon: 'fa-pills', category: 'healthcare',
      fundamentals: ['Pharmaceutical Chemistry', 'Pharmacology', 'Pharmacy Law', 'Clinical Pharmacy', 'Drug Information'],
      concepts: ['Drug Interactions', 'MTM Sessions', 'Compounding', 'Public Health', 'Prescription Processing'],
      topics: ['Hospital Pharmacy', 'Drug Info Services', 'Retail Pharmacy', 'Regulatory Affairs', 'Immunizations'],
      projects: ['Medication review', 'Drug interaction analysis', 'Health campaign', 'Workflow design'] },

    { id: 'psych', name: 'Psychologist', icon: 'fa-brain', category: 'healthcare',
      fundamentals: ['Psychology Theories', 'Research Methods', 'Psychological Assessment', 'Ethics', 'Interview Techniques'],
      concepts: ['CBT: Cognitive restructuring', 'Psych Testing: MMPI', 'Counselling approaches', 'Research Design', 'Child Development'],
      topics: ['Clinical Psychology', 'Child/Adolescent', 'Neuropsychology', 'I/O Psychology', 'Forensic Psychology'],
      projects: ['Assessment battery', 'Therapy plan', 'Research study', 'Workshop'] },

    { id: 'physio', name: 'Physiotherapist', icon: 'fa-user', category: 'healthcare',
      fundamentals: ['Anatomy & Physiology', 'Biomechanics', 'Exercise Therapy', 'Patient Assessment', 'Medical Conditions'],
      concepts: ['Rehabilitation', 'Pain Management', 'Movement Analysis', 'Therapeutic Modalities', 'Disability Management'],
      topics: ['Sports Physiotherapy', 'Neurological Rehab', 'Pediatric PT', 'Geriatric Care', 'Cardiac Rehab'],
      projects: ['Treatment protocol', 'Exercise program', 'Case study', 'Research presentation'] },

    { id: 'dietitian', name: 'Dietitian', icon: 'fa-apple-alt', category: 'healthcare',
      fundamentals: ['Nutrition Science', 'Macronutrients/Micronutrients', 'Dietary Guidelines', 'Medical Nutrition Therapy', 'Food Science'],
      concepts: ['Nutritional Assessment', 'Diet Planning', 'Patient Education', 'Metabolism', 'Dietary Disorders'],
      topics: ['Clinical Nutrition', 'Sports Nutrition', 'Pediatric Nutrition', 'Community Nutrition', 'Food Service Management'],
      projects: ['Meal planning', 'Nutrition workshop', 'Research analysis', 'Menu design'] },

    { id: 'optometrist', name: 'Optometrist', icon: 'fa-eye', category: 'healthcare',
      fundamentals: ['Ocular Anatomy', 'Refraction', 'Visual Acuity', 'Optical Instruments', 'Eye Diseases'],
      concepts: ['Vision Testing', 'Contact Lenses', 'Prescription Writing', 'Binocular Vision', 'Color Vision'],
      topics: ['Primary Care', 'Pediatric Optometry', 'Geriatric Eye Care', 'Low Vision', 'Vision Therapy'],
      projects: ['Eye exam protocol', 'Case presentation', 'Research paper', 'Community screening'] },

    { id: 'vet', name: 'Veterinarian', icon: 'fa-paw', category: 'healthcare',
      fundamentals: ['Animal Anatomy', 'Physiology', 'Pharmacology', 'Pathology', 'Animal Welfare'],
      concepts: ['Diagnosis', 'Surgery Basics', 'Vaccination', 'Nutrition', 'Emergency Care'],
      topics: ['Small Animal Medicine', 'Large Animal Medicine', 'Exotic Pets', 'Surgery', 'Public Health'],
      projects: ['Case study', 'Surgery observation', 'Research project', 'Community clinic'] },

    { id: 'radiographer', name: 'Radiographer', icon: 'fa-x-ray', category: 'healthcare',
      fundamentals: ['Radiation Physics', 'Anatomy for Imaging', 'Patient Care', 'Equipment Operation', 'Safety Protocols'],
      concepts: ['X-Ray Techniques', 'CT Scanning', 'MRI Principles', 'Ultrasound', 'Image Quality'],
      topics: ['Diagnostic Imaging', 'Specialized Imaging', 'Image Interpretation', 'Radiation Protection', 'Digital Imaging'],
      projects: ['Imaging technique', 'Case portfolio', 'Quality improvement', 'Research abstract'] },

    // ============ BUSINESS (15 careers) ============
    { id: 'product', name: 'Product Manager', icon: 'fa-chart-pie', category: 'business',
      fundamentals: ['Product Lifecycle', 'Market Research', 'Agile/Scrum', 'User Stories', 'Product Metrics'],
      concepts: ['Roadmapping', 'MVP Definition', 'OKRs', 'Stakeholder Management', 'A/B Testing'],
      topics: ['Data-Driven Decisions', 'UX Principles', 'Go-to-Market', 'Technical Fluency', 'Pricing Strategy'],
      projects: ['Product roadmap', 'Competitive analysis', 'A/B test plan', 'Launch playbook'] },

    { id: 'aml', name: 'AML Analyst', icon: 'fa-university', category: 'business',
      fundamentals: ['KYC/CDD', 'Sanctions Lists', 'Transaction Monitoring', 'AML Regulations', 'PEP Screening'],
      concepts: ['SAR/STR Filing', 'Risk Scoring', 'Blockchain Forensics', 'Case Management', 'Trade-Based ML'],
      topics: ['AML Software', 'Regulatory Reporting', 'Financial Crime Typologies', 'Data Privacy', 'Emerging Risks'],
      projects: ['Monitoring system', 'Risk dashboard', 'Case database', 'Compliance sandbox'] },

    { id: 'mktmanager', name: 'Marketing Manager', icon: 'fa-bullhorn', category: 'business',
      fundamentals: ['Marketing Mix (4Ps)', 'Consumer Behavior', 'Brand Management', 'Digital Marketing', 'Market Research'],
      concepts: ['Segmentation', 'Campaign Planning', 'ROI Measurement', 'Content Strategy', 'Automation'],
      topics: ['Social Media Marketing', 'SEO/SEM', 'Email Marketing', 'Marketing Analytics', 'Influencer Marketing'],
      projects: ['Campaign plan', 'Social strategy', 'Brand positioning', 'Budget allocation'] },

    { id: 'sales', name: 'Sales Executive', icon: 'fa-handshake', category: 'business',
      fundamentals: ['Sales Process', 'CRM Systems', 'Product Knowledge', 'Negotiation', 'Sales Metrics'],
      concepts: ['Lead Generation', 'Sales Funnel', 'Account Management', 'Sales Analytics', 'B2B Sales'],
      topics: ['Sales Technology', 'Enterprise Sales', 'Customer Success', 'Sales Coaching', 'Territory Planning'],
      projects: ['Pipeline dashboard', 'Client presentation', 'Sales playbook', 'Territory plan'] },

    { id: 'hr', name: 'HR Manager', icon: 'fa-users', category: 'business',
      fundamentals: ['HR Functions', 'Employment Law', 'Compensation', 'Performance Management', 'Employee Relations'],
      concepts: ['Talent Acquisition', 'HRIS Systems', 'Org Development', 'Training & Development', 'HR Analytics'],
      topics: ['Recruitment', 'Employee Engagement', 'HR Compliance', 'Performance Reviews', 'HR Technology'],
      projects: ['Recruitment process', 'Employee handbook', 'Training program', 'HR dashboard'] },

    { id: 'ba', name: 'Business Analyst', icon: 'fa-clipboard-list', category: 'business',
      fundamentals: ['BABOK Framework', 'Requirements Gathering', 'Process Modeling', 'Data Analysis', 'Stakeholder Management'],
      concepts: ['Gap Analysis', 'UML Diagrams', 'Agile BA', 'Requirements Management', 'Business Case'],
      topics: ['Requirements Documentation', 'Process Improvement', 'SQL for Analysis', 'Jira/Confluence', 'Domain Knowledge'],
      projects: ['Requirements doc', 'Process diagram', 'Interview summary', 'SWOT analysis'] },

    { id: 'consultant', name: 'Consultant', icon: 'fa-briefcase', category: 'business',
      fundamentals: ['Business Strategy', 'Problem Solving', 'Data Analysis', 'Client Communication', 'Project Management'],
      concepts: ['Market Analysis', 'Operations Consulting', 'Change Management', 'Financial Modeling', 'IT Consulting'],
      topics: ['Strategy Frameworks', 'Operations', 'Technology', 'Financial Advisory', 'Industry Specialization'],
      projects: ['Case study', 'Optimization proposal', 'Market entry', 'Presentation deck'] },

    { id: 'entrepreneur', name: 'Entrepreneur', icon: 'fa-lightbulb', category: 'business',
      fundamentals: ['Business Model Canvas', 'Market Validation', 'Fundraising', 'Leadership', 'Financial Basics'],
      concepts: ['Product-Market Fit', 'Funding Stages', 'Team Building', 'Scaling', 'Exit Strategies'],
      topics: ['Pitch Deck Creation', 'MVP Development', 'Growth Hacking', 'Business Planning', 'Networking'],
      projects: ['Business plan', 'Pitch deck', 'MVP prototype', 'Market research'] },

    { id: 'project', name: 'Project Manager', icon: 'fa-tasks', category: 'business',
      fundamentals: ['PMBOK', 'Project Charter', 'Risk Management', 'Stakeholder Management', 'Quality Management'],
      concepts: ['Scope Management', 'Timeline Management', 'Resource Allocation', 'Budget Management', 'Earned Value'],
      topics: ['Agile/Scrum', 'Waterfall', 'PM Tools', 'PMP Certification', 'Hybrid Approaches'],
      projects: ['Project charter', 'Gantt chart', 'Risk register', 'Status report'] },

    { id: 'ceo', name: 'CEO/Executive', icon: 'fa-crown', category: 'business',
      fundamentals: ['Strategic Leadership', 'Financial Management', 'Board Relations', 'Org Design', 'Strategic Planning'],
      concepts: ['Corporate Governance', 'Business Ethics', 'M&A', 'Investor Relations', 'Crisis Management'],
      topics: ['Strategic Planning', 'Org Culture', 'Executive Communications', 'Leadership Development', 'Digital Transformation'],
      projects: ['Strategic plan', 'Board presentation', 'Executive dashboard', 'Leadership program'] },

    { id: 'accountant', name: 'Accountant', icon: 'fa-calculator', category: 'business',
      fundamentals: ['GAAP Principles', 'Financial Statements', 'Bookkeeping', 'Tax Basics', 'Excel'],
      concepts: ['AP/AR Management', 'Payroll', 'Auditing', 'Cost Accounting', 'Financial Analysis'],
      topics: ['QuickBooks/Xero', 'Tax Preparation', 'Forensic Accounting', 'Management Accounting', 'ERP Systems'],
      projects: ['Financial statements', 'Tax return', 'Budget proposal', 'Audit plan'] },

    { id: 'cfo', name: 'CFO', icon: 'fa-money-bill-wave', category: 'business',
      fundamentals: ['Corporate Finance', 'Financial Reporting', 'Treasury Management', 'Risk Management', 'Strategic Planning'],
      concepts: ['Capital Structure', 'Budgeting/Forecasting', 'Financial Modeling', 'Investor Relations', 'Compliance'],
      topics: ['M&A Support', 'Capital Raising', 'Financial Strategy', 'Risk Mitigation', 'Stakeholder Management'],
      projects: ['Financial strategy', 'Budget presentation', 'Capital plan', 'Risk framework'] },

    { id: 'supply', name: 'Supply Chain Manager', icon: 'fa-truck', category: 'business',
      fundamentals: ['Supply Chain Basics', 'Logistics', 'Inventory Management', 'Procurement', 'Operations'],
      concepts: ['Demand Planning', 'Vendor Management', 'Distribution', 'Warehousing', 'Sustainability'],
      topics: ['ERP Systems', 'Lean Six Sigma', 'Global Logistics', 'Risk Management', 'Technology Adoption'],
      projects: ['Supply chain analysis', 'Inventory optimization', 'Vendor evaluation', 'Logistics plan'] },

    { id: 'operations', name: 'Operations Manager', icon: 'fa-cogs', category: 'business',
      fundamentals: ['Operations Strategy', 'Process Design', 'Resource Planning', 'Quality Control', 'Performance Metrics'],
      concepts: ['Process Improvement', 'Capacity Planning', 'Lean Manufacturing', 'Workflow Optimization', 'Cost Reduction'],
      topics: ['Six Sigma', 'Automation', 'Project Management', 'Team Leadership', 'Vendor Relations'],
      projects: ['Process map', 'Improvement initiative', 'Operations playbook', 'KPI dashboard'] },

    // ============ DESIGN (10 careers) ============
    { id: 'uiux', name: 'UI/UX Designer', icon: 'fa-paint-brush', category: 'design',
      fundamentals: ['Design Thinking', 'User Research', 'Wireframing', 'Visual Design', 'Prototyping'],
      concepts: ['Figma/Sketch', 'Usability Testing', 'Information Architecture', 'Interaction Design', 'Design Systems'],
      topics: ['Material Design', 'Accessibility WCAG', 'Motion Design', 'Mobile Design', 'Portfolio Building'],
      projects: ['App redesign', 'Mental health app', 'Design system', 'UX research report'] },

    { id: 'graphic', name: 'Graphic Designer', icon: 'fa-palette', category: 'design',
      fundamentals: ['Design Principles', 'Color Theory', 'Typography', 'Layout Design', 'Adobe Creative Suite'],
      concepts: ['Brand Identity', 'Print Design', 'Digital Design', 'Photo Editing', 'Packaging'],
      topics: ['Adobe CC Mastery', 'Logo Design', 'Packaging Design', 'Social Media', 'Typography'],
      projects: ['Brand identity', 'Magazine layout', 'Advertisement', 'Portfolio website'] },

    { id: 'productdes', name: 'Product Designer', icon: 'fa-box', category: 'design',
      fundamentals: ['User-Centered Design', 'Prototyping', 'Design Systems', '3D Modeling', 'Ergonomics'],
      concepts: ['Industrial Design', 'Manufacturing Processes', 'Materials Selection', 'Cost Optimization', 'User Testing'],
      topics: ['CAD: Fusion 360', '3D Printing', 'Rapid Prototyping', 'DFM', 'Sustainability'],
      projects: ['Product prototype', 'Design concept', 'Ergonomic evaluation', 'Specification doc'] },

    { id: 'interior', name: 'Interior Designer', icon: 'fa-couch', category: 'design',
      fundamentals: ['Space Planning', 'Color & Materials', 'Lighting Design', 'Furniture Selection', 'Building Codes'],
      concepts: ['Residential Design', 'Commercial Design', 'Sustainable Design', 'Code Compliance', 'Project Management'],
      topics: ['AutoCAD/SketchUp', '3D Visualization', 'FF&E Selection', 'Healthcare Design', 'Hospitality'],
      projects: ['Residential project', 'Commercial plan', 'Renovation proposal', 'Rendering'] },

    { id: 'architect', name: 'Architect', icon: 'fa-building', category: 'design',
      fundamentals: ['Architectural History', 'Building Materials', 'Structural Systems', 'Environmental Design', 'Drawing'],
      concepts: ['CAD Software', '3D Modeling', 'Building Codes', 'Sustainable Design', 'Project Management'],
      topics: ['BIM Fundamentals', 'Urban Design', 'Interior Architecture', 'Portfolio', 'Real Estate Dev'],
      projects: ['Community center', 'Tiny house', 'Urban park', 'Adaptive reuse'] },

    { id: 'fashion', name: 'Fashion Designer', icon: 'fa-tshirt', category: 'design',
      fundamentals: ['Fashion Illustration', 'Textile Knowledge', 'Pattern Making', 'Garment Construction', 'Trend Analysis'],
      concepts: ['Design Development', 'Collection Planning', 'Fabric Selection', 'Costing', 'Brand Development'],
      topics: ['Adobe Illustrator', 'Sustainable Fashion', 'Fashion Marketing', 'Retail Planning', 'Portfolio Development'],
      projects: ['Collection design', 'Tech pack', 'Brand concept', 'Fashion show'] },

    { id: 'motion', name: 'Motion Designer', icon: 'fa-film', category: 'design',
      fundamentals: ['Animation Principles', 'Timing & Spacing', 'Storyboarding', 'Typography in Motion', 'Color Theory'],
      concepts: ['2D Animation', '3D Animation', 'Visual Effects', 'Sound Design', 'Rendering'],
      topics: ['After Effects', 'Cinema 4D', 'Character Animation', 'Motion Graphics', 'Stop Motion'],
      projects: ['Animated logo', 'Commercial spot', 'Music video', 'App animation'] },

    { id: 'uxres', name: 'UX Researcher', icon: 'fa-search', category: 'design',
      fundamentals: ['Research Methods', 'User Interviews', 'Survey Design', 'Usability Testing', 'Data Analysis'],
      concepts: ['Qualitative Research', 'Quantitative Research', 'Persona Development', 'Journey Mapping', 'Card Sorting'],
      topics: ['Research Planning', 'Moderated Testing', 'Analytics Interpretation', 'Accessibility Testing', 'Reporting'],
      projects: ['User research study', 'Persona development', 'Journey map', 'Research report'] },

    { id: 'visual', name: 'Visual Designer', icon: 'fa-vector-square', category: 'design',
      fundamentals: ['Visual Hierarchy', 'Grid Systems', 'Color Psychology', 'Typography', 'Brand Consistency'],
      concepts: ['Logo Design', 'Iconography', 'Illustration', 'Print Design', 'Digital Design'],
      topics: ['Design Tools', 'Brand Guidelines', 'Visual Identity', 'Presentation Design', 'Creative Direction'],
      projects: ['Brand guidelines', 'Icon set', 'Visual campaign', 'Design system'] },

    { id: 'webdes', name: 'Web Designer', icon: 'fa-globe', category: 'design',
      fundamentals: ['Web Design Principles', 'HTML/CSS Basics', 'Responsive Design', 'UI Patterns', 'Accessibility'],
      concepts: ['Wireframing', 'Prototyping', 'User Flows', 'Design Systems', 'Interaction Design'],
      topics: ['Figma/Adobe XD', 'CSS Frameworks', 'Animation', 'Performance', 'SEO Basics'],
      projects: ['Website redesign', 'Landing page', 'Design system', 'Portfolio site'] },

    // ============ FINANCE (10 careers) ============
    { id: 'financial', name: 'Financial Analyst', icon: 'fa-line-chart', category: 'finance',
      fundamentals: ['Financial Analysis', 'Excel Advanced', 'Accounting', 'Economics', 'Statistics'],
      concepts: ['Valuation: DCF', 'Budgeting', 'Risk Analysis', 'Reporting', 'Presentation'],
      topics: ['Financial Modeling', 'Equity Research', 'Credit Analysis', 'Treasury', 'ERP Systems'],
      projects: ['Stock analysis', 'Budget forecast', 'Investment memo', 'Dashboard'] },

    { id: 'investment', name: 'Investment Banker', icon: 'fa-chart-bar', category: 'finance',
      fundamentals: ['Financial Modeling', 'Valuation Methods', 'Capital Markets', 'M&A Basics', 'Excel'],
      concepts: ['IPO Process', 'Due Diligence', 'Term Sheets', 'Pitch Books', 'Deal Execution'],
      topics: ['Sector Coverage', 'Leveraged Finance', 'Restructuring', 'Private Equity', 'Capital Raising'],
      projects: ['M&A pitch', 'Valuation model', 'LBO model', 'Industry report'] },

    { id: 'accountant2', name: 'Chartered Accountant', icon: 'fa-file-invoice-dollar', category: 'finance',
      fundamentals: ['Financial Accounting', 'Management Accounting', 'Taxation', 'Auditing', 'Business Law'],
      concepts: ['Financial Reporting', 'Corporate Tax', 'Audit & Assurance', 'Forensic Accounting', 'Advisory'],
      topics: ['IFRS/GAAP', 'Tax Planning', 'Risk Assessment', 'Business Consulting', 'Financial Planning'],
      projects: ['Audit report', 'Tax return', 'Financial statements', 'Business plan'] },

    { id: 'risk', name: 'Risk Analyst', icon: 'fa-exclamation-triangle', category: 'finance',
      fundamentals: ['Risk Management', 'Quantitative Analysis', 'Financial Markets', 'Regulatory Framework', 'Data Analysis'],
      concepts: ['Credit Risk', 'Market Risk', 'Operational Risk', 'Enterprise Risk', 'Risk Modeling'],
      topics: ['VaR Models', 'Risk Scoring', 'Stress Testing', 'Compliance', 'Risk Reporting'],
      projects: ['Risk assessment', 'Model development', 'Risk dashboard', 'Policy document'] },

    { id: 'banker', name: 'Banker', icon: 'fa-money-check', category: 'finance',
      fundamentals: ['Banking Operations', 'Credit Analyses', 'Customer Service', 'Regulatory Compliance', 'Financial Products'],
      concepts: ['Lending', 'Deposit Products', 'Wealth Management', 'Trade Finance', 'Risk Management'],
      topics: ['Commercial Banking', 'Retail Banking', 'Credit Processing', 'Relationship Management', 'AML/KYC'],
      projects: ['Credit proposal', 'Customer profile', 'Product pitch', 'Process improvement'] },

    { id: 'insurance', name: 'Insurance Analyst', icon: 'fa-shield-alt', category: 'finance',
      fundamentals: ['Insurance Principles', 'Actuarial Science', 'Underwriting', 'Claims Management', 'Risk Assessment'],
      concepts: ['Life Insurance', 'Property & Casualty', 'Health Insurance', 'Reinsurance', 'Product Development'],
      topics: ['Actuarial Calculations', 'Pricing Models', 'Claims Analysis', 'Regulatory Compliance', 'Data Analytics'],
      projects: ['Policy analysis', 'Claims report', 'Pricing model', 'Risk assessment'] },

    { id: 'tax', name: 'Tax Specialist', icon: 'fa-landmark', category: 'finance',
      fundamentals: ['Tax Law', 'Income Tax', 'Corporate Tax', 'International Tax', 'Tax Planning'],
      concepts: ['Tax Compliance', 'Tax Advisory', 'Transfer Pricing', 'Tax Accounting', 'Tax Audits'],
      topics: ['Individual Tax', 'Corporate Tax', 'VAT/GST', 'Tax Technology', 'Estate Planning'],
      projects: ['Tax return', 'Tax planning strategy', 'Compliance review', 'Advisory memo'] },

    { id: 'wealth', name: 'Wealth Manager', icon: 'fa-gem', category: 'finance',
      fundamentals: ['Wealth Management', 'Portfolio Construction', 'Asset Allocation', 'Investment Advisory', 'Financial Planning'],
      concepts: ['Private Banking', 'Estate Planning', 'Tax Optimization', 'Risk Management', 'Client Relationships'],
      topics: ['Fund Selection', 'Alternative Investments', 'Performance Reporting', 'Regulatory Compliance', 'Digital Tools'],
      projects: ['Portfolio proposal', 'Investment policy', 'Client presentation', 'Performance review'] },

    { id: 'budget', name: 'Budget Analyst', icon: 'fa-piggy-bank', category: 'finance',
      fundamentals: ['Budgeting Basics', 'Financial Analysis', 'Forecasting', 'Variance Analysis', 'Reporting'],
      concepts: ['Operating Budget', 'Capital Budgeting', 'Resource Allocation', 'Cost Control', 'Process Improvement'],
      topics: ['Budget Systems', 'Financial Planning', 'Data Analysis', 'Stakeholder Management', 'Technology'],
      projects: ['Annual budget', 'Variance report', 'Budget presentation', 'Process optimization'] },

    { id: 'audit', name: 'Auditor', icon: 'fa-clipboard-check', category: 'finance',
      fundamentals: ['Audit Standards', 'Internal Controls', 'Risk Assessment', 'Documentation', 'Reporting'],
      concepts: ['Financial Audits', 'Internal Audit', 'Compliance Audit', 'IT Audit', 'Quality Control'],
      topics: ['Audit Planning', 'Testing Procedures', 'Findings Communication', 'Regulatory Requirements', 'Data Analytics'],
      projects: ['Audit plan', 'Testing workpapers', 'Management letter', 'Audit report'] },

    // ============ LAW (10 careers) ============
    { id: 'lawyer', name: 'Lawyer', icon: 'fa-gavel', category: 'law',
      fundamentals: ['Legal Research', 'Contract Law', 'Civil Procedure', 'Legal Writing', 'Client Communication'],
      concepts: ['Corporate Law', 'Litigation', 'Compliance', 'Intellectual Property', 'Employment Law'],
      topics: ['Practice Area Specialization', 'Legal Technology', 'Negotiation', 'Trial Advocacy', 'Pro Bono'],
      projects: ['Contract draft', 'Legal memo', 'Case brief', 'Client advice'] },

    { id: 'corporate', name: 'Corporate Lawyer', icon: 'fa-balance-scale', category: 'law',
      fundamentals: ['Corporate Governance', 'Securities Law', 'Contract Drafting', 'M&A', 'Regulatory Compliance'],
      concepts: ['Business Formation', 'Board Relations', 'Shareholder Rights', 'Disclosure Requirements', 'Due Diligence'],
      topics: ['Mergers & Acquisitions', 'Securities Regulation', 'Corporate Finance', 'Joint Ventures', 'Private Equity'],
      projects: ['M&A documentation', 'Corporate governance policy', 'Board resolutions', 'Compliance program'] },

    { id: 'litigator', name: 'Litigator', icon: 'fa-landmark', category: 'law',
      fundamentals: ['Civil Litigation', 'Trial Practice', 'Evidence', 'Legal Research', 'Client Counseling'],
      concepts: ['Discovery', 'Motion Practice', 'Settlement Negotiations', 'Trial Preparation', 'Appellate Practice'],
      topics: ['Commercial Litigation', 'Class Actions', 'Arbitration', 'Mediation', 'Civil Procedure'],
      projects: ['Pleading', 'Discovery request', 'Trial brief', 'Settlement agreement'] },

    { id: 'ip', name: 'IP Lawyer', icon: 'fa-lightbulb', category: 'law',
      fundamentals: ['Patent Law', 'Trademark Law', 'Copyright Law', 'Trade Secrets', 'IP Licensing'],
      concepts: ['IP Prosecution', 'IP Litigation', 'IP Transactions', 'Brand Protection', 'Technology Transfer'],
      topics: ['Patent Application', 'Trademark Registration', 'Copyright Protection', 'IP Portfolio', 'Due Diligence'],
      projects: ['Patent claim', 'Trademark application', 'Licensing agreement', 'IP strategy'] },

    { id: 'criminal', name: 'Criminal Lawyer', icon: 'fa-user-shield', category: 'law',
      fundamentals: ['Criminal Law', 'Constitutional Law', 'Evidence', 'Criminal Procedure', 'Client Representation'],
      concepts: ['Defense Strategy', 'Plea Bargaining', 'Trial Practice', 'Sentencing', 'Appeals'],
      topics: ['White Collar Crime', 'Drug Offenses', 'DUI/DWI', 'Juvenile Law', 'Federal Crimes'],
      projects: ['Defense strategy', 'Motion to dismiss', 'Sentencing memo', 'Appeal brief'] },

    { id: 'family', name: 'Family Lawyer', icon: 'fa-users', category: 'law',
      fundamentals: ['Family Law', 'Marriage/Divorce', 'Child Custody', 'Support Obligations', 'Mediation'],
      concepts: ['Divorce Proceedings', 'Child Custody', 'Spousal Support', 'Property Division', 'Prenuptial Agreements'],
      topics: ['Mediation', 'Collaborative Law', 'Adoption', 'Domestic Violence', 'Paternity'],
      projects: ['Divorce petition', 'Custody agreement', 'Support calculation', 'Settlement'] },

    { id: 'realestate2', name: 'Real Estate Lawyer', icon: 'fa-home', category: 'law',
      fundamentals: ['Property Law', 'Contract Law', 'Zoning Law', 'Title Examination', 'Closing Procedures'],
      concepts: ['Commercial Real Estate', 'Residential Transactions', 'Leases', 'Land Use', 'Development'],
      topics: ['Title Insurance', 'Due Diligence', 'Lease Negotiation', 'Zoning Compliance', 'Entity Formation'],
      projects: ['Purchase contract', 'Lease agreement', 'Title opinion', 'Due diligence checklist'] },

    { id: 'compliance', name: 'Compliance Officer', icon: 'fa-check-double', category: 'law',
      fundamentals: ['Regulatory Compliance', 'Risk Assessment', 'Policy Development', 'Training', 'Monitoring'],
      concepts: ['Corporate Compliance', 'Financial Regulations', 'Data Privacy', 'Industry Standards', 'Audit Support'],
      topics: ['Compliance Programs', 'Regulatory Reporting', 'Risk Management', 'Ethics', 'Technology'],
      projects: ['Compliance manual', 'Risk assessment', 'Training program', 'Audit response'] },

    { id: 'legaltech', name: 'Legal Tech Lawyer', icon: 'fa-laptop-code', category: 'law',
      fundamentals: ['Legal Operations', 'Technology Integration', 'Process Improvement', 'Data Analytics', 'Innovation'],
      concepts: ['Legal Software', 'Automation', 'AI in Law', 'E-Discovery', 'Cyber Law'],
      topics: ['Contract Management', 'E-Discovery Tools', 'Legal Analytics', 'Cloud Computing', 'Data Privacy'],
      projects: ['Tech implementation', 'Process automation', 'Tool evaluation', 'Training materials'] },

    { id: 'paralegal', name: 'Paralegal', icon: 'fa-file-contract', category: 'law',
      fundamentals: ['Legal Research', 'Document Preparation', 'Case Management', 'Filing Procedures', 'Ethics'],
      concepts: ['Litigation Support', 'Corporate Support', 'Legal Writing', 'Evidence Gathering', 'Client Relations'],
      topics: ['Legal Software', 'Trial Preparation', 'Contract Review', 'Database Management', 'Certification'],
      projects: ['Research memo', 'Document compilation', 'Case summary', 'Filing preparation'] }
  ];

  // Make roles globally accessible for chatbot
  window.roles = roles;

  // Category names
  const categoryNames = {
    tech: 'Technology',
    healthcare: 'Healthcare',
    business: 'Business',
    design: 'Design',
    finance: 'Finance',
    law: 'Law'
  };

  // DOM elements
  const nameSection = document.getElementById('nameSection');
  const mainDashboard = document.getElementById('mainDashboard');
  const submitBtn = document.getElementById('submitName');
  const nameInput = document.getElementById('nameInput');
  const userNameSpan = document.getElementById('userNameDisplay');
  const rolesGrid = document.getElementById('rolesGrid');
  const detailsBox = document.getElementById('detailsBox');
  const categoryTabs = document.getElementById('categoryTabs');

  let activeRoleId = null;
  let currentCategory = 'all';

  // Render category tabs
  function renderCategoryTabs() {
    let html = '<button class="cat-btn active" data-category="all">All</button>';
    Object.keys(categoryNames).forEach(cat => {
      const count = roles.filter(r => r.category === cat).length;
      html += '<button class="cat-btn" data-category="' + cat + '">' + categoryNames[cat] + ' (' + count + ')</button>';
    });
    categoryTabs.innerHTML = html;

    document.querySelectorAll('.cat-btn').forEach(btn => {
      btn.addEventListener('click', function() {
        document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        currentCategory = this.dataset.category;
        renderRoleButtons();
      });
    });
  }

  // Render role buttons
  function renderRoleButtons() {
    rolesGrid.innerHTML = '';
    let filteredRoles = roles;
    
    if (currentCategory !== 'all') {
      filteredRoles = roles.filter(r => r.category === currentCategory);
    }
    
    filteredRoles.forEach(role => {
      const btn = document.createElement('div');
      btn.className = 'role-btn';
      btn.innerHTML = '<i class="fas ' + role.icon + '"></i><span>' + role.name + '</span>';
      btn.addEventListener('click', function() {
        document.querySelectorAll('.role-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeRoleId = role.id;
        showRoleDetails(role);
      });
      rolesGrid.appendChild(btn);
    });
  }

  // Show role details with detailed information
  function showRoleDetails(role) {
    let html = '<div class="details-header"><i class="fas ' + role.icon + '"></i><h3>' + role.name + ' · Career Roadmap</h3></div>';
    html += '<div class="details-grid">';
    
    // Fundamentals
    html += '<div class="detail-card"><h4><i class="fas fa-seedling" style="color:#4267a0;"></i> Fundamentals</h4><ul>';
    role.fundamentals.forEach(item => { html += '<li>' + item + '</li>'; });
    html += '</ul></div>';
    
    // Concepts
    html += '<div class="detail-card"><h4><i class="fas fa-lightbulb" style="color:#4267a0;"></i> Core Concepts</h4><ul>';
    role.concepts.forEach(item => { html += '<li>' + item + '</li>'; });
    html += '</ul></div>';
    
    // Topics
    html += '<div class="detail-card"><h4><i class="fas fa-book-open" style="color:#4267a0;"></i> Topics to Learn</h4><ul>';
    role.topics.forEach(item => { html += '<li>' + item + '</li>'; });
    html += '</ul></div>';
    
    // Projects
    html += '<div class="detail-card"><h4><i class="fas fa-rocket" style="color:#4267a0;"></i> Project Ideas</h4><ul>';
    role.projects.forEach(item => { html += '<li>' + item + '</li>'; });
    html += '</ul></div>';
    
    html += '</div>';
    detailsBox.innerHTML = html;
  }

  // Handle name submit
  function handleNameSubmit() {
    let userName = nameInput.value.trim();
    if (userName === '') userName = 'future maker';
    userNameSpan.textContent = userName;
    nameSection.classList.add('hidden');
    mainDashboard.classList.remove('hidden');
    renderCategoryTabs();
    renderRoleButtons();
    
    // Show first role by default
    let filteredRoles = currentCategory === 'all' ? roles : roles.filter(r => r.category === currentCategory);
    if (filteredRoles.length > 0) {
      showRoleDetails(filteredRoles[0]);
    }
  }

  // Event listeners
  submitBtn.addEventListener('click', handleNameSubmit);
  nameInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') handleNameSubmit();
  });

  // ========== DARK MODE TOGGLE ==========
  const darkModeToggle = document.getElementById('darkModeToggle');
  const prefersDark = localStorage.getItem('darkMode') === 'true';

  if (prefersDark) {
    document.body.classList.add('dark-theme');
    darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
  }

  darkModeToggle.addEventListener('click', function() {
    document.body.classList.toggle('dark-theme');
    const isDark = document.body.classList.contains('dark-theme');
    localStorage.setItem('darkMode', isDark);
    darkModeToggle.innerHTML = isDark ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
  });
})();
