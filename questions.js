// Original educational material; public demo bank.
window.STUDIO_QUESTIONS = [
  {
    "id": "SEC-1",
    "domain": "Security",
    "prompt": "A research team uses temporary credentials from an identity provider. Which AWS construct should the team assume?",
    "options": [
      "An IAM role",
      "An IAM group",
      "A security group",
      "An EC2 key pair"
    ],
    "correct": [
      0
    ],
    "explanation": "Roles provide temporary credentials through STS and support federated identities."
  },
  {
    "id": "SEC-2",
    "domain": "Security",
    "prompt": "A policy grants access to a bucket, but an applicable SCP explicitly denies the action. What is the result?",
    "options": [
      "The bucket policy wins",
      "The explicit deny wins",
      "The older policy wins",
      "Access is granted for read operations"
    ],
    "correct": [
      1
    ],
    "explanation": "An applicable explicit deny overrides an allow; SCPs constrain maximum permissions."
  },
  {
    "id": "SEC-3",
    "domain": "Security",
    "prompt": "Which TWO controls help prevent anonymous access to a private S3 bucket?",
    "options": [
      "S3 Block Public Access",
      "CloudWatch dashboard",
      "Restricted bucket policy",
      "Increasing object storage class",
      "A public DNS record"
    ],
    "correct": [
      0,
      2
    ],
    "explanation": "Block Public Access and a least-privilege bucket policy restrict public exposure."
  },
  {
    "id": "SEC-4",
    "domain": "Security",
    "prompt": "A workload must call AWS APIs from an EC2 instance without storing access keys. Which approach is preferred?",
    "options": [
      "An IAM user key in user data",
      "An instance profile containing an IAM role",
      "A shared administrator password",
      "A certificate in a public bucket"
    ],
    "correct": [
      1
    ],
    "explanation": "Instance profiles deliver temporary role credentials to applications."
  },
  {
    "id": "SEC-5",
    "domain": "Security",
    "prompt": "What does an IAM permissions boundary control?",
    "options": [
      "The maximum permissions an identity policy can grant",
      "The physical location of a subnet",
      "The encryption algorithm for S3",
      "The lifetime of an EBS snapshot"
    ],
    "correct": [
      0
    ],
    "explanation": "A permissions boundary caps identity permissions; it does not itself grant access."
  },
  {
    "id": "SEC-6",
    "domain": "Security",
    "prompt": "A team needs to detect sensitive personal data stored in S3 objects. Which managed service is designed for this?",
    "options": [
      "AWS Config",
      "Amazon Inspector",
      "Amazon Macie",
      "Amazon Route 53"
    ],
    "correct": [
      2
    ],
    "explanation": "Macie discovers sensitive data in S3 and produces findings."
  },
  {
    "id": "SEC-7",
    "domain": "Security",
    "prompt": "Which service evaluates the configuration history of supported AWS resources against compliance rules?",
    "options": [
      "AWS Config",
      "AWS Shield",
      "Amazon ECR",
      "AWS Batch"
    ],
    "correct": [
      0
    ],
    "explanation": "Config records configurations and evaluates rules for supported resources."
  },
  {
    "id": "SEC-8",
    "domain": "Security",
    "prompt": "An audit requires a record of which principal called an AWS management API. What should be reviewed?",
    "options": [
      "VPC Flow Logs",
      "CloudTrail management events",
      "CloudFront cache metrics",
      "AWS Budgets"
    ],
    "correct": [
      1
    ],
    "explanation": "CloudTrail records API activity and caller context."
  },
  {
    "id": "SEC-9",
    "domain": "Security",
    "prompt": "Which TWO changes strengthen a public HTTP application's protection against malicious request payloads?",
    "options": [
      "Associate an AWS WAF web ACL",
      "Enable appropriate managed WAF rule groups",
      "Add a larger EBS volume",
      "Disable application logging",
      "Make the origin publicly writable"
    ],
    "correct": [
      0,
      1
    ],
    "explanation": "WAF inspects HTTP requests and managed rules can address common application-layer attacks."
  },
  {
    "id": "SEC-10",
    "domain": "Security",
    "prompt": "A certificate issued by an external CA was imported into ACM. What is a necessary operational consideration?",
    "options": [
      "ACM always renews imported certificates automatically",
      "Plan renewal and reimport before expiration",
      "Move the certificate to DynamoDB",
      "Disable TLS until the next deployment"
    ],
    "correct": [
      1
    ],
    "explanation": "Imported ACM certificates require external renewal and reimport."
  },
  {
    "id": "SEC-11",
    "domain": "Security",
    "prompt": "Which service gives a central team a managed way to detect suspicious AWS account or workload activity?",
    "options": [
      "Amazon GuardDuty",
      "AWS Glue",
      "Amazon EFS",
      "AWS CodeBuild"
    ],
    "correct": [
      0
    ],
    "explanation": "GuardDuty analyzes supported signals and reports threats."
  },
  {
    "id": "SEC-12",
    "domain": "Security",
    "prompt": "A policy must allow an application to decrypt only with a specific customer-managed key. What should be constrained?",
    "options": [
      "The Route 53 routing policy",
      "The KMS key policy and applicable IAM permissions",
      "The S3 storage class",
      "The number of database replicas"
    ],
    "correct": [
      1
    ],
    "explanation": "KMS authorization requires appropriate key policy and IAM permissions."
  },
  {
    "id": "SEC-13",
    "domain": "Security",
    "prompt": "Which feature protects each object version against deletion during an immutable retention period, even by the account root user?",
    "options": [
      "S3 Lifecycle expiration",
      "S3 Object Lock compliance mode",
      "S3 Transfer Acceleration",
      "S3 Requester Pays"
    ],
    "correct": [
      1
    ],
    "explanation": "Compliance-mode retention cannot be shortened or bypassed by root during the retention period."
  },
  {
    "id": "SEC-14",
    "domain": "Security",
    "prompt": "An application requires a secret stored securely and rotated using a supported managed workflow. Which service best fits?",
    "options": [
      "Amazon SQS",
      "AWS Secrets Manager",
      "Amazon CloudFront",
      "Amazon Athena"
    ],
    "correct": [
      1
    ],
    "explanation": "Secrets Manager supports encrypted secrets and rotation for supported configurations."
  },
  {
    "id": "SEC-15",
    "domain": "Security",
    "prompt": "A private application needs controlled access to a partner's service, not broad access to the partner network. Which connectivity model fits?",
    "options": [
      "Public internet gateway",
      "VPC peering with unrestricted routes",
      "AWS PrivateLink",
      "Public S3 website hosting"
    ],
    "correct": [
      2
    ],
    "explanation": "PrivateLink offers private connectivity to a specific service."
  },
  {
    "id": "SEC-16",
    "domain": "Security",
    "prompt": "Which statement about a security group is correct?",
    "options": [
      "It is stateless",
      "It contains explicit deny rules",
      "It is stateful and uses allow rules",
      "It applies only to S3 buckets"
    ],
    "correct": [
      2
    ],
    "explanation": "Security groups are stateful allow lists; NACLs are stateless and support allow and deny."
  },
  {
    "id": "SEC-17",
    "domain": "Security",
    "prompt": "Which TWO practices reduce credential risk for an AWS organization?",
    "options": [
      "Enable MFA for privileged human access",
      "Prefer short-lived role credentials",
      "Share the root password",
      "Publish access keys in a repository",
      "Disable audit logging"
    ],
    "correct": [
      0,
      1
    ],
    "explanation": "MFA and temporary credentials reduce risk from compromised long-lived secrets."
  },
  {
    "id": "SEC-18",
    "domain": "Security",
    "prompt": "A team wants to manage workforce permissions centrally across multiple AWS accounts. Which service is designed for this?",
    "options": [
      "IAM Identity Center",
      "AWS Snow Family",
      "Amazon Kinesis",
      "AWS Elastic Beanstalk"
    ],
    "correct": [
      0
    ],
    "explanation": "IAM Identity Center supports centrally managed workforce access and account assignments."
  },
  {
    "id": "SEC-19",
    "domain": "Security",
    "prompt": "What is the role of AWS Network Firewall?",
    "options": [
      "Manage relational backups",
      "Inspect and filter VPC network traffic",
      "Create IAM users",
      "Render dashboards"
    ],
    "correct": [
      1
    ],
    "explanation": "Network Firewall provides managed network traffic inspection and filtering."
  },
  {
    "id": "SEC-20",
    "domain": "Security",
    "prompt": "Which service identifies supported workload software vulnerabilities?",
    "options": [
      "Amazon Inspector",
      "Amazon SNS",
      "Amazon Route 53",
      "AWS Backup"
    ],
    "correct": [
      0
    ],
    "explanation": "Inspector scans supported workloads for vulnerabilities."
  },
  {
    "id": "RES-1",
    "domain": "Resilience",
    "prompt": "A payment service must avoid duplicate business effects when an event is delivered more than once. Which technique addresses this?",
    "options": [
      "Rely on timing alone",
      "Use an idempotency key and atomic conditional write",
      "Disable retries",
      "Increase DNS TTL"
    ],
    "correct": [
      1
    ],
    "explanation": "Idempotency keys and conditional writes make repeated processing safe."
  },
  {
    "id": "RES-2",
    "domain": "Resilience",
    "prompt": "A worker process may fail midway through a job. Which queue design lets another worker retry it?",
    "options": [
      "Delete the message before doing work",
      "Delete only after successful processing; configure visibility timeout",
      "Store jobs only in worker memory",
      "Use a DNS record as a queue"
    ],
    "correct": [
      1
    ],
    "explanation": "Unacknowledged SQS messages become visible again after the visibility timeout."
  },
  {
    "id": "RES-3",
    "domain": "Resilience",
    "prompt": "A team wants independent buffering for three subscribers to the same application event. Which pattern fits?",
    "options": [
      "SNS topic with a separate SQS subscription per consumer",
      "One SQS queue shared by all subscribers as a broadcast mechanism",
      "One EC2 local file",
      "One CloudWatch metric"
    ],
    "correct": [
      0
    ],
    "explanation": "SNS fan-out gives independent queues to subscribers."
  },
  {
    "id": "RES-4",
    "domain": "Resilience",
    "prompt": "What is the main purpose of a dead-letter queue?",
    "options": [
      "To increase database IOPS",
      "To retain repeatedly unsuccessful messages for investigation",
      "To replace IAM policies",
      "To distribute DNS records"
    ],
    "correct": [
      1
    ],
    "explanation": "A DLQ isolates failed messages after configured retry attempts."
  },
  {
    "id": "RES-5",
    "domain": "Resilience",
    "prompt": "Which TWO design choices improve resilience of a stateless HTTP service?",
    "options": [
      "Spread instances across Availability Zones",
      "Use load balancer health checks and replacement",
      "Keep session state only on one instance",
      "Disable backups of shared state",
      "Use a single fixed instance"
    ],
    "correct": [
      0,
      1
    ],
    "explanation": "Multi-AZ placement and health-aware replacement reduce single-instance and AZ failure impact."
  },
  {
    "id": "RES-6",
    "domain": "Resilience",
    "prompt": "An application can tolerate 15 minutes of lost updates but must recover within two hours. Which statement is correct?",
    "options": [
      "RTO is 15 minutes; RPO is two hours",
      "RPO is 15 minutes; RTO is two hours",
      "Both are two hours",
      "Both are 15 minutes"
    ],
    "correct": [
      1
    ],
    "explanation": "RPO describes acceptable data loss; RTO describes acceptable recovery time."
  },
  {
    "id": "RES-7",
    "domain": "Resilience",
    "prompt": "Which disaster recovery strategy maintains a reduced but functional environment in another Region?",
    "options": [
      "Backup and restore",
      "Warm standby",
      "A single local snapshot",
      "No standby"
    ],
    "correct": [
      1
    ],
    "explanation": "Warm standby keeps a smaller functional deployment available for scale-up."
  },
  {
    "id": "RES-8",
    "domain": "Resilience",
    "prompt": "A database has a synchronous standby that is not used for reads in an RDS Multi-AZ DB instance deployment. What is its primary purpose?",
    "options": [
      "Read scaling",
      "Failover availability",
      "Reducing SQL query syntax",
      "Generating BI reports"
    ],
    "correct": [
      1
    ],
    "explanation": "A classic Multi-AZ DB instance standby provides availability rather than read scaling."
  },
  {
    "id": "RES-9",
    "domain": "Resilience",
    "prompt": "A team needs to test restoration after accidental table corruption. Which DynamoDB feature allows restoration to a prior time?",
    "options": [
      "DAX",
      "TTL",
      "Point-in-time recovery",
      "Global secondary index"
    ],
    "correct": [
      2
    ],
    "explanation": "PITR restores a table to a new table at a chosen recoverable time."
  },
  {
    "id": "RES-10",
    "domain": "Resilience",
    "prompt": "Which TWO measures improve protection against logical corruption across replicated environments?",
    "options": [
      "Maintain independent backups",
      "Regularly test restoration",
      "Assume replication cannot propagate corruption",
      "Disable all versioning",
      "Rely solely on DNS failover"
    ],
    "correct": [
      0,
      1
    ],
    "explanation": "Independent backups and tested recovery paths mitigate corruption that replication may propagate."
  },
  {
    "id": "RES-11",
    "domain": "Resilience",
    "prompt": "A workflow needs durable state, branching and retries across several service calls. What should coordinate it?",
    "options": [
      "AWS Step Functions",
      "An EBS volume",
      "Route 53 hosted zone",
      "IAM group"
    ],
    "correct": [
      0
    ],
    "explanation": "Step Functions orchestrates stateful workflows."
  },
  {
    "id": "RES-12",
    "domain": "Resilience",
    "prompt": "A team needs to automate infrastructure reconstruction from version-controlled templates. Which service fits?",
    "options": [
      "AWS CloudFormation",
      "Amazon Polly",
      "Amazon Macie",
      "Amazon SES"
    ],
    "correct": [
      0
    ],
    "explanation": "CloudFormation defines and provisions infrastructure declaratively."
  },
  {
    "id": "RES-13",
    "domain": "Resilience",
    "prompt": "Which technique prevents retries from amplifying an already overloaded dependency?",
    "options": [
      "Immediate infinite retry",
      "Exponential backoff with jitter and bounded retries",
      "Removing all timeouts",
      "Disabling health checks"
    ],
    "correct": [
      1
    ],
    "explanation": "Backoff and jitter reduce synchronized retry pressure."
  },
  {
    "id": "RES-14",
    "domain": "Resilience",
    "prompt": "What is an important limitation of DNS-based failover?",
    "options": [
      "DNS can never route to healthy endpoints",
      "Resolvers may cache old answers until TTL expiration",
      "DNS requires all servers in one AZ",
      "DNS encrypts database snapshots"
    ],
    "correct": [
      1
    ],
    "explanation": "DNS caching can delay traffic movement after a failover decision."
  },
  {
    "id": "RES-15",
    "domain": "Resilience",
    "prompt": "A team chooses active-active regional deployments. What additional challenge must it plan for?",
    "options": [
      "Conflict resolution and data consistency across Regions",
      "No need for monitoring",
      "No need for failback",
      "Guaranteed zero latency"
    ],
    "correct": [
      0
    ],
    "explanation": "Active-active introduces distributed data consistency and operational complexity."
  },
  {
    "id": "RES-16",
    "domain": "Resilience",
    "prompt": "Which service centralizes backup plans for supported AWS resources?",
    "options": [
      "AWS Backup",
      "AWS WAF",
      "Amazon API Gateway",
      "Amazon Lex"
    ],
    "correct": [
      0
    ],
    "explanation": "AWS Backup provides centralized policies and vaults for supported resources."
  },
  {
    "id": "RES-17",
    "domain": "Resilience",
    "prompt": "Which TWO properties support a resilient decoupled service?",
    "options": [
      "External durable state",
      "Well-defined timeouts between components",
      "Shared mutable state only in one process",
      "A single unmonitored dependency",
      "Infinite retries without limits"
    ],
    "correct": [
      0,
      1
    ],
    "explanation": "Durable state and explicit timeouts reduce coupled failure modes."
  },
  {
    "id": "PER-1",
    "domain": "Performance",
    "prompt": "A scientific workload uses POSIX file access from many Linux instances. Which managed shared file system supports NFS?",
    "options": [
      "Amazon EFS",
      "Amazon SQS",
      "Amazon Route 53",
      "Amazon KMS"
    ],
    "correct": [
      0
    ],
    "explanation": "EFS supplies shared NFS access for supported clients."
  },
  {
    "id": "PER-2",
    "domain": "Performance",
    "prompt": "An application needs a block device attached to an EC2 instance. Which storage model fits?",
    "options": [
      "S3 object storage",
      "Amazon EBS",
      "Amazon SNS",
      "Amazon Athena"
    ],
    "correct": [
      1
    ],
    "explanation": "EBS provides AZ-scoped block storage for EC2."
  },
  {
    "id": "PER-3",
    "domain": "Performance",
    "prompt": "A database workload experiences storage throughput saturation while CPU is low. What is the first useful step?",
    "options": [
      "Measure storage latency, IOPS and throughput against limits",
      "Disable database backups",
      "Add a DNS record",
      "Increase IAM permissions"
    ],
    "correct": [
      0
    ],
    "explanation": "Measure the bottleneck before changing instance or storage sizing."
  },
  {
    "id": "PER-4",
    "domain": "Performance",
    "prompt": "A team uses read replicas for a relational database. What must the application consider?",
    "options": [
      "Replication lag",
      "The S3 bucket name",
      "The IAM password length only",
      "Guaranteed synchronous visibility of all writes"
    ],
    "correct": [
      0
    ],
    "explanation": "Many read replicas replicate asynchronously, so reads may lag writes."
  },
  {
    "id": "PER-5",
    "domain": "Performance",
    "prompt": "A serverless application repeatedly creates database connections. Which service addresses connection pooling?",
    "options": [
      "Amazon RDS Proxy",
      "Amazon CloudFront",
      "AWS Shield",
      "AWS DataSync"
    ],
    "correct": [
      0
    ],
    "explanation": "RDS Proxy manages and pools supported relational database connections."
  },
  {
    "id": "PER-6",
    "domain": "Performance",
    "prompt": "Which TWO changes can reduce bytes scanned by Athena for suitable queries?",
    "options": [
      "Use columnar Parquet files",
      "Partition data according to common query filters",
      "Store data only as uncompressed JSON",
      "Select every column regardless of need",
      "Create IAM access keys"
    ],
    "correct": [
      0,
      1
    ],
    "explanation": "Columnar storage and partition pruning reduce the data scanned."
  },
  {
    "id": "PER-7",
    "domain": "Performance",
    "prompt": "A customer-facing service communicates using UDP and needs a global entry point with static addresses. Which option is appropriate?",
    "options": [
      "CloudFront HTTP cache",
      "AWS Global Accelerator with supported UDP endpoints",
      "S3 website endpoint",
      "AWS Glue crawler"
    ],
    "correct": [
      1
    ],
    "explanation": "Global Accelerator supports TCP/UDP with static anycast IPs and supported endpoints."
  },
  {
    "id": "PER-8",
    "domain": "Performance",
    "prompt": "A web service needs HTTP path-based routing to different target groups. Which load balancer fits?",
    "options": [
      "Application Load Balancer",
      "Gateway Load Balancer",
      "An internet gateway",
      "An S3 gateway endpoint"
    ],
    "correct": [
      0
    ],
    "explanation": "ALB supports application-layer host and path routing."
  },
  {
    "id": "PER-9",
    "domain": "Performance",
    "prompt": "A DynamoDB workload concentrates requests on a single partition key. What is the likely design improvement?",
    "options": [
      "Distribute access across better-designed partition keys",
      "Move all records to one key",
      "Disable monitoring",
      "Use a larger CloudFront cache TTL"
    ],
    "correct": [
      0
    ],
    "explanation": "Good partition-key distribution helps avoid hot partitions."
  },
  {
    "id": "PER-10",
    "domain": "Performance",
    "prompt": "Which service is designed to provide a replayable, ordered-per-shard event stream?",
    "options": [
      "Kinesis Data Streams",
      "Amazon SES",
      "AWS Config",
      "Amazon EFS"
    ],
    "correct": [
      0
    ],
    "explanation": "Kinesis Data Streams retains records and supports independent consumers."
  },
  {
    "id": "PER-11",
    "domain": "Performance",
    "prompt": "A containerized service requires Kubernetes APIs and ecosystem tools. Which managed service fits?",
    "options": [
      "Amazon EKS",
      "Amazon S3",
      "AWS Glue Data Catalog",
      "Amazon Macie"
    ],
    "correct": [
      0
    ],
    "explanation": "EKS provides managed Kubernetes capabilities."
  },
  {
    "id": "PER-12",
    "domain": "Performance",
    "prompt": "An application must respond to changing demand. Which scaling approach maintains a chosen utilization target?",
    "options": [
      "Target tracking scaling",
      "A fixed instance count forever",
      "Manual key rotation",
      "S3 Object Lock"
    ],
    "correct": [
      0
    ],
    "explanation": "Target tracking adjusts capacity to maintain a target metric."
  },
  {
    "id": "PER-13",
    "domain": "Performance",
    "prompt": "Which TWO practices improve cache correctness and effectiveness for HTTP content?",
    "options": [
      "Include relevant request variants in the cache key",
      "Set TTLs based on content freshness requirements",
      "Cache all private responses under one global key",
      "Disable origin authorization",
      "Ignore invalidation requirements"
    ],
    "correct": [
      0,
      1
    ],
    "explanation": "Cache keys and TTLs must respect variations and freshness."
  },
  {
    "id": "PER-14",
    "domain": "Performance",
    "prompt": "Which database category best supports relationship traversal such as finding connected entities in a graph?",
    "options": [
      "Amazon Neptune",
      "Amazon SQS",
      "Amazon EBS",
      "AWS Backup"
    ],
    "correct": [
      0
    ],
    "explanation": "Neptune is a managed graph database."
  },
  {
    "id": "PER-15",
    "domain": "Performance",
    "prompt": "An HPC application requires a managed high-throughput parallel file system. Which service fits?",
    "options": [
      "Amazon FSx for Lustre",
      "AWS Secrets Manager",
      "Amazon SNS",
      "AWS Config"
    ],
    "correct": [
      0
    ],
    "explanation": "FSx for Lustre is designed for demanding parallel file workloads."
  },
  {
    "id": "COS-1",
    "domain": "Cost",
    "prompt": "A nonproduction workload runs only when developers need it. Which starting pricing choice avoids a long-term commitment?",
    "options": [
      "On-Demand",
      "Three-year commitment without utilization data",
      "Dedicated Hosts for all instances",
      "An unused capacity reservation"
    ],
    "correct": [
      0
    ],
    "explanation": "On-Demand avoids commitment and is appropriate for uncertain utilization."
  },
  {
    "id": "COS-2",
    "domain": "Cost",
    "prompt": "A batch workload is checkpointed and tolerates interruptions. Which purchase model may reduce compute cost?",
    "options": [
      "EC2 Spot",
      "Dedicated Host required for all jobs",
      "An oversized On-Demand instance",
      "A capacity reservation without discount"
    ],
    "correct": [
      0
    ],
    "explanation": "Spot uses spare capacity and can be interrupted."
  },
  {
    "id": "COS-3",
    "domain": "Cost",
    "prompt": "Which TWO actions help optimize an existing compute fleet?",
    "options": [
      "Rightsize using measured utilization",
      "Scale capacity with demand",
      "Always use the largest instance family",
      "Disable cost allocation tags",
      "Keep unused resources indefinitely"
    ],
    "correct": [
      0,
      1
    ],
    "explanation": "Rightsizing and elastic scaling reduce wasted capacity."
  },
  {
    "id": "COS-4",
    "domain": "Cost",
    "prompt": "A finance team wants alerts when forecasted spend crosses a threshold. Which service fits?",
    "options": [
      "AWS Budgets",
      "AWS WAF",
      "AWS Lambda layers",
      "Amazon MQ"
    ],
    "correct": [
      0
    ],
    "explanation": "Budgets supports actual and forecasted cost alerts; alerts are not hard caps."
  },
  {
    "id": "COS-5",
    "domain": "Cost",
    "prompt": "Which tool helps investigate historical AWS spend by service, linked account and usage type?",
    "options": [
      "Cost Explorer",
      "AWS Certificate Manager",
      "Amazon VPC",
      "AWS Secrets Manager"
    ],
    "correct": [
      0
    ],
    "explanation": "Cost Explorer provides cost filtering and historical analysis."
  },
  {
    "id": "COS-6",
    "domain": "Cost",
    "prompt": "A private subnet accesses S3 frequently in the same Region through a NAT gateway. Which option can reduce NAT data processing charges?",
    "options": [
      "An S3 gateway VPC endpoint",
      "A second internet gateway in the subnet",
      "A public bucket policy",
      "A larger RDS instance"
    ],
    "correct": [
      0
    ],
    "explanation": "Gateway endpoints route supported S3 traffic without the NAT gateway."
  },
  {
    "id": "COS-7",
    "domain": "Cost",
    "prompt": "A storage team cannot predict how frequently objects will be read. Which S3 class can automatically move eligible objects among access tiers?",
    "options": [
      "S3 Intelligent-Tiering",
      "EBS io2",
      "S3 One Zone-IA for every object",
      "Instance store"
    ],
    "correct": [
      0
    ],
    "explanation": "Intelligent-Tiering adjusts tiers based on access patterns; monitoring and archive options matter."
  },
  {
    "id": "COS-8",
    "domain": "Cost",
    "prompt": "Which cost factor should be included when choosing archival storage?",
    "options": [
      "Retrieval charges and minimum storage duration",
      "Only the monthly storage price",
      "Only the bucket name length",
      "Only the IAM role count"
    ],
    "correct": [
      0
    ],
    "explanation": "Archive pricing can include retrieval, minimum-duration and request charges."
  },
  {
    "id": "COS-9",
    "domain": "Cost",
    "prompt": "An organization plans a stable baseline of eligible compute consumption. Which option trades an hourly spend commitment for discounts?",
    "options": [
      "Savings Plans",
      "S3 Object Lock",
      "Amazon Inspector",
      "Route 53 health checks"
    ],
    "correct": [
      0
    ],
    "explanation": "Savings Plans discount eligible compute based on a spend commitment."
  },
  {
    "id": "COS-10",
    "domain": "Cost",
    "prompt": "Which statement is true when an EC2 instance is stopped?",
    "options": [
      "All related costs always stop",
      "Attached EBS volumes may continue to incur charges",
      "Snapshots are automatically deleted",
      "IAM credentials are always revoked"
    ],
    "correct": [
      1
    ],
    "explanation": "Stopping compute does not eliminate all associated resource charges."
  },
  {
    "id": "COS-11",
    "domain": "Cost",
    "prompt": "A team wants granular attribution of shared AWS costs. Which TWO tools or practices help?",
    "options": [
      "Consistent cost allocation tags",
      "AWS Cost Categories",
      "Random resource names without tags",
      "Disable billing reports",
      "Use a single shared password"
    ],
    "correct": [
      0,
      1
    ],
    "explanation": "Tags and Cost Categories support attribution and grouping."
  },
  {
    "id": "COS-12",
    "domain": "Cost",
    "prompt": "A team must estimate cost before deploying a new architecture. Which public AWS tool is intended for this?",
    "options": [
      "AWS Pricing Calculator",
      "Amazon Macie",
      "AWS CloudTrail",
      "Amazon Textract"
    ],
    "correct": [
      0
    ],
    "explanation": "The calculator estimates costs from modeled service usage."
  },
  {
    "id": "COS-13",
    "domain": "Cost",
    "prompt": "A relational database is rarely used for development and can be reconstructed within the agreed recovery window. What should be evaluated?",
    "options": [
      "Snapshot and restore versus keeping compute running",
      "Always keep maximum compute running",
      "Turn off all encryption",
      "Delete all backups without testing"
    ],
    "correct": [
      0
    ],
    "explanation": "Snapshot/restore may reduce idle compute cost if recovery requirements and storage costs are acceptable."
  },
  {
    "id": "NEW-Security-1",
    "domain": "Security",
    "prompt": "A developer accidentally commits a credential. What is the first security action?",
    "options": [
      "Revoke or rotate the exposed credential",
      "Rename the repository",
      "Delete browser history",
      "Change the instance type"
    ],
    "correct": [
      0
    ],
    "explanation": "Revoke exposed credentials promptly and investigate use; deleting a commit alone is insufficient."
  },
  {
    "id": "NEW-Security-2",
    "domain": "Security",
    "prompt": "Which two controls help isolate production and test AWS environments?",
    "options": [
      "Separate AWS accounts",
      "Least-privilege cross-account roles",
      "One shared root credential",
      "Public database access",
      "Disable CloudTrail"
    ],
    "correct": [
      0,
      1
    ],
    "explanation": "Separate accounts create isolation boundaries; scoped roles control cross-account access."
  },
  {
    "id": "NEW-Security-3",
    "domain": "Security",
    "prompt": "A service requires TLS encryption from a load balancer to its application targets. What must be configured?",
    "options": [
      "HTTPS or TLS target connections as appropriate",
      "Only a public DNS record",
      "Only disk encryption",
      "Only an HTTP redirect"
    ],
    "correct": [
      0
    ],
    "explanation": "Edge TLS termination does not by itself encrypt the backend connection."
  },
  {
    "id": "NEW-Security-4",
    "domain": "Security",
    "prompt": "A team wants to centrally aggregate security findings from multiple supported security services. Which service fits?",
    "options": [
      "AWS Security Hub",
      "Amazon EBS",
      "Amazon SES",
      "Amazon EFS"
    ],
    "correct": [
      0
    ],
    "explanation": "Security Hub aggregates supported findings and security checks."
  },
  {
    "id": "NEW-Security-5",
    "domain": "Security",
    "prompt": "Which service can provide dedicated hardware security modules for custom cryptographic workloads?",
    "options": [
      "AWS CloudHSM",
      "Amazon SNS",
      "Amazon Athena",
      "Amazon Route 53"
    ],
    "correct": [
      0
    ],
    "explanation": "CloudHSM provides dedicated HSMs with customer-controlled cryptographic operations."
  },
  {
    "id": "NEW-Security-6",
    "domain": "Security",
    "prompt": "An IAM policy grants read access to every bucket, but only one project prefix is required. Which improvement is most appropriate?",
    "options": [
      "Restrict actions and resource ARNs to required objects",
      "Grant AdministratorAccess",
      "Disable encryption",
      "Allow all principals"
    ],
    "correct": [
      0
    ],
    "explanation": "Least privilege scopes access to required actions and resources."
  },
  {
    "id": "NEW-Security-7",
    "domain": "Security",
    "prompt": "Which control helps prevent a third party from abusing a shared cross-account role through the confused deputy problem?",
    "options": [
      "Require an appropriate external ID in the role trust policy",
      "Make the role public",
      "Increase the session duration",
      "Disable STS"
    ],
    "correct": [
      0
    ],
    "explanation": "An external ID can distinguish authorized third-party role assumptions."
  },
  {
    "id": "NEW-Security-8",
    "domain": "Security",
    "prompt": "A security team needs to restrict maximum permissions of member accounts in an organization. Which mechanism is appropriate?",
    "options": [
      "Service control policies",
      "CloudWatch dashboards",
      "S3 storage classes",
      "EC2 placement groups"
    ],
    "correct": [
      0
    ],
    "explanation": "SCPs limit maximum available permissions in member accounts; they do not grant permissions."
  },
  {
    "id": "NEW-Security-9",
    "domain": "Security",
    "prompt": "Which service is appropriate for managing configuration values including encrypted SecureString parameters?",
    "options": [
      "Systems Manager Parameter Store",
      "Amazon Route 53",
      "Amazon SQS",
      "AWS Backup"
    ],
    "correct": [
      0
    ],
    "explanation": "Parameter Store supports configuration parameters and KMS-encrypted SecureString values."
  },
  {
    "id": "NEW-Security-10",
    "domain": "Security",
    "prompt": "A team wants administrative access to managed EC2 instances without opening inbound SSH ports. Which service can provide this with appropriate IAM and connectivity?",
    "options": [
      "Systems Manager Session Manager",
      "Public S3 website",
      "Amazon SES",
      "Amazon Athena"
    ],
    "correct": [
      0
    ],
    "explanation": "Session Manager supports managed access without inbound SSH or RDP ports."
  },
  {
    "id": "NEW-Resilience-1",
    "domain": "Resilience",
    "prompt": "A regional service has durable data but a single application process. Which change improves compute availability?",
    "options": [
      "Run multiple stateless instances with health-aware routing",
      "Use a larger single disk",
      "Disable health checks",
      "Reduce backup retention"
    ],
    "correct": [
      0
    ],
    "explanation": "Redundant stateless compute and health checks improve availability."
  },
  {
    "id": "NEW-Resilience-2",
    "domain": "Resilience",
    "prompt": "A batch process must restart after interruption without repeating completed work. Which design helps?",
    "options": [
      "Persist checkpoints in durable storage",
      "Save progress only in RAM",
      "Discard task IDs",
      "Disable retries"
    ],
    "correct": [
      0
    ],
    "explanation": "Durable checkpoints enable recovery after interruption."
  },
  {
    "id": "NEW-Resilience-3",
    "domain": "Resilience",
    "prompt": "Which service can route application events based on matching event patterns?",
    "options": [
      "Amazon EventBridge",
      "Amazon EBS",
      "Amazon EFS",
      "AWS KMS"
    ],
    "correct": [
      0
    ],
    "explanation": "EventBridge routes matching events to configured targets."
  },
  {
    "id": "NEW-Resilience-4",
    "domain": "Resilience",
    "prompt": "A team needs controlled deployment of a new application version with a small share of traffic first. What technique fits?",
    "options": [
      "Canary deployment",
      "Delete the old version immediately",
      "Disable health checks",
      "Use a single backup"
    ],
    "correct": [
      0
    ],
    "explanation": "Canary rollout exposes limited traffic before broader deployment."
  },
  {
    "id": "NEW-Resilience-5",
    "domain": "Resilience",
    "prompt": "Which two checks should a disaster recovery exercise record?",
    "options": [
      "Measured time to recover service",
      "Observed data loss or recovery point",
      "Only the project logo",
      "Number of IAM usernames",
      "Only a successful console login"
    ],
    "correct": [
      0,
      1
    ],
    "explanation": "Measure recovery time and data recovery point against business objectives."
  },
  {
    "id": "NEW-Resilience-6",
    "domain": "Resilience",
    "prompt": "A container service must replace failed tasks automatically. Which capability should be used?",
    "options": [
      "ECS service desired count and health checks",
      "An S3 object tag",
      "A static DNS TTL",
      "A KMS key alias"
    ],
    "correct": [
      0
    ],
    "explanation": "ECS services maintain desired task counts and replace unhealthy tasks."
  },
  {
    "id": "NEW-Resilience-7",
    "domain": "Resilience",
    "prompt": "A producer submits work faster than a downstream system can handle. What is a suitable architectural pattern?",
    "options": [
      "Durable buffer and bounded consumer concurrency",
      "Unbounded synchronous retries",
      "Remove all monitoring",
      "Increase DNS cache time"
    ],
    "correct": [
      0
    ],
    "explanation": "Buffering and concurrency controls protect downstream capacity."
  },
  {
    "id": "NEW-Resilience-8",
    "domain": "Resilience",
    "prompt": "A company needs an isolated copy of backups that a compromised workload account cannot easily delete. Which pattern helps?",
    "options": [
      "Cross-account backup vault with restricted access",
      "Only local instance store",
      "One shared admin password",
      "A public backup bucket"
    ],
    "correct": [
      0
    ],
    "explanation": "Separate account access controls and retention reduce common compromise risk."
  },
  {
    "id": "NEW-Resilience-9",
    "domain": "Resilience",
    "prompt": "Which DR strategy normally has the lowest running infrastructure footprint?",
    "options": [
      "Backup and restore",
      "Warm standby",
      "Multi-site active-active",
      "Two fully active regions"
    ],
    "correct": [
      0
    ],
    "explanation": "Backup and restore minimizes always-running recovery infrastructure."
  },
  {
    "id": "NEW-Performance-1",
    "domain": "Performance",
    "prompt": "A team needs SMB file shares integrated with Microsoft Active Directory. Which managed storage is designed for this?",
    "options": [
      "Amazon FSx for Windows File Server",
      "Amazon EFS",
      "Amazon SQS",
      "Amazon Kinesis"
    ],
    "correct": [
      0
    ],
    "explanation": "FSx for Windows provides managed SMB file storage and AD integration."
  },
  {
    "id": "NEW-Performance-2",
    "domain": "Performance",
    "prompt": "A data pipeline needs managed buffering and delivery of streaming records to supported destinations such as S3. Which service fits?",
    "options": [
      "Amazon Data Firehose",
      "Amazon Route 53",
      "AWS Config",
      "Amazon EBS"
    ],
    "correct": [
      0
    ],
    "explanation": "Data Firehose buffers and delivers streams to supported destinations."
  },
  {
    "id": "NEW-Performance-3",
    "domain": "Performance",
    "prompt": "A relational database has repeated expensive reads with acceptable short-lived staleness. What can reduce read pressure?",
    "options": [
      "A cache with appropriate invalidation",
      "A larger DNS TTL alone",
      "An additional IAM group",
      "Disable all indexes"
    ],
    "correct": [
      0
    ],
    "explanation": "Caching hot data can reduce database read load; plan freshness and invalidation."
  },
  {
    "id": "NEW-Performance-4",
    "domain": "Performance",
    "prompt": "Which storage volume type allows configurable IOPS and throughput independently of capacity within supported limits?",
    "options": [
      "EBS gp3",
      "S3 Standard",
      "EFS One Zone",
      "Amazon SNS"
    ],
    "correct": [
      0
    ],
    "explanation": "gp3 allows independent performance configuration within service limits."
  },
  {
    "id": "NEW-Performance-5",
    "domain": "Performance",
    "prompt": "A service must route traffic to an appliance fleet for network inspection. Which load balancer is designed for this?",
    "options": [
      "Gateway Load Balancer",
      "Application Load Balancer only",
      "Amazon S3",
      "AWS Batch"
    ],
    "correct": [
      0
    ],
    "explanation": "GWLB integrates scalable virtual network appliances."
  },
  {
    "id": "NEW-Performance-6",
    "domain": "Performance",
    "prompt": "A team wants to query structured files in S3 with SQL without maintaining a query cluster. Which service fits?",
    "options": [
      "Amazon Athena",
      "Amazon MQ",
      "AWS Shield",
      "Amazon SES"
    ],
    "correct": [
      0
    ],
    "explanation": "Athena provides serverless SQL querying over supported sources."
  },
  {
    "id": "NEW-Performance-7",
    "domain": "Performance",
    "prompt": "Which two measures can reduce application latency for repeated global HTTP requests?",
    "options": [
      "Cache suitable content at CloudFront edges",
      "Tune cache keys and freshness settings",
      "Store every session in local instance memory",
      "Always bypass cache",
      "Increase IAM role session duration"
    ],
    "correct": [
      0,
      1
    ],
    "explanation": "Edge caching and correct cache policies reduce unnecessary origin requests."
  },
  {
    "id": "NEW-Performance-8",
    "domain": "Performance",
    "prompt": "A workload needs managed transformation of large datasets and metadata cataloging. Which service fits?",
    "options": [
      "AWS Glue",
      "Amazon Route 53",
      "Amazon SNS",
      "AWS WAF"
    ],
    "correct": [
      0
    ],
    "explanation": "Glue provides managed ETL and a Data Catalog."
  },
  {
    "id": "NEW-Performance-9",
    "domain": "Performance",
    "prompt": "A queue-based worker fleet should scale based on processing pressure. Which metric is more useful than CPU alone?",
    "options": [
      "Backlog per worker and acceptable processing latency",
      "Number of DNS zones",
      "Number of IAM users",
      "KMS key rotation age"
    ],
    "correct": [
      0
    ],
    "explanation": "Backlog per worker reflects the capacity needed to meet latency objectives."
  },
  {
    "id": "NEW-Cost-1",
    "domain": "Cost",
    "prompt": "Which two actions help manage unnecessary S3 storage expense?",
    "options": [
      "Review noncurrent object versions",
      "Apply appropriate lifecycle transitions",
      "Disable encryption",
      "Keep every temporary file indefinitely",
      "Make the bucket public"
    ],
    "correct": [
      0,
      1
    ],
    "explanation": "Lifecycle transitions and version retention management address storage costs."
  },
  {
    "id": "NEW-Cost-2",
    "domain": "Cost",
    "prompt": "A service must guarantee capacity in a particular AZ for a short planned event. Which feature should be considered?",
    "options": [
      "On-Demand Capacity Reservation",
      "S3 Intelligent-Tiering",
      "CloudWatch Logs subscription",
      "AWS Config"
    ],
    "correct": [
      0
    ],
    "explanation": "Capacity Reservations reserve matching EC2 capacity in a specified AZ; they are distinct from discounts."
  },
  {
    "id": "NEW-Cost-3",
    "domain": "Cost",
    "prompt": "A team plans to change compute sizes based on observed utilization. Which service gives rightsizing recommendations?",
    "options": [
      "AWS Compute Optimizer",
      "Amazon Polly",
      "Amazon Macie",
      "AWS Certificate Manager"
    ],
    "correct": [
      0
    ],
    "explanation": "Compute Optimizer analyzes supported workload metrics to recommend resource configurations."
  },
  {
    "id": "NEW-Cost-4",
    "domain": "Cost",
    "prompt": "Which cost tradeoff matters when deploying redundant NAT gateways?",
    "options": [
      "Hourly and data processing costs versus AZ independence and cross-AZ traffic",
      "Only bucket name length",
      "Only IAM policy count",
      "No cost differences"
    ],
    "correct": [
      0
    ],
    "explanation": "NAT design balances availability, transfer charges and gateway charges."
  },
  {
    "id": "NEW-Cost-5",
    "domain": "Cost",
    "prompt": "A business needs to retain infrequently accessed objects with immediate retrieval and multi-AZ resilience. Which class should be evaluated?",
    "options": [
      "S3 Standard-IA",
      "EC2 instance store",
      "S3 Glacier Deep Archive for immediate access",
      "S3 One Zone-IA for multi-AZ resilience"
    ],
    "correct": [
      0
    ],
    "explanation": "Standard-IA provides immediate access and multi-AZ resilience, subject to retrieval and minimum-duration charges."
  },
  {
    "id": "NEW-Cost-6",
    "domain": "Cost",
    "prompt": "Which service can identify unusual AWS spending patterns?",
    "options": [
      "AWS Cost Anomaly Detection",
      "Amazon Inspector",
      "AWS Direct Connect",
      "Amazon ECR"
    ],
    "correct": [
      0
    ],
    "explanation": "Cost Anomaly Detection identifies unusual spend for investigation."
  },
  {
    "id": "NEW-Cost-7",
    "domain": "Cost",
    "prompt": "Which two items can still incur charges after a development instance is terminated?",
    "options": [
      "Retained EBS snapshots",
      "Unattached retained EBS volumes",
      "Terminated instance CPU forever",
      "Deleted volumes forever",
      "IAM policy names"
    ],
    "correct": [
      0,
      1
    ],
    "explanation": "Retained storage and snapshots can continue to incur charges."
  }
];
