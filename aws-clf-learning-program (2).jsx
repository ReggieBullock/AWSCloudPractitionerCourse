import { useState, useEffect, useRef } from "react";

// ─── THEME ───────────────────────────────────────────────────────────────────
const T = {
  bg: "#0a0f1a",
  surface: "#111827",
  card: "#1a2235",
  border: "#1e2d45",
  orange: "#FF9900",
  orangeDim: "rgba(255,153,0,0.12)",
  orangeBorder: "rgba(255,153,0,0.25)",
  blue: "#3b82f6",
  green: "#22c55e",
  red: "#ef4444",
  yellow: "#eab308",
  text: "#e2e8f0",
  muted: "#64748b",
  subtle: "#94a3b8",
};

// ─── 7-DAY COURSE CONTENT ────────────────────────────────────────────────────
const COURSE = [
  {
    day: 1,
    title: "Cloud Concepts & AWS Fundamentals",
    emoji: "☁️",
    domain: "Cloud Concepts (24%)",
    duration: "3–4 hrs",
    sections: [
      {
        title: "What is Cloud Computing?",
        content: `Cloud computing is the on-demand delivery of IT resources over the internet with pay-as-you-go pricing. Instead of buying, owning, and maintaining physical data centers and servers, you can access technology services — such as computing power, storage, and databases — on an as-needed basis from a cloud provider like Amazon Web Services (AWS).

**The 5 Characteristics of Cloud Computing (NIST):**
1. **On-demand self-service** — Provision resources without human interaction
2. **Broad network access** — Available over the network via standard mechanisms
3. **Resource pooling** — Provider resources pooled to serve multiple consumers
4. **Rapid elasticity** — Resources can scale up or down quickly
5. **Measured service** — Usage is monitored, controlled, and reported

**Cloud Deployment Models:**
- **Public Cloud** — AWS, Azure, GCP. Resources owned and operated by third-party providers
- **Private Cloud** — Dedicated infrastructure operated solely for one organization
- **Hybrid Cloud** — Combination of public and private clouds, connected together`,
      },
      {
        title: "6 Advantages of Cloud Computing",
        content: `AWS defines these key advantages of moving to the cloud:

1. **Trade fixed expense for variable expense** — Pay only for what you consume
2. **Benefit from massive economies of scale** — AWS's scale reduces costs for everyone
3. **Stop guessing capacity** — Scale up or down as needed in minutes
4. **Increase speed and agility** — Deploy in minutes, not weeks
5. **Stop spending money on data centers** — Focus on your customers, not infrastructure
6. **Go global in minutes** — Deploy in multiple regions worldwide instantly

**Key Cloud Concepts to Know:**
- **High Availability** — Systems designed to operate continuously without failure for long periods
- **Fault Tolerance** — System continues operating even if a component fails
- **Scalability** — Ability to grow to handle increased demand
- **Elasticity** — Ability to scale both up AND down automatically
- **Agility** — Speed of innovation and deployment
- **Durability** — Data will persist and not be lost (e.g. S3 offers 11 9s = 99.999999999%)`,
      },
      {
        title: "AWS Global Infrastructure",
        content: `AWS operates a global infrastructure to deliver services with low latency and high availability.

**Regions:**
- A Region is a physical geographic area containing multiple data centers
- AWS has 33+ regions worldwide (growing)
- Each Region is independent and isolated from other Regions
- You choose which Region to deploy in based on: latency, compliance, cost, service availability

**Availability Zones (AZs):**
- Each Region has 2–6 AZs (average 3)
- An AZ is one or more discrete data centers with redundant power, networking, and connectivity
- AZs within a Region are connected via high-speed, low-latency private fiber
- Deploying across multiple AZs provides High Availability

**Edge Locations:**
- Points of presence (PoPs) used by CloudFront CDN and Route 53
- 400+ edge locations globally
- Cache content closer to end users for low-latency delivery
- NOT the same as AZs or Regions

**Local Zones:** Extensions of AWS Regions closer to large cities for ultra-low latency
**Wavelength Zones:** Infrastructure for 5G networks (telecommunications edge computing)`,
      },
      {
        title: "Cloud Service Models",
        content: `**IaaS — Infrastructure as a Service**
- You manage: OS, runtime, middleware, applications, data
- AWS manages: virtualization, servers, storage, networking
- Example: Amazon EC2
- Most control, most responsibility

**PaaS — Platform as a Service**
- You manage: applications and data
- AWS manages: everything below the application layer
- Example: AWS Elastic Beanstalk, AWS RDS
- Less control, less responsibility

**SaaS — Software as a Service**
- You manage: nothing (just use the software)
- AWS manages: everything
- Example: AWS Chime, Salesforce (on AWS)
- Least control, least responsibility

**Shared Responsibility Model Preview:**
- AWS is responsible for security **OF** the cloud (hardware, software, networking, facilities)
- Customers are responsible for security **IN** the cloud (data, OS config, network config, IAM)

**Exam Tip:** Know which service model each AWS service falls into. EC2 = IaaS. Elastic Beanstalk = PaaS. Simple Email Service = SaaS.`,
      },
    ],
    keyPoints: [
      "5 NIST characteristics of cloud computing",
      "6 advantages of cloud (trade CAPEX for OPEX is #1)",
      "Region > AZ > Edge Location hierarchy",
      "IaaS vs PaaS vs SaaS — know examples of each",
      "Availability vs Durability vs Fault Tolerance",
      "Elasticity ≠ Scalability (elasticity = auto scale up AND down)",
    ],
  },
  {
    day: 2,
    title: "Security & Compliance",
    emoji: "🔐",
    domain: "Security & Compliance (30%)",
    duration: "3–4 hrs",
    sections: [
      {
        title: "Shared Responsibility Model",
        content: `The Shared Responsibility Model is one of the most tested topics on the exam.

**AWS Responsibility — Security OF the Cloud:**
- Physical security of data centers
- Hardware and software infrastructure
- Network infrastructure
- Virtualization layer / hypervisor
- Managed services (when AWS manages the underlying infrastructure)

**Customer Responsibility — Security IN the Cloud:**
- Customer data and encryption
- Operating system, network, and firewall configuration
- Identity and Access Management (IAM)
- Client-side and server-side encryption
- Network traffic protection

**Shared Responsibility by Service Type:**
| Service | AWS Manages | Customer Manages |
|---------|-------------|------------------|
| EC2 (IaaS) | Hardware, hypervisor | OS, patches, firewall, apps |
| RDS (PaaS) | OS, DB engine patches | DB config, data, user access |
| S3 (Object Storage) | Infrastructure, durability | Bucket policies, encryption, access |
| Lambda (Serverless) | Everything except code | Function code, IAM roles |

**Exam Tip:** "Who is responsible for patching the operating system on EC2?" → The CUSTOMER. "Who patches the RDS database engine?" → AWS.`,
      },
      {
        title: "Identity and Access Management (IAM)",
        content: `IAM is the service for managing access to AWS resources. It is FREE and global (not region-specific).

**IAM Components:**
- **Users** — Individual people or applications that need access to AWS
- **Groups** — Collections of users sharing the same permissions
- **Roles** — Temporary credentials assumed by services or users (not permanent)
- **Policies** — JSON documents that define permissions (Allow/Deny)

**IAM Best Practices:**
1. Lock away your root account — use it only for initial setup
2. Enable MFA for root and all users
3. Create individual IAM users — never share credentials
4. Use groups to assign permissions
5. Grant least privilege — only permissions needed to do the job
6. Use roles for applications running on EC2
7. Rotate credentials regularly
8. Use IAM Access Analyzer to audit permissions

**IAM Policy Structure:**
- Effect: Allow or Deny
- Action: What API calls are permitted (e.g., s3:GetObject)
- Resource: Which resources (e.g., specific S3 bucket ARN)
- Explicit Deny always overrides Allow

**Root Account:** Created when you open AWS account. Has full access. Should be locked down immediately with MFA.

**MFA (Multi-Factor Authentication):** Adds a second layer of verification. Recommended for all accounts, required for root.`,
      },
      {
        title: "AWS Security Services",
        content: `**Amazon GuardDuty**
- Intelligent threat detection service
- Uses ML, anomaly detection, and threat intelligence
- Monitors CloudTrail, VPC Flow Logs, DNS logs
- Does NOT require agents — enabled in minutes
- Generates findings categorized by severity

**AWS Shield**
- DDoS (Distributed Denial of Service) protection
- **Shield Standard** — FREE, automatic, protects all AWS customers
- **Shield Advanced** — $3,000/month, adds 24/7 DDoS response team, financial protection

**AWS WAF (Web Application Firewall)**
- Protects web applications from common exploits (SQL injection, XSS)
- Rules to filter malicious web traffic
- Works with CloudFront, ALB, API Gateway
- You define what to block/allow

**AWS Inspector**
- Automated security vulnerability assessments
- Scans EC2 instances and container images
- Finds software vulnerabilities and unintended network exposure

**AWS Security Hub**
- Central dashboard for security alerts and compliance status
- Aggregates findings from GuardDuty, Inspector, Macie, etc.
- Checks against security standards (CIS, PCI DSS)

**Amazon Macie**
- Uses ML to discover, classify, and protect sensitive data in S3
- Identifies PII (personally identifiable information)
- Great for compliance (GDPR, HIPAA)

**AWS CloudTrail**
- Records ALL API calls made in your AWS account
- Who did what, when, from where
- Enabled by default, 90-day history free
- Critical for security auditing and compliance`,
      },
      {
        title: "Compliance & Governance",
        content: `**AWS Compliance Programs**
AWS maintains compliance with global standards and certifications:
- SOC 1, 2, 3
- PCI DSS (payment cards)
- HIPAA (healthcare)
- ISO 27001
- GDPR (Europe)
- FedRAMP (US government)

**AWS Artifact**
- Self-service portal for AWS compliance reports and agreements
- Download audit reports (SOC, PCI, ISO)
- Review and accept agreements (BAA for HIPAA, etc.)
- FREE to use

**AWS Config**
- Tracks configuration changes to AWS resources over time
- Enables compliance auditing — "was this resource compliant 30 days ago?"
- Creates a timeline of resource configuration history
- Triggers alerts when resources drift from desired state

**AWS Key Management Service (KMS)**
- Create and manage cryptographic keys
- Integrates with most AWS services for encryption
- Customer Master Keys (CMKs) — you control
- AWS Managed Keys — AWS manages on your behalf

**AWS Secrets Manager**
- Store, rotate, and retrieve credentials, API keys, passwords
- Automatic rotation for RDS, Redshift, DocumentDB credentials
- Replaces hardcoded secrets in code

**AWS Certificate Manager (ACM)**
- Provision, manage, and deploy SSL/TLS certificates
- Free for certificates used with AWS services
- Auto-renewal`,
      },
    ],
    keyPoints: [
      "Shared Responsibility: AWS = OF the cloud, Customer = IN the cloud",
      "IAM: Users, Groups, Roles, Policies — KNOW the difference",
      "Root account: lock it down with MFA immediately",
      "GuardDuty = threat detection, Inspector = vulnerability scanning",
      "Shield Standard = FREE DDoS protection",
      "CloudTrail = audit trail for ALL API calls",
      "AWS Artifact = compliance reports portal",
      "Least privilege principle for IAM",
    ],
  },
  {
    day: 3,
    title: "Compute & Networking",
    emoji: "⚡",
    domain: "Cloud Technology & Services (34%)",
    duration: "4–5 hrs",
    sections: [
      {
        title: "Amazon EC2 — Elastic Compute Cloud",
        content: `EC2 provides resizable virtual servers (instances) in the cloud. It is the most fundamental AWS compute service.

**EC2 Instance Types:**
- **General Purpose** (t3, m5) — Balanced CPU/memory; web servers, dev environments
- **Compute Optimized** (c5) — High CPU; batch processing, gaming, ML inference
- **Memory Optimized** (r5, x1) — High RAM; in-memory databases, real-time big data
- **Storage Optimized** (i3, d2) — High I/O; databases, data warehouses
- **Accelerated Computing** (p3, g4) — GPUs; ML training, graphics rendering

**EC2 Pricing Models:**
| Model | Discount | Best For |
|-------|----------|----------|
| On-Demand | None (baseline) | Short-term, unpredictable workloads |
| Reserved (1 or 3 yr) | Up to 72% | Steady-state predictable workloads |
| Savings Plans (1 or 3 yr) | Up to 72% | Flexible — applies across instance types |
| Spot | Up to 90% | Fault-tolerant, flexible workloads; can be interrupted |
| Dedicated Host | Variable | Compliance/licensing requirements |

**EC2 Auto Scaling**
- Automatically add/remove EC2 instances based on demand
- **Scale Out** = add instances (horizontal)
- **Scale In** = remove instances
- Works with Elastic Load Balancing
- Policies: Target tracking, Step scaling, Scheduled

**Elastic Load Balancing (ELB)**
- Automatically distributes traffic across multiple EC2 instances
- Types: Application LB (HTTP/HTTPS, Layer 7), Network LB (TCP, Layer 4, ultra-high performance), Gateway LB (third-party appliances)`,
      },
      {
        title: "Serverless & Containers",
        content: `**AWS Lambda**
- Run code without provisioning or managing servers
- Pay only for compute time used (per invocation + duration)
- Supports Node.js, Python, Java, Go, C#, Ruby, and more
- Max execution: 15 minutes
- Triggers: API Gateway, S3, DynamoDB, SNS, SQS, CloudWatch Events
- Scales automatically from 0 to thousands of concurrent executions

**AWS Elastic Beanstalk**
- PaaS — deploy and manage applications without worrying about infrastructure
- You upload code; Beanstalk handles deployment, scaling, load balancing, health monitoring
- Supports: Java, .NET, PHP, Node.js, Python, Ruby, Go, Docker
- You still have access to underlying EC2 instances

**Amazon ECS — Elastic Container Service**
- Fully managed container orchestration service
- Run Docker containers on AWS
- Two launch modes: EC2 (you manage servers) or Fargate (serverless)

**AWS Fargate**
- Serverless compute engine for containers (ECS and EKS)
- No servers to manage — just define CPU and memory requirements
- Pay only for resources containers use

**Amazon EKS — Elastic Kubernetes Service**
- Managed Kubernetes service on AWS
- AWS manages the Kubernetes control plane
- Use when you need Kubernetes compatibility`,
      },
      {
        title: "Networking — VPC & More",
        content: `**Amazon VPC (Virtual Private Cloud)**
- Logically isolated section of AWS cloud
- You control: IP address ranges, subnets, route tables, network gateways
- **Public Subnet** — resources accessible from internet (has route to Internet Gateway)
- **Private Subnet** — resources NOT accessible from internet

**VPC Key Components:**
- **Internet Gateway (IGW)** — Connects VPC to the internet
- **NAT Gateway** — Allows private subnet resources to reach internet (outbound only); placed in public subnet
- **Security Groups** — Virtual firewall for EC2 instances (stateful, instance-level)
- **Network ACLs (NACLs)** — Subnet-level firewall (stateless, processed in order)
- **VPC Peering** — Connect two VPCs privately

**Security Groups vs NACLs:**
| Feature | Security Groups | NACLs |
|---------|----------------|-------|
| Level | Instance | Subnet |
| State | Stateful | Stateless |
| Rules | Allow only | Allow and Deny |
| Evaluation | All rules | In order, first match |

**AWS Direct Connect**
- Dedicated private network connection from on-premises to AWS
- More consistent latency than internet; doesn't use public internet
- Takes weeks to provision; higher cost

**AWS VPN**
- Encrypted connection over public internet to AWS
- Faster to set up than Direct Connect; less consistent

**Amazon Route 53**
- AWS's DNS service
- Register domain names, route traffic globally
- Routing policies: Simple, Weighted, Latency, Failover, Geolocation, Geoproximity, Multi-value`,
      },
      {
        title: "Other Compute Services",
        content: `**AWS Lightsail**
- Simple virtual servers, databases, storage, and networking
- Designed for simpler workloads and beginners
- Fixed monthly pricing; easy to use
- Good for: blogs, simple websites, dev environments

**AWS Batch**
- Fully managed batch processing at any scale
- Run batch jobs as Docker containers
- Schedules and runs batch workloads efficiently
- No servers to manage

**AWS Outposts**
- AWS infrastructure deployed in your own data center
- Run AWS services on-premises
- Same AWS APIs, tools, and hardware as in the cloud
- For workloads requiring low latency or local data processing

**Amazon Lightsail vs EC2:**
- Lightsail = simplified, fixed price, best for simple apps
- EC2 = full control, flexible, complex pricing, best for most workloads

**AWS CloudFront (CDN)**
- Content Delivery Network with 400+ edge locations
- Caches content near users for low latency
- Integrates with S3, EC2, ALB, Lambda@Edge
- Also provides DDoS protection via AWS Shield Standard
- Supports static and dynamic content

**API Gateway**
- Create, publish, maintain, monitor, and secure APIs
- Works with Lambda to create serverless APIs
- Handles authentication, throttling, caching, versioning`,
      },
    ],
    keyPoints: [
      "EC2 pricing: On-Demand → Reserved/Savings Plans → Spot (cheapest, interruptible)",
      "Lambda = serverless, event-driven, pay per use, max 15 min",
      "Auto Scaling = scale out/in; ELB = distribute traffic",
      "VPC = isolated network; Public subnet has IGW, Private uses NAT Gateway",
      "Security Groups = stateful instance-level; NACLs = stateless subnet-level",
      "CloudFront = CDN for low-latency global content delivery",
      "Direct Connect = private dedicated line; VPN = encrypted over internet",
      "Fargate = serverless containers (no EC2 management)",
    ],
  },
  {
    day: 4,
    title: "Storage & Databases",
    emoji: "🗄️",
    domain: "Cloud Technology & Services (34%)",
    duration: "3–4 hrs",
    sections: [
      {
        title: "Amazon S3 — Simple Storage Service",
        content: `S3 is AWS's object storage service — one of the most important services to understand.

**Key S3 Facts:**
- Object storage (files, images, videos, backups)
- Unlimited storage; individual objects up to 5TB
- 99.999999999% (11 nines) durability
- Globally unique bucket names
- Data stored regionally but accessible globally
- NOT a file system — cannot be mounted like a drive

**S3 Storage Classes (most to least expensive):**
1. **S3 Standard** — Frequently accessed data; low latency; most expensive
2. **S3 Intelligent-Tiering** — Auto-moves data between tiers based on access patterns
3. **S3 Standard-IA** (Infrequent Access) — Less frequent; retrieval fee; lower storage cost
4. **S3 One Zone-IA** — Same as Standard-IA but one AZ only; lower cost, less resilient
5. **S3 Glacier Instant Retrieval** — Archive; millisecond retrieval
6. **S3 Glacier Flexible Retrieval** — Archive; minutes to hours retrieval
7. **S3 Glacier Deep Archive** — Cheapest; 12-hour retrieval; for long-term archiving

**S3 Security:**
- Bucket policies (resource-based)
- IAM policies (identity-based)
- S3 Block Public Access (recommended to enable)
- Server-side encryption (SSE-S3, SSE-KMS, SSE-C)
- Versioning — keep multiple versions of objects
- MFA Delete — require MFA to delete versions

**S3 Features:**
- **Static Website Hosting** — Host static websites from S3
- **S3 Transfer Acceleration** — Faster uploads using CloudFront edge locations
- **S3 Lifecycle Policies** — Automatically transition or delete objects
- **Cross-Region Replication (CRR)** — Replicate objects to another region`,
      },
      {
        title: "Other Storage Services",
        content: `**Amazon EBS — Elastic Block Store**
- Block storage volumes for EC2 instances
- Like a hard drive attached to your EC2
- Persists independently from EC2 instance life
- One EBS volume can only be attached to ONE EC2 at a time (usually)
- AZ-specific (same AZ as EC2 instance)
- Types: gp3 (general purpose SSD), io2 (high IOPS), st1 (throughput HDD), sc1 (cold HDD)

**Amazon EFS — Elastic File System**
- Managed NFS (Network File System) for Linux
- Can be mounted by MULTIPLE EC2 instances simultaneously
- Scales automatically; pay per use
- Regional (spans multiple AZs)
- More expensive than EBS per GB

**Amazon S3 vs EBS vs EFS:**
| Feature | S3 | EBS | EFS |
|---------|-----|-----|-----|
| Type | Object | Block | File |
| Access | Via API/URL | One EC2 | Many EC2s |
| Use Case | Backup, static | Boot volumes | Shared file system |
| Scalability | Unlimited | Fixed size | Auto-scales |

**AWS Storage Gateway**
- Hybrid storage: connects on-premises apps to AWS storage
- Types: File Gateway (S3), Volume Gateway (EBS), Tape Gateway (Glacier)
- Great for backup, archiving, and disaster recovery

**AWS Snow Family (Edge Computing & Data Transfer):**
- **Snowcone** — Smallest; 8TB; portable; can run edge computing
- **Snowball Edge** — 80TB; compute capabilities for edge locations
- **Snowmobile** — 100 PB; literal truck; for massive migrations`,
      },
      {
        title: "Databases — Relational",
        content: `**Amazon RDS — Relational Database Service**
- Managed relational database service
- Supports: MySQL, PostgreSQL, MariaDB, Oracle, SQL Server, Amazon Aurora
- AWS manages: OS patching, backups, scaling, failover
- You manage: database configuration, schema, data

**RDS Key Features:**
- **Multi-AZ** — Synchronous standby replica in another AZ for High Availability (NOT for read scaling)
- **Read Replicas** — Asynchronous copies for READ scaling (not HA)
- **Automated Backups** — Daily snapshots + transaction logs; point-in-time recovery
- **Encryption** — At rest (KMS) and in transit (SSL)

**Amazon Aurora**
- AWS's proprietary cloud-native relational database
- MySQL and PostgreSQL compatible
- 5x faster than MySQL, 3x faster than PostgreSQL
- Auto-scales storage (10GB to 128TB)
- 6 copies of data across 3 AZs
- Aurora Serverless — auto-scales compute based on demand
- Aurora Global Database — low-latency reads across regions

**When to use RDS vs Aurora:**
- RDS: When you need specific engines (Oracle, SQL Server), or existing MySQL/PostgreSQL
- Aurora: When you need AWS-native, high performance, and MySQL/PostgreSQL compatibility`,
      },
      {
        title: "Databases — Non-Relational & Others",
        content: `**Amazon DynamoDB**
- Fully managed NoSQL database (key-value and document)
- Single-digit millisecond performance at ANY scale
- Serverless — no servers to manage; auto-scales
- Built-in HA across multiple AZs
- Global Tables — replicate across multiple regions
- DynamoDB Streams — capture item changes for processing
- DynamoDB Accelerator (DAX) — in-memory cache; microsecond latency

**Amazon ElastiCache**
- In-memory caching service
- Supports **Redis** and **Memcached**
- Reduces database load by caching frequent queries
- Sub-millisecond latency
- Great for session management, leaderboards, real-time analytics

**Amazon Redshift**
- Fully managed data warehouse
- For OLAP (Online Analytical Processing) — not OLTP
- Analyze petabyte-scale data
- Uses columnar storage and parallel query execution
- Integrates with S3, Glue, QuickSight

**AWS Database Summary:**
| Need | Service |
|------|---------|
| Relational / SQL | RDS, Aurora |
| NoSQL key-value | DynamoDB |
| In-memory cache | ElastiCache |
| Data warehouse analytics | Redshift |
| Graph database | Neptune |
| Time-series | Timestream |
| Ledger / immutable | QLDB |

**Amazon DocumentDB**
- MongoDB-compatible document database
- Fully managed by AWS

**Amazon Neptune**
- Fully managed graph database
- For highly connected datasets (social networks, recommendation engines)`,
      },
    ],
    keyPoints: [
      "S3 = object storage, 11 nines durability, unlimited storage, globally unique names",
      "S3 storage classes: Standard → IA → Glacier (cheaper but slower retrieval)",
      "EBS = block storage for one EC2; EFS = shared file storage for many EC2s",
      "RDS Multi-AZ = High Availability; Read Replicas = read performance",
      "Aurora = cloud-native, MySQL/PostgreSQL compatible, faster, auto-scales",
      "DynamoDB = NoSQL, serverless, millisecond latency at any scale",
      "Redshift = data warehouse for analytics (not operational databases)",
      "ElastiCache = in-memory caching to reduce database load",
    ],
  },
  {
    day: 5,
    title: "Application Services & Management",
    emoji: "🔧",
    domain: "Cloud Technology & Services (34%)",
    duration: "3–4 hrs",
    sections: [
      {
        title: "Messaging & Integration Services",
        content: `**Amazon SQS — Simple Queue Service**
- Fully managed message queuing service
- Decouples application components
- Messages stored in queue until processed (up to 14 days)
- Pull-based (consumers poll the queue)
- **Standard Queue** — At-least-once delivery, best-effort ordering
- **FIFO Queue** — Exactly-once processing, strict ordering
- Dead Letter Queues (DLQ) — Handle failed message processing

**Amazon SNS — Simple Notification Service**
- Fully managed pub/sub messaging service
- Push-based (pushes messages to subscribers)
- One message → multiple subscribers
- Subscribers: SQS, Lambda, HTTP/HTTPS endpoints, email, SMS, mobile push
- Used for fan-out patterns

**SQS vs SNS:**
- SQS: One consumer processes each message (queue)
- SNS: Many subscribers receive each message (pub/sub)
- Often used together: SNS → multiple SQS queues (fan-out)

**Amazon EventBridge**
- Serverless event bus
- Connect applications using events from AWS services and SaaS apps
- Rule-based routing of events to targets
- Replaces CloudWatch Events (same underlying service)

**AWS Step Functions**
- Coordinate multiple AWS services into serverless workflows
- Visual workflow editor
- State machines to orchestrate Lambda, ECS, DynamoDB, and more

**Amazon Kinesis**
- Real-time data streaming platform
- **Kinesis Data Streams** — Capture and process real-time data
- **Kinesis Data Firehose** — Load streaming data to S3, Redshift, Elasticsearch
- **Kinesis Data Analytics** — Analyze streaming data with SQL`,
      },
      {
        title: "Monitoring & Management Tools",
        content: `**Amazon CloudWatch**
- Monitoring service for AWS resources and applications
- **Metrics** — CPU, network, disk utilization; custom metrics
- **Logs** — Collect, monitor, and analyze log files
- **Alarms** — Trigger notifications or Auto Scaling actions
- **Dashboards** — Visualize metrics in real-time
- **Events/EventBridge** — Respond to changes in your AWS environment

**AWS CloudTrail**
- Records ALL API calls and actions in your AWS account
- Who, what, when, where for every API call
- Audit log for security and compliance
- Enabled by default (90 days); create trails for longer retention
- Different from CloudWatch: CloudTrail = WHO did what; CloudWatch = HOW is it performing

**AWS Config**
- Tracks resource configuration changes over time
- Compliance auditing — check if resources match rules
- Provides history and change notifications
- Example rule: "Are all S3 buckets encrypted?"

**AWS Trusted Advisor**
- Automated advisor that recommends improvements across 5 categories:
  1. Cost Optimization
  2. Performance
  3. Security
  4. Fault Tolerance
  5. Service Limits
- **Basic/Developer** support: 6 security checks free
- **Business/Enterprise** support: Full checks + programmatic access

**AWS Systems Manager**
- Unified operations hub for AWS resources
- **Parameter Store** — Secure storage for configuration data and secrets
- **Session Manager** — Secure EC2 access without SSH keys or bastion hosts
- **Patch Manager** — Automate OS patching
- **Run Command** — Execute commands on EC2 at scale

**AWS Personal Health Dashboard**
- Personalized view of AWS service health affecting YOUR resources
- Different from Service Health Dashboard (all AWS customers)`,
      },
      {
        title: "Developer & Deployment Tools",
        content: `**AWS CloudFormation**
- Infrastructure as Code (IaC) service
- Define AWS resources in JSON or YAML templates
- Create, update, and delete infrastructure as a unit (stack)
- Free — only pay for resources created
- Drift detection — identify when resources have changed from template

**AWS CDK — Cloud Development Kit**
- Define cloud infrastructure using familiar programming languages (Python, TypeScript, Java, etc.)
- Compiles to CloudFormation templates
- More developer-friendly than raw CloudFormation YAML

**AWS CodePipeline**
- Fully managed CI/CD service
- Automate build, test, and deploy phases
- Integrates with CodeCommit, CodeBuild, CodeDeploy, GitHub

**AWS CodeCommit** — Managed Git repositories (like GitHub on AWS)
**AWS CodeBuild** — Fully managed build service (compiles code, runs tests)
**AWS CodeDeploy** — Automates application deployments to EC2, Lambda, ECS

**AWS Elastic Beanstalk**
- PaaS — deploy applications without managing infrastructure
- Automatically handles capacity, load balancing, scaling, health monitoring
- You upload code; Beanstalk does the rest

**AWS OpsWorks**
- Configuration management using Chef and Puppet
- Automate server configuration and deployments

**AWS Amplify**
- Build full-stack web and mobile apps quickly
- Hosting, authentication, APIs, storage, analytics
- Good for front-end developers deploying to AWS`,
      },
      {
        title: "AI/ML & Analytics Services",
        content: `**AI/ML Services (No ML expertise required):**
- **Amazon Rekognition** — Image and video analysis (face detection, object recognition)
- **Amazon Comprehend** — Natural language processing (sentiment, entities)
- **Amazon Translate** — Neural machine translation
- **Amazon Polly** — Text to speech
- **Amazon Transcribe** — Speech to text
- **Amazon Lex** — Build conversational chatbots (powers Alexa)
- **Amazon Kendra** — Intelligent search powered by ML
- **Amazon Personalize** — Real-time personalized recommendations
- **Amazon SageMaker** — Build, train, and deploy ML models

**Analytics Services:**
- **Amazon Athena** — Serverless SQL queries on S3 data; pay per query; no infrastructure
- **Amazon QuickSight** — Business intelligence and visualization (BI dashboards)
- **AWS Glue** — Serverless ETL (Extract, Transform, Load) service; data catalog
- **Amazon EMR** — Managed Hadoop/Spark clusters for big data processing
- **Amazon OpenSearch** — Search and analytics (formerly Elasticsearch)
- **AWS Lake Formation** — Set up secure data lakes on S3 quickly

**Migration Services:**
- **AWS Database Migration Service (DMS)** — Migrate databases to AWS with minimal downtime
- **AWS Server Migration Service (SMS)** — Migrate on-premises VMs to AWS
- **AWS Migration Hub** — Track migration projects centrally
- **AWS Application Discovery Service** — Discover on-premises applications for migration planning`,
      },
    ],
    keyPoints: [
      "SQS = message queue (pull), SNS = pub/sub notifications (push)",
      "CloudWatch = performance monitoring, logs, alarms",
      "CloudTrail = API audit log (who did what)",
      "Trusted Advisor = 5 pillars: Cost, Performance, Security, Fault Tolerance, Limits",
      "CloudFormation = Infrastructure as Code (JSON/YAML templates)",
      "DynamoDB + Lambda + API Gateway = classic serverless architecture",
      "Athena = SQL queries on S3 (serverless, no infrastructure)",
      "SageMaker = custom ML; Rekognition/Comprehend/etc = pre-built AI",
    ],
  },
  {
    day: 6,
    title: "Billing, Pricing & Support",
    emoji: "💰",
    domain: "Billing, Pricing & Support (16%)",
    duration: "2–3 hrs",
    sections: [
      {
        title: "AWS Pricing Fundamentals",
        content: `**Three Fundamental Pricing Drivers:**
1. **Compute** — Amount and duration of compute resources consumed
2. **Storage** — Amount of data stored
3. **Data Transfer** — Data transferred OUT of AWS (inbound is almost always free)

**Key Pricing Rules:**
- Pay-as-you-go — Only pay for what you use
- Pay less when you reserve — Commit upfront for discounts
- Pay less with volume — Tiered pricing (more use = lower per-unit cost)
- No termination fees — Stop paying when you stop using

**Free Tier:**
AWS offers free usage for new accounts (12 months) and always-free services:
- EC2 t2.micro (750 hrs/month for 12 months)
- S3 5GB, 20,000 GET requests (12 months)
- Lambda 1 million requests always free
- DynamoDB 25GB always free
- CloudFront 1TB data transfer always free

**Total Cost of Ownership (TCO):**
- Compare on-premises vs cloud costs
- Include: hardware, software licenses, facilities, power, cooling, staff
- AWS TCO Calculator helps estimate savings
- Cloud typically reduces TCO by 20-60%

**AWS Pricing Calculator**
- Free tool to estimate costs before deploying
- Model your workload and see projected costs
- Share estimates via URL`,
      },
      {
        title: "Cost Management Tools",
        content: `**AWS Cost Explorer**
- Visualize, understand, and manage AWS costs and usage over time
- Analyze up to 13 months of historical data
- Forecast future costs based on trends
- Filter by service, region, linked account, tags
- Reserved Instance recommendations

**AWS Budgets**
- Set custom cost and usage budgets
- Alerts when you exceed (or are forecasted to exceed) thresholds
- Four types: Cost, Usage, Savings Plans, Reserved Instance budgets
- Actions — automatically restrict spending when budget is exceeded

**AWS Cost and Usage Report (CUR)**
- Most comprehensive billing data available
- Hourly/daily/monthly granularity
- Delivered to S3; can be analyzed with Athena

**AWS Billing Dashboard**
- Overview of month-to-date spending
- Bills, payment methods, credits

**Cost Allocation Tags**
- Tag AWS resources with key-value pairs (e.g., Project: Marketing)
- Track costs by tag in Cost Explorer
- Must be activated in Billing console

**Consolidated Billing (AWS Organizations)**
- Single bill for multiple AWS accounts
- Combine usage across accounts for volume discounts
- Share Reserved Instances and Savings Plans across accounts
- Management account (payer) receives all bills
- Benefits: simplicity, volume pricing, shared discounts`,
      },
      {
        title: "AWS Support Plans",
        content: `There are 5 AWS support plans. THIS IS HEAVILY TESTED.

**Basic (FREE)**
- Customer Service for billing/account questions
- AWS documentation, whitepapers, forums
- AWS Personal Health Dashboard
- Core Trusted Advisor checks (6 security)
- No technical support

**Developer ($29/month or 3% of monthly usage)**
- Basic + email access to Cloud Support Associates
- Business hours support
- 1 primary contact
- General guidance: < 24 hrs; System impaired: < 12 hrs

**Business ($100/month or 10/7/5% tiered)**
- Developer + 24/7 phone, email, chat support
- Production system down: < 1 hr response
- Full Trusted Advisor checks
- AWS Support API access
- Unlimited contacts

**Enterprise On-Ramp ($5,500/month)**
- Business + access to pool of Technical Account Managers (TAMs)
- Business-critical system down: < 30 min response
- Concierge Support Team

**Enterprise ($15,000/month)**
- Enterprise On-Ramp + designated TAM (Technical Account Manager)
- Business-critical system down: < 15 min response
- Infrastructure Event Management
- Well-Architected Reviews

**Key Differences to Memorize:**
- TAM = Enterprise plans only
- 24/7 phone support = Business and above
- Full Trusted Advisor = Business and above
- Cheapest with a TAM = Enterprise On-Ramp`,
      },
      {
        title: "AWS Organizations & Well-Architected",
        content: `**AWS Organizations**
- Centrally manage multiple AWS accounts
- **Organizational Units (OUs)** — Group accounts
- **Service Control Policies (SCPs)** — Restrict what accounts can do (even Admins)
- Consolidated billing — single payment for all accounts
- Enable/disable AWS services across accounts

**AWS Control Tower**
- Set up and govern secure, multi-account AWS environments
- Automates account creation with guardrails
- Built on Organizations, Config, CloudTrail, IAM Identity Center

**AWS Well-Architected Framework — 6 Pillars:**
1. **Operational Excellence** — Run and monitor systems; improve processes
2. **Security** — Protect information and systems
3. **Reliability** — Recover from failures; meet demand
4. **Performance Efficiency** — Use resources efficiently
5. **Cost Optimization** — Avoid unnecessary costs
6. **Sustainability** — Minimize environmental impact

**Well-Architected Tool**
- Free service to review architecture against best practices
- Identifies high-risk issues (HRIs) and medium-risk issues (MRIs)

**AWS Partner Network (APN)**
- **Consulting Partners** — Help customers design and build on AWS
- **Technology Partners** — Software products that run on or integrate with AWS

**AWS Marketplace**
- Digital catalog with thousands of software listings from third-party vendors
- Buy and deploy software directly to AWS accounts
- Flexible pricing: hourly, monthly, annual, BYOL (Bring Your Own License)

**AWS Professional Services**
- Team of AWS experts that help implement cloud solutions
- Works alongside your team or AWS Partners`,
      },
    ],
    keyPoints: [
      "Support plans: Basic → Developer → Business → Enterprise On-Ramp → Enterprise",
      "TAM = Enterprise and Enterprise On-Ramp only",
      "24/7 phone support = Business plan and above",
      "Cost Explorer = analyze past costs; Budgets = set alerts for future spending",
      "Consolidated billing = one bill for all accounts + volume discounts",
      "AWS Pricing Calculator = estimate costs BEFORE deploying",
      "Well-Architected Framework: 6 pillars (Ops, Security, Reliability, Performance, Cost, Sustainability)",
      "SCPs in Organizations can restrict even Admin users",
    ],
  },
  {
    day: 7,
    title: "Review, Practice & Exam Strategy",
    emoji: "🎯",
    domain: "Full Exam Review",
    duration: "4–5 hrs",
    sections: [
      {
        title: "High-Frequency Exam Topics",
        content: `These topics appear most frequently on the CLF-C02 exam. Review each carefully.

**Shared Responsibility Model (appears on almost every exam):**
- Physical security → AWS
- Network infrastructure → AWS
- Hypervisor → AWS
- Guest OS on EC2 → Customer
- Application code → Customer
- IAM configuration → Customer
- Data encryption → Shared (customer enables, AWS provides tools)
- S3 bucket policies → Customer
- RDS OS patching → AWS
- RDS database settings → Customer

**EC2 Pricing Must-Know:**
- On-Demand = no commitment, most flexible, most expensive per hour
- Reserved = 1 or 3 year, up to 72% savings, best for steady state
- Spot = up to 90% savings, can be interrupted with 2-minute notice
- Savings Plans = flexible alternative to Reserved, commitment in $/hour
- Dedicated Hosts = physical server dedicated to you, for licensing/compliance

**Storage Quick Reference:**
- S3 = objects (files), unlimited, 11 nines durability
- EBS = block storage, single EC2, same AZ
- EFS = file storage, multiple EC2s, multi-AZ
- Glacier = archive, cheap, slow retrieval

**Database Quick Reference:**
- RDS = managed SQL, multiple engines
- Aurora = faster SQL, cloud-native, MySQL/PostgreSQL compatible
- DynamoDB = NoSQL, serverless, millisecond, key-value
- Redshift = data warehouse, analytics, SQL
- ElastiCache = in-memory caching, Redis/Memcached`,
      },
      {
        title: "Commonly Confused Services",
        content: `**CloudWatch vs CloudTrail vs Config:**
- CloudWatch = PERFORMANCE monitoring (metrics, logs, alarms)
- CloudTrail = AUDIT log (who made API calls)
- Config = CONFIGURATION history and compliance rules

**GuardDuty vs Inspector vs Macie:**
- GuardDuty = THREAT detection (monitors for malicious activity)
- Inspector = VULNERABILITY scanning (software vulnerabilities)
- Macie = SENSITIVE DATA discovery in S3 (PII, financial data)

**SQS vs SNS vs EventBridge:**
- SQS = Queue, pull-based, one consumer per message
- SNS = Pub/sub, push-based, many subscribers per message
- EventBridge = Event bus, connect apps and services with rules

**IAM Role vs IAM User:**
- User = person or application with long-term credentials
- Role = temporary credentials assumed by services or users; no passwords

**Direct Connect vs VPN:**
- Direct Connect = private dedicated line, consistent latency, weeks to set up
- VPN = encrypted over public internet, faster to set up, variable latency

**Elastic IP vs Public IP:**
- Public IP = changes when instance stops/starts
- Elastic IP = static, persistent; associated with your account

**RDS Multi-AZ vs Read Replicas:**
- Multi-AZ = HIGH AVAILABILITY, synchronous, same region, automatic failover
- Read Replica = READ PERFORMANCE, asynchronous, can be cross-region

**S3 Standard-IA vs One Zone-IA:**
- Standard-IA = multiple AZs, resilient
- One Zone-IA = single AZ, cheaper but lower resilience`,
      },
      {
        title: "Exam Strategies & Tips",
        content: `**Exam Format Reminders:**
- 65 questions (50 scored + 15 unscored)
- 90 minutes
- Passing score: 700/1000 (scaled)
- Multiple choice AND multiple response questions
- You can flag questions and review at the end
- No penalty for guessing — always answer every question

**Answering Strategies:**

**Eliminate Wrong Answers First**
Most questions have 2 clearly wrong answers and 2 plausible answers. Eliminate the obviously wrong ones first.

**Look for AWS Preferred Keywords:**
- "Most cost-effective" → Spot instances, Reserved, or managed services
- "Highly available" → Multi-AZ, multiple regions, Auto Scaling
- "Serverless" → Lambda, DynamoDB, Aurora Serverless, Fargate, S3
- "Managed service" → RDS, DynamoDB, ElastiCache (vs DIY on EC2)
- "No additional cost" → IAM, VPC, CloudFormation, Auto Scaling are free
- "Least administrative overhead" → Fully managed/serverless options

**Common Traps:**
- "Reliability" ≠ Performance (Reliability = fault tolerance and recovery)
- "Scalability" ≠ "Elasticity" (Elasticity = auto scale up AND down)
- EC2 Spot = best price but can be INTERRUPTED — not for critical workloads
- Multi-AZ RDS = HA, not read performance (that's Read Replicas)
- S3 is NOT a file system (can't mount like a drive)

**Free AWS Services (no charge):**
IAM, VPC, Auto Scaling, CloudFormation, Elastic Beanstalk (infrastructure costs extra), Consolidated Billing, AWS Organizations`,
      },
      {
        title: "Last-Day Checklist",
        content: `**Final Review Checklist — Confirm You Know These:**

✅ Shared Responsibility Model — AWS vs Customer responsibilities
✅ IAM: Users, Groups, Roles, Policies; principle of least privilege
✅ EC2 pricing models: On-Demand, Reserved, Spot, Savings Plans, Dedicated
✅ S3 storage classes and when to use each
✅ RDS vs Aurora vs DynamoDB vs Redshift — use cases
✅ VPC components: Subnets, IGW, NAT Gateway, Security Groups, NACLs
✅ Security services: GuardDuty, Inspector, Macie, WAF, Shield, Security Hub
✅ Support plans: Basic → Developer → Business → Enterprise On-Ramp → Enterprise
✅ Cost tools: Pricing Calculator, Cost Explorer, Budgets, Cost and Usage Report
✅ Global infrastructure: Regions, AZs, Edge Locations
✅ CloudWatch vs CloudTrail vs Config
✅ Well-Architected Framework: 6 pillars
✅ Serverless services: Lambda, DynamoDB, Aurora Serverless, Fargate, S3, API Gateway

**On Exam Day:**
- Sleep well the night before
- Arrive early (or log in 30 min before for online)
- Read each question carefully — look for qualifiers (MOST, LEAST, NOT)
- Flag uncertain questions, answer all questions, review flagged ones
- Trust your preparation — you've got this! 🚀

**After Passing:**
- Get 50% discount voucher for your next exam
- Badge is valid for 3 years
- Consider AWS Solutions Architect Associate as your next cert`,
      },
    ],
    keyPoints: [
      "CloudWatch = performance, CloudTrail = audit, Config = compliance",
      "GuardDuty = threats, Inspector = vulnerabilities, Macie = sensitive data",
      "Multi-AZ RDS = HA; Read Replicas = read performance",
      "Eliminate 2 obviously wrong answers first on each question",
      "Free services: IAM, VPC, Auto Scaling, CloudFormation, Consolidated Billing",
      "Always answer every question — no penalty for guessing",
      "Keywords: serverless → Lambda/DynamoDB; least admin → managed services",
      "TAM = Enterprise plans only; 24/7 phone = Business and above",
    ],
  },
];

// ─── 150-QUESTION BANK ───────────────────────────────────────────────────────
const ALL_QUESTIONS = [
  // CLOUD CONCEPTS (Q1-35)
  { id: 1, domain: "Cloud Concepts", q: "Which of the following best defines elasticity in cloud computing?", opts: ["The ability to move workloads between regions", "The ability to automatically scale resources up and down based on demand", "The ability to recover from failures automatically", "The ability to pay only for what you use"], a: 1, exp: "Elasticity is the ability to acquire resources as you need them and release them when you no longer need them, automatically scaling both up and down." },
  { id: 2, domain: "Cloud Concepts", q: "What are the five characteristics of cloud computing defined by NIST?", opts: ["On-demand, Scalability, Elasticity, Durability, Security", "On-demand self-service, Broad network access, Resource pooling, Rapid elasticity, Measured service", "Pay-per-use, Global reach, High availability, Managed services, Automation", "Virtual machines, Storage, Databases, Networking, Security"], a: 1, exp: "NIST defines five essential characteristics: on-demand self-service, broad network access, resource pooling, rapid elasticity, and measured service." },
  { id: 3, domain: "Cloud Concepts", q: "Which deployment model combines on-premises infrastructure with public cloud resources?", opts: ["Public cloud", "Private cloud", "Hybrid cloud", "Community cloud"], a: 2, exp: "Hybrid cloud combines on-premises (private) and public cloud resources, allowing data and applications to be shared between them." },
  { id: 4, domain: "Cloud Concepts", q: "Which of the following is an advantage of cloud computing over traditional on-premises infrastructure?", opts: ["Fixed monthly costs regardless of usage", "Requires purchasing hardware upfront", "Trade capital expense for variable expense", "Longer deployment times"], a: 2, exp: "One of the key advantages of cloud computing is trading capital expense (CapEx) for variable expense (OpEx) — you only pay for what you consume." },
  { id: 5, domain: "Cloud Concepts", q: "What is an AWS Availability Zone?", opts: ["A geographic region where AWS operates", "One or more discrete data centers with redundant power and networking", "A cache server location for CloudFront", "A separate AWS account for billing purposes"], a: 1, exp: "An Availability Zone is one or more discrete data centers with redundant power, networking, and connectivity within an AWS Region." },
  { id: 6, domain: "Cloud Concepts", q: "How many Availability Zones does a typical AWS Region have?", opts: ["1", "2", "3 or more", "10 or more"], a: 2, exp: "AWS Regions have a minimum of 3 Availability Zones, though the number varies by region." },
  { id: 7, domain: "Cloud Concepts", q: "Which of the following is NOT a cloud service model?", opts: ["IaaS", "PaaS", "SaaS", "DaaS (Deployment as a Service)"], a: 3, exp: "The three main cloud service models are IaaS (Infrastructure), PaaS (Platform), and SaaS (Software). DaaS is not a standard NIST-defined cloud service model." },
  { id: 8, domain: "Cloud Concepts", q: "In which cloud service model does the customer manage the operating system?", opts: ["SaaS", "PaaS", "IaaS", "All of the above"], a: 2, exp: "In IaaS (like EC2), the customer is responsible for managing the operating system, middleware, runtime, applications, and data." },
  { id: 9, domain: "Cloud Concepts", q: "What is the purpose of AWS Edge Locations?", opts: ["Run EC2 instances closer to users", "Cache content for CloudFront to reduce latency", "Provide direct network connections to on-premises", "Store long-term backup data"], a: 1, exp: "Edge Locations are Points of Presence used by CloudFront to cache content closer to end users, reducing latency for content delivery." },
  { id: 10, domain: "Cloud Concepts", q: "Which term describes the ability of a system to continue operating even if a component fails?", opts: ["High Availability", "Elasticity", "Fault Tolerance", "Scalability"], a: 2, exp: "Fault Tolerance is the ability of a system to continue operating without interruption even when one or more of its components fail." },
  { id: 11, domain: "Cloud Concepts", q: "What does 'high availability' mean in AWS architecture?", opts: ["The system runs 100% of the time with zero downtime", "The system is designed to minimize downtime by automatically recovering from failures", "The system uses multiple regions for all workloads", "The system has no single points of failure ever"], a: 1, exp: "High Availability means systems are designed to be available as much as possible, typically through redundancy and automatic failover, though brief downtime may still occur." },
  { id: 12, domain: "Cloud Concepts", q: "What is scalability in the context of cloud computing?", opts: ["Automatically scaling resources up and down", "The ability to grow to handle increased demand", "Paying less as you use more", "Running applications in multiple regions"], a: 1, exp: "Scalability is the ability to increase or decrease resources to meet demand. Unlike elasticity, it doesn't necessarily happen automatically." },
  { id: 13, domain: "Cloud Concepts", q: "An e-commerce company wants to run a highly available database across multiple data centers in the same geographic area. Which AWS concept should they use?", opts: ["Multiple Regions", "Multiple Availability Zones", "Multiple Edge Locations", "Multiple VPCs"], a: 1, exp: "Deploying across multiple Availability Zones within the same Region provides high availability while keeping data in the same geographic area." },
  { id: 14, domain: "Cloud Concepts", q: "What is the AWS Global Accelerator used for?", opts: ["Cache content at edge locations", "Improve availability and performance using AWS global network", "Manage DNS routing globally", "Monitor global application performance"], a: 1, exp: "AWS Global Accelerator improves availability and performance by routing traffic through AWS global network infrastructure, using anycast IP addresses." },
  { id: 15, domain: "Cloud Concepts", q: "A company needs to process workloads only during business hours. Which cloud advantage does this scenario best demonstrate?", opts: ["High availability", "Elasticity — pay only when resources are used", "Fault tolerance", "Global reach"], a: 1, exp: "This demonstrates elasticity and the pay-as-you-go model — the company can provision resources during business hours and release them at night, paying only for actual usage." },
  { id: 16, domain: "Cloud Concepts", q: "Which of the following services is an example of PaaS?", opts: ["Amazon EC2", "AWS Elastic Beanstalk", "Amazon S3", "Amazon VPC"], a: 1, exp: "Elastic Beanstalk is PaaS — you upload your code and it handles deployment, scaling, load balancing, and health monitoring, abstracting the underlying infrastructure." },
  { id: 17, domain: "Cloud Concepts", q: "What is the primary benefit of AWS's pay-as-you-go pricing model?", opts: ["You always get the lowest possible price", "You avoid upfront infrastructure investments and only pay for what you use", "Your monthly bill is always predictable", "You get guaranteed capacity at all times"], a: 1, exp: "Pay-as-you-go allows organizations to avoid large upfront capital expenditures and align costs with actual usage, making it easier to start and scale." },
  { id: 18, domain: "Cloud Concepts", q: "Which AWS service extends AWS infrastructure to your own data center?", opts: ["AWS Direct Connect", "AWS Outposts", "AWS Local Zones", "AWS Wavelength"], a: 1, exp: "AWS Outposts brings AWS hardware, services, and APIs to your own data center, allowing you to run AWS services on-premises." },
  { id: 19, domain: "Cloud Concepts", q: "What does 'durability' refer to in cloud storage?", opts: ["How fast data can be retrieved", "The ability to protect data from loss or corruption over time", "Whether data is replicated across regions", "How much data can be stored"], a: 1, exp: "Durability refers to the long-term protection of data from loss. For example, S3 Standard offers 99.999999999% (11 nines) durability." },
  { id: 20, domain: "Cloud Concepts", q: "Which of the following best describes AWS Local Zones?", opts: ["Small data centers in remote locations for disaster recovery", "Extensions of AWS Regions to metropolitan areas for low-latency access", "Edge locations used exclusively by Route 53", "On-premises AWS hardware for private cloud deployments"], a: 1, exp: "AWS Local Zones are extensions of AWS Regions that place compute, storage, and database services closer to large population centers for single-digit millisecond latency." },
  // SECURITY (Q21-55)
  { id: 21, domain: "Security & Compliance", q: "Under the AWS Shared Responsibility Model, who is responsible for patching the operating system on an Amazon EC2 instance?", opts: ["AWS", "The customer", "Both AWS and the customer", "The third-party software vendor"], a: 1, exp: "On EC2 (IaaS), the customer is responsible for the guest OS, including patching. AWS only manages the underlying hardware and hypervisor." },
  { id: 22, domain: "Security & Compliance", q: "Who is responsible for patching the database engine in Amazon RDS?", opts: ["The customer", "AWS", "The database vendor (MySQL, PostgreSQL, etc.)", "Both AWS and the customer"], a: 1, exp: "RDS is a managed service. AWS handles OS patching, database engine patching, and hardware maintenance. The customer manages DB configuration and data." },
  { id: 23, domain: "Security & Compliance", q: "What is the principle of least privilege?", opts: ["Give all users admin access for flexibility", "Grant only the minimum permissions needed to perform a job", "Rotate passwords every 90 days", "Use IAM groups instead of individual policies"], a: 1, exp: "The principle of least privilege means granting only the permissions required to perform a specific job or task, nothing more." },
  { id: 24, domain: "Security & Compliance", q: "Which IAM entity is used to grant temporary access to AWS resources for an application running on EC2?", opts: ["IAM User", "IAM Group", "IAM Role", "IAM Policy"], a: 2, exp: "IAM Roles provide temporary credentials and are the recommended way to grant EC2 instances (or other AWS services) access to other AWS resources." },
  { id: 25, domain: "Security & Compliance", q: "What is the AWS root account?", opts: ["An account with read-only access to all resources", "The first account created when setting up AWS with complete unrestricted access", "A special account for billing management only", "An account created by AWS Support for troubleshooting"], a: 1, exp: "The root account is created when you first set up AWS. It has complete, unrestricted access to all AWS services and resources and should be secured with MFA immediately." },
  { id: 26, domain: "Security & Compliance", q: "Which AWS service provides threat detection by continuously monitoring for malicious activity using machine learning?", opts: ["AWS Inspector", "Amazon GuardDuty", "AWS Config", "AWS Security Hub"], a: 1, exp: "Amazon GuardDuty is a threat detection service that continuously monitors your AWS accounts and workloads for malicious activity using ML and integrated threat intelligence." },
  { id: 27, domain: "Security & Compliance", q: "What does AWS Shield Standard provide?", opts: ["WAF protection for web applications", "Automatic DDoS protection for all AWS customers at no extra cost", "24/7 DDoS response team support", "Application layer (Layer 7) DDoS mitigation"], a: 1, exp: "AWS Shield Standard provides automatic DDoS protection against most common attacks at no additional cost for all AWS customers." },
  { id: 28, domain: "Security & Compliance", q: "Which service would you use to download AWS compliance reports such as SOC 2 and PCI DSS?", opts: ["AWS Trusted Advisor", "AWS Config", "AWS Artifact", "AWS Security Hub"], a: 2, exp: "AWS Artifact is a self-service portal for on-demand access to AWS compliance reports and agreements, including SOC, PCI DSS, and ISO certifications." },
  { id: 29, domain: "Security & Compliance", q: "Which AWS service records all API calls made to AWS services for audit purposes?", opts: ["Amazon CloudWatch", "AWS Config", "AWS CloudTrail", "AWS Security Hub"], a: 2, exp: "AWS CloudTrail records all API calls made in your AWS account, providing an audit trail of who did what, when, and from where." },
  { id: 30, domain: "Security & Compliance", q: "A company wants to scan EC2 instances for software vulnerabilities. Which service should they use?", opts: ["Amazon GuardDuty", "Amazon Macie", "Amazon Inspector", "AWS WAF"], a: 2, exp: "Amazon Inspector automatically assesses EC2 instances and container images for software vulnerabilities and unintended network exposure." },
  { id: 31, domain: "Security & Compliance", q: "Which service helps discover and protect sensitive data (like PII) stored in Amazon S3?", opts: ["Amazon GuardDuty", "Amazon Macie", "AWS Config", "Amazon Inspector"], a: 1, exp: "Amazon Macie uses machine learning to automatically discover, classify, and protect sensitive data in S3, including PII like names, addresses, and credit card numbers." },
  { id: 32, domain: "Security & Compliance", q: "What type of access control does an IAM policy provide?", opts: ["Network-level access control", "Permission-based access to AWS resources and actions", "Physical access control to data centers", "Operating system-level user management"], a: 1, exp: "IAM policies are JSON documents that define permissions — they specify which AWS actions are allowed or denied on which resources." },
  { id: 33, domain: "Security & Compliance", q: "Which of the following is a best practice for securing the AWS root account?", opts: ["Use the root account for daily administration", "Create access keys for the root account for CLI access", "Enable MFA on the root account and avoid using it for daily tasks", "Share root credentials with the security team"], a: 2, exp: "AWS strongly recommends enabling MFA on the root account and using it only for tasks that specifically require root access, using IAM users/roles for daily tasks." },
  { id: 34, domain: "Security & Compliance", q: "What is AWS WAF used for?", opts: ["Protecting against DDoS attacks at the network layer", "Filtering malicious web traffic to protect web applications", "Encrypting data in transit", "Managing SSL/TLS certificates"], a: 1, exp: "AWS WAF (Web Application Firewall) protects web applications from common exploits like SQL injection and cross-site scripting by filtering HTTP/HTTPS requests." },
  { id: 35, domain: "Security & Compliance", q: "Which AWS service provides a single dashboard to view security alerts from multiple AWS security services?", opts: ["Amazon CloudWatch", "AWS Security Hub", "AWS Config", "Amazon GuardDuty"], a: 1, exp: "AWS Security Hub provides a comprehensive view of your security state in AWS, aggregating findings from GuardDuty, Inspector, Macie, and other services." },
  { id: 36, domain: "Security & Compliance", q: "A company must comply with HIPAA regulations. Which AWS service would they use to sign a Business Associate Agreement (BAA)?", opts: ["AWS Config", "AWS Security Hub", "AWS Artifact", "AWS Trusted Advisor"], a: 2, exp: "AWS Artifact allows you to review and accept agreements like the BAA (Business Associate Agreement) required for HIPAA compliance." },
  { id: 37, domain: "Security & Compliance", q: "What is the difference between a Security Group and a Network ACL in AWS?", opts: ["Security Groups apply to subnets; NACLs apply to instances", "Security Groups are stateful; NACLs are stateless", "Security Groups are stateless; NACLs are stateful", "There is no functional difference"], a: 1, exp: "Security Groups are stateful (return traffic is automatically allowed) and operate at the instance level. NACLs are stateless (must explicitly allow return traffic) and operate at the subnet level." },
  { id: 38, domain: "Security & Compliance", q: "Which service manages encryption keys used by other AWS services?", opts: ["AWS Secrets Manager", "AWS Certificate Manager", "AWS Key Management Service (KMS)", "AWS CloudHSM"], a: 2, exp: "AWS KMS enables you to create and manage cryptographic keys and control their use across a wide range of AWS services and applications." },
  { id: 39, domain: "Security & Compliance", q: "An IAM policy contains both Allow and Deny statements for the same action. Which takes effect?", opts: ["The Allow statement wins", "The Deny statement wins", "The last statement in the policy wins", "An error occurs"], a: 1, exp: "In AWS IAM, an explicit Deny always overrides any Allow. This is a fundamental rule of IAM policy evaluation." },
  { id: 40, domain: "Security & Compliance", q: "Which AWS service enables you to track configuration changes to AWS resources over time?", opts: ["AWS CloudTrail", "Amazon CloudWatch", "AWS Config", "AWS Systems Manager"], a: 2, exp: "AWS Config provides a detailed view of the configuration of AWS resources in your account, including how resources are related and how they were configured in the past." },
  { id: 41, domain: "Security & Compliance", q: "What is AWS CloudHSM used for?", opts: ["Managing IAM policies at scale", "Hardware security modules for cryptographic key management in a dedicated hardware", "Automatic SSL certificate renewal", "Network-level traffic filtering"], a: 1, exp: "AWS CloudHSM provides dedicated Hardware Security Module (HSM) appliances within AWS for cryptographic key storage and operations, offering single-tenant HSM capacity." },
  { id: 42, domain: "Security & Compliance", q: "Which of the following is the customer's responsibility under the Shared Responsibility Model when using Amazon S3?", opts: ["Physical security of storage hardware", "Durability of stored objects", "Configuring bucket policies and access controls", "Maintaining the S3 service infrastructure"], a: 2, exp: "For S3, customers are responsible for managing access controls (bucket policies, ACLs, IAM policies), enabling encryption, and managing their data." },
  { id: 43, domain: "Security & Compliance", q: "What is IAM Access Analyzer used for?", opts: ["Detecting brute force attacks on IAM accounts", "Identifying resources shared with external entities outside your account", "Generating strong IAM passwords automatically", "Scanning EC2 instances for vulnerabilities"], a: 1, exp: "IAM Access Analyzer helps identify resources in your organization that are shared with external entities, helping you identify unintended public or cross-account access." },
  { id: 44, domain: "Security & Compliance", q: "Which AWS service can store database passwords and automatically rotate them?", opts: ["AWS KMS", "AWS Parameter Store", "AWS Secrets Manager", "IAM Roles"], a: 2, exp: "AWS Secrets Manager stores, rotates, and retrieves credentials, API keys, and other secrets. It can automatically rotate secrets for RDS, Redshift, and DocumentDB." },
  { id: 45, domain: "Security & Compliance", q: "A company wants to receive alerts when its AWS account shows signs of compromise. Which service should they enable?", opts: ["AWS Config", "AWS Trusted Advisor", "Amazon GuardDuty", "Amazon Inspector"], a: 2, exp: "Amazon GuardDuty continuously monitors for malicious activity and unauthorized behavior, including compromised credentials, unusual API calls, and unauthorized deployments." },
  // TECHNOLOGY (Q46-105)
  { id: 46, domain: "Cloud Technology & Services", q: "Which EC2 pricing model is best for a workload that runs 24/7/365 with predictable usage?", opts: ["On-Demand", "Spot", "Reserved Instances", "Dedicated Host"], a: 2, exp: "Reserved Instances offer up to 72% savings over On-Demand for workloads with steady-state predictable usage, especially with a 1 or 3-year commitment." },
  { id: 47, domain: "Cloud Technology & Services", q: "Which EC2 pricing option offers the deepest discounts but can be interrupted by AWS?", opts: ["On-Demand", "Reserved Instances", "Spot Instances", "Savings Plans"], a: 2, exp: "Spot Instances offer up to 90% discount but AWS can interrupt them with a 2-minute notice when capacity is needed elsewhere." },
  { id: 48, domain: "Cloud Technology & Services", q: "Which AWS service lets you run code without provisioning or managing servers?", opts: ["Amazon EC2", "AWS Fargate", "AWS Lambda", "Amazon ECS"], a: 2, exp: "AWS Lambda is a serverless compute service — you upload code and Lambda handles everything required to run and scale your code with high availability." },
  { id: 49, domain: "Cloud Technology & Services", q: "What is Amazon S3's durability rating?", opts: ["99.99% (4 nines)", "99.999% (5 nines)", "99.999999999% (11 nines)", "100%"], a: 2, exp: "Amazon S3 Standard offers 99.999999999% (11 nines) durability, meaning if you store 10 million objects, you expect to lose one object every 10,000 years." },
  { id: 50, domain: "Cloud Technology & Services", q: "A company needs to store infrequently accessed data with retrieval times of a few hours. Which S3 storage class is most cost-effective?", opts: ["S3 Standard", "S3 Intelligent-Tiering", "S3 Standard-IA", "S3 Glacier Flexible Retrieval"], a: 3, exp: "S3 Glacier Flexible Retrieval (formerly S3 Glacier) is designed for archive data that requires retrieval in minutes to hours, at the lowest cost for infrequent access." },
  { id: 51, domain: "Cloud Technology & Services", q: "What is Amazon RDS?", opts: ["A NoSQL database service", "A managed relational database service supporting multiple engines", "A data warehouse service", "An in-memory caching service"], a: 1, exp: "Amazon RDS is a managed relational database service that supports MySQL, PostgreSQL, MariaDB, Oracle, SQL Server, and Amazon Aurora." },
  { id: 52, domain: "Cloud Technology & Services", q: "Which database service provides in-memory caching to reduce database load?", opts: ["Amazon RDS", "Amazon DynamoDB", "Amazon ElastiCache", "Amazon Redshift"], a: 2, exp: "Amazon ElastiCache is a fully managed in-memory data store (Redis or Memcached) that improves application performance by caching frequent database queries." },
  { id: 53, domain: "Cloud Technology & Services", q: "What is Amazon DynamoDB?", opts: ["A managed relational database for MySQL workloads", "A serverless NoSQL key-value and document database", "A managed data warehouse service", "A graph database service"], a: 1, exp: "Amazon DynamoDB is a fully managed, serverless NoSQL database that delivers single-digit millisecond performance at any scale." },
  { id: 54, domain: "Cloud Technology & Services", q: "Which AWS service is used for data warehousing and running complex analytical queries?", opts: ["Amazon RDS", "Amazon DynamoDB", "Amazon Redshift", "Amazon Aurora"], a: 2, exp: "Amazon Redshift is a fully managed, petabyte-scale data warehouse designed for OLAP (Online Analytical Processing) and complex analytical queries." },
  { id: 55, domain: "Cloud Technology & Services", q: "What is the difference between Amazon EBS and Amazon EFS?", opts: ["EBS is object storage; EFS is block storage", "EBS is for Windows only; EFS is for Linux only", "EBS attaches to one EC2 instance; EFS can be shared across multiple EC2 instances", "EBS is cheaper than EFS for all use cases"], a: 2, exp: "EBS (Elastic Block Store) can be attached to a single EC2 instance in the same AZ. EFS (Elastic File System) is a managed NFS that can be mounted by multiple EC2 instances simultaneously." },
  { id: 56, domain: "Cloud Technology & Services", q: "Which AWS service would you use to distribute incoming traffic across multiple EC2 instances?", opts: ["Amazon Route 53", "Amazon CloudFront", "Elastic Load Balancing", "AWS Auto Scaling"], a: 2, exp: "Elastic Load Balancing (ELB) automatically distributes incoming application traffic across multiple EC2 instances, containers, IP addresses, and Lambda functions." },
  { id: 57, domain: "Cloud Technology & Services", q: "What is Amazon Aurora?", opts: ["A managed MongoDB-compatible database", "An AWS-native relational database compatible with MySQL and PostgreSQL", "A NoSQL database for key-value storage", "A managed Redis caching service"], a: 1, exp: "Amazon Aurora is an AWS-native relational database that is MySQL and PostgreSQL compatible, offering up to 5x the performance of standard MySQL and 3x that of PostgreSQL." },
  { id: 58, domain: "Cloud Technology & Services", q: "Which service provides serverless compute for containers without managing EC2 instances?", opts: ["Amazon ECS with EC2 launch type", "Amazon EKS", "AWS Fargate", "AWS Batch"], a: 2, exp: "AWS Fargate is a serverless compute engine for containers that works with ECS and EKS. You don't manage any servers or EC2 instances." },
  { id: 59, domain: "Cloud Technology & Services", q: "What is AWS Elastic Beanstalk?", opts: ["A managed Kubernetes service", "A PaaS that deploys and manages applications without infrastructure management", "A serverless container service", "A content delivery network"], a: 1, exp: "AWS Elastic Beanstalk is a PaaS that deploys and manages applications. You upload code and Beanstalk handles deployment, scaling, load balancing, and health monitoring." },
  { id: 60, domain: "Cloud Technology & Services", q: "A company wants to run batch jobs at scale without managing servers. Which service should they use?", opts: ["AWS Lambda", "Amazon EC2 with Auto Scaling", "AWS Batch", "Amazon ECS"], a: 2, exp: "AWS Batch is a fully managed service for running batch computing workloads at any scale. It dynamically provisions compute resources based on job requirements." },
  { id: 61, domain: "Cloud Technology & Services", q: "What is Amazon CloudFront?", opts: ["A managed DNS service", "A global Content Delivery Network (CDN) with edge locations worldwide", "A load balancing service", "A VPN service for secure connections"], a: 1, exp: "Amazon CloudFront is a fast content delivery network (CDN) that securely delivers data, videos, applications, and APIs globally with low latency using edge locations." },
  { id: 62, domain: "Cloud Technology & Services", q: "What is an Amazon VPC?", opts: ["A virtual private server running on dedicated hardware", "A logically isolated section of the AWS cloud where you launch resources", "A VPN connection between on-premises and AWS", "A managed network monitoring service"], a: 1, exp: "Amazon VPC (Virtual Private Cloud) lets you provision a logically isolated section of the AWS Cloud where you can launch resources in a virtual network you define." },
  { id: 63, domain: "Cloud Technology & Services", q: "What is the purpose of a NAT Gateway in AWS?", opts: ["Allow internet traffic into private subnets", "Allow private subnet resources to access the internet without exposing them to inbound traffic", "Connect a VPC to an on-premises network", "Filter malicious traffic entering a VPC"], a: 1, exp: "A NAT Gateway enables instances in a private subnet to connect to the internet or other AWS services, but prevents the internet from initiating connections with those instances." },
  { id: 64, domain: "Cloud Technology & Services", q: "What is Amazon Route 53?", opts: ["A DNS web service for routing users to applications", "A load balancer for distributing traffic", "A content delivery network", "A virtual private network service"], a: 0, exp: "Amazon Route 53 is a highly available and scalable cloud Domain Name System (DNS) web service designed to route end users to internet applications." },
  { id: 65, domain: "Cloud Technology & Services", q: "Which AWS service provides dedicated private network connections from on-premises to AWS?", opts: ["AWS VPN", "AWS Direct Connect", "Amazon VPC", "AWS Transit Gateway"], a: 1, exp: "AWS Direct Connect establishes a dedicated private network connection between your data center and AWS, bypassing the public internet for more consistent performance." },
  { id: 66, domain: "Cloud Technology & Services", q: "What is Amazon SQS?", opts: ["A real-time data streaming service", "A fully managed message queuing service for decoupling applications", "A pub/sub notification service", "A workflow orchestration service"], a: 1, exp: "Amazon SQS (Simple Queue Service) is a fully managed message queuing service that enables decoupling of microservices, distributed systems, and serverless applications." },
  { id: 67, domain: "Cloud Technology & Services", q: "What is the key difference between Amazon SQS and Amazon SNS?", opts: ["SQS is for databases; SNS is for compute", "SQS is a queue (one consumer); SNS is pub/sub (many subscribers)", "SQS is serverless; SNS requires server management", "There is no significant difference"], a: 1, exp: "SQS is a message queue where each message is processed by one consumer. SNS is a pub/sub service where one message can fan out to many subscribers." },
  { id: 68, domain: "Cloud Technology & Services", q: "Which AWS service monitors resource metrics and sends alarms?", opts: ["AWS CloudTrail", "AWS Config", "Amazon CloudWatch", "AWS Trusted Advisor"], a: 2, exp: "Amazon CloudWatch is a monitoring service for AWS resources and applications. It collects metrics, logs, and events, and can trigger alarms and auto-scaling actions." },
  { id: 69, domain: "Cloud Technology & Services", q: "What is Infrastructure as Code (IaC) and which AWS service provides it?", opts: ["Running infrastructure on physical servers; AWS Outposts", "Defining and provisioning infrastructure through machine-readable templates; AWS CloudFormation", "Using code to monitor infrastructure; Amazon CloudWatch", "Writing scripts to deploy applications; AWS CodeDeploy"], a: 1, exp: "Infrastructure as Code means defining infrastructure in code/templates. AWS CloudFormation lets you model, provision, and manage AWS resources using JSON or YAML templates." },
  { id: 70, domain: "Cloud Technology & Services", q: "Which AWS service runs SQL queries directly on data stored in S3 without loading it into a database?", opts: ["Amazon Redshift", "Amazon RDS", "Amazon Athena", "AWS Glue"], a: 2, exp: "Amazon Athena is a serverless, interactive query service that makes it easy to analyze data directly in Amazon S3 using standard SQL. You pay only per query." },
  { id: 71, domain: "Cloud Technology & Services", q: "What is AWS Glue?", opts: ["A serverless ETL service for data integration and transformation", "A service for securely connecting on-premises to AWS", "A managed streaming service for real-time data", "A container orchestration service"], a: 0, exp: "AWS Glue is a serverless data integration service that makes it easy to discover, prepare, and combine data for analytics, ML, and application development." },
  { id: 72, domain: "Cloud Technology & Services", q: "Which AWS service provides business intelligence dashboards and visualizations?", opts: ["Amazon Athena", "Amazon QuickSight", "AWS Glue", "Amazon EMR"], a: 1, exp: "Amazon QuickSight is a cloud-native business intelligence service that allows you to create and publish interactive dashboards and visualizations." },
  { id: 73, domain: "Cloud Technology & Services", q: "What is Amazon Kinesis used for?", opts: ["Running batch processing jobs", "Collecting, processing, and analyzing real-time streaming data", "Orchestrating microservices workflows", "Managing message queues"], a: 1, exp: "Amazon Kinesis makes it easy to collect, process, and analyze real-time, streaming data such as application logs, website clickstreams, and IoT telemetry." },
  { id: 74, domain: "Cloud Technology & Services", q: "Which AWS AI service analyzes images and videos to detect objects and faces?", opts: ["Amazon Comprehend", "Amazon Transcribe", "Amazon Rekognition", "Amazon Polly"], a: 2, exp: "Amazon Rekognition is a computer vision service that makes it easy to add image and video analysis to applications, including object detection and facial recognition." },
  { id: 75, domain: "Cloud Technology & Services", q: "What is AWS SageMaker used for?", opts: ["Deploying pre-built AI chatbots", "Building, training, and deploying machine learning models", "Analyzing streaming video with pre-built models", "Transcribing audio to text automatically"], a: 1, exp: "Amazon SageMaker is a fully managed ML platform that enables developers and data scientists to build, train, and deploy ML models quickly at any scale." },
  { id: 76, domain: "Cloud Technology & Services", q: "Which service provides managed Kubernetes clusters on AWS?", opts: ["Amazon ECS", "AWS Fargate", "Amazon EKS", "AWS Batch"], a: 2, exp: "Amazon EKS (Elastic Kubernetes Service) is a managed Kubernetes service that makes it easy to run Kubernetes on AWS without needing to install or operate your own Kubernetes control plane." },
  { id: 77, domain: "Cloud Technology & Services", q: "A company wants to migrate its on-premises database to AWS with minimal downtime. Which service should they use?", opts: ["AWS Snowball", "AWS Database Migration Service (DMS)", "AWS Server Migration Service", "Amazon Aurora"], a: 1, exp: "AWS Database Migration Service (DMS) helps you migrate databases to AWS quickly and securely, with the source database remaining fully operational during the migration." },
  { id: 78, domain: "Cloud Technology & Services", q: "What is AWS Step Functions used for?", opts: ["Managing database transactions", "Orchestrating multiple AWS services into visual serverless workflows", "Deploying microservices to containers", "Monitoring Lambda function execution"], a: 1, exp: "AWS Step Functions lets you coordinate multiple AWS services into serverless workflows using visual state machines, making it easy to build and run multi-step applications." },
  { id: 79, domain: "Cloud Technology & Services", q: "Which S3 storage class automatically moves objects to the most cost-effective tier based on access patterns?", opts: ["S3 Standard", "S3 Standard-IA", "S3 Intelligent-Tiering", "S3 One Zone-IA"], a: 2, exp: "S3 Intelligent-Tiering monitors access patterns and automatically moves objects between access tiers (frequent, infrequent, archive) to optimize costs." },
  { id: 80, domain: "Cloud Technology & Services", q: "What is Amazon API Gateway?", opts: ["A service for monitoring API performance", "A service for creating, publishing, and managing APIs", "A load balancer for API traffic", "A service for generating API documentation"], a: 1, exp: "Amazon API Gateway is a fully managed service for creating, publishing, maintaining, monitoring, and securing APIs at any scale." },
  { id: 81, domain: "Cloud Technology & Services", q: "Which of the following is a valid use case for Amazon S3 Transfer Acceleration?", opts: ["Increasing S3 durability from 11 nines to higher", "Speeding up uploads to S3 from geographically distant clients", "Automatically tiering S3 objects based on access frequency", "Replicating S3 objects across regions"], a: 1, exp: "S3 Transfer Acceleration uses CloudFront edge locations to speed up uploads to S3 buckets, routing data through AWS's optimized network infrastructure." },
  { id: 82, domain: "Cloud Technology & Services", q: "What is RDS Multi-AZ deployment designed for?", opts: ["Increasing read performance by distributing queries", "High availability and automatic failover in case of a primary database failure", "Reducing cost by using spot pricing for databases", "Deploying databases across multiple AWS regions"], a: 1, exp: "RDS Multi-AZ creates a synchronous standby replica in a different AZ. If the primary fails, RDS automatically fails over to the standby for high availability." },
  { id: 83, domain: "Cloud Technology & Services", q: "What is an RDS Read Replica used for?", opts: ["High availability and automatic failover", "Scaling read operations by offloading queries to replica instances", "Disaster recovery across regions", "Reducing storage costs"], a: 1, exp: "Read Replicas use asynchronous replication to maintain copies of a database that can serve read queries, reducing load on the primary database and improving read performance." },
  { id: 84, domain: "Cloud Technology & Services", q: "Which AWS service provides a managed natural language processing API for sentiment analysis?", opts: ["Amazon Rekognition", "Amazon Comprehend", "Amazon Lex", "Amazon Kendra"], a: 1, exp: "Amazon Comprehend is a natural language processing (NLP) service that uses ML to find insights and relationships in text, including sentiment analysis and entity detection." },
  { id: 85, domain: "Cloud Technology & Services", q: "What type of data does Amazon Redshift store and analyze?", opts: ["Real-time streaming data", "Petabyte-scale structured data for analytics (OLAP)", "NoSQL documents and key-value pairs", "Object storage like images and videos"], a: 1, exp: "Amazon Redshift is a data warehouse optimized for OLAP (Online Analytical Processing), designed to analyze large volumes of structured data using SQL queries." },
  { id: 86, domain: "Cloud Technology & Services", q: "Which service enables you to deploy containerized applications without managing underlying infrastructure?", opts: ["Amazon EC2", "AWS Fargate", "Amazon EBS", "AWS Direct Connect"], a: 1, exp: "AWS Fargate is a serverless compute engine for containers — you define resource requirements and Fargate handles provisioning, patching, and scaling of the compute infrastructure." },
  { id: 87, domain: "Cloud Technology & Services", q: "What is AWS Lightsail primarily designed for?", opts: ["Enterprise-scale applications requiring high customization", "Simple websites and applications for users who want a simplified cloud experience", "Machine learning model training", "High-performance computing workloads"], a: 1, exp: "AWS Lightsail is designed to be the easiest way to launch virtual servers, databases, storage, and networking for simple workloads, with predictable low-cost pricing." },
  { id: 88, domain: "Cloud Technology & Services", q: "Which AWS Snow Family device is designed for massive petabyte-scale data migrations?", opts: ["Snowcone", "Snowball Edge", "Snowmobile", "Snowflake"], a: 2, exp: "AWS Snowmobile is an exabyte-scale data transfer service using a 45-foot shipping container. It's used when transferring extremely large amounts of data (up to 100 PB)." },
  { id: 89, domain: "Cloud Technology & Services", q: "What is the purpose of AWS Trusted Advisor?", opts: ["Monitor security threats in real-time", "Provide recommendations across cost, performance, security, fault tolerance, and service limits", "Manage compliance reports and certificates", "Automated code review service"], a: 1, exp: "AWS Trusted Advisor is an automated advisor that inspects your AWS environment and makes recommendations in five categories: Cost Optimization, Performance, Security, Fault Tolerance, and Service Limits." },
  { id: 90, domain: "Cloud Technology & Services", q: "Which AWS service is used to orchestrate CI/CD pipelines?", opts: ["AWS CloudFormation", "AWS CodePipeline", "AWS Elastic Beanstalk", "AWS OpsWorks"], a: 1, exp: "AWS CodePipeline is a fully managed CI/CD service that helps automate the release pipelines for fast and reliable application and infrastructure updates." },
  { id: 91, domain: "Cloud Technology & Services", q: "What is AWS Systems Manager Session Manager used for?", opts: ["Managing RDS database sessions", "Providing secure, browser-based shell access to EC2 instances without SSH keys or bastion hosts", "Monitoring active user sessions in AWS Console", "Managing IAM login sessions"], a: 1, exp: "Session Manager provides secure and auditable instance management without the need to open inbound ports, manage SSH keys, or use bastion hosts." },
  { id: 92, domain: "Cloud Technology & Services", q: "Which service enables you to convert text to lifelike speech?", opts: ["Amazon Transcribe", "Amazon Lex", "Amazon Polly", "Amazon Comprehend"], a: 2, exp: "Amazon Polly uses deep learning to synthesize natural-sounding human speech, allowing you to convert text to speech in many languages and voice styles." },
  { id: 93, domain: "Cloud Technology & Services", q: "What is AWS Global Accelerator?", opts: ["A CDN for caching static content", "A service that improves application performance using the AWS global network", "A DNS failover service", "A load balancer for multi-region deployments"], a: 1, exp: "AWS Global Accelerator uses the AWS global network to optimize the path from users to your applications, improving availability and performance by up to 60%." },
  { id: 94, domain: "Cloud Technology & Services", q: "Which service allows you to run AWS services in your own data center on AWS hardware?", opts: ["AWS Direct Connect", "AWS Local Zones", "AWS Outposts", "AWS Wavelength"], a: 2, exp: "AWS Outposts brings native AWS services, infrastructure, and operating models to virtually any data center, co-location space, or on-premises facility." },
  { id: 95, domain: "Cloud Technology & Services", q: "What is Amazon EventBridge?", opts: ["A real-time monitoring service for AWS events", "A serverless event bus for connecting applications using events", "A managed message queue service", "A CI/CD pipeline for event-driven applications"], a: 1, exp: "Amazon EventBridge is a serverless event bus service that connects application data from your own apps, SaaS apps, and AWS services." },
  // BILLING (Q96-130)
  { id: 96, domain: "Billing & Pricing", q: "Which AWS support plan includes a Technical Account Manager (TAM)?", opts: ["Basic", "Developer", "Business", "Enterprise"], a: 3, exp: "A Technical Account Manager (TAM) is only available with the Enterprise support plan (and Enterprise On-Ramp gets access to a pool of TAMs)." },
  { id: 97, domain: "Billing & Pricing", q: "Which is the cheapest AWS support plan that provides 24/7 phone support?", opts: ["Basic", "Developer", "Business", "Enterprise"], a: 2, exp: "The Business support plan is the cheapest plan that provides 24/7 phone, email, and chat access to Cloud Support Engineers." },
  { id: 98, domain: "Billing & Pricing", q: "What is the AWS Free Tier?", opts: ["A permanent free account with unlimited resources", "A program offering limited free AWS usage for new accounts (typically 12 months) and always-free services", "A discount program for non-profit organizations", "A trial period for AWS Enterprise support"], a: 1, exp: "The AWS Free Tier offers three types of free offers: 12-month free (expires after 12 months), always free (never expire), and trials (short-term free trials of specific services)." },
  { id: 99, domain: "Billing & Pricing", q: "Which tool helps you estimate your AWS costs before deploying?", opts: ["AWS Cost Explorer", "AWS Budgets", "AWS Pricing Calculator", "AWS Trusted Advisor"], a: 2, exp: "The AWS Pricing Calculator lets you explore AWS services and create cost estimates for your specific use cases before deployment." },
  { id: 100, domain: "Billing & Pricing", q: "What is AWS Cost Explorer?", opts: ["A tool for estimating future costs before deploying", "A service that visualizes and analyzes historical AWS costs and usage", "A service for setting billing alerts", "A tool for comparing Reserved Instance prices"], a: 1, exp: "AWS Cost Explorer has an easy-to-use interface that lets you visualize, understand, and manage your AWS costs and usage over time using charts and filters." },
  { id: 101, domain: "Billing & Pricing", q: "What is the purpose of AWS Budgets?", opts: ["Track Reserved Instance utilization", "Set custom cost and usage thresholds and receive alerts when exceeded", "Analyze historical spending patterns", "Manage consolidated billing for multiple accounts"], a: 1, exp: "AWS Budgets lets you set custom budgets that alert you when your costs or usage exceed (or are forecasted to exceed) your budgeted amount." },
  { id: 102, domain: "Billing & Pricing", q: "What is Consolidated Billing in AWS Organizations?", opts: ["Billing for on-premises resources alongside AWS resources", "A single bill for multiple AWS accounts that can share volume discounts", "A service that automatically optimizes costs across accounts", "Monthly billing only (no hourly or daily)"], a: 1, exp: "Consolidated Billing enables organizations to combine usage from all accounts into a single bill, enabling volume discounts and simplified accounting." },
  { id: 103, domain: "Billing & Pricing", q: "Which pricing principle describes paying less per unit as usage increases?", opts: ["Pay-as-you-go", "Save when you reserve", "Pay less with volume-based discounts", "Trade capital for variable expense"], a: 2, exp: "AWS offers tiered pricing for many services — the more you use, the less you pay per unit. This is AWS's 'pay less with volume-based discounts' principle." },
  { id: 104, domain: "Billing & Pricing", q: "What is the AWS Well-Architected Framework used for?", opts: ["Estimating AWS costs", "Reviewing cloud architecture against best practices across six pillars", "Monitoring application performance", "Managing compliance certifications"], a: 1, exp: "The AWS Well-Architected Framework provides best practices and guidelines for building secure, reliable, efficient, and cost-effective systems on AWS across 6 pillars." },
  { id: 105, domain: "Billing & Pricing", q: "Which of the following services is NOT free in AWS?", opts: ["IAM", "Auto Scaling", "CloudFormation", "Amazon EC2 t3.micro beyond Free Tier"], a: 3, exp: "IAM, Auto Scaling, CloudFormation, and VPC are free services. EC2 instances (except within Free Tier limits) incur charges based on instance type and usage." },
  { id: 106, domain: "Billing & Pricing", q: "What is a Service Control Policy (SCP) in AWS Organizations?", opts: ["A billing policy that caps spending per account", "An IAM policy that restricts what actions accounts in an organization can perform", "A service that monitors compliance across accounts", "A network policy for VPC traffic control"], a: 1, exp: "SCPs are a type of organization policy that offer central control over the maximum available permissions for all accounts in an organization." },
  { id: 107, domain: "Billing & Pricing", q: "Which of the following is an 'always free' AWS service?", opts: ["Amazon EC2 t2.micro (after 12 months)", "Amazon S3 (after 12 months)", "AWS Lambda (1 million free requests per month)", "Amazon RDS (after 12 months)"], a: 2, exp: "AWS Lambda offers 1 million free requests per month and 400,000 GB-seconds of compute time per month as part of its always-free tier (never expires)." },
  { id: 108, domain: "Billing & Pricing", q: "What are Cost Allocation Tags in AWS?", opts: ["Tags that automatically reduce costs when applied", "Key-value labels applied to resources for tracking costs by project, team, or cost center", "Reserved Instance tags that apply discounts", "Tags required by AWS for compliance purposes"], a: 1, exp: "Cost Allocation Tags are user-defined key-value pairs applied to AWS resources that allow you to track and categorize costs in Cost Explorer and billing reports." },
  { id: 109, domain: "Billing & Pricing", q: "Which support plan offers the fastest response time for a production system that is down?", opts: ["Basic — no technical support", "Developer — < 12 hours", "Business — < 1 hour", "Enterprise — < 15 minutes"], a: 3, exp: "The Enterprise support plan offers a response time of less than 15 minutes for business-critical system down situations." },
  { id: 110, domain: "Billing & Pricing", q: "What is the AWS Total Cost of Ownership (TCO) Calculator used for?", opts: ["Calculating monthly AWS bills", "Comparing the cost of running on-premises vs. on AWS", "Estimating Reserved Instance savings", "Calculating data transfer costs"], a: 1, exp: "The AWS TCO Calculator helps companies estimate the cost savings of moving to AWS compared to running equivalent on-premises infrastructure." },
  { id: 111, domain: "Billing & Pricing", q: "Which AWS feature allows you to share Reserved Instances across multiple accounts?", opts: ["IAM Cross-Account Access", "AWS Organizations Consolidated Billing", "AWS Resource Access Manager", "Savings Plans sharing"], a: 1, exp: "With Consolidated Billing in AWS Organizations, Reserved Instance discounts and Savings Plans are automatically shared across all member accounts." },
  { id: 112, domain: "Billing & Pricing", q: "What is the primary cost benefit of using AWS Savings Plans over On-Demand pricing?", opts: ["No commitment required; save automatically", "Save up to 72% in exchange for committing to consistent usage ($/hour) for 1 or 3 years", "Only pay for storage; compute is free", "Savings apply only to EC2 instances in a specific region"], a: 1, exp: "Savings Plans offer up to 72% savings over On-Demand in exchange for a commitment to a consistent amount of compute usage, measured in $/hour, for a 1 or 3-year term." },
  // MORE MIXED QUESTIONS (Q113-150)
  { id: 113, domain: "Cloud Concepts", q: "What is the purpose of the AWS Well-Architected Tool?", opts: ["Deploy infrastructure automatically", "Review architecture against the Well-Architected Framework best practices", "Monitor application costs in real-time", "Manage multi-account billing"], a: 1, exp: "The AWS Well-Architected Tool is a free service that lets you review your architecture against the Well-Architected Framework to identify high-risk issues." },
  { id: 114, domain: "Security & Compliance", q: "Which of the following is a pillar of the AWS Well-Architected Framework?", opts: ["Automation", "Redundancy", "Security", "Virtualization"], a: 2, exp: "Security is one of the 6 pillars of the AWS Well-Architected Framework. The pillars are: Operational Excellence, Security, Reliability, Performance Efficiency, Cost Optimization, and Sustainability." },
  { id: 115, domain: "Cloud Technology & Services", q: "Which service converts speech to text?", opts: ["Amazon Polly", "Amazon Lex", "Amazon Transcribe", "Amazon Comprehend"], a: 2, exp: "Amazon Transcribe uses automatic speech recognition (ASR) technology to convert audio to text, with support for multiple languages and speaker identification." },
  { id: 116, domain: "Cloud Technology & Services", q: "What is Amazon Lex used for?", opts: ["Text analytics and sentiment analysis", "Building conversational chatbots using voice and text", "Real-time language translation", "Image and video analysis"], a: 1, exp: "Amazon Lex is a service for building conversational interfaces (chatbots) using voice and text, using the same deep learning technology that powers Amazon Alexa." },
  { id: 117, domain: "Billing & Pricing", q: "What is the AWS Marketplace?", opts: ["A physical store where AWS sells hardware", "A digital catalog of third-party software and services that run on AWS", "A job marketplace for AWS certified professionals", "A store for AWS training and certifications"], a: 1, exp: "AWS Marketplace is a digital catalog with thousands of software listings from independent software vendors that make it easy to find, test, buy, and deploy software on AWS." },
  { id: 118, domain: "Security & Compliance", q: "What is MFA (Multi-Factor Authentication) in AWS?", opts: ["A method to authorize multiple users simultaneously", "An authentication method requiring a password plus a second factor (device/app)", "A way to log in to AWS using biometrics only", "A service that manages passwords for all IAM users"], a: 1, exp: "MFA adds an extra layer of security by requiring users to provide two or more verification factors: something they know (password) and something they have (authenticator device/app)." },
  { id: 119, domain: "Cloud Technology & Services", q: "Which AWS service helps migrate large amounts of data physically (offline) to AWS?", opts: ["AWS DataSync", "AWS Direct Connect", "AWS Snowball", "AWS Transfer Family"], a: 2, exp: "AWS Snowball is a physical device used to migrate large amounts of data to AWS when network transfer would be too slow or too expensive." },
  { id: 120, domain: "Cloud Concepts", q: "Which of the following represents 'trading capital expense for variable expense' in cloud computing?", opts: ["Paying for hardware upfront and depreciating over time", "Paying only for the compute resources you consume each month", "Signing a 3-year Reserved Instance contract", "Buying unused capacity to handle peak demand"], a: 1, exp: "Trading CapEx for OpEx means instead of making large upfront investments in hardware, you pay for only what you consume — a fundamental cloud advantage." },
  { id: 121, domain: "Security & Compliance", q: "What are AWS Organizations Service Control Policies (SCPs) used for?", opts: ["Automating deployment of security patches", "Setting maximum permission boundaries for accounts in an organization", "Managing billing permissions across accounts", "Monitoring security compliance across accounts"], a: 1, exp: "SCPs define the maximum permissions for member accounts in an organization. They can restrict what services and actions are available, even for admin users." },
  { id: 122, domain: "Cloud Technology & Services", q: "Which AWS service is best for hosting a static website?", opts: ["Amazon EC2", "Amazon RDS", "Amazon S3", "AWS Lambda"], a: 2, exp: "Amazon S3 supports static website hosting — you can serve HTML, CSS, JavaScript, and media files directly from an S3 bucket without any servers." },
  { id: 123, domain: "Cloud Technology & Services", q: "What is AWS DataSync used for?", opts: ["Syncing data between RDS databases", "Automating and accelerating data transfer between on-premises storage and AWS", "Replicating DynamoDB tables across regions", "Synchronizing IAM policies across accounts"], a: 1, exp: "AWS DataSync is a secure, online data transfer service that automates and accelerates moving data between on-premises storage systems and AWS storage services." },
  { id: 124, domain: "Billing & Pricing", q: "A company uses multiple AWS accounts for different departments. Which AWS feature provides a single bill and volume discounts across all accounts?", opts: ["IAM Cross-Account Roles", "AWS Organizations Consolidated Billing", "AWS Control Tower", "AWS Config"], a: 1, exp: "AWS Organizations Consolidated Billing combines the usage from all member accounts into a single bill, enabling volume-based pricing discounts and simplified payment management." },
  { id: 125, domain: "Cloud Concepts", q: "Which of the following describes 'going global in minutes' as a cloud advantage?", opts: ["Deploying on-premises hardware in multiple countries", "Deploying applications in multiple AWS Regions around the world quickly", "Training a global workforce on cloud technologies", "Moving all global data to a central location"], a: 1, exp: "AWS's global infrastructure with Regions worldwide means you can deploy applications closer to users around the world in minutes, something that would take months with on-premises infrastructure." },
  { id: 126, domain: "Cloud Technology & Services", q: "What is Amazon Translate?", opts: ["A service for transcribing audio files", "A neural machine translation service for language translation", "A text analytics service", "A service for building translation workflows"], a: 1, exp: "Amazon Translate is a neural machine translation service that delivers fast, high-quality, and affordable language translation between supported languages." },
  { id: 127, domain: "Cloud Technology & Services", q: "Which AWS service provides managed Apache Kafka for real-time streaming?", opts: ["Amazon Kinesis", "Amazon MSK (Managed Streaming for Apache Kafka)", "Amazon SQS FIFO", "AWS EventBridge"], a: 1, exp: "Amazon MSK is a fully managed service that makes it easy to build and run applications using Apache Kafka to process streaming data." },
  { id: 128, domain: "Security & Compliance", q: "An on-premises application needs temporary credentials to access AWS S3. What is the best approach?", opts: ["Create an IAM user and embed credentials in the application", "Use IAM Roles with STS (Security Token Service) to provide temporary credentials", "Use the root account credentials", "Create long-term access keys stored in the application code"], a: 1, exp: "IAM Roles with AWS STS (Security Token Service) provide temporary, limited-privilege credentials — the recommended approach for cross-account or on-premises access to AWS." },
  { id: 129, domain: "Billing & Pricing", q: "What is AWS Control Tower?", opts: ["A service for monitoring network traffic", "A service to set up and govern a secure multi-account AWS environment", "An automated cost optimization service", "A container management service"], a: 1, exp: "AWS Control Tower automates the setup of a baseline environment for multi-account AWS environments with built-in governance, using guardrails based on AWS best practices." },
  { id: 130, domain: "Cloud Technology & Services", q: "Which of the following is a characteristic of serverless computing?", opts: ["You manage and patch servers", "You pay for reserved capacity whether or not it's used", "AWS manages the infrastructure and scales automatically; you pay only for execution", "Only available for container workloads"], a: 2, exp: "Serverless computing means you don't manage infrastructure. AWS handles scaling, patching, and availability automatically, and you pay only for the actual compute time consumed." },
  { id: 131, domain: "Cloud Technology & Services", q: "What is the purpose of Amazon ElastiCache?", opts: ["Store static website files", "Add in-memory caching to improve application performance and reduce database load", "Provide managed Redis as an analytics database", "Cache CloudFront edge content"], a: 1, exp: "ElastiCache provides managed Redis and Memcached in-memory caches that dramatically improve the performance of web applications by caching frequently accessed data." },
  { id: 132, domain: "Cloud Concepts", q: "Which AWS infrastructure component is used by CloudFront to cache content near users?", opts: ["Availability Zones", "AWS Regions", "Edge Locations", "Local Zones"], a: 2, exp: "CloudFront uses Edge Locations (Points of Presence) distributed globally to cache content near end users, reducing latency by serving requests from the nearest location." },
  { id: 133, domain: "Security & Compliance", q: "What is the purpose of AWS Config rules?", opts: ["Deploy new resources automatically", "Evaluate whether AWS resources comply with desired configurations", "Monitor application performance", "Control network traffic flow"], a: 1, exp: "AWS Config rules continuously evaluate your AWS resource configurations for compliance. You can use AWS managed rules or create custom rules using Lambda functions." },
  { id: 134, domain: "Cloud Technology & Services", q: "Which service provides managed graph database capabilities?", opts: ["Amazon RDS", "Amazon DynamoDB", "Amazon Neptune", "Amazon DocumentDB"], a: 2, exp: "Amazon Neptune is a fast, reliable, fully managed graph database service that makes it easy to build and run applications working with highly connected datasets." },
  { id: 135, domain: "Billing & Pricing", q: "What is the AWS Developer support plan response time for a system impairment?", opts: ["< 15 minutes", "< 1 hour", "< 12 hours", "< 24 hours"], a: 2, exp: "The Developer support plan offers: General guidance < 24 hours; System impaired < 12 hours. It provides email-only support during business hours." },
  { id: 136, domain: "Cloud Technology & Services", q: "Which AWS service offers a managed SMTP email service?", opts: ["Amazon SQS", "Amazon SNS", "Amazon SES (Simple Email Service)", "Amazon Pinpoint"], a: 2, exp: "Amazon SES (Simple Email Service) is a cloud-based email sending service designed to help digital marketers and application developers send marketing, notification, and transactional emails." },
  { id: 137, domain: "Cloud Concepts", q: "What is cloud agility?", opts: ["The ability to scale resources up and down automatically", "The speed at which businesses can innovate and deploy new capabilities in the cloud", "The ability to run workloads in multiple cloud providers", "Resistance to failure in cloud systems"], a: 1, exp: "Cloud agility refers to the ability to rapidly develop, test, and launch software applications in response to business requirements, enabled by on-demand resource provisioning." },
  { id: 138, domain: "Cloud Technology & Services", q: "What is AWS CodeBuild used for?", opts: ["Storing and versioning source code", "Compiling code, running tests, and producing software packages", "Deploying applications to EC2 or Lambda", "Creating CI/CD pipeline stages"], a: 1, exp: "AWS CodeBuild is a fully managed continuous integration service that compiles source code, runs tests, and produces software packages ready for deployment." },
  { id: 139, domain: "Security & Compliance", q: "Which compliance standard is most relevant for companies that process credit card payments on AWS?", opts: ["HIPAA", "SOC 2", "PCI DSS", "FedRAMP"], a: 2, exp: "PCI DSS (Payment Card Industry Data Security Standard) is the compliance standard for organizations that handle credit card information. AWS is PCI DSS compliant." },
  { id: 140, domain: "Cloud Technology & Services", q: "What is the maximum execution duration for a single AWS Lambda function invocation?", opts: ["1 minute", "5 minutes", "15 minutes", "1 hour"], a: 2, exp: "AWS Lambda functions have a maximum execution time of 15 minutes (900 seconds) per invocation. For longer processes, use services like AWS Step Functions, ECS, or EC2." },
  { id: 141, domain: "Billing & Pricing", q: "Which of the following is NOT included in the AWS Basic (free) support plan?", opts: ["Access to documentation and whitepapers", "AWS Personal Health Dashboard", "24/7 technical support via phone", "Core Trusted Advisor checks"], a: 2, exp: "The Basic support plan includes documentation, whitepapers, the Personal Health Dashboard, and 6 core Trusted Advisor checks, but does NOT include technical support beyond billing/account questions." },
  { id: 142, domain: "Cloud Technology & Services", q: "A company wants to automatically detect anomalies in their application metrics. Which CloudWatch feature should they use?", opts: ["CloudWatch Dashboards", "CloudWatch Alarms", "CloudWatch Anomaly Detection", "CloudWatch Logs Insights"], a: 2, exp: "CloudWatch Anomaly Detection applies machine learning algorithms to continuously analyze metrics, determine normal baselines, and surface anomalies with minimal user configuration." },
  { id: 143, domain: "Security & Compliance", q: "What is the purpose of the AWS Personal Health Dashboard?", opts: ["Monitor overall AWS service status for all customers", "Provide personalized alerts about AWS events that affect your specific resources", "View security findings from GuardDuty and Inspector", "Track compliance status across your AWS accounts"], a: 1, exp: "The AWS Personal Health Dashboard provides a personalized view of the performance and availability of the AWS services you use, alerting you to events that may affect your resources." },
  { id: 144, domain: "Cloud Technology & Services", q: "Which AWS service enables a serverless, event-driven architecture for image processing when files are uploaded to S3?", opts: ["Amazon SQS triggered by S3", "AWS Lambda triggered by S3 events", "Amazon EC2 with S3 polling", "AWS Batch processing S3 objects"], a: 1, exp: "AWS Lambda can be triggered directly by S3 events (like object creation). This enables serverless, event-driven image processing without managing any servers." },
  { id: 145, domain: "Billing & Pricing", q: "What does the 'Pay less as AWS grows' principle mean?", opts: ["AWS reduces prices every year automatically", "As AWS grows its infrastructure, economies of scale reduce costs that are passed on to customers", "Larger companies pay less than smaller ones", "The longer you use AWS, the less you pay per service"], a: 1, exp: "As AWS's scale increases, they achieve greater economies of scale, which translates into lower prices. AWS has reduced prices over 100 times since its launch." },
  { id: 146, domain: "Cloud Technology & Services", q: "What is Amazon Comprehend primarily used for?", opts: ["Speech to text conversion", "Natural language processing to extract insights from text", "Building conversational chatbots", "Detecting objects in images"], a: 1, exp: "Amazon Comprehend is an NLP service that uses ML to find insights in text, including detecting sentiment, key phrases, entities, and language." },
  { id: 147, domain: "Cloud Concepts", q: "A company wants to stop spending money on running and maintaining data centers to focus on their core business. Which cloud advantage does this represent?", opts: ["Trade capital expense for variable expense", "Go global in minutes", "Stop spending money running and maintaining data centers", "Increase speed and agility"], a: 2, exp: "This directly corresponds to AWS's advantage: 'Stop spending money running and maintaining data centers' — allowing businesses to focus on differentiating work rather than infrastructure." },
  { id: 148, domain: "Security & Compliance", q: "Which service provides hardware-level isolation for running EC2 instances, useful for licensing and compliance requirements?", opts: ["EC2 Dedicated Instances", "EC2 Dedicated Hosts", "EC2 Reserved Instances", "EC2 Bare Metal Instances"], a: 1, exp: "EC2 Dedicated Hosts provide physical servers dedicated to your use. They give you visibility and control over how instances are placed, useful for software licensing or compliance requirements." },
  { id: 149, domain: "Cloud Technology & Services", q: "Which AWS service is the best fit for a social networking application that needs to analyze relationships between users?", opts: ["Amazon RDS", "Amazon DynamoDB", "Amazon Neptune", "Amazon Redshift"], a: 2, exp: "Amazon Neptune is purpose-built for graph databases and is ideal for social networking applications where you need to efficiently store and navigate complex relationship data between users." },
  { id: 150, domain: "Billing & Pricing", q: "A startup wants the most basic AWS support with billing help only. Which plan should they choose?", opts: ["Developer", "Basic", "Business", "Enterprise On-Ramp"], a: 1, exp: "The Basic support plan is free and includes customer service for billing and account questions, AWS documentation, and the Personal Health Dashboard — suitable for startups just getting started." },
];

const QUESTION_COUNTS = [10, 20, 50, 60, 75, 100, 125, 150];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ─── CERTIFICATE ──────────────────────────────────────────────────────────────
function Certificate({ name, score, total, date, onBack }) {
  const pct = Math.round((score / total) * 100);
  return (
    <div style={{ minHeight: "100vh", background: T.bg, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ maxWidth: 820, width: "100%" }}>
        <div style={{ background: "linear-gradient(135deg, #0d1a2e 0%, #1a2a45 50%, #0d1a2e 100%)", border: `3px solid ${T.orange}`, borderRadius: 16, padding: "60px 64px", textAlign: "center", position: "relative", overflow: "hidden" }}>
          {/* Decorative corners */}
          {[["0","0"],["0","auto"],["auto","0"],["auto","auto"]].map(([t,b],i) => (
            <div key={i} style={{ position:"absolute", top: i<2?16:"auto", bottom: i<2?"auto":16, left: i%2===0?16:"auto", right: i%2===0?"auto":16, width:40, height:40, border:`2px solid ${T.orange}`, borderRadius:4, opacity:0.5 }} />
          ))}
          <div style={{ fontSize: 48, marginBottom: 8 }}>☁️</div>
          <div style={{ fontFamily:"'Playfair Display', Georgia, serif", fontSize: 13, letterSpacing: "0.25em", color: T.orange, textTransform: "uppercase", marginBottom: 16 }}>Certificate of Completion</div>
          <div style={{ fontFamily:"'Playfair Display', Georgia, serif", fontSize: 42, color: T.text, marginBottom: 8, lineHeight: 1.2 }}>AWS Cloud Practitioner</div>
          <div style={{ fontFamily:"'Playfair Display', Georgia, serif", fontSize: 22, color: T.subtle, marginBottom: 32 }}>7-Day Accelerated Learning Program</div>
          <div style={{ width: 80, height: 2, background: T.orange, margin: "0 auto 32px" }} />
          <div style={{ color: T.subtle, fontSize: 15, marginBottom: 8, letterSpacing: "0.1em" }}>THIS CERTIFIES THAT</div>
          <div style={{ fontFamily:"'Playfair Display', Georgia, serif", fontSize: 36, color: T.orange, marginBottom: 32 }}>{name || "Cloud Practitioner Student"}</div>
          <div style={{ color: T.subtle, fontSize: 15, lineHeight: 1.8, marginBottom: 32 }}>
            Has successfully completed the AWS Certified Cloud Practitioner (CLF-C02)<br />
            comprehensive training program and demonstrated mastery of cloud concepts,<br />
            security, technology services, and AWS billing and pricing.
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 48, marginBottom: 40 }}>
            <div>
              <div style={{ fontSize: 36, fontWeight: 700, color: T.orange }}>{pct}%</div>
              <div style={{ color: T.muted, fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase" }}>Final Score</div>
            </div>
            <div style={{ width: 1, background: T.border }} />
            <div>
              <div style={{ fontSize: 36, fontWeight: 700, color: T.green }}>{score}/{total}</div>
              <div style={{ color: T.muted, fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase" }}>Questions Correct</div>
            </div>
            <div style={{ width: 1, background: T.border }} />
            <div>
              <div style={{ fontSize: 36, fontWeight: 700, color: T.blue }}>{date}</div>
              <div style={{ color: T.muted, fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase" }}>Completion Date</div>
            </div>
          </div>
          <div style={{ width: 80, height: 2, background: T.orange, margin: "0 auto 24px" }} />
          <div style={{ display: "flex", justifyContent: "center", gap: 32 }}>
            {["Cloud Concepts", "Security & Compliance", "Technology & Services", "Billing & Pricing"].map(d => (
              <span key={d} style={{ fontSize: 11, color: T.muted, letterSpacing: "0.08em" }}>✓ {d}</span>
            ))}
          </div>
        </div>
        <div style={{ textAlign: "center", marginTop: 24 }}>
          <button onClick={onBack} style={{ background: T.orange, color: "#000", border: "none", padding: "12px 32px", borderRadius: 6, fontWeight: 700, cursor: "pointer", fontSize: 14 }}>← Back to Dashboard</button>
        </div>
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("home"); // home | course | exam | cert
  const [completedDays, setCompletedDays] = useState([]);
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedSection, setSelectedSection] = useState(0);
  const [examCount, setExamCount] = useState(65);
  const [examQuestions, setExamQuestions] = useState([]);
  const [examIdx, setExamIdx] = useState(0);
  const [examSelected, setExamSelected] = useState(null);
  const [examConfirmed, setExamConfirmed] = useState(false);
  const [examAnswers, setExamAnswers] = useState([]);
  const [examDone, setExamDone] = useState(false);
  const [examPassed, setExamPassed] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const [certName, setCertName] = useState("");
  const [showCert, setShowCert] = useState(false);
  const [nameInput, setNameInput] = useState("");
  const timerRef = useRef(null);

  const allDaysComplete = completedDays.length === 7;
  const score = examAnswers.filter(a => a.correct).length;
  const pct = examAnswers.length > 0 ? Math.round((score / examAnswers.length) * 100) : 0;

  useEffect(() => {
    if (timerActive && timeLeft > 0) {
      timerRef.current = setInterval(() => setTimeLeft(t => t - 1), 1000);
    } else if (timeLeft === 0 && timerActive) {
      finishExam();
    }
    return () => clearInterval(timerRef.current);
  }, [timerActive, timeLeft]);

  function startExam() {
    const mins = Math.round(examCount * 1.38);
    const q = shuffle(ALL_QUESTIONS).slice(0, examCount);
    setExamQuestions(q);
    setExamIdx(0);
    setExamSelected(null);
    setExamConfirmed(false);
    setExamAnswers([]);
    setExamDone(false);
    setTimeLeft(mins * 60);
    setTimerActive(true);
    setScreen("exam");
  }

  function confirmAnswer() {
    if (examSelected === null) return;
    setExamConfirmed(true);
  }

  function nextQuestion() {
    const q = examQuestions[examIdx];
    const newAnswers = [...examAnswers, { q, selected: examSelected, correct: examSelected === q.a }];
    if (examIdx + 1 >= examQuestions.length) {
      setExamAnswers(newAnswers);
      finishExam(newAnswers);
    } else {
      setExamAnswers(newAnswers);
      setExamIdx(i => i + 1);
      setExamSelected(null);
      setExamConfirmed(false);
    }
  }

  function finishExam(ans = examAnswers) {
    clearInterval(timerRef.current);
    setTimerActive(false);
    const sc = ans.filter(a => a.correct).length;
    const p = Math.round((sc / examCount) * 100) >= 70;
    setExamPassed(p);
    setExamDone(true);
  }

  function formatTime(s) {
    const m = Math.floor(s / 60).toString().padStart(2, "0");
    return `${m}:${(s % 60).toString().padStart(2, "0")}`;
  }

  function completeDay(dayNum) {
    if (!completedDays.includes(dayNum)) setCompletedDays(prev => [...prev, dayNum]);
  }

  const today = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

  if (showCert) {
    return <Certificate name={certName} score={score} total={examAnswers.length} date={today} onBack={() => setShowCert(false)} />;
  }

  // COURSE VIEW
  if (screen === "course" && selectedDay !== null) {
    const day = COURSE[selectedDay];
    const sec = day.sections[selectedSection];
    return (
      <div style={{ minHeight: "100vh", background: T.bg, color: T.text }}>
        <style>{`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=DM+Sans:wght@300;400;500;600&display=swap'); *{box-sizing:border-box;margin:0;padding:0} ::-webkit-scrollbar{width:5px} ::-webkit-scrollbar-thumb{background:${T.border};border-radius:3px}`}</style>
        {/* Top bar */}
        <div style={{ background: T.surface, borderBottom: `1px solid ${T.border}`, padding: "12px 24px", display: "flex", alignItems: "center", gap: 16, position: "sticky", top: 0, zIndex: 10 }}>
          <button onClick={() => setScreen("home")} style={{ background: "transparent", border: `1px solid ${T.border}`, color: T.muted, padding: "6px 14px", borderRadius: 4, cursor: "pointer", fontSize: 13 }}>← Dashboard</button>
          <span style={{ color: T.orange, fontWeight: 600 }}>{day.emoji} Day {day.day}: {day.title}</span>
          <span style={{ marginLeft: "auto", color: T.muted, fontSize: 13 }}>{day.domain} · {day.duration}</span>
        </div>
        <div style={{ display: "flex", maxWidth: 1100, margin: "0 auto", padding: "24px 16px", gap: 24 }}>
          {/* Sidebar */}
          <div style={{ width: 220, flexShrink: 0 }}>
            <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 10, overflow: "hidden" }}>
              {day.sections.map((s, i) => (
                <button key={i} onClick={() => setSelectedSection(i)} style={{ width: "100%", background: i === selectedSection ? T.card : "transparent", border: "none", borderBottom: `1px solid ${T.border}`, padding: "14px 16px", textAlign: "left", color: i === selectedSection ? T.orange : T.subtle, cursor: "pointer", fontSize: 13, lineHeight: 1.4, fontFamily: "'DM Sans', sans-serif" }}>
                  {i === selectedSection ? "▶ " : ""}{s.title}
                </button>
              ))}
            </div>
          </div>
          {/* Content */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 10, padding: "32px 36px", marginBottom: 20 }}>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, marginBottom: 24, color: T.text }}>{sec.title}</h2>
              <div style={{ color: T.subtle, fontSize: 15, lineHeight: 1.9, fontFamily: "'DM Sans', sans-serif", whiteSpace: "pre-wrap" }}>
                {sec.content.split('\n').map((line, i) => {
                  if (line.startsWith('**') && line.endsWith('**') && !line.slice(2,-2).includes('**')) {
                    return <div key={i} style={{ color: T.orange, fontWeight: 600, marginTop: 20, marginBottom: 6, fontSize: 16 }}>{line.slice(2,-2)}</div>;
                  }
                  if (line.match(/^\d+\./)) return <div key={i} style={{ marginLeft: 16, marginBottom: 4 }}>{line.replace(/\*\*(.*?)\*\*/g, (m, p) => `${p}`)}</div>;
                  if (line.startsWith('- ')) return <div key={i} style={{ marginLeft: 16, marginBottom: 4, display: "flex", gap: 8 }}><span style={{ color: T.orange }}>•</span><span dangerouslySetInnerHTML={{ __html: line.slice(2).replace(/\*\*(.*?)\*\*/g, '<strong style="color:#e2e8f0">$1</strong>') }} /></div>;
                  if (line.startsWith('|')) return <div key={i} style={{ fontFamily: "monospace", fontSize: 13, color: T.subtle, marginBottom: 2 }}>{line}</div>;
                  if (!line.trim()) return <div key={i} style={{ height: 8 }} />;
                  return <div key={i} dangerouslySetInnerHTML={{ __html: line.replace(/\*\*(.*?)\*\*/g, '<strong style="color:#e2e8f0">$1</strong>') }} />;
                })}
              </div>
            </div>
            <div style={{ display: "flex", gap: 12, justifyContent: "space-between" }}>
              <button onClick={() => selectedSection > 0 && setSelectedSection(s => s - 1)} disabled={selectedSection === 0} style={{ background: T.card, border: `1px solid ${T.border}`, color: T.muted, padding: "10px 20px", borderRadius: 6, cursor: selectedSection === 0 ? "not-allowed" : "pointer", opacity: selectedSection === 0 ? 0.4 : 1, fontSize: 14 }}>← Previous</button>
              {selectedSection < day.sections.length - 1 ? (
                <button onClick={() => setSelectedSection(s => s + 1)} style={{ background: T.orange, color: "#000", border: "none", padding: "10px 24px", borderRadius: 6, cursor: "pointer", fontWeight: 600, fontSize: 14 }}>Next Section →</button>
              ) : (
                <button onClick={() => { completeDay(selectedDay); setScreen("home"); }} style={{ background: T.green, color: "#000", border: "none", padding: "10px 24px", borderRadius: 6, cursor: "pointer", fontWeight: 700, fontSize: 14 }}>✓ Complete Day {day.day}</button>
              )}
            </div>
            {/* Key Points */}
            <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 10, padding: "20px 24px", marginTop: 20 }}>
              <div style={{ color: T.orange, fontWeight: 600, fontSize: 13, letterSpacing: "0.08em", marginBottom: 14, textTransform: "uppercase" }}>⚡ Key Exam Points</div>
              {day.keyPoints.map((kp, i) => (
                <div key={i} style={{ display: "flex", gap: 10, marginBottom: 8, fontSize: 14, color: T.subtle }}>
                  <span style={{ color: T.orange, flexShrink: 0 }}>✓</span><span>{kp}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // EXAM VIEW
  if (screen === "exam") {
    if (examDone) {
      const sc = examAnswers.filter(a => a.correct).length;
      const p = Math.round((sc / examAnswers.length) * 100);
      const passed = p >= 70;
      const domainStats = {};
      examAnswers.forEach(a => {
        const d = a.q.domain;
        if (!domainStats[d]) domainStats[d] = { correct: 0, total: 0 };
        domainStats[d].total++;
        if (a.correct) domainStats[d].correct++;
      });
      return (
        <div style={{ minHeight: "100vh", background: T.bg, color: T.text, fontFamily: "'DM Sans', sans-serif", padding: "40px 24px" }}>
          <style>{`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@300;400;500;600&display=swap'); *{box-sizing:border-box;margin:0;padding:0}`}</style>
          <div style={{ maxWidth: 760, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: 40 }}>
              <div style={{ fontSize: 56, marginBottom: 16 }}>{passed ? "🎉" : "📚"}</div>
              <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 36, color: passed ? T.green : T.red, marginBottom: 8 }}>{passed ? "PASSED" : "NOT PASSED"}</h1>
              <div style={{ fontSize: 64, fontWeight: 700, color: T.orange }}>{p}%</div>
              <div style={{ color: T.muted, marginTop: 6 }}>{sc} of {examAnswers.length} correct · 70% to pass</div>
            </div>
            {/* Domain breakdown */}
            <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 10, padding: "24px", marginBottom: 24 }}>
              <div style={{ color: T.orange, fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 20 }}>Domain Breakdown</div>
              {Object.entries(domainStats).map(([d, s]) => {
                const dp = Math.round((s.correct / s.total) * 100);
                return (
                  <div key={d} style={{ marginBottom: 16 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 14 }}>
                      <span>{d}</span><span style={{ color: dp >= 70 ? T.green : T.red, fontWeight: 600 }}>{s.correct}/{s.total}</span>
                    </div>
                    <div style={{ background: T.border, borderRadius: 3, height: 6 }}>
                      <div style={{ height: "100%", background: dp >= 70 ? T.green : T.red, width: `${dp}%`, borderRadius: 3 }} />
                    </div>
                  </div>
                );
              })}
            </div>
            {/* Certificate section */}
            {passed && allDaysComplete && (
              <div style={{ background: "linear-gradient(135deg, rgba(255,153,0,0.1), rgba(255,153,0,0.05))", border: `1px solid ${T.orange}`, borderRadius: 10, padding: "24px", marginBottom: 24, textAlign: "center" }}>
                <div style={{ fontSize: 32, marginBottom: 12 }}>🏆</div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, color: T.orange, marginBottom: 8 }}>Congratulations! You've Earned Your Certificate</div>
                <div style={{ color: T.muted, fontSize: 14, marginBottom: 20 }}>You completed all 7 days of training and passed the practice exam.</div>
                <input value={nameInput} onChange={e => setNameInput(e.target.value)} placeholder="Enter your full name for the certificate..." style={{ background: T.card, border: `1px solid ${T.border}`, color: T.text, padding: "10px 16px", borderRadius: 6, fontSize: 14, width: "100%", maxWidth: 360, marginBottom: 16, outline: "none", fontFamily: "'DM Sans', sans-serif" }} />
                <br />
                <button onClick={() => { setCertName(nameInput || "Cloud Practitioner Student"); setShowCert(true); }} style={{ background: T.orange, color: "#000", border: "none", padding: "12px 32px", borderRadius: 6, fontWeight: 700, cursor: "pointer", fontSize: 15 }}>🎓 Generate Certificate</button>
              </div>
            )}
            {passed && !allDaysComplete && (
              <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 10, padding: "20px 24px", marginBottom: 24, textAlign: "center" }}>
                <div style={{ color: T.yellow, marginBottom: 8 }}>⚠️ Complete all 7 course days to unlock your certificate</div>
                <div style={{ color: T.muted, fontSize: 14 }}>{completedDays.length}/7 days completed</div>
              </div>
            )}
            {/* Review */}
            <div style={{ marginBottom: 24 }}>
              <div style={{ color: T.orange, fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16 }}>Question Review</div>
              {examAnswers.map((a, i) => (
                <div key={i} style={{ background: T.surface, border: `1px solid ${a.correct ? "rgba(34,197,94,0.2)" : "rgba(239,68,68,0.2)"}`, borderRadius: 8, padding: "14px 18px", marginBottom: 10 }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                    <span style={{ color: a.correct ? T.green : T.red, fontSize: 16, flexShrink: 0 }}>{a.correct ? "✓" : "✗"}</span>
                    <div>
                      <div style={{ fontSize: 14, marginBottom: 6 }}>{a.q.q}</div>
                      <div style={{ fontSize: 12, color: T.muted }}>{a.q.exp}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
              <button onClick={() => setScreen("home")} style={{ background: T.card, border: `1px solid ${T.border}`, color: T.muted, padding: "10px 24px", borderRadius: 6, cursor: "pointer", fontSize: 14 }}>← Dashboard</button>
              <button onClick={startExam} style={{ background: T.orange, color: "#000", border: "none", padding: "10px 24px", borderRadius: 6, cursor: "pointer", fontWeight: 700, fontSize: 14 }}>↺ Retake Exam</button>
            </div>
          </div>
        </div>
      );
    }

    const q = examQuestions[examIdx];
    return (
      <div style={{ minHeight: "100vh", background: T.bg, color: T.text, fontFamily: "'DM Sans', sans-serif" }}>
        <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&display=swap'); *{box-sizing:border-box;margin:0;padding:0}`}</style>
        <div style={{ background: T.surface, borderBottom: `1px solid ${T.border}`, padding: "12px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 10 }}>
          <span style={{ color: T.orange, fontWeight: 600, fontSize: 15 }}>☁ AWS CLF-C02 Practice Exam</span>
          <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
            <span style={{ color: T.muted, fontSize: 13 }}>{examIdx + 1} / {examQuestions.length}</span>
            <span style={{ color: timeLeft < 300 ? T.red : T.muted, fontWeight: 600, fontSize: 15 }}>⏱ {formatTime(timeLeft)}</span>
          </div>
        </div>
        <div style={{ maxWidth: 740, margin: "40px auto", padding: "0 24px" }}>
          <div style={{ background: T.border, borderRadius: 4, height: 4, marginBottom: 32 }}>
            <div style={{ height: "100%", background: T.orange, width: `${(examIdx / examQuestions.length) * 100}%`, borderRadius: 4, transition: "width 0.4s" }} />
          </div>
          <div style={{ display: "inline-block", background: "rgba(255,153,0,0.1)", color: T.orange, border: `1px solid rgba(255,153,0,0.2)`, padding: "3px 10px", borderRadius: 20, fontSize: 12, marginBottom: 16 }}>{q.domain}</div>
          <h2 style={{ fontSize: 18, fontWeight: 600, lineHeight: 1.65, marginBottom: 28, color: T.text }}>Q{examIdx + 1}. {q.q}</h2>
          {q.opts.map((opt, i) => {
            let bg = T.card, border = T.border, color = T.text;
            if (examConfirmed) {
              if (i === q.a) { bg = "rgba(34,197,94,0.1)"; border = T.green; color = T.green; }
              else if (i === examSelected && i !== q.a) { bg = "rgba(239,68,68,0.1)"; border = T.red; color = T.red; }
            } else if (i === examSelected) { bg = "#1f2f45"; border = T.orange; }
            return (
              <button key={i} onClick={() => !examConfirmed && setExamSelected(i)} style={{ width: "100%", background: bg, border: `1px solid ${border}`, borderRadius: 8, padding: "14px 18px", textAlign: "left", color, cursor: examConfirmed ? "default" : "pointer", marginBottom: 10, display: "flex", gap: 12, alignItems: "flex-start", fontSize: 14, lineHeight: 1.5, fontFamily: "'DM Sans', sans-serif", transition: "all 0.15s" }}>
                <span style={{ minWidth: 24, height: 24, borderRadius: 4, background: examConfirmed && i === q.a ? T.green : examConfirmed && i === examSelected && i !== q.a ? T.red : i === examSelected ? T.orange : T.border, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>{["A","B","C","D"][i]}</span>
                {opt}
              </button>
            );
          })}
          {examConfirmed && (
            <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 8, padding: "16px 20px", marginTop: 4, marginBottom: 20 }}>
              <div style={{ color: examSelected === q.a ? T.green : T.red, fontWeight: 600, fontSize: 13, marginBottom: 6 }}>{examSelected === q.a ? "✓ CORRECT" : "✗ INCORRECT"}</div>
              <div style={{ color: T.muted, fontSize: 13, lineHeight: 1.7 }}>{q.exp}</div>
            </div>
          )}
          <div style={{ marginTop: 20 }}>
            {!examConfirmed ? (
              <button onClick={confirmAnswer} disabled={examSelected === null} style={{ background: examSelected !== null ? T.orange : "#333", color: examSelected !== null ? "#000" : T.muted, border: "none", padding: "12px 28px", borderRadius: 6, cursor: examSelected !== null ? "pointer" : "not-allowed", fontWeight: 700, fontSize: 14 }}>Confirm Answer</button>
            ) : (
              <button onClick={nextQuestion} style={{ background: T.orange, color: "#000", border: "none", padding: "12px 28px", borderRadius: 6, cursor: "pointer", fontWeight: 700, fontSize: 14 }}>{examIdx + 1 >= examQuestions.length ? "Finish Exam →" : "Next Question →"}</button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // HOME / DASHBOARD
  return (
    <div style={{ minHeight: "100vh", background: T.bg, color: T.text, fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=DM+Sans:wght@300;400;500;600&display=swap'); *{box-sizing:border-box;margin:0;padding:0} ::-webkit-scrollbar{width:5px} ::-webkit-scrollbar-thumb{background:${T.border};border-radius:3px} .day-card:hover{border-color:${T.orange}!important;transform:translateY(-2px)} .day-card{transition:all 0.2s} button{font-family:'DM Sans',sans-serif}`}</style>
      {/* Header */}
      <div style={{ background: "linear-gradient(to bottom, #0d1828, #0a0f1a)", borderBottom: `1px solid ${T.border}`, padding: "48px 24px 40px", textAlign: "center" }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>☁️</div>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 38, fontWeight: 700, color: T.text, marginBottom: 8 }}>AWS Cloud Practitioner</h1>
        <div style={{ color: T.orange, fontSize: 16, letterSpacing: "0.08em", marginBottom: 24 }}>7-DAY ACCELERATED LEARNING PROGRAM · CLF-C02</div>
        <div style={{ display: "flex", justifyContent: "center", gap: 32, flexWrap: "wrap" }}>
          {[["7", "Days"], [completedDays.length+"/7", "Completed"], ["150", "Questions"], ["CLF-C02", "Exam"]].map(([v, l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 26, fontWeight: 700, color: T.orange }}>{v}</div>
              <div style={{ color: T.muted, fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "36px 24px" }}>
        {/* Progress bar */}
        <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 10, padding: "20px 24px", marginBottom: 32 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
            <span style={{ color: T.subtle, fontSize: 14 }}>Course Progress</span>
            <span style={{ color: T.orange, fontWeight: 600 }}>{completedDays.length}/7 days</span>
          </div>
          <div style={{ background: T.border, borderRadius: 6, height: 10 }}>
            <div style={{ height: "100%", background: `linear-gradient(to right, ${T.orange}, #ffb84d)`, width: `${(completedDays.length / 7) * 100}%`, borderRadius: 6, transition: "width 0.5s" }} />
          </div>
          {allDaysComplete && <div style={{ color: T.green, fontSize: 13, marginTop: 10 }}>✓ All modules complete! Take the final exam to earn your certificate.</div>}
        </div>

        {/* 7-Day Course */}
        <div style={{ marginBottom: 40 }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, marginBottom: 20, color: T.text }}>📚 7-Day Study Plan</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))", gap: 16 }}>
            {COURSE.map((day, i) => {
              const done = completedDays.includes(i);
              return (
                <div key={i} className="day-card" onClick={() => { setSelectedDay(i); setSelectedSection(0); setScreen("course"); }} style={{ background: T.surface, border: `1px solid ${done ? T.green : T.border}`, borderRadius: 10, padding: "22px 24px", cursor: "pointer", position: "relative" }}>
                  {done && <div style={{ position: "absolute", top: 14, right: 16, color: T.green, fontSize: 18 }}>✓</div>}
                  <div style={{ fontSize: 28, marginBottom: 10 }}>{day.emoji}</div>
                  <div style={{ color: T.orange, fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6 }}>Day {day.day}</div>
                  <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 8, color: T.text }}>{day.title}</div>
                  <div style={{ color: T.muted, fontSize: 12, marginBottom: 12 }}>{day.domain}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: T.muted }}>
                    <span>{day.sections.length} sections</span>
                    <span>⏱ {day.duration}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Practice Exam */}
        <div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, marginBottom: 20, color: T.text }}>📝 Practice Exam</h2>
          <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 10, padding: "28px 32px" }}>
            <div style={{ display: "flex", gap: 24, alignItems: "flex-start", flexWrap: "wrap" }}>
              <div style={{ flex: 1, minWidth: 200 }}>
                <div style={{ fontWeight: 600, fontSize: 17, marginBottom: 6 }}>150-Question Test Bank</div>
                <div style={{ color: T.muted, fontSize: 14, lineHeight: 1.7 }}>Covers all 4 CLF-C02 domains. Choose your exam size below. 70% to pass. Complete all 7 course days + pass the exam to earn your certificate.</div>
                <div style={{ marginTop: 16, display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {[["Cloud Concepts","24%",T.blue],["Security","30%",T.orange],["Technology","34%",T.green],["Billing","16%",T.yellow]].map(([d,p,c]) => (
                    <span key={d} style={{ background: `${c}15`, color: c, border: `1px solid ${c}30`, padding: "3px 10px", borderRadius: 20, fontSize: 12 }}>{d} {p}</span>
                  ))}
                </div>
              </div>
              <div>
                <div style={{ color: T.muted, fontSize: 13, marginBottom: 12, textAlign: "center" }}>Select number of questions:</div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginBottom: 20 }}>
                  {QUESTION_COUNTS.map(n => (
                    <button key={n} onClick={() => setExamCount(n)} style={{ padding: "10px 16px", borderRadius: 6, border: `1px solid ${n === examCount ? T.orange : T.border}`, background: n === examCount ? T.orangeDim : T.card, color: n === examCount ? T.orange : T.subtle, cursor: "pointer", fontWeight: n === examCount ? 700 : 400, fontSize: 15, transition: "all 0.15s" }}>{n}</button>
                  ))}
                </div>
                <div style={{ textAlign: "center", color: T.muted, fontSize: 13, marginBottom: 16 }}>
                  {examCount} questions · ~{Math.round(examCount * 1.38)} minutes · 70% to pass
                </div>
                <button onClick={startExam} style={{ width: "100%", background: T.orange, color: "#000", border: "none", padding: "14px", borderRadius: 6, fontWeight: 700, cursor: "pointer", fontSize: 16 }}>
                  Start Exam →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Certificate teaser */}
        <div style={{ background: "linear-gradient(135deg, rgba(255,153,0,0.06), rgba(255,153,0,0.02))", border: `1px solid rgba(255,153,0,0.15)`, borderRadius: 10, padding: "24px 28px", marginTop: 28, display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ fontSize: 40 }}>🏆</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: T.orange, marginBottom: 4 }}>Earn Your Certificate</div>
            <div style={{ color: T.muted, fontSize: 14 }}>Complete all 7 days of training AND pass the practice exam (70%+) to unlock a personalized completion certificate.</div>
          </div>
          <div style={{ fontSize: 13, color: T.muted, textAlign: "center", minWidth: 80 }}>
            <div style={{ color: completedDays.length === 7 ? T.green : T.muted }}>{completedDays.length === 7 ? "✓" : `${completedDays.length}/7`}</div>
            <div>Days</div>
          </div>
        </div>
      </div>
    </div>
  );
}
