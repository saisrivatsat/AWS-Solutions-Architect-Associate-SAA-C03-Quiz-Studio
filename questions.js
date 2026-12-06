// Independently authored educational practice bank. No third-party exam dumps.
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
  },
  {
    "id": "ORIG-Security-1-1",
    "domain": "Security",
    "prompt": "A developer role needs permission to write objects to a particular bucket prefix. Which option best meets this requirement?",
    "options": [
      "IAM identity policy",
      "IAM resource policy",
      "IAM permissions boundary",
      "Organizations SCP"
    ],
    "correct": [
      0
    ],
    "explanation": "Attach narrowly scoped identity permissions to the role.",
    "topic": "IAM identity policy",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-1"
  },
  {
    "id": "ORIG-Security-1-2",
    "domain": "Security",
    "prompt": "A bucket owner needs to specify which external account can read objects directly on the bucket. Which option best meets this requirement?",
    "options": [
      "IAM identity policy",
      "IAM resource policy",
      "IAM permissions boundary",
      "Organizations SCP"
    ],
    "correct": [
      1
    ],
    "explanation": "A resource policy expresses access at the resource.",
    "topic": "IAM resource policy",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-1"
  },
  {
    "id": "ORIG-Security-1-3",
    "domain": "Security",
    "prompt": "Delegated administrators can create roles but must not exceed a defined maximum permission set. Which option best meets this requirement?",
    "options": [
      "IAM identity policy",
      "IAM resource policy",
      "IAM permissions boundary",
      "Organizations SCP"
    ],
    "correct": [
      2
    ],
    "explanation": "A permissions boundary limits identity permissions a role can receive.",
    "topic": "IAM permissions boundary",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-1"
  },
  {
    "id": "ORIG-Security-1-4",
    "domain": "Security",
    "prompt": "A central cloud team must prevent member accounts from enabling disallowed Regions regardless of local IAM grants. Which option best meets this requirement?",
    "options": [
      "IAM identity policy",
      "IAM resource policy",
      "IAM permissions boundary",
      "Organizations SCP"
    ],
    "correct": [
      3
    ],
    "explanation": "An SCP can constrain member-account permissions.",
    "topic": "Organizations SCP",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-1"
  },
  {
    "id": "ORIG-Security-2-1",
    "domain": "Security",
    "prompt": "A deployment service needs temporary credentials for a role in another account. Which option best meets this requirement?",
    "options": [
      "STS AssumeRole",
      "IAM Identity Center",
      "Amazon Cognito user pools",
      "Amazon Cognito identity pools"
    ],
    "correct": [
      0
    ],
    "explanation": "STS AssumeRole issues temporary role credentials.",
    "topic": "STS AssumeRole",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-2"
  },
  {
    "id": "ORIG-Security-2-2",
    "domain": "Security",
    "prompt": "Staff need a central portal for assigned AWS accounts using corporate identities. Which option best meets this requirement?",
    "options": [
      "STS AssumeRole",
      "IAM Identity Center",
      "Amazon Cognito user pools",
      "Amazon Cognito identity pools"
    ],
    "correct": [
      1
    ],
    "explanation": "Identity Center centralizes workforce access.",
    "topic": "IAM Identity Center",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-2"
  },
  {
    "id": "ORIG-Security-2-3",
    "domain": "Security",
    "prompt": "A mobile app needs user registration, sign-in and JWTs for its own API. Which option best meets this requirement?",
    "options": [
      "STS AssumeRole",
      "IAM Identity Center",
      "Amazon Cognito user pools",
      "Amazon Cognito identity pools"
    ],
    "correct": [
      2
    ],
    "explanation": "User pools provide application authentication and tokens.",
    "topic": "Amazon Cognito user pools",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-2"
  },
  {
    "id": "ORIG-Security-2-4",
    "domain": "Security",
    "prompt": "Authenticated mobile users need scoped temporary AWS credentials to upload their own content. Which option best meets this requirement?",
    "options": [
      "STS AssumeRole",
      "IAM Identity Center",
      "Amazon Cognito user pools",
      "Amazon Cognito identity pools"
    ],
    "correct": [
      3
    ],
    "explanation": "Identity pools exchange supported identities for temporary AWS credentials.",
    "topic": "Amazon Cognito identity pools",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-2"
  },
  {
    "id": "ORIG-Security-3-1",
    "domain": "Security",
    "prompt": "An audit team needs to control a symmetric encryption key policy and disable that key independently. Which option best meets this requirement?",
    "options": [
      "KMS customer managed key",
      "AWS owned key",
      "AWS CloudHSM",
      "ACM public certificate"
    ],
    "correct": [
      0
    ],
    "explanation": "Customer managed KMS keys provide policy and lifecycle control.",
    "topic": "KMS customer managed key",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-3"
  },
  {
    "id": "ORIG-Security-3-2",
    "domain": "Security",
    "prompt": "A team accepts service-managed encryption with no customer visibility or administration of the underlying key. Which option best meets this requirement?",
    "options": [
      "KMS customer managed key",
      "AWS owned key",
      "AWS CloudHSM",
      "ACM public certificate"
    ],
    "correct": [
      1
    ],
    "explanation": "AWS owned keys are managed outside the customer account.",
    "topic": "AWS owned key",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-3"
  },
  {
    "id": "ORIG-Security-3-3",
    "domain": "Security",
    "prompt": "A payment processor requires dedicated hardware-backed cryptographic operations and direct control of HSM users. Which option best meets this requirement?",
    "options": [
      "KMS customer managed key",
      "AWS owned key",
      "AWS CloudHSM",
      "ACM public certificate"
    ],
    "correct": [
      2
    ],
    "explanation": "CloudHSM supplies dedicated hardware security modules.",
    "topic": "AWS CloudHSM",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-3"
  },
  {
    "id": "ORIG-Security-3-4",
    "domain": "Security",
    "prompt": "A public HTTPS endpoint needs a managed TLS certificate for a validated domain. Which option best meets this requirement?",
    "options": [
      "KMS customer managed key",
      "AWS owned key",
      "AWS CloudHSM",
      "ACM public certificate"
    ],
    "correct": [
      3
    ],
    "explanation": "ACM issues and manages eligible TLS certificates.",
    "topic": "ACM public certificate",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-3"
  },
  {
    "id": "ORIG-Security-4-1",
    "domain": "Security",
    "prompt": "A database password must rotate automatically on a recurring schedule using supported rotation. Which option best meets this requirement?",
    "options": [
      "AWS Secrets Manager",
      "Systems Manager Parameter Store",
      "AWS AppConfig",
      "IAM instance profile"
    ],
    "correct": [
      0
    ],
    "explanation": "Secrets Manager supports rotation workflows.",
    "topic": "AWS Secrets Manager",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-4"
  },
  {
    "id": "ORIG-Security-4-2",
    "domain": "Security",
    "prompt": "A small application needs hierarchical configuration values and encrypted strings without a rotation workflow. Which option best meets this requirement?",
    "options": [
      "AWS Secrets Manager",
      "Systems Manager Parameter Store",
      "AWS AppConfig",
      "IAM instance profile"
    ],
    "correct": [
      1
    ],
    "explanation": "Parameter Store provides hierarchical configuration and SecureString.",
    "topic": "Systems Manager Parameter Store",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-4"
  },
  {
    "id": "ORIG-Security-4-3",
    "domain": "Security",
    "prompt": "A feature flag rollout needs validation and gradual deployment with monitoring. Which option best meets this requirement?",
    "options": [
      "AWS Secrets Manager",
      "Systems Manager Parameter Store",
      "AWS AppConfig",
      "IAM instance profile"
    ],
    "correct": [
      2
    ],
    "explanation": "AppConfig supports controlled configuration deployments.",
    "topic": "AWS AppConfig",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-4"
  },
  {
    "id": "ORIG-Security-4-4",
    "domain": "Security",
    "prompt": "An EC2 workload needs credentials for a role without storing access keys on disk. Which option best meets this requirement?",
    "options": [
      "AWS Secrets Manager",
      "Systems Manager Parameter Store",
      "AWS AppConfig",
      "IAM instance profile"
    ],
    "correct": [
      3
    ],
    "explanation": "An instance profile makes the IAM role available to EC2.",
    "topic": "IAM instance profile",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-4"
  },
  {
    "id": "ORIG-Security-5-1",
    "domain": "Security",
    "prompt": "Only the application servers should initiate database connections on a known port; return packets should be allowed automatically. Which option best meets this requirement?",
    "options": [
      "Security group",
      "Network ACL",
      "VPC route table",
      "AWS Network Firewall"
    ],
    "correct": [
      0
    ],
    "explanation": "Security groups are stateful and can reference other groups.",
    "topic": "Security group",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-5"
  },
  {
    "id": "ORIG-Security-5-2",
    "domain": "Security",
    "prompt": "A subnet requires explicit deny rules for a known malicious source address range. Which option best meets this requirement?",
    "options": [
      "Security group",
      "Network ACL",
      "VPC route table",
      "AWS Network Firewall"
    ],
    "correct": [
      1
    ],
    "explanation": "Network ACLs support explicit allow and deny rules at subnet level.",
    "topic": "Network ACL",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-5"
  },
  {
    "id": "ORIG-Security-5-3",
    "domain": "Security",
    "prompt": "Private subnet traffic to a new destination CIDR must be directed through a transit gateway. Which option best meets this requirement?",
    "options": [
      "Security group",
      "Network ACL",
      "VPC route table",
      "AWS Network Firewall"
    ],
    "correct": [
      2
    ],
    "explanation": "Route tables select network next hops.",
    "topic": "VPC route table",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-5"
  },
  {
    "id": "ORIG-Security-5-4",
    "domain": "Security",
    "prompt": "A VPC requires managed stateful domain-based outbound traffic inspection. Which option best meets this requirement?",
    "options": [
      "Security group",
      "Network ACL",
      "VPC route table",
      "AWS Network Firewall"
    ],
    "correct": [
      3
    ],
    "explanation": "Network Firewall supports stateful network inspection rules.",
    "topic": "AWS Network Firewall",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-5"
  },
  {
    "id": "ORIG-Security-6-1",
    "domain": "Security",
    "prompt": "A public web application must block requests matching SQL injection patterns. Which option best meets this requirement?",
    "options": [
      "AWS WAF",
      "AWS Shield Advanced",
      "Amazon GuardDuty",
      "Amazon Inspector"
    ],
    "correct": [
      0
    ],
    "explanation": "WAF inspects supported HTTP requests using web ACL rules.",
    "topic": "AWS WAF",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-6"
  },
  {
    "id": "ORIG-Security-6-2",
    "domain": "Security",
    "prompt": "A mission-critical internet application needs enhanced DDoS protection and eligible response support. Which option best meets this requirement?",
    "options": [
      "AWS WAF",
      "AWS Shield Advanced",
      "Amazon GuardDuty",
      "Amazon Inspector"
    ],
    "correct": [
      1
    ],
    "explanation": "Shield Advanced provides expanded DDoS capabilities.",
    "topic": "AWS Shield Advanced",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-6"
  },
  {
    "id": "ORIG-Security-6-3",
    "domain": "Security",
    "prompt": "Security analysts need managed threat findings for suspicious account activity and workload behavior. Which option best meets this requirement?",
    "options": [
      "AWS WAF",
      "AWS Shield Advanced",
      "Amazon GuardDuty",
      "Amazon Inspector"
    ],
    "correct": [
      2
    ],
    "explanation": "GuardDuty analyzes supported signals for threats.",
    "topic": "Amazon GuardDuty",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-6"
  },
  {
    "id": "ORIG-Security-6-4",
    "domain": "Security",
    "prompt": "A team needs to identify vulnerable packages in supported EC2 instances and container images. Which option best meets this requirement?",
    "options": [
      "AWS WAF",
      "AWS Shield Advanced",
      "Amazon GuardDuty",
      "Amazon Inspector"
    ],
    "correct": [
      3
    ],
    "explanation": "Inspector scans supported workloads for vulnerabilities.",
    "topic": "Amazon Inspector",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-6"
  },
  {
    "id": "ORIG-Security-7-1",
    "domain": "Security",
    "prompt": "An auditor asks which resource configurations changed and when they became noncompliant. Which option best meets this requirement?",
    "options": [
      "AWS Config",
      "AWS CloudTrail",
      "CloudWatch Logs",
      "AWS Security Hub"
    ],
    "correct": [
      0
    ],
    "explanation": "Config records supported configuration changes and evaluates rules.",
    "topic": "AWS Config",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-7"
  },
  {
    "id": "ORIG-Security-7-2",
    "domain": "Security",
    "prompt": "Investigators need to determine which principal made a management API call. Which option best meets this requirement?",
    "options": [
      "AWS Config",
      "AWS CloudTrail",
      "CloudWatch Logs",
      "AWS Security Hub"
    ],
    "correct": [
      1
    ],
    "explanation": "CloudTrail records API activity and identity context.",
    "topic": "AWS CloudTrail",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-7"
  },
  {
    "id": "ORIG-Security-7-3",
    "domain": "Security",
    "prompt": "An application writes custom diagnostic messages that engineers need to search. Which option best meets this requirement?",
    "options": [
      "AWS Config",
      "AWS CloudTrail",
      "CloudWatch Logs",
      "AWS Security Hub"
    ],
    "correct": [
      2
    ],
    "explanation": "CloudWatch Logs collects and queries log data.",
    "topic": "CloudWatch Logs",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-7"
  },
  {
    "id": "ORIG-Security-7-4",
    "domain": "Security",
    "prompt": "A security operations center needs consolidated security findings from supported services. Which option best meets this requirement?",
    "options": [
      "AWS Config",
      "AWS CloudTrail",
      "CloudWatch Logs",
      "AWS Security Hub"
    ],
    "correct": [
      3
    ],
    "explanation": "Security Hub aggregates and prioritizes supported findings.",
    "topic": "AWS Security Hub",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-7"
  },
  {
    "id": "ORIG-Security-8-1",
    "domain": "Security",
    "prompt": "A privacy team wants to discover sensitive data in an S3 data lake. Which option best meets this requirement?",
    "options": [
      "Amazon Macie",
      "Amazon Detective",
      "IAM Access Analyzer",
      "Amazon Inspector"
    ],
    "correct": [
      0
    ],
    "explanation": "Macie discovers sensitive data in supported S3 objects.",
    "topic": "Amazon Macie",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-8"
  },
  {
    "id": "ORIG-Security-8-2",
    "domain": "Security",
    "prompt": "An analyst wants to explore relationships among entities associated with a security finding. Which option best meets this requirement?",
    "options": [
      "Amazon Macie",
      "Amazon Detective",
      "IAM Access Analyzer",
      "Amazon Inspector"
    ],
    "correct": [
      1
    ],
    "explanation": "Detective helps investigate security activity using linked data.",
    "topic": "Amazon Detective",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-8"
  },
  {
    "id": "ORIG-Security-8-3",
    "domain": "Security",
    "prompt": "A reviewer needs to identify supported resource policies granting access outside a defined trust zone. Which option best meets this requirement?",
    "options": [
      "Amazon Macie",
      "Amazon Detective",
      "IAM Access Analyzer",
      "Amazon Inspector"
    ],
    "correct": [
      2
    ],
    "explanation": "Access Analyzer analyzes policy-based access.",
    "topic": "IAM Access Analyzer",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-8"
  },
  {
    "id": "ORIG-Security-8-4",
    "domain": "Security",
    "prompt": "A container team wants continuous vulnerability discovery for supported ECR images. Which option best meets this requirement?",
    "options": [
      "Amazon Macie",
      "Amazon Detective",
      "IAM Access Analyzer",
      "Amazon Inspector"
    ],
    "correct": [
      3
    ],
    "explanation": "Inspector integrates with ECR enhanced scanning.",
    "topic": "Amazon Inspector",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-8"
  },
  {
    "id": "ORIG-Security-9-1",
    "domain": "Security",
    "prompt": "A storage owner needs an account-level guardrail against public bucket policies and ACLs. Which option best meets this requirement?",
    "options": [
      "S3 Block Public Access",
      "S3 Object Ownership bucket owner enforced",
      "S3 Object Lock compliance mode",
      "S3 versioning"
    ],
    "correct": [
      0
    ],
    "explanation": "Block Public Access restricts public access mechanisms.",
    "topic": "S3 Block Public Access",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-9"
  },
  {
    "id": "ORIG-Security-9-2",
    "domain": "Security",
    "prompt": "A data platform needs to disable ACLs and ensure bucket ownership of uploaded objects. Which option best meets this requirement?",
    "options": [
      "S3 Block Public Access",
      "S3 Object Ownership bucket owner enforced",
      "S3 Object Lock compliance mode",
      "S3 versioning"
    ],
    "correct": [
      1
    ],
    "explanation": "Bucket owner enforced disables ACLs and establishes ownership.",
    "topic": "S3 Object Ownership bucket owner enforced",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-9"
  },
  {
    "id": "ORIG-Security-9-3",
    "domain": "Security",
    "prompt": "Regulated records must not be deleted or overwritten during their retention period even by root users. Which option best meets this requirement?",
    "options": [
      "S3 Block Public Access",
      "S3 Object Ownership bucket owner enforced",
      "S3 Object Lock compliance mode",
      "S3 versioning"
    ],
    "correct": [
      2
    ],
    "explanation": "Compliance-mode retention protects object versions during retention.",
    "topic": "S3 Object Lock compliance mode",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-9"
  },
  {
    "id": "ORIG-Security-9-4",
    "domain": "Security",
    "prompt": "An analyst needs to restore a previous object after an accidental overwrite. Which option best meets this requirement?",
    "options": [
      "S3 Block Public Access",
      "S3 Object Ownership bucket owner enforced",
      "S3 Object Lock compliance mode",
      "S3 versioning"
    ],
    "correct": [
      3
    ],
    "explanation": "Versioning retains previous object versions.",
    "topic": "S3 versioning",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-9"
  },
  {
    "id": "ORIG-Security-10-1",
    "domain": "Security",
    "prompt": "A partner should download a single private object for a short time without IAM credentials. Which option best meets this requirement?",
    "options": [
      "S3 presigned URL",
      "CloudFront signed cookie",
      "CloudFront origin access control",
      "S3 access point"
    ],
    "correct": [
      0
    ],
    "explanation": "A presigned URL provides time-limited authorized access.",
    "topic": "S3 presigned URL",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-10"
  },
  {
    "id": "ORIG-Security-10-2",
    "domain": "Security",
    "prompt": "A subscriber needs restricted access to many files under a CloudFront path without signing every URL. Which option best meets this requirement?",
    "options": [
      "S3 presigned URL",
      "CloudFront signed cookie",
      "CloudFront origin access control",
      "S3 access point"
    ],
    "correct": [
      1
    ],
    "explanation": "Signed cookies can authorize groups of restricted CloudFront files.",
    "topic": "CloudFront signed cookie",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-10"
  },
  {
    "id": "ORIG-Security-10-3",
    "domain": "Security",
    "prompt": "A distribution must retrieve private S3 content without making the origin bucket public. Which option best meets this requirement?",
    "options": [
      "S3 presigned URL",
      "CloudFront signed cookie",
      "CloudFront origin access control",
      "S3 access point"
    ],
    "correct": [
      2
    ],
    "explanation": "Origin access control signs CloudFront origin requests.",
    "topic": "CloudFront origin access control",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-10"
  },
  {
    "id": "ORIG-Security-10-4",
    "domain": "Security",
    "prompt": "Separate applications sharing a bucket need named access endpoints with separate policies. Which option best meets this requirement?",
    "options": [
      "S3 presigned URL",
      "CloudFront signed cookie",
      "CloudFront origin access control",
      "S3 access point"
    ],
    "correct": [
      3
    ],
    "explanation": "Access points provide distinct policy-controlled endpoints.",
    "topic": "S3 access point",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-10"
  },
  {
    "id": "ORIG-Security-11-1",
    "domain": "Security",
    "prompt": "A team wants S3-managed encryption at rest without managing keys or KMS permissions. Which option best meets this requirement?",
    "options": [
      "SSE-S3",
      "SSE-KMS",
      "SSE-C",
      "Client-side encryption"
    ],
    "correct": [
      0
    ],
    "explanation": "SSE-S3 uses S3-managed keys.",
    "topic": "SSE-S3",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-11"
  },
  {
    "id": "ORIG-Security-11-2",
    "domain": "Security",
    "prompt": "A compliance policy requires KMS key permissions and auditable key usage for S3 objects. Which option best meets this requirement?",
    "options": [
      "SSE-S3",
      "SSE-KMS",
      "SSE-C",
      "Client-side encryption"
    ],
    "correct": [
      1
    ],
    "explanation": "SSE-KMS integrates with KMS key access and audit controls.",
    "topic": "SSE-KMS",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-11"
  },
  {
    "id": "ORIG-Security-11-3",
    "domain": "Security",
    "prompt": "A client must supply its own encryption key with each supported S3 object operation. Which option best meets this requirement?",
    "options": [
      "SSE-S3",
      "SSE-KMS",
      "SSE-C",
      "Client-side encryption"
    ],
    "correct": [
      2
    ],
    "explanation": "SSE-C uses customer-provided keys for server-side encryption.",
    "topic": "SSE-C",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-11"
  },
  {
    "id": "ORIG-Security-11-4",
    "domain": "Security",
    "prompt": "Data must be encrypted before leaving the originating application. Which option best meets this requirement?",
    "options": [
      "SSE-S3",
      "SSE-KMS",
      "SSE-C",
      "Client-side encryption"
    ],
    "correct": [
      3
    ],
    "explanation": "Client-side encryption occurs before uploading.",
    "topic": "Client-side encryption",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-11"
  },
  {
    "id": "ORIG-Security-12-1",
    "domain": "Security",
    "prompt": "A private VPC workload needs a route-table-based private path to DynamoDB. Which option best meets this requirement?",
    "options": [
      "Gateway endpoint",
      "Interface endpoint",
      "Site-to-Site VPN",
      "Direct Connect"
    ],
    "correct": [
      0
    ],
    "explanation": "DynamoDB supports gateway endpoints.",
    "topic": "Gateway endpoint",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-12"
  },
  {
    "id": "ORIG-Security-12-2",
    "domain": "Security",
    "prompt": "A private subnet needs to call a supported AWS API through private ENIs and DNS. Which option best meets this requirement?",
    "options": [
      "Gateway endpoint",
      "Interface endpoint",
      "Site-to-Site VPN",
      "Direct Connect"
    ],
    "correct": [
      1
    ],
    "explanation": "Interface endpoints use AWS PrivateLink and ENIs.",
    "topic": "Interface endpoint",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-12"
  },
  {
    "id": "ORIG-Security-12-3",
    "domain": "Security",
    "prompt": "An office needs encrypted network connectivity over its existing internet link. Which option best meets this requirement?",
    "options": [
      "Gateway endpoint",
      "Interface endpoint",
      "Site-to-Site VPN",
      "Direct Connect"
    ],
    "correct": [
      2
    ],
    "explanation": "Site-to-Site VPN provides IPsec tunnels.",
    "topic": "Site-to-Site VPN",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-12"
  },
  {
    "id": "ORIG-Security-12-4",
    "domain": "Security",
    "prompt": "A data center needs dedicated physical connectivity to AWS rather than relying on internet routing. Which option best meets this requirement?",
    "options": [
      "Gateway endpoint",
      "Interface endpoint",
      "Site-to-Site VPN",
      "Direct Connect"
    ],
    "correct": [
      3
    ],
    "explanation": "Direct Connect provides dedicated connectivity; encryption requires additional design.",
    "topic": "Direct Connect",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-12"
  },
  {
    "id": "ORIG-Security-13-1",
    "domain": "Security",
    "prompt": "Two nonoverlapping VPCs need direct private connectivity without a centralized routing hub. Which option best meets this requirement?",
    "options": [
      "VPC peering",
      "Transit Gateway",
      "AWS PrivateLink",
      "VPC sharing"
    ],
    "correct": [
      0
    ],
    "explanation": "Peering provides direct nontransitive VPC connectivity.",
    "topic": "VPC peering",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-13"
  },
  {
    "id": "ORIG-Security-13-2",
    "domain": "Security",
    "prompt": "Many VPCs and on-premises networks require a central routing hub. Which option best meets this requirement?",
    "options": [
      "VPC peering",
      "Transit Gateway",
      "AWS PrivateLink",
      "VPC sharing"
    ],
    "correct": [
      1
    ],
    "explanation": "Transit Gateway centralizes network attachments and routing.",
    "topic": "Transit Gateway",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-13"
  },
  {
    "id": "ORIG-Security-13-3",
    "domain": "Security",
    "prompt": "A SaaS consumer must reach only a producer's service rather than establish network-wide routing. Which option best meets this requirement?",
    "options": [
      "VPC peering",
      "Transit Gateway",
      "AWS PrivateLink",
      "VPC sharing"
    ],
    "correct": [
      2
    ],
    "explanation": "PrivateLink exposes a specific service privately.",
    "topic": "AWS PrivateLink",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-13"
  },
  {
    "id": "ORIG-Security-13-4",
    "domain": "Security",
    "prompt": "A network team owns a VPC and wants member accounts to deploy resources into shared subnets. Which option best meets this requirement?",
    "options": [
      "VPC peering",
      "Transit Gateway",
      "AWS PrivateLink",
      "VPC sharing"
    ],
    "correct": [
      3
    ],
    "explanation": "VPC sharing uses Resource Access Manager to share subnets.",
    "topic": "VPC sharing",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-13"
  },
  {
    "id": "ORIG-Security-14-1",
    "domain": "Security",
    "prompt": "A privileged console user needs an additional authentication factor. Which option best meets this requirement?",
    "options": [
      "IAM MFA",
      "IAM access key rotation",
      "STS session policy",
      "IAM credential report"
    ],
    "correct": [
      0
    ],
    "explanation": "MFA reduces risk from password compromise.",
    "topic": "IAM MFA",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-14"
  },
  {
    "id": "ORIG-Security-14-2",
    "domain": "Security",
    "prompt": "A legacy application still uses a long-lived IAM access key and must replace it periodically. Which option best meets this requirement?",
    "options": [
      "IAM MFA",
      "IAM access key rotation",
      "STS session policy",
      "IAM credential report"
    ],
    "correct": [
      1
    ],
    "explanation": "Rotation replaces static keys; temporary credentials are preferable.",
    "topic": "IAM access key rotation",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-14"
  },
  {
    "id": "ORIG-Security-14-3",
    "domain": "Security",
    "prompt": "An assumed-role session must have fewer permissions than the role normally permits. Which option best meets this requirement?",
    "options": [
      "IAM MFA",
      "IAM access key rotation",
      "STS session policy",
      "IAM credential report"
    ],
    "correct": [
      2
    ],
    "explanation": "Session policies can further restrict session permissions.",
    "topic": "STS session policy",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-14"
  },
  {
    "id": "ORIG-Security-14-4",
    "domain": "Security",
    "prompt": "An administrator needs a report of IAM users' password and access-key status. Which option best meets this requirement?",
    "options": [
      "IAM MFA",
      "IAM access key rotation",
      "STS session policy",
      "IAM credential report"
    ],
    "correct": [
      3
    ],
    "explanation": "The credential report summarizes IAM user credential information.",
    "topic": "IAM credential report",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-14"
  },
  {
    "id": "ORIG-Security-15-1",
    "domain": "Security",
    "prompt": "A VPC administrator needs to block DNS queries to known malicious domain names. Which option best meets this requirement?",
    "options": [
      "Route 53 Resolver DNS Firewall",
      "Route 53 private hosted zone",
      "Route 53 Resolver inbound endpoint",
      "Route 53 Resolver outbound endpoint"
    ],
    "correct": [
      0
    ],
    "explanation": "DNS Firewall filters supported Route 53 Resolver queries.",
    "topic": "Route 53 Resolver DNS Firewall",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-15"
  },
  {
    "id": "ORIG-Security-15-2",
    "domain": "Security",
    "prompt": "Internal services need a DNS namespace resolvable inside associated VPCs only. Which option best meets this requirement?",
    "options": [
      "Route 53 Resolver DNS Firewall",
      "Route 53 private hosted zone",
      "Route 53 Resolver inbound endpoint",
      "Route 53 Resolver outbound endpoint"
    ],
    "correct": [
      1
    ],
    "explanation": "Private hosted zones provide private DNS records.",
    "topic": "Route 53 private hosted zone",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-15"
  },
  {
    "id": "ORIG-Security-15-3",
    "domain": "Security",
    "prompt": "On-premises DNS servers must forward queries for AWS private names into a VPC. Which option best meets this requirement?",
    "options": [
      "Route 53 Resolver DNS Firewall",
      "Route 53 private hosted zone",
      "Route 53 Resolver inbound endpoint",
      "Route 53 Resolver outbound endpoint"
    ],
    "correct": [
      2
    ],
    "explanation": "Inbound Resolver endpoints accept forwarded DNS queries.",
    "topic": "Route 53 Resolver inbound endpoint",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-15"
  },
  {
    "id": "ORIG-Security-15-4",
    "domain": "Security",
    "prompt": "VPC workloads need to resolve corporate names hosted on on-premises DNS servers. Which option best meets this requirement?",
    "options": [
      "Route 53 Resolver DNS Firewall",
      "Route 53 private hosted zone",
      "Route 53 Resolver inbound endpoint",
      "Route 53 Resolver outbound endpoint"
    ],
    "correct": [
      3
    ],
    "explanation": "Outbound Resolver endpoints forward matching queries to external resolvers.",
    "topic": "Route 53 Resolver outbound endpoint",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-15"
  },
  {
    "id": "ORIG-Security-16-1",
    "domain": "Security",
    "prompt": "A security team wants centralized deployment of supported firewall policies across accounts. Which option best meets this requirement?",
    "options": [
      "AWS Firewall Manager",
      "AWS Organizations",
      "AWS Control Tower",
      "AWS RAM"
    ],
    "correct": [
      0
    ],
    "explanation": "Firewall Manager centrally administers supported firewall protections.",
    "topic": "AWS Firewall Manager",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-16"
  },
  {
    "id": "ORIG-Security-16-2",
    "domain": "Security",
    "prompt": "A business needs consolidated account organization and billing. Which option best meets this requirement?",
    "options": [
      "AWS Firewall Manager",
      "AWS Organizations",
      "AWS Control Tower",
      "AWS RAM"
    ],
    "correct": [
      1
    ],
    "explanation": "Organizations groups accounts and supports centralized controls.",
    "topic": "AWS Organizations",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-16"
  },
  {
    "id": "ORIG-Security-16-3",
    "domain": "Security",
    "prompt": "A cloud team needs a governed multi-account landing zone with automated account provisioning. Which option best meets this requirement?",
    "options": [
      "AWS Firewall Manager",
      "AWS Organizations",
      "AWS Control Tower",
      "AWS RAM"
    ],
    "correct": [
      2
    ],
    "explanation": "Control Tower orchestrates landing-zone governance and account creation.",
    "topic": "AWS Control Tower",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-16"
  },
  {
    "id": "ORIG-Security-16-4",
    "domain": "Security",
    "prompt": "A platform team needs to share supported resources with accounts without duplicating them. Which option best meets this requirement?",
    "options": [
      "AWS Firewall Manager",
      "AWS Organizations",
      "AWS Control Tower",
      "AWS RAM"
    ],
    "correct": [
      3
    ],
    "explanation": "Resource Access Manager enables supported cross-account resource sharing.",
    "topic": "AWS RAM",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-16"
  },
  {
    "id": "ORIG-Security-17-1",
    "domain": "Security",
    "prompt": "A workload needs an instance metadata endpoint that requires a session token. Which option best meets this requirement?",
    "options": [
      "EC2 IMDSv2",
      "EC2 serial console",
      "EC2 Instance Connect Endpoint",
      "Systems Manager Patch Manager"
    ],
    "correct": [
      0
    ],
    "explanation": "IMDSv2 requires token-based metadata access.",
    "topic": "EC2 IMDSv2",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-17"
  },
  {
    "id": "ORIG-Security-17-2",
    "domain": "Security",
    "prompt": "An administrator needs to troubleshoot boot issues through an out-of-band console on a supported instance. Which option best meets this requirement?",
    "options": [
      "EC2 IMDSv2",
      "EC2 serial console",
      "EC2 Instance Connect Endpoint",
      "Systems Manager Patch Manager"
    ],
    "correct": [
      1
    ],
    "explanation": "The serial console supports low-level instance troubleshooting.",
    "topic": "EC2 serial console",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-17"
  },
  {
    "id": "ORIG-Security-17-3",
    "domain": "Security",
    "prompt": "An engineer must establish private SSH connectivity to an instance through an AWS-managed tunnel. Which option best meets this requirement?",
    "options": [
      "EC2 IMDSv2",
      "EC2 serial console",
      "EC2 Instance Connect Endpoint",
      "Systems Manager Patch Manager"
    ],
    "correct": [
      2
    ],
    "explanation": "Instance Connect Endpoint supports private connectivity without a public instance address.",
    "topic": "EC2 Instance Connect Endpoint",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-17"
  },
  {
    "id": "ORIG-Security-17-4",
    "domain": "Security",
    "prompt": "An operations team needs managed patch baselines and scheduled patch execution for supported nodes. Which option best meets this requirement?",
    "options": [
      "EC2 IMDSv2",
      "EC2 serial console",
      "EC2 Instance Connect Endpoint",
      "Systems Manager Patch Manager"
    ],
    "correct": [
      3
    ],
    "explanation": "Patch Manager automates supported patch management.",
    "topic": "Systems Manager Patch Manager",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-17"
  },
  {
    "id": "ORIG-Security-18-1",
    "domain": "Security",
    "prompt": "An organization needs immutable backup retention policies enforced at a backup vault. Which option best meets this requirement?",
    "options": [
      "AWS Backup Vault Lock",
      "KMS key rotation",
      "S3 lifecycle expiration",
      "RDS deletion protection"
    ],
    "correct": [
      0
    ],
    "explanation": "Vault Lock protects backup recovery points under configured retention controls.",
    "topic": "AWS Backup Vault Lock",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-18"
  },
  {
    "id": "ORIG-Security-18-2",
    "domain": "Security",
    "prompt": "A security policy requires periodic renewal of supported KMS key material without changing the key identifier. Which option best meets this requirement?",
    "options": [
      "AWS Backup Vault Lock",
      "KMS key rotation",
      "S3 lifecycle expiration",
      "RDS deletion protection"
    ],
    "correct": [
      1
    ],
    "explanation": "Supported KMS rotation changes backing material while retaining the key identity.",
    "topic": "KMS key rotation",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-18"
  },
  {
    "id": "ORIG-Security-18-3",
    "domain": "Security",
    "prompt": "Temporary objects must be automatically expired after their required retention window. Which option best meets this requirement?",
    "options": [
      "AWS Backup Vault Lock",
      "KMS key rotation",
      "S3 lifecycle expiration",
      "RDS deletion protection"
    ],
    "correct": [
      2
    ],
    "explanation": "Lifecycle expiration removes eligible objects according to rules.",
    "topic": "S3 lifecycle expiration",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-18"
  },
  {
    "id": "ORIG-Security-18-4",
    "domain": "Security",
    "prompt": "A database operator wants accidental delete operations on a production DB instance blocked. Which option best meets this requirement?",
    "options": [
      "AWS Backup Vault Lock",
      "KMS key rotation",
      "S3 lifecycle expiration",
      "RDS deletion protection"
    ],
    "correct": [
      3
    ],
    "explanation": "Deletion protection prevents deletion until disabled.",
    "topic": "RDS deletion protection",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-18"
  },
  {
    "id": "ORIG-Security-19-1",
    "domain": "Security",
    "prompt": "A website needs encrypted connections from browsers to its load balancer. Which option best meets this requirement?",
    "options": [
      "TLS listener with ACM",
      "ALB mutual TLS",
      "API Gateway JWT authorizer",
      "Lambda execution role"
    ],
    "correct": [
      0
    ],
    "explanation": "A TLS-enabled listener and certificate terminate encrypted connections.",
    "topic": "TLS listener with ACM",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-19"
  },
  {
    "id": "ORIG-Security-19-2",
    "domain": "Security",
    "prompt": "A business API must validate client certificates at an Application Load Balancer. Which option best meets this requirement?",
    "options": [
      "TLS listener with ACM",
      "ALB mutual TLS",
      "API Gateway JWT authorizer",
      "Lambda execution role"
    ],
    "correct": [
      1
    ],
    "explanation": "ALB mutual TLS supports client certificate authentication.",
    "topic": "ALB mutual TLS",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-19"
  },
  {
    "id": "ORIG-Security-19-3",
    "domain": "Security",
    "prompt": "An HTTP API must validate bearer tokens issued by a configured OIDC provider. Which option best meets this requirement?",
    "options": [
      "TLS listener with ACM",
      "ALB mutual TLS",
      "API Gateway JWT authorizer",
      "Lambda execution role"
    ],
    "correct": [
      2
    ],
    "explanation": "A JWT authorizer verifies tokens and configured claims.",
    "topic": "API Gateway JWT authorizer",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-19"
  },
  {
    "id": "ORIG-Security-19-4",
    "domain": "Security",
    "prompt": "A function needs permission to write application logs and access an S3 prefix. Which option best meets this requirement?",
    "options": [
      "TLS listener with ACM",
      "ALB mutual TLS",
      "API Gateway JWT authorizer",
      "Lambda execution role"
    ],
    "correct": [
      3
    ],
    "explanation": "Its execution role grants the function AWS permissions.",
    "topic": "Lambda execution role",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-19"
  },
  {
    "id": "ORIG-Security-20-1",
    "domain": "Security",
    "prompt": "A compliance officer needs available AWS SOC reports and agreements. Which option best meets this requirement?",
    "options": [
      "AWS Artifact",
      "AWS Audit Manager",
      "AWS Config conformance pack",
      "CloudTrail Lake"
    ],
    "correct": [
      0
    ],
    "explanation": "Artifact provides access to AWS compliance documents and agreements.",
    "topic": "AWS Artifact",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-20"
  },
  {
    "id": "ORIG-Security-20-2",
    "domain": "Security",
    "prompt": "A team wants to collect evidence for supported audit controls and frameworks. Which option best meets this requirement?",
    "options": [
      "AWS Artifact",
      "AWS Audit Manager",
      "AWS Config conformance pack",
      "CloudTrail Lake"
    ],
    "correct": [
      1
    ],
    "explanation": "Audit Manager assists with evidence collection and assessments.",
    "topic": "AWS Audit Manager",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-20"
  },
  {
    "id": "ORIG-Security-20-3",
    "domain": "Security",
    "prompt": "A governance team wants to deploy a collection of configuration rules and remediations together. Which option best meets this requirement?",
    "options": [
      "AWS Artifact",
      "AWS Audit Manager",
      "AWS Config conformance pack",
      "CloudTrail Lake"
    ],
    "correct": [
      2
    ],
    "explanation": "Conformance packs bundle Config rules and remediation configurations.",
    "topic": "AWS Config conformance pack",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-20"
  },
  {
    "id": "ORIG-Security-20-4",
    "domain": "Security",
    "prompt": "Investigators want SQL analysis of retained supported audit events. Which option best meets this requirement?",
    "options": [
      "AWS Artifact",
      "AWS Audit Manager",
      "AWS Config conformance pack",
      "CloudTrail Lake"
    ],
    "correct": [
      3
    ],
    "explanation": "CloudTrail Lake supports event data stores and SQL queries.",
    "topic": "CloudTrail Lake",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-20"
  },
  {
    "id": "ORIG-Security-21-1",
    "domain": "Security",
    "prompt": "Two applicable policies include an allow and an explicit deny for the same action. Which option best meets this requirement?",
    "options": [
      "Explicit deny",
      "Implicit deny",
      "Resource policy allow",
      "Permissions boundary"
    ],
    "correct": [
      0
    ],
    "explanation": "An explicit deny takes precedence over an allow.",
    "topic": "Explicit deny",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-21"
  },
  {
    "id": "ORIG-Security-21-2",
    "domain": "Security",
    "prompt": "No applicable policy allows a proposed request. Which option best meets this requirement?",
    "options": [
      "Explicit deny",
      "Implicit deny",
      "Resource policy allow",
      "Permissions boundary"
    ],
    "correct": [
      1
    ],
    "explanation": "Requests are denied by default without an applicable allow.",
    "topic": "Implicit deny",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-21"
  },
  {
    "id": "ORIG-Security-21-3",
    "domain": "Security",
    "prompt": "A queue in one account needs to grant a named external principal permission on the queue itself. Which option best meets this requirement?",
    "options": [
      "Explicit deny",
      "Implicit deny",
      "Resource policy allow",
      "Permissions boundary"
    ],
    "correct": [
      2
    ],
    "explanation": "An SQS resource policy can express the grant, alongside required identity permissions.",
    "topic": "Resource policy allow",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-21"
  },
  {
    "id": "ORIG-Security-21-4",
    "domain": "Security",
    "prompt": "A delegated IAM role's identity policy must be constrained by an independently managed maximum. Which option best meets this requirement?",
    "options": [
      "Explicit deny",
      "Implicit deny",
      "Resource policy allow",
      "Permissions boundary"
    ],
    "correct": [
      3
    ],
    "explanation": "A boundary constrains effective identity permissions; it does not itself grant access.",
    "topic": "Permissions boundary",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-21"
  },
  {
    "id": "ORIG-Security-22-1",
    "domain": "Security",
    "prompt": "A key administrator needs to define which principals may administer or use a customer managed key. Which option best meets this requirement?",
    "options": [
      "KMS key policy",
      "KMS grant",
      "KMS encryption context",
      "KMS alias"
    ],
    "correct": [
      0
    ],
    "explanation": "The key policy controls access to the key.",
    "topic": "KMS key policy",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-22"
  },
  {
    "id": "ORIG-Security-22-2",
    "domain": "Security",
    "prompt": "An integrated service needs delegated limited key operations without editing the entire key policy. Which option best meets this requirement?",
    "options": [
      "KMS key policy",
      "KMS grant",
      "KMS encryption context",
      "KMS alias"
    ],
    "correct": [
      1
    ],
    "explanation": "Grants can authorize specified KMS operations.",
    "topic": "KMS grant",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-22"
  },
  {
    "id": "ORIG-Security-22-3",
    "domain": "Security",
    "prompt": "A workload wants to bind supported symmetric cryptographic operations to authenticated nonsecret metadata. Which option best meets this requirement?",
    "options": [
      "KMS key policy",
      "KMS grant",
      "KMS encryption context",
      "KMS alias"
    ],
    "correct": [
      2
    ],
    "explanation": "Encryption context is authenticated additional data for supported operations.",
    "topic": "KMS encryption context",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-22"
  },
  {
    "id": "ORIG-Security-22-4",
    "domain": "Security",
    "prompt": "Applications need a friendly stable identifier that can be pointed at a replacement key. Which option best meets this requirement?",
    "options": [
      "KMS key policy",
      "KMS grant",
      "KMS encryption context",
      "KMS alias"
    ],
    "correct": [
      3
    ],
    "explanation": "Aliases provide friendly names and can be updated to another compatible key.",
    "topic": "KMS alias",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-22"
  },
  {
    "id": "ORIG-Security-23-1",
    "domain": "Security",
    "prompt": "A bucket should reject application requests unless they traverse an approved VPC endpoint. Which option best meets this requirement?",
    "options": [
      "S3 bucket policy aws:SourceVpce",
      "IAM role for service accounts",
      "ECS task role",
      "Lambda resource policy"
    ],
    "correct": [
      0
    ],
    "explanation": "A bucket policy condition can enforce the specified endpoint.",
    "topic": "S3 bucket policy aws:SourceVpce",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-23"
  },
  {
    "id": "ORIG-Security-23-2",
    "domain": "Security",
    "prompt": "An EKS workload needs IAM permissions associated with its Kubernetes service account using OIDC federation. Which option best meets this requirement?",
    "options": [
      "S3 bucket policy aws:SourceVpce",
      "IAM role for service accounts",
      "ECS task role",
      "Lambda resource policy"
    ],
    "correct": [
      1
    ],
    "explanation": "IRSA maps service accounts to IAM roles.",
    "topic": "IAM role for service accounts",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-23"
  },
  {
    "id": "ORIG-Security-23-3",
    "domain": "Security",
    "prompt": "A containerized ECS application needs its own AWS permissions independent of the container instance role. Which option best meets this requirement?",
    "options": [
      "S3 bucket policy aws:SourceVpce",
      "IAM role for service accounts",
      "ECS task role",
      "Lambda resource policy"
    ],
    "correct": [
      2
    ],
    "explanation": "The ECS task role grants application-level AWS permissions.",
    "topic": "ECS task role",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-23"
  },
  {
    "id": "ORIG-Security-23-4",
    "domain": "Security",
    "prompt": "An event source needs authorization to invoke a Lambda function across accounts. Which option best meets this requirement?",
    "options": [
      "S3 bucket policy aws:SourceVpce",
      "IAM role for service accounts",
      "ECS task role",
      "Lambda resource policy"
    ],
    "correct": [
      3
    ],
    "explanation": "A function resource policy can grant invocation permissions.",
    "topic": "Lambda resource policy",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html",
    "family": "Security-23"
  },
  {
    "id": "ORIG-Resilience-1-1",
    "domain": "Resilience",
    "prompt": "A transactional RDS DB instance needs managed failover to a synchronous standby in another AZ. Which option best meets this requirement?",
    "options": [
      "Multi-AZ RDS standby",
      "RDS read replica",
      "Aurora Global Database",
      "DynamoDB global tables"
    ],
    "correct": [
      0
    ],
    "explanation": "Multi-AZ DB instance deployments maintain a failover standby.",
    "topic": "Multi-AZ RDS standby",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-1"
  },
  {
    "id": "ORIG-Resilience-1-2",
    "domain": "Resilience",
    "prompt": "A reporting team can tolerate replication lag and wants to offload SQL reads. Which option best meets this requirement?",
    "options": [
      "Multi-AZ RDS standby",
      "RDS read replica",
      "Aurora Global Database",
      "DynamoDB global tables"
    ],
    "correct": [
      1
    ],
    "explanation": "Read replicas serve read traffic independently of the primary.",
    "topic": "RDS read replica",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-1"
  },
  {
    "id": "ORIG-Resilience-1-3",
    "domain": "Resilience",
    "prompt": "A MySQL-compatible Aurora application requires cross-Region disaster recovery with managed replication. Which option best meets this requirement?",
    "options": [
      "Multi-AZ RDS standby",
      "RDS read replica",
      "Aurora Global Database",
      "DynamoDB global tables"
    ],
    "correct": [
      2
    ],
    "explanation": "Aurora Global Database replicates across Regions.",
    "topic": "Aurora Global Database",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-1"
  },
  {
    "id": "ORIG-Resilience-1-4",
    "domain": "Resilience",
    "prompt": "A key-value application needs active application access in several Regions with managed table replication. Which option best meets this requirement?",
    "options": [
      "Multi-AZ RDS standby",
      "RDS read replica",
      "Aurora Global Database",
      "DynamoDB global tables"
    ],
    "correct": [
      3
    ],
    "explanation": "Global tables replicate DynamoDB across Regions.",
    "topic": "DynamoDB global tables",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-1"
  },
  {
    "id": "ORIG-Resilience-2-1",
    "domain": "Resilience",
    "prompt": "A noncritical workload accepts long recovery and wants minimal running resources in its recovery Region. Which option best meets this requirement?",
    "options": [
      "Backup and restore",
      "Pilot light",
      "Warm standby",
      "Multi-site active-active"
    ],
    "correct": [
      0
    ],
    "explanation": "Backup and restore reconstructs resources from retained backups.",
    "topic": "Backup and restore",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-2"
  },
  {
    "id": "ORIG-Resilience-2-2",
    "domain": "Resilience",
    "prompt": "A recovery Region should maintain core data services but deploy most application compute after failover. Which option best meets this requirement?",
    "options": [
      "Backup and restore",
      "Pilot light",
      "Warm standby",
      "Multi-site active-active"
    ],
    "correct": [
      1
    ],
    "explanation": "Pilot light keeps critical components running while other resources are created on recovery.",
    "topic": "Pilot light",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-2"
  },
  {
    "id": "ORIG-Resilience-2-3",
    "domain": "Resilience",
    "prompt": "A scaled-down fully functional environment must be ready to scale quickly in a secondary Region. Which option best meets this requirement?",
    "options": [
      "Backup and restore",
      "Pilot light",
      "Warm standby",
      "Multi-site active-active"
    ],
    "correct": [
      2
    ],
    "explanation": "Warm standby keeps a minimal functional workload running.",
    "topic": "Warm standby",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-2"
  },
  {
    "id": "ORIG-Resilience-2-4",
    "domain": "Resilience",
    "prompt": "Both Regions should serve production requests during normal operation. Which option best meets this requirement?",
    "options": [
      "Backup and restore",
      "Pilot light",
      "Warm standby",
      "Multi-site active-active"
    ],
    "correct": [
      3
    ],
    "explanation": "Active-active runs production workloads in multiple sites.",
    "topic": "Multi-site active-active",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-2"
  },
  {
    "id": "ORIG-Resilience-3-1",
    "domain": "Resilience",
    "prompt": "A worker fleet processes unordered independent jobs and must tolerate occasional duplicate delivery. Which option best meets this requirement?",
    "options": [
      "Amazon SQS standard",
      "Amazon SQS FIFO",
      "Amazon SNS",
      "Amazon EventBridge"
    ],
    "correct": [
      0
    ],
    "explanation": "Standard queues provide scalable at-least-once delivery.",
    "topic": "Amazon SQS standard",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-3"
  },
  {
    "id": "ORIG-Resilience-3-2",
    "domain": "Resilience",
    "prompt": "Jobs for a given customer must be delivered in message-group order. Which option best meets this requirement?",
    "options": [
      "Amazon SQS standard",
      "Amazon SQS FIFO",
      "Amazon SNS",
      "Amazon EventBridge"
    ],
    "correct": [
      1
    ],
    "explanation": "FIFO queues preserve ordering within a message group.",
    "topic": "Amazon SQS FIFO",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-3"
  },
  {
    "id": "ORIG-Resilience-3-3",
    "domain": "Resilience",
    "prompt": "A notification publisher needs to fan out each event to multiple supported subscriptions. Which option best meets this requirement?",
    "options": [
      "Amazon SQS standard",
      "Amazon SQS FIFO",
      "Amazon SNS",
      "Amazon EventBridge"
    ],
    "correct": [
      2
    ],
    "explanation": "SNS supports publish-subscribe fanout.",
    "topic": "Amazon SNS",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-3"
  },
  {
    "id": "ORIG-Resilience-3-4",
    "domain": "Resilience",
    "prompt": "Events from multiple producers need content-based routing to targets using rules. Which option best meets this requirement?",
    "options": [
      "Amazon SQS standard",
      "Amazon SQS FIFO",
      "Amazon SNS",
      "Amazon EventBridge"
    ],
    "correct": [
      3
    ],
    "explanation": "EventBridge matches events against rule patterns.",
    "topic": "Amazon EventBridge",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-3"
  },
  {
    "id": "ORIG-Resilience-4-1",
    "domain": "Resilience",
    "prompt": "Workers require enough time to finish a job before it becomes visible to another consumer. Which option best meets this requirement?",
    "options": [
      "SQS visibility timeout",
      "SQS dead-letter queue",
      "SQS long polling",
      "SQS message retention"
    ],
    "correct": [
      0
    ],
    "explanation": "Visibility timeout temporarily hides received messages.",
    "topic": "SQS visibility timeout",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-4"
  },
  {
    "id": "ORIG-Resilience-4-2",
    "domain": "Resilience",
    "prompt": "Repeatedly failing messages must be isolated for later investigation. Which option best meets this requirement?",
    "options": [
      "SQS visibility timeout",
      "SQS dead-letter queue",
      "SQS long polling",
      "SQS message retention"
    ],
    "correct": [
      1
    ],
    "explanation": "A dead-letter queue receives messages after configured failed receive attempts.",
    "topic": "SQS dead-letter queue",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-4"
  },
  {
    "id": "ORIG-Resilience-4-3",
    "domain": "Resilience",
    "prompt": "A mostly idle queue should reduce unnecessary empty receive calls. Which option best meets this requirement?",
    "options": [
      "SQS visibility timeout",
      "SQS dead-letter queue",
      "SQS long polling",
      "SQS message retention"
    ],
    "correct": [
      2
    ],
    "explanation": "Long polling waits for messages and reduces empty responses.",
    "topic": "SQS long polling",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-4"
  },
  {
    "id": "ORIG-Resilience-4-4",
    "domain": "Resilience",
    "prompt": "A system needs to control how long unprocessed messages remain available. Which option best meets this requirement?",
    "options": [
      "SQS visibility timeout",
      "SQS dead-letter queue",
      "SQS long polling",
      "SQS message retention"
    ],
    "correct": [
      3
    ],
    "explanation": "Retention configures message lifetime.",
    "topic": "SQS message retention",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-4"
  },
  {
    "id": "ORIG-Resilience-5-1",
    "domain": "Resilience",
    "prompt": "Transient downstream failures cause synchronized retry bursts; the clients need staggered retries. Which option best meets this requirement?",
    "options": [
      "Exponential backoff with jitter",
      "Idempotency key",
      "Circuit breaker",
      "Bulkhead isolation"
    ],
    "correct": [
      0
    ],
    "explanation": "Backoff and jitter spread retries over time.",
    "topic": "Exponential backoff with jitter",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-5"
  },
  {
    "id": "ORIG-Resilience-5-2",
    "domain": "Resilience",
    "prompt": "A payment request may be retried but must not create a second charge. Which option best meets this requirement?",
    "options": [
      "Exponential backoff with jitter",
      "Idempotency key",
      "Circuit breaker",
      "Bulkhead isolation"
    ],
    "correct": [
      1
    ],
    "explanation": "An idempotency key lets the service recognize the same operation.",
    "topic": "Idempotency key",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-5"
  },
  {
    "id": "ORIG-Resilience-5-3",
    "domain": "Resilience",
    "prompt": "A failing downstream API should be temporarily bypassed rather than repeatedly called. Which option best meets this requirement?",
    "options": [
      "Exponential backoff with jitter",
      "Idempotency key",
      "Circuit breaker",
      "Bulkhead isolation"
    ],
    "correct": [
      2
    ],
    "explanation": "A circuit breaker stops calls while a dependency is unhealthy.",
    "topic": "Circuit breaker",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-5"
  },
  {
    "id": "ORIG-Resilience-5-4",
    "domain": "Resilience",
    "prompt": "One tenant's unusually heavy work must not consume every shared worker slot. Which option best meets this requirement?",
    "options": [
      "Exponential backoff with jitter",
      "Idempotency key",
      "Circuit breaker",
      "Bulkhead isolation"
    ],
    "correct": [
      3
    ],
    "explanation": "Bulkheads isolate resources to limit failure propagation.",
    "topic": "Bulkhead isolation",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-5"
  },
  {
    "id": "ORIG-Resilience-6-1",
    "domain": "Resilience",
    "prompt": "A load balancer must stop sending requests to application targets returning unhealthy responses. Which option best meets this requirement?",
    "options": [
      "ALB health checks",
      "Auto Scaling lifecycle hook",
      "Auto Scaling instance refresh",
      "EC2 Auto Scaling desired capacity"
    ],
    "correct": [
      0
    ],
    "explanation": "Target health checks control routing to healthy targets.",
    "topic": "ALB health checks",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-6"
  },
  {
    "id": "ORIG-Resilience-6-2",
    "domain": "Resilience",
    "prompt": "A terminating instance needs time to drain work before removal. Which option best meets this requirement?",
    "options": [
      "ALB health checks",
      "Auto Scaling lifecycle hook",
      "Auto Scaling instance refresh",
      "EC2 Auto Scaling desired capacity"
    ],
    "correct": [
      1
    ],
    "explanation": "Lifecycle hooks can pause transitions for cleanup.",
    "topic": "Auto Scaling lifecycle hook",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-6"
  },
  {
    "id": "ORIG-Resilience-6-3",
    "domain": "Resilience",
    "prompt": "A group must gradually replace instances after a launch template change. Which option best meets this requirement?",
    "options": [
      "ALB health checks",
      "Auto Scaling lifecycle hook",
      "Auto Scaling instance refresh",
      "EC2 Auto Scaling desired capacity"
    ],
    "correct": [
      2
    ],
    "explanation": "Instance refresh rolls out replacement instances.",
    "topic": "Auto Scaling instance refresh",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-6"
  },
  {
    "id": "ORIG-Resilience-6-4",
    "domain": "Resilience",
    "prompt": "A fleet should attempt to maintain a specific number of healthy instances. Which option best meets this requirement?",
    "options": [
      "ALB health checks",
      "Auto Scaling lifecycle hook",
      "Auto Scaling instance refresh",
      "EC2 Auto Scaling desired capacity"
    ],
    "correct": [
      3
    ],
    "explanation": "Desired capacity specifies the target group size.",
    "topic": "EC2 Auto Scaling desired capacity",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-6"
  },
  {
    "id": "ORIG-Resilience-7-1",
    "domain": "Resilience",
    "prompt": "A primary endpoint should receive traffic unless health checks indicate failure, when a secondary takes over. Which option best meets this requirement?",
    "options": [
      "Route 53 failover routing",
      "Route 53 weighted routing",
      "Route 53 latency routing",
      "Route 53 geolocation routing"
    ],
    "correct": [
      0
    ],
    "explanation": "Failover routing supports active-passive DNS selection.",
    "topic": "Route 53 failover routing",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-7"
  },
  {
    "id": "ORIG-Resilience-7-2",
    "domain": "Resilience",
    "prompt": "A new service version should initially receive a configurable small fraction of DNS responses. Which option best meets this requirement?",
    "options": [
      "Route 53 failover routing",
      "Route 53 weighted routing",
      "Route 53 latency routing",
      "Route 53 geolocation routing"
    ],
    "correct": [
      1
    ],
    "explanation": "Weighted routing distributes DNS answers according to weights.",
    "topic": "Route 53 weighted routing",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-7"
  },
  {
    "id": "ORIG-Resilience-7-3",
    "domain": "Resilience",
    "prompt": "Clients should be directed to the available configured Region offering the lowest estimated latency. Which option best meets this requirement?",
    "options": [
      "Route 53 failover routing",
      "Route 53 weighted routing",
      "Route 53 latency routing",
      "Route 53 geolocation routing"
    ],
    "correct": [
      2
    ],
    "explanation": "Latency routing uses AWS latency data.",
    "topic": "Route 53 latency routing",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-7"
  },
  {
    "id": "ORIG-Resilience-7-4",
    "domain": "Resilience",
    "prompt": "A business must direct DNS queries according to the user's geographic origin. Which option best meets this requirement?",
    "options": [
      "Route 53 failover routing",
      "Route 53 weighted routing",
      "Route 53 latency routing",
      "Route 53 geolocation routing"
    ],
    "correct": [
      3
    ],
    "explanation": "Geolocation routing maps queries to location-based records.",
    "topic": "Route 53 geolocation routing",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-7"
  },
  {
    "id": "ORIG-Resilience-8-1",
    "domain": "Resilience",
    "prompt": "A storage team wants eligible new objects copied automatically into a separate AWS Region. Which option best meets this requirement?",
    "options": [
      "S3 cross-Region replication",
      "S3 same-Region replication",
      "S3 versioning",
      "S3 Object Lock"
    ],
    "correct": [
      0
    ],
    "explanation": "CRR replicates configured eligible objects across Regions.",
    "topic": "S3 cross-Region replication",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-8"
  },
  {
    "id": "ORIG-Resilience-8-2",
    "domain": "Resilience",
    "prompt": "A team needs eligible object copies in a different bucket within the same Region. Which option best meets this requirement?",
    "options": [
      "S3 cross-Region replication",
      "S3 same-Region replication",
      "S3 versioning",
      "S3 Object Lock"
    ],
    "correct": [
      1
    ],
    "explanation": "SRR replicates eligible objects within a Region.",
    "topic": "S3 same-Region replication",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-8"
  },
  {
    "id": "ORIG-Resilience-8-3",
    "domain": "Resilience",
    "prompt": "A user accidentally overwrites a file and needs its previous version. Which option best meets this requirement?",
    "options": [
      "S3 cross-Region replication",
      "S3 same-Region replication",
      "S3 versioning",
      "S3 Object Lock"
    ],
    "correct": [
      2
    ],
    "explanation": "Versioning keeps earlier versions.",
    "topic": "S3 versioning",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-8"
  },
  {
    "id": "ORIG-Resilience-8-4",
    "domain": "Resilience",
    "prompt": "An archive must enforce write-once retention for protected object versions. Which option best meets this requirement?",
    "options": [
      "S3 cross-Region replication",
      "S3 same-Region replication",
      "S3 versioning",
      "S3 Object Lock"
    ],
    "correct": [
      3
    ],
    "explanation": "Object Lock applies retention and legal holds.",
    "topic": "S3 Object Lock",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-8"
  },
  {
    "id": "ORIG-Resilience-9-1",
    "domain": "Resilience",
    "prompt": "A team needs a point-in-time backup of an EBS volume to restore to a new volume. Which option best meets this requirement?",
    "options": [
      "EBS snapshot",
      "AMI",
      "EFS replication",
      "AWS Backup"
    ],
    "correct": [
      0
    ],
    "explanation": "EBS snapshots support volume restoration.",
    "topic": "EBS snapshot",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-9"
  },
  {
    "id": "ORIG-Resilience-9-2",
    "domain": "Resilience",
    "prompt": "A replacement EC2 instance needs the same preconfigured boot environment. Which option best meets this requirement?",
    "options": [
      "EBS snapshot",
      "AMI",
      "EFS replication",
      "AWS Backup"
    ],
    "correct": [
      1
    ],
    "explanation": "An AMI defines a reusable launch image.",
    "topic": "AMI",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-9"
  },
  {
    "id": "ORIG-Resilience-9-3",
    "domain": "Resilience",
    "prompt": "A file system needs a managed replica in another Region for disaster recovery. Which option best meets this requirement?",
    "options": [
      "EBS snapshot",
      "AMI",
      "EFS replication",
      "AWS Backup"
    ],
    "correct": [
      2
    ],
    "explanation": "EFS replication maintains a destination file system.",
    "topic": "EFS replication",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-9"
  },
  {
    "id": "ORIG-Resilience-9-4",
    "domain": "Resilience",
    "prompt": "A business wants centralized scheduled backups and retention for multiple supported AWS services. Which option best meets this requirement?",
    "options": [
      "EBS snapshot",
      "AMI",
      "EFS replication",
      "AWS Backup"
    ],
    "correct": [
      3
    ],
    "explanation": "AWS Backup centralizes supported backup policies.",
    "topic": "AWS Backup",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-9"
  },
  {
    "id": "ORIG-Resilience-10-1",
    "domain": "Resilience",
    "prompt": "A DynamoDB table is corrupted and must be restored to a selected recent second within its recovery window. Which option best meets this requirement?",
    "options": [
      "DynamoDB point-in-time recovery",
      "RDS automated backups",
      "S3 versioning",
      "EBS snapshot"
    ],
    "correct": [
      0
    ],
    "explanation": "PITR restores a table to a supported point in time.",
    "topic": "DynamoDB point-in-time recovery",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-10"
  },
  {
    "id": "ORIG-Resilience-10-2",
    "domain": "Resilience",
    "prompt": "A managed relational database must support recovery to a time within configured automated backup retention. Which option best meets this requirement?",
    "options": [
      "DynamoDB point-in-time recovery",
      "RDS automated backups",
      "S3 versioning",
      "EBS snapshot"
    ],
    "correct": [
      1
    ],
    "explanation": "RDS automated backups support point-in-time recovery.",
    "topic": "RDS automated backups",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-10"
  },
  {
    "id": "ORIG-Resilience-10-3",
    "domain": "Resilience",
    "prompt": "An object overwrite should be reversible without restoring a whole file system. Which option best meets this requirement?",
    "options": [
      "DynamoDB point-in-time recovery",
      "RDS automated backups",
      "S3 versioning",
      "EBS snapshot"
    ],
    "correct": [
      2
    ],
    "explanation": "Versioning retains earlier object versions.",
    "topic": "S3 versioning",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-10"
  },
  {
    "id": "ORIG-Resilience-10-4",
    "domain": "Resilience",
    "prompt": "A block volume needs a recoverable backup taken before a risky change. Which option best meets this requirement?",
    "options": [
      "DynamoDB point-in-time recovery",
      "RDS automated backups",
      "S3 versioning",
      "EBS snapshot"
    ],
    "correct": [
      3
    ],
    "explanation": "A snapshot captures volume data at a point in time.",
    "topic": "EBS snapshot",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-10"
  },
  {
    "id": "ORIG-Resilience-11-1",
    "domain": "Resilience",
    "prompt": "An asynchronously invoked function should send successful or failed invocation records to configured targets. Which option best meets this requirement?",
    "options": [
      "Lambda asynchronous destinations",
      "Lambda reserved concurrency",
      "Lambda provisioned concurrency",
      "Lambda event source mapping"
    ],
    "correct": [
      0
    ],
    "explanation": "Asynchronous destinations route invocation records.",
    "topic": "Lambda asynchronous destinations",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-11"
  },
  {
    "id": "ORIG-Resilience-11-2",
    "domain": "Resilience",
    "prompt": "One function must not consume all account concurrency and must have a dedicated concurrency allocation. Which option best meets this requirement?",
    "options": [
      "Lambda asynchronous destinations",
      "Lambda reserved concurrency",
      "Lambda provisioned concurrency",
      "Lambda event source mapping"
    ],
    "correct": [
      1
    ],
    "explanation": "Reserved concurrency caps and reserves function concurrency.",
    "topic": "Lambda reserved concurrency",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-11"
  },
  {
    "id": "ORIG-Resilience-11-3",
    "domain": "Resilience",
    "prompt": "An interactive function needs preinitialized execution environments to reduce cold starts. Which option best meets this requirement?",
    "options": [
      "Lambda asynchronous destinations",
      "Lambda reserved concurrency",
      "Lambda provisioned concurrency",
      "Lambda event source mapping"
    ],
    "correct": [
      2
    ],
    "explanation": "Provisioned concurrency initializes environments in advance.",
    "topic": "Lambda provisioned concurrency",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-11"
  },
  {
    "id": "ORIG-Resilience-11-4",
    "domain": "Resilience",
    "prompt": "A function must poll an SQS queue through a managed integration. Which option best meets this requirement?",
    "options": [
      "Lambda asynchronous destinations",
      "Lambda reserved concurrency",
      "Lambda provisioned concurrency",
      "Lambda event source mapping"
    ],
    "correct": [
      3
    ],
    "explanation": "An event source mapping polls supported queues and streams.",
    "topic": "Lambda event source mapping",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-11"
  },
  {
    "id": "ORIG-Resilience-12-1",
    "domain": "Resilience",
    "prompt": "An order fulfillment workflow may wait hours for callbacks and needs durable execution history. Which option best meets this requirement?",
    "options": [
      "Step Functions Standard",
      "Step Functions Express",
      "Amazon EventBridge Scheduler",
      "AWS Batch"
    ],
    "correct": [
      0
    ],
    "explanation": "Standard workflows support long-running durable orchestration.",
    "topic": "Step Functions Standard",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-12"
  },
  {
    "id": "ORIG-Resilience-12-2",
    "domain": "Resilience",
    "prompt": "A high-volume short-lived event processing workflow can use Express semantics. Which option best meets this requirement?",
    "options": [
      "Step Functions Standard",
      "Step Functions Express",
      "Amazon EventBridge Scheduler",
      "AWS Batch"
    ],
    "correct": [
      1
    ],
    "explanation": "Express workflows suit short, high-throughput workflows.",
    "topic": "Step Functions Express",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-12"
  },
  {
    "id": "ORIG-Resilience-12-3",
    "domain": "Resilience",
    "prompt": "A report must trigger at a specific local time with timezone-aware recurring scheduling. Which option best meets this requirement?",
    "options": [
      "Step Functions Standard",
      "Step Functions Express",
      "Amazon EventBridge Scheduler",
      "AWS Batch"
    ],
    "correct": [
      2
    ],
    "explanation": "Scheduler supports scheduled invocations and time zones.",
    "topic": "Amazon EventBridge Scheduler",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-12"
  },
  {
    "id": "ORIG-Resilience-12-4",
    "domain": "Resilience",
    "prompt": "Thousands of queued container-based compute jobs need managed job scheduling and compute provisioning. Which option best meets this requirement?",
    "options": [
      "Step Functions Standard",
      "Step Functions Express",
      "Amazon EventBridge Scheduler",
      "AWS Batch"
    ],
    "correct": [
      3
    ],
    "explanation": "Batch schedules jobs onto supported compute environments.",
    "topic": "AWS Batch",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-12"
  },
  {
    "id": "ORIG-Resilience-13-1",
    "domain": "Resilience",
    "prompt": "A web application must maintain running replicas and replace unhealthy tasks. Which option best meets this requirement?",
    "options": [
      "ECS service",
      "ECS standalone task",
      "ECS task definition",
      "ECS capacity provider"
    ],
    "correct": [
      0
    ],
    "explanation": "An ECS service maintains desired task count.",
    "topic": "ECS service",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-13"
  },
  {
    "id": "ORIG-Resilience-13-2",
    "domain": "Resilience",
    "prompt": "A one-off database maintenance operation should run once as a container. Which option best meets this requirement?",
    "options": [
      "ECS service",
      "ECS standalone task",
      "ECS task definition",
      "ECS capacity provider"
    ],
    "correct": [
      1
    ],
    "explanation": "A standalone task can perform a finite job.",
    "topic": "ECS standalone task",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-13"
  },
  {
    "id": "ORIG-Resilience-13-3",
    "domain": "Resilience",
    "prompt": "A platform engineer needs to define container images, CPU, memory and environment configuration. Which option best meets this requirement?",
    "options": [
      "ECS service",
      "ECS standalone task",
      "ECS task definition",
      "ECS capacity provider"
    ],
    "correct": [
      2
    ],
    "explanation": "Task definitions describe containers and resource requirements.",
    "topic": "ECS task definition",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-13"
  },
  {
    "id": "ORIG-Resilience-13-4",
    "domain": "Resilience",
    "prompt": "A service needs a strategy for distributing tasks across Fargate and Fargate Spot capacity. Which option best meets this requirement?",
    "options": [
      "ECS service",
      "ECS standalone task",
      "ECS task definition",
      "ECS capacity provider"
    ],
    "correct": [
      3
    ],
    "explanation": "Capacity providers control how ECS tasks use supported capacity.",
    "topic": "ECS capacity provider",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-13"
  },
  {
    "id": "ORIG-Resilience-14-1",
    "domain": "Resilience",
    "prompt": "The business defines the maximum acceptable amount of lost data measured in time. Which option best meets this requirement?",
    "options": [
      "Recovery point objective",
      "Recovery time objective",
      "Service level objective",
      "Recovery drill"
    ],
    "correct": [
      0
    ],
    "explanation": "RPO describes acceptable data loss.",
    "topic": "Recovery point objective",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-14"
  },
  {
    "id": "ORIG-Resilience-14-2",
    "domain": "Resilience",
    "prompt": "A customer-facing service must be restored within a specified interruption period. Which option best meets this requirement?",
    "options": [
      "Recovery point objective",
      "Recovery time objective",
      "Service level objective",
      "Recovery drill"
    ],
    "correct": [
      1
    ],
    "explanation": "RTO describes the target recovery duration.",
    "topic": "Recovery time objective",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-14"
  },
  {
    "id": "ORIG-Resilience-14-3",
    "domain": "Resilience",
    "prompt": "A team defines a measurable target for successful requests over a time window. Which option best meets this requirement?",
    "options": [
      "Recovery point objective",
      "Recovery time objective",
      "Service level objective",
      "Recovery drill"
    ],
    "correct": [
      2
    ],
    "explanation": "An SLO defines a measurable service target.",
    "topic": "Service level objective",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-14"
  },
  {
    "id": "ORIG-Resilience-14-4",
    "domain": "Resilience",
    "prompt": "An organization needs evidence that its recovery plan works in practice. Which option best meets this requirement?",
    "options": [
      "Recovery point objective",
      "Recovery time objective",
      "Service level objective",
      "Recovery drill"
    ],
    "correct": [
      3
    ],
    "explanation": "Recovery drills exercise procedures and reveal gaps.",
    "topic": "Recovery drill",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-14"
  },
  {
    "id": "ORIG-Resilience-15-1",
    "domain": "Resilience",
    "prompt": "An engineer wants to inspect proposed resource changes before applying them. Which option best meets this requirement?",
    "options": [
      "CloudFormation change set",
      "CloudFormation stack policy",
      "CloudFormation rollback",
      "CloudFormation StackSets"
    ],
    "correct": [
      0
    ],
    "explanation": "Change sets preview planned stack changes.",
    "topic": "CloudFormation change set",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-15"
  },
  {
    "id": "ORIG-Resilience-15-2",
    "domain": "Resilience",
    "prompt": "A production stack must restrict accidental updates to selected critical resources. Which option best meets this requirement?",
    "options": [
      "CloudFormation change set",
      "CloudFormation stack policy",
      "CloudFormation rollback",
      "CloudFormation StackSets"
    ],
    "correct": [
      1
    ],
    "explanation": "Stack policies can restrict updates to specified resources.",
    "topic": "CloudFormation stack policy",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-15"
  },
  {
    "id": "ORIG-Resilience-15-3",
    "domain": "Resilience",
    "prompt": "A deployment that fails should return supported resources to the prior working stack state. Which option best meets this requirement?",
    "options": [
      "CloudFormation change set",
      "CloudFormation stack policy",
      "CloudFormation rollback",
      "CloudFormation StackSets"
    ],
    "correct": [
      2
    ],
    "explanation": "CloudFormation supports rollback behavior.",
    "topic": "CloudFormation rollback",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-15"
  },
  {
    "id": "ORIG-Resilience-15-4",
    "domain": "Resilience",
    "prompt": "A platform owner needs to deploy a common stack across multiple accounts and Regions. Which option best meets this requirement?",
    "options": [
      "CloudFormation change set",
      "CloudFormation stack policy",
      "CloudFormation rollback",
      "CloudFormation StackSets"
    ],
    "correct": [
      3
    ],
    "explanation": "StackSets manage stacks across accounts and Regions.",
    "topic": "CloudFormation StackSets",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-15"
  },
  {
    "id": "ORIG-Resilience-16-1",
    "domain": "Resilience",
    "prompt": "An operator wants a notification when a metric breaches a configured threshold. Which option best meets this requirement?",
    "options": [
      "CloudWatch alarm",
      "CloudWatch composite alarm",
      "CloudWatch dashboard",
      "CloudWatch synthetic canary"
    ],
    "correct": [
      0
    ],
    "explanation": "Metric alarms evaluate configured thresholds.",
    "topic": "CloudWatch alarm",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-16"
  },
  {
    "id": "ORIG-Resilience-16-2",
    "domain": "Resilience",
    "prompt": "A team wants notifications only when a combination of related alarms enters certain states. Which option best meets this requirement?",
    "options": [
      "CloudWatch alarm",
      "CloudWatch composite alarm",
      "CloudWatch dashboard",
      "CloudWatch synthetic canary"
    ],
    "correct": [
      1
    ],
    "explanation": "Composite alarms combine alarm states using rules.",
    "topic": "CloudWatch composite alarm",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-16"
  },
  {
    "id": "ORIG-Resilience-16-3",
    "domain": "Resilience",
    "prompt": "Managers need a visual collection of service metrics in one place. Which option best meets this requirement?",
    "options": [
      "CloudWatch alarm",
      "CloudWatch composite alarm",
      "CloudWatch dashboard",
      "CloudWatch synthetic canary"
    ],
    "correct": [
      2
    ],
    "explanation": "Dashboards present selected metrics and widgets.",
    "topic": "CloudWatch dashboard",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-16"
  },
  {
    "id": "ORIG-Resilience-16-4",
    "domain": "Resilience",
    "prompt": "An engineer needs recurring scripted availability checks from outside a web application. Which option best meets this requirement?",
    "options": [
      "CloudWatch alarm",
      "CloudWatch composite alarm",
      "CloudWatch dashboard",
      "CloudWatch synthetic canary"
    ],
    "correct": [
      3
    ],
    "explanation": "Synthetics canaries exercise endpoints on a schedule.",
    "topic": "CloudWatch synthetic canary",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-16"
  },
  {
    "id": "ORIG-Resilience-17-1",
    "domain": "Resilience",
    "prompt": "Linux application replicas across AZs need a shared durable file system. Which option best meets this requirement?",
    "options": [
      "Regional EFS",
      "EFS One Zone",
      "EBS Multi-Attach",
      "EC2 instance store"
    ],
    "correct": [
      0
    ],
    "explanation": "Regional EFS stores data across multiple AZs.",
    "topic": "Regional EFS",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-17"
  },
  {
    "id": "ORIG-Resilience-17-2",
    "domain": "Resilience",
    "prompt": "A reproducible development workload accepts single-AZ storage to reduce file-system costs. Which option best meets this requirement?",
    "options": [
      "Regional EFS",
      "EFS One Zone",
      "EBS Multi-Attach",
      "EC2 instance store"
    ],
    "correct": [
      1
    ],
    "explanation": "EFS One Zone is designed for single-AZ use.",
    "topic": "EFS One Zone",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-17"
  },
  {
    "id": "ORIG-Resilience-17-3",
    "domain": "Resilience",
    "prompt": "A cluster-aware application needs multiple supported EC2 instances in one AZ to access the same compatible block volume. Which option best meets this requirement?",
    "options": [
      "Regional EFS",
      "EFS One Zone",
      "EBS Multi-Attach",
      "EC2 instance store"
    ],
    "correct": [
      2
    ],
    "explanation": "Multi-Attach supports qualifying volumes and instances in one AZ; applications coordinate writes.",
    "topic": "EBS Multi-Attach",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-17"
  },
  {
    "id": "ORIG-Resilience-17-4",
    "domain": "Resilience",
    "prompt": "A worker needs temporary scratch space that can be lost when its instance stops or terminates. Which option best meets this requirement?",
    "options": [
      "Regional EFS",
      "EFS One Zone",
      "EBS Multi-Attach",
      "EC2 instance store"
    ],
    "correct": [
      3
    ],
    "explanation": "Instance store is ephemeral storage.",
    "topic": "EC2 instance store",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-17"
  },
  {
    "id": "ORIG-Resilience-18-1",
    "domain": "Resilience",
    "prompt": "A legacy messaging application must preserve compatible ActiveMQ or RabbitMQ protocols. Which option best meets this requirement?",
    "options": [
      "Amazon MQ",
      "Amazon MSK",
      "Amazon Kinesis Data Streams",
      "Amazon SNS"
    ],
    "correct": [
      0
    ],
    "explanation": "Amazon MQ provides managed compatible message brokers.",
    "topic": "Amazon MQ",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-18"
  },
  {
    "id": "ORIG-Resilience-18-2",
    "domain": "Resilience",
    "prompt": "A streaming platform requires Kafka-compatible producers and consumers. Which option best meets this requirement?",
    "options": [
      "Amazon MQ",
      "Amazon MSK",
      "Amazon Kinesis Data Streams",
      "Amazon SNS"
    ],
    "correct": [
      1
    ],
    "explanation": "MSK manages Apache Kafka infrastructure.",
    "topic": "Amazon MSK",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-18"
  },
  {
    "id": "ORIG-Resilience-18-3",
    "domain": "Resilience",
    "prompt": "An application needs a managed shard-based stream with replay within retention. Which option best meets this requirement?",
    "options": [
      "Amazon MQ",
      "Amazon MSK",
      "Amazon Kinesis Data Streams",
      "Amazon SNS"
    ],
    "correct": [
      2
    ],
    "explanation": "Kinesis Data Streams supports retained records and consumer replay.",
    "topic": "Amazon Kinesis Data Streams",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-18"
  },
  {
    "id": "ORIG-Resilience-18-4",
    "domain": "Resilience",
    "prompt": "A publisher wants push-based fanout to supported subscribers. Which option best meets this requirement?",
    "options": [
      "Amazon MQ",
      "Amazon MSK",
      "Amazon Kinesis Data Streams",
      "Amazon SNS"
    ],
    "correct": [
      3
    ],
    "explanation": "SNS provides push-based messaging.",
    "topic": "Amazon SNS",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-18"
  },
  {
    "id": "ORIG-Resilience-19-1",
    "domain": "Resilience",
    "prompt": "A workload must be spread across independent failure domains within one metropolitan Region. Which option best meets this requirement?",
    "options": [
      "Availability Zone",
      "AWS Region",
      "AWS Local Zone",
      "CloudFront edge location"
    ],
    "correct": [
      0
    ],
    "explanation": "AZs provide distinct infrastructure failure domains within a Region.",
    "topic": "Availability Zone",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-19"
  },
  {
    "id": "ORIG-Resilience-19-2",
    "domain": "Resilience",
    "prompt": "A company must choose the geographic location where regional resources and data are deployed. Which option best meets this requirement?",
    "options": [
      "Availability Zone",
      "AWS Region",
      "AWS Local Zone",
      "CloudFront edge location"
    ],
    "correct": [
      1
    ],
    "explanation": "A Region is a separate geographic AWS area.",
    "topic": "AWS Region",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-19"
  },
  {
    "id": "ORIG-Resilience-19-3",
    "domain": "Resilience",
    "prompt": "A workload needs supported compute resources closer to a metropolitan user population than the parent Region. Which option best meets this requirement?",
    "options": [
      "Availability Zone",
      "AWS Region",
      "AWS Local Zone",
      "CloudFront edge location"
    ],
    "correct": [
      2
    ],
    "explanation": "Local Zones extend selected regional services closer to users.",
    "topic": "AWS Local Zone",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-19"
  },
  {
    "id": "ORIG-Resilience-19-4",
    "domain": "Resilience",
    "prompt": "A content delivery workload wants cached responses near viewers. Which option best meets this requirement?",
    "options": [
      "Availability Zone",
      "AWS Region",
      "AWS Local Zone",
      "CloudFront edge location"
    ],
    "correct": [
      3
    ],
    "explanation": "CloudFront edge locations serve cached content close to viewers.",
    "topic": "CloudFront edge location",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html",
    "family": "Resilience-19"
  },
  {
    "id": "ORIG-Performance-1-1",
    "domain": "Performance",
    "prompt": "A boot volume needs general-purpose SSD with independently configurable performance. Which option best meets this requirement?",
    "options": [
      "Amazon EBS gp3",
      "Amazon EBS io2",
      "Amazon EFS",
      "Amazon S3"
    ],
    "correct": [
      0
    ],
    "explanation": "gp3 supports provisioned IOPS and throughput separately from capacity within limits.",
    "topic": "Amazon EBS gp3",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-1"
  },
  {
    "id": "ORIG-Performance-1-2",
    "domain": "Performance",
    "prompt": "A critical database requires high provisioned IOPS and low-latency durable block storage. Which option best meets this requirement?",
    "options": [
      "Amazon EBS gp3",
      "Amazon EBS io2",
      "Amazon EFS",
      "Amazon S3"
    ],
    "correct": [
      1
    ],
    "explanation": "io2 is designed for demanding provisioned-IOPS workloads.",
    "topic": "Amazon EBS io2",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-1"
  },
  {
    "id": "ORIG-Performance-1-3",
    "domain": "Performance",
    "prompt": "A Linux service needs shared POSIX file access from multiple instances. Which option best meets this requirement?",
    "options": [
      "Amazon EBS gp3",
      "Amazon EBS io2",
      "Amazon EFS",
      "Amazon S3"
    ],
    "correct": [
      2
    ],
    "explanation": "EFS offers managed shared NFS storage.",
    "topic": "Amazon EFS",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-1"
  },
  {
    "id": "ORIG-Performance-1-4",
    "domain": "Performance",
    "prompt": "A media archive needs object storage with HTTP-based access rather than mounted block devices. Which option best meets this requirement?",
    "options": [
      "Amazon EBS gp3",
      "Amazon EBS io2",
      "Amazon EFS",
      "Amazon S3"
    ],
    "correct": [
      3
    ],
    "explanation": "S3 stores objects in buckets.",
    "topic": "Amazon S3",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-1"
  },
  {
    "id": "ORIG-Performance-2-1",
    "domain": "Performance",
    "prompt": "A Windows application requires native SMB shares with Active Directory integration. Which option best meets this requirement?",
    "options": [
      "FSx for Windows File Server",
      "FSx for Lustre",
      "FSx for NetApp ONTAP",
      "FSx for OpenZFS"
    ],
    "correct": [
      0
    ],
    "explanation": "FSx for Windows supplies Windows file-system features.",
    "topic": "FSx for Windows File Server",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-2"
  },
  {
    "id": "ORIG-Performance-2-2",
    "domain": "Performance",
    "prompt": "A compute cluster needs a high-throughput parallel file system for HPC workloads. Which option best meets this requirement?",
    "options": [
      "FSx for Windows File Server",
      "FSx for Lustre",
      "FSx for NetApp ONTAP",
      "FSx for OpenZFS"
    ],
    "correct": [
      1
    ],
    "explanation": "FSx for Lustre provides a parallel file system.",
    "topic": "FSx for Lustre",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-2"
  },
  {
    "id": "ORIG-Performance-2-3",
    "domain": "Performance",
    "prompt": "A migration requires ONTAP capabilities and supported NFS, SMB and iSCSI access. Which option best meets this requirement?",
    "options": [
      "FSx for Windows File Server",
      "FSx for Lustre",
      "FSx for NetApp ONTAP",
      "FSx for OpenZFS"
    ],
    "correct": [
      2
    ],
    "explanation": "FSx for ONTAP provides managed NetApp file systems.",
    "topic": "FSx for NetApp ONTAP",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-2"
  },
  {
    "id": "ORIG-Performance-2-4",
    "domain": "Performance",
    "prompt": "A Linux application needs managed ZFS-based file storage with snapshots and cloning. Which option best meets this requirement?",
    "options": [
      "FSx for Windows File Server",
      "FSx for Lustre",
      "FSx for NetApp ONTAP",
      "FSx for OpenZFS"
    ],
    "correct": [
      3
    ],
    "explanation": "FSx for OpenZFS provides managed ZFS file systems.",
    "topic": "FSx for OpenZFS",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-2"
  },
  {
    "id": "ORIG-Performance-3-1",
    "domain": "Performance",
    "prompt": "An HTTP service needs path-based routing to different target groups. Which option best meets this requirement?",
    "options": [
      "Application Load Balancer",
      "Network Load Balancer",
      "Gateway Load Balancer",
      "CloudFront"
    ],
    "correct": [
      0
    ],
    "explanation": "ALB supports layer-7 HTTP routing.",
    "topic": "Application Load Balancer",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-3"
  },
  {
    "id": "ORIG-Performance-3-2",
    "domain": "Performance",
    "prompt": "A low-latency TCP or UDP service needs layer-4 load balancing. Which option best meets this requirement?",
    "options": [
      "Application Load Balancer",
      "Network Load Balancer",
      "Gateway Load Balancer",
      "CloudFront"
    ],
    "correct": [
      1
    ],
    "explanation": "NLB operates at transport layer.",
    "topic": "Network Load Balancer",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-3"
  },
  {
    "id": "ORIG-Performance-3-3",
    "domain": "Performance",
    "prompt": "A network security architecture requires transparent insertion of compatible virtual appliances. Which option best meets this requirement?",
    "options": [
      "Application Load Balancer",
      "Network Load Balancer",
      "Gateway Load Balancer",
      "CloudFront"
    ],
    "correct": [
      2
    ],
    "explanation": "GWLB distributes traffic to compatible appliances.",
    "topic": "Gateway Load Balancer",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-3"
  },
  {
    "id": "ORIG-Performance-3-4",
    "domain": "Performance",
    "prompt": "A worldwide website needs caching close to users. Which option best meets this requirement?",
    "options": [
      "Application Load Balancer",
      "Network Load Balancer",
      "Gateway Load Balancer",
      "CloudFront"
    ],
    "correct": [
      3
    ],
    "explanation": "CloudFront provides a global content delivery network.",
    "topic": "CloudFront",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-3"
  },
  {
    "id": "ORIG-Performance-4-1",
    "domain": "Performance",
    "prompt": "A distribution needs to decide which query strings, headers and cookies distinguish cached objects. Which option best meets this requirement?",
    "options": [
      "CloudFront cache policy",
      "CloudFront origin request policy",
      "CloudFront response headers policy",
      "CloudFront invalidation"
    ],
    "correct": [
      0
    ],
    "explanation": "Cache policies define cache key and TTL behavior.",
    "topic": "CloudFront cache policy",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-4"
  },
  {
    "id": "ORIG-Performance-4-2",
    "domain": "Performance",
    "prompt": "An origin needs additional request headers without including them in the cache key. Which option best meets this requirement?",
    "options": [
      "CloudFront cache policy",
      "CloudFront origin request policy",
      "CloudFront response headers policy",
      "CloudFront invalidation"
    ],
    "correct": [
      1
    ],
    "explanation": "Origin request policies control forwarded request information.",
    "topic": "CloudFront origin request policy",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-4"
  },
  {
    "id": "ORIG-Performance-4-3",
    "domain": "Performance",
    "prompt": "A distribution must add security headers to viewer responses. Which option best meets this requirement?",
    "options": [
      "CloudFront cache policy",
      "CloudFront origin request policy",
      "CloudFront response headers policy",
      "CloudFront invalidation"
    ],
    "correct": [
      2
    ],
    "explanation": "Response headers policies modify response headers.",
    "topic": "CloudFront response headers policy",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-4"
  },
  {
    "id": "ORIG-Performance-4-4",
    "domain": "Performance",
    "prompt": "A recently corrected object must be removed from edge caches before its normal expiration. Which option best meets this requirement?",
    "options": [
      "CloudFront cache policy",
      "CloudFront origin request policy",
      "CloudFront response headers policy",
      "CloudFront invalidation"
    ],
    "correct": [
      3
    ],
    "explanation": "Invalidation removes matching cached objects.",
    "topic": "CloudFront invalidation",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-4"
  },
  {
    "id": "ORIG-Performance-5-1",
    "domain": "Performance",
    "prompt": "A data model needs an attribute used to distribute items across partitions. Which option best meets this requirement?",
    "options": [
      "DynamoDB partition key",
      "DynamoDB sort key",
      "DynamoDB global secondary index",
      "DynamoDB local secondary index"
    ],
    "correct": [
      0
    ],
    "explanation": "The partition key is hashed for placement.",
    "topic": "DynamoDB partition key",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-5"
  },
  {
    "id": "ORIG-Performance-5-2",
    "domain": "Performance",
    "prompt": "A table with a composite primary key must order and distinguish records sharing one partition key. Which option best meets this requirement?",
    "options": [
      "DynamoDB partition key",
      "DynamoDB sort key",
      "DynamoDB global secondary index",
      "DynamoDB local secondary index"
    ],
    "correct": [
      1
    ],
    "explanation": "The sort key distinguishes items with the same partition key.",
    "topic": "DynamoDB sort key",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-5"
  },
  {
    "id": "ORIG-Performance-5-3",
    "domain": "Performance",
    "prompt": "An existing table needs queries using a different partition key. Which option best meets this requirement?",
    "options": [
      "DynamoDB partition key",
      "DynamoDB sort key",
      "DynamoDB global secondary index",
      "DynamoDB local secondary index"
    ],
    "correct": [
      2
    ],
    "explanation": "A GSI provides an alternate key schema.",
    "topic": "DynamoDB global secondary index",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-5"
  },
  {
    "id": "ORIG-Performance-5-4",
    "domain": "Performance",
    "prompt": "A table at creation needs an alternate sort key while retaining its original partition key. Which option best meets this requirement?",
    "options": [
      "DynamoDB partition key",
      "DynamoDB sort key",
      "DynamoDB global secondary index",
      "DynamoDB local secondary index"
    ],
    "correct": [
      3
    ],
    "explanation": "An LSI shares the table partition key and uses a different sort key.",
    "topic": "DynamoDB local secondary index",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-5"
  },
  {
    "id": "ORIG-Performance-6-1",
    "domain": "Performance",
    "prompt": "A DynamoDB read-heavy workload needs a managed compatible caching layer. Which option best meets this requirement?",
    "options": [
      "DynamoDB DAX",
      "ElastiCache for Memcached",
      "ElastiCache for Valkey",
      "RDS Proxy"
    ],
    "correct": [
      0
    ],
    "explanation": "DAX caches supported DynamoDB operations.",
    "topic": "DynamoDB DAX",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-6"
  },
  {
    "id": "ORIG-Performance-6-2",
    "domain": "Performance",
    "prompt": "An application needs a simple distributed in-memory cache with no requirement for advanced data structures. Which option best meets this requirement?",
    "options": [
      "DynamoDB DAX",
      "ElastiCache for Memcached",
      "ElastiCache for Valkey",
      "RDS Proxy"
    ],
    "correct": [
      1
    ],
    "explanation": "Memcached supports simple in-memory key-value caching.",
    "topic": "ElastiCache for Memcached",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-6"
  },
  {
    "id": "ORIG-Performance-6-3",
    "domain": "Performance",
    "prompt": "A workload needs sorted sets and supported atomic in-memory data structure operations. Which option best meets this requirement?",
    "options": [
      "DynamoDB DAX",
      "ElastiCache for Memcached",
      "ElastiCache for Valkey",
      "RDS Proxy"
    ],
    "correct": [
      2
    ],
    "explanation": "Valkey supports richer data structures and commands.",
    "topic": "ElastiCache for Valkey",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-6"
  },
  {
    "id": "ORIG-Performance-6-4",
    "domain": "Performance",
    "prompt": "Many short-lived compute clients need managed pooling of relational database connections. Which option best meets this requirement?",
    "options": [
      "DynamoDB DAX",
      "ElastiCache for Memcached",
      "ElastiCache for Valkey",
      "RDS Proxy"
    ],
    "correct": [
      3
    ],
    "explanation": "RDS Proxy pools and manages supported database connections.",
    "topic": "RDS Proxy",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-6"
  },
  {
    "id": "ORIG-Performance-7-1",
    "domain": "Performance",
    "prompt": "An application needs managed MySQL-compatible relational transactions. Which option best meets this requirement?",
    "options": [
      "Amazon Aurora",
      "Amazon Neptune",
      "Amazon Timestream for LiveAnalytics",
      "Amazon OpenSearch Service"
    ],
    "correct": [
      0
    ],
    "explanation": "Aurora supports MySQL-compatible relational workloads.",
    "topic": "Amazon Aurora",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-7"
  },
  {
    "id": "ORIG-Performance-7-2",
    "domain": "Performance",
    "prompt": "A fraud analysis workload needs graph traversal of relationships among entities. Which option best meets this requirement?",
    "options": [
      "Amazon Aurora",
      "Amazon Neptune",
      "Amazon Timestream for LiveAnalytics",
      "Amazon OpenSearch Service"
    ],
    "correct": [
      1
    ],
    "explanation": "Neptune supports graph database workloads.",
    "topic": "Amazon Neptune",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-7"
  },
  {
    "id": "ORIG-Performance-7-3",
    "domain": "Performance",
    "prompt": "An existing supported Timestream customer needs purpose-built queries over time-series measurements. Which option best meets this requirement?",
    "options": [
      "Amazon Aurora",
      "Amazon Neptune",
      "Amazon Timestream for LiveAnalytics",
      "Amazon OpenSearch Service"
    ],
    "correct": [
      2
    ],
    "explanation": "Timestream for LiveAnalytics supports time-series data for existing eligible customers.",
    "topic": "Amazon Timestream for LiveAnalytics",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-7"
  },
  {
    "id": "ORIG-Performance-7-4",
    "domain": "Performance",
    "prompt": "A product catalog needs full-text relevance search and filtering. Which option best meets this requirement?",
    "options": [
      "Amazon Aurora",
      "Amazon Neptune",
      "Amazon Timestream for LiveAnalytics",
      "Amazon OpenSearch Service"
    ],
    "correct": [
      3
    ],
    "explanation": "OpenSearch supports search and analytics.",
    "topic": "Amazon OpenSearch Service",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-7"
  },
  {
    "id": "ORIG-Performance-8-1",
    "domain": "Performance",
    "prompt": "Analysts need ad hoc SQL over compatible data files stored in S3 without managing a cluster. Which option best meets this requirement?",
    "options": [
      "Amazon Athena",
      "Amazon Redshift",
      "AWS Glue",
      "Amazon EMR"
    ],
    "correct": [
      0
    ],
    "explanation": "Athena provides serverless SQL queries.",
    "topic": "Amazon Athena",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-8"
  },
  {
    "id": "ORIG-Performance-8-2",
    "domain": "Performance",
    "prompt": "A business needs a managed analytical warehouse for structured reporting. Which option best meets this requirement?",
    "options": [
      "Amazon Athena",
      "Amazon Redshift",
      "AWS Glue",
      "Amazon EMR"
    ],
    "correct": [
      1
    ],
    "explanation": "Redshift is a data warehouse for analytical workloads.",
    "topic": "Amazon Redshift",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-8"
  },
  {
    "id": "ORIG-Performance-8-3",
    "domain": "Performance",
    "prompt": "A data team needs serverless ETL and a central metadata catalog. Which option best meets this requirement?",
    "options": [
      "Amazon Athena",
      "Amazon Redshift",
      "AWS Glue",
      "Amazon EMR"
    ],
    "correct": [
      2
    ],
    "explanation": "Glue provides ETL capabilities and a Data Catalog.",
    "topic": "AWS Glue",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-8"
  },
  {
    "id": "ORIG-Performance-8-4",
    "domain": "Performance",
    "prompt": "A processing team needs flexible managed big-data frameworks such as Spark and Hadoop. Which option best meets this requirement?",
    "options": [
      "Amazon Athena",
      "Amazon Redshift",
      "AWS Glue",
      "Amazon EMR"
    ],
    "correct": [
      3
    ],
    "explanation": "EMR runs supported big-data frameworks.",
    "topic": "Amazon EMR",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-8"
  },
  {
    "id": "ORIG-Performance-9-1",
    "domain": "Performance",
    "prompt": "Independent stream consumers need to replay retained event records. Which option best meets this requirement?",
    "options": [
      "Kinesis Data Streams",
      "Amazon Data Firehose",
      "AWS DMS",
      "AWS DataSync"
    ],
    "correct": [
      0
    ],
    "explanation": "Kinesis Data Streams retains records for consumer retrieval.",
    "topic": "Kinesis Data Streams",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-9"
  },
  {
    "id": "ORIG-Performance-9-2",
    "domain": "Performance",
    "prompt": "A telemetry stream needs buffered delivery to supported destinations with optional transformation. Which option best meets this requirement?",
    "options": [
      "Kinesis Data Streams",
      "Amazon Data Firehose",
      "AWS DMS",
      "AWS DataSync"
    ],
    "correct": [
      1
    ],
    "explanation": "Data Firehose delivers buffered records to supported destinations.",
    "topic": "Amazon Data Firehose",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-9"
  },
  {
    "id": "ORIG-Performance-9-3",
    "domain": "Performance",
    "prompt": "A relational database migration must continuously replicate supported source changes. Which option best meets this requirement?",
    "options": [
      "Kinesis Data Streams",
      "Amazon Data Firehose",
      "AWS DMS",
      "AWS DataSync"
    ],
    "correct": [
      2
    ],
    "explanation": "DMS supports full load and change data capture.",
    "topic": "AWS DMS",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-9"
  },
  {
    "id": "ORIG-Performance-9-4",
    "domain": "Performance",
    "prompt": "A migration needs managed transfer of files between supported storage locations. Which option best meets this requirement?",
    "options": [
      "Kinesis Data Streams",
      "Amazon Data Firehose",
      "AWS DMS",
      "AWS DataSync"
    ],
    "correct": [
      3
    ],
    "explanation": "DataSync automates supported file and object transfer.",
    "topic": "AWS DataSync",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-9"
  },
  {
    "id": "ORIG-Performance-10-1",
    "domain": "Performance",
    "prompt": "A stateless simulation has sustained CPU-intensive arithmetic and a modest memory footprint. Which option best meets this requirement?",
    "options": [
      "Compute optimized EC2",
      "Memory optimized EC2",
      "Storage optimized EC2",
      "Accelerated computing EC2"
    ],
    "correct": [
      0
    ],
    "explanation": "Compute optimized families emphasize CPU performance.",
    "topic": "Compute optimized EC2",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-10"
  },
  {
    "id": "ORIG-Performance-10-2",
    "domain": "Performance",
    "prompt": "An in-memory analytical workload needs a high RAM-to-CPU ratio. Which option best meets this requirement?",
    "options": [
      "Compute optimized EC2",
      "Memory optimized EC2",
      "Storage optimized EC2",
      "Accelerated computing EC2"
    ],
    "correct": [
      1
    ],
    "explanation": "Memory optimized families support large memory workloads.",
    "topic": "Memory optimized EC2",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-10"
  },
  {
    "id": "ORIG-Performance-10-3",
    "domain": "Performance",
    "prompt": "A distributed data engine needs high local storage throughput and accepts ephemeral local data. Which option best meets this requirement?",
    "options": [
      "Compute optimized EC2",
      "Memory optimized EC2",
      "Storage optimized EC2",
      "Accelerated computing EC2"
    ],
    "correct": [
      2
    ],
    "explanation": "Storage optimized families offer storage-oriented configurations.",
    "topic": "Storage optimized EC2",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-10"
  },
  {
    "id": "ORIG-Performance-10-4",
    "domain": "Performance",
    "prompt": "A model training workload requires supported GPU acceleration. Which option best meets this requirement?",
    "options": [
      "Compute optimized EC2",
      "Memory optimized EC2",
      "Storage optimized EC2",
      "Accelerated computing EC2"
    ],
    "correct": [
      3
    ],
    "explanation": "Accelerated families offer hardware accelerators such as GPUs.",
    "topic": "Accelerated computing EC2",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-10"
  },
  {
    "id": "ORIG-Performance-11-1",
    "domain": "Performance",
    "prompt": "A fleet should adjust capacity to maintain a chosen average CPU utilization target. Which option best meets this requirement?",
    "options": [
      "EC2 target tracking scaling",
      "EC2 step scaling",
      "EC2 scheduled scaling",
      "EC2 predictive scaling"
    ],
    "correct": [
      0
    ],
    "explanation": "Target tracking adjusts capacity around a metric target.",
    "topic": "EC2 target tracking scaling",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-11"
  },
  {
    "id": "ORIG-Performance-11-2",
    "domain": "Performance",
    "prompt": "Capacity changes should be larger for more severe metric threshold breaches. Which option best meets this requirement?",
    "options": [
      "EC2 target tracking scaling",
      "EC2 step scaling",
      "EC2 scheduled scaling",
      "EC2 predictive scaling"
    ],
    "correct": [
      1
    ],
    "explanation": "Step scaling configures adjustments for different breach ranges.",
    "topic": "EC2 step scaling",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-11"
  },
  {
    "id": "ORIG-Performance-11-3",
    "domain": "Performance",
    "prompt": "A weekday reporting job starts at a known time and capacity must be ready before it starts. Which option best meets this requirement?",
    "options": [
      "EC2 target tracking scaling",
      "EC2 step scaling",
      "EC2 scheduled scaling",
      "EC2 predictive scaling"
    ],
    "correct": [
      2
    ],
    "explanation": "Scheduled scaling adjusts capacity at defined times.",
    "topic": "EC2 scheduled scaling",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-11"
  },
  {
    "id": "ORIG-Performance-11-4",
    "domain": "Performance",
    "prompt": "A workload follows recurring load patterns and wants capacity forecasts based on historical metrics. Which option best meets this requirement?",
    "options": [
      "EC2 target tracking scaling",
      "EC2 step scaling",
      "EC2 scheduled scaling",
      "EC2 predictive scaling"
    ],
    "correct": [
      3
    ],
    "explanation": "Predictive scaling uses forecasted demand.",
    "topic": "EC2 predictive scaling",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-11"
  },
  {
    "id": "ORIG-Performance-12-1",
    "domain": "Performance",
    "prompt": "A function needs more CPU entitlement while processing compute-heavy requests. Which option best meets this requirement?",
    "options": [
      "Lambda memory allocation",
      "Lambda ephemeral storage",
      "Lambda layers",
      "Lambda container image"
    ],
    "correct": [
      0
    ],
    "explanation": "Lambda CPU allocation increases with configured memory.",
    "topic": "Lambda memory allocation",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-12"
  },
  {
    "id": "ORIG-Performance-12-2",
    "domain": "Performance",
    "prompt": "A function needs more temporary disk space for intermediate files under /tmp. Which option best meets this requirement?",
    "options": [
      "Lambda memory allocation",
      "Lambda ephemeral storage",
      "Lambda layers",
      "Lambda container image"
    ],
    "correct": [
      1
    ],
    "explanation": "Ephemeral storage can be configured within supported limits.",
    "topic": "Lambda ephemeral storage",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-12"
  },
  {
    "id": "ORIG-Performance-12-3",
    "domain": "Performance",
    "prompt": "Several zip-based functions need a reusable dependency bundle. Which option best meets this requirement?",
    "options": [
      "Lambda memory allocation",
      "Lambda ephemeral storage",
      "Lambda layers",
      "Lambda container image"
    ],
    "correct": [
      2
    ],
    "explanation": "Layers package reusable dependencies for supported deployments.",
    "topic": "Lambda layers",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-12"
  },
  {
    "id": "ORIG-Performance-12-4",
    "domain": "Performance",
    "prompt": "A function needs a deployment package built as a supported container image. Which option best meets this requirement?",
    "options": [
      "Lambda memory allocation",
      "Lambda ephemeral storage",
      "Lambda layers",
      "Lambda container image"
    ],
    "correct": [
      3
    ],
    "explanation": "Lambda supports container image deployments.",
    "topic": "Lambda container image",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-12"
  },
  {
    "id": "ORIG-Performance-13-1",
    "domain": "Performance",
    "prompt": "An uploader wants parallel upload parts and to retry failed portions of a large object. Which option best meets this requirement?",
    "options": [
      "S3 multipart upload",
      "S3 byte-range GET",
      "S3 Transfer Acceleration",
      "S3 prefix distribution"
    ],
    "correct": [
      0
    ],
    "explanation": "Multipart upload splits an object into parts.",
    "topic": "S3 multipart upload",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-13"
  },
  {
    "id": "ORIG-Performance-13-2",
    "domain": "Performance",
    "prompt": "A reader needs only a specific byte segment of a large object. Which option best meets this requirement?",
    "options": [
      "S3 multipart upload",
      "S3 byte-range GET",
      "S3 Transfer Acceleration",
      "S3 prefix distribution"
    ],
    "correct": [
      1
    ],
    "explanation": "Byte-range GET retrieves part of an object.",
    "topic": "S3 byte-range GET",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-13"
  },
  {
    "id": "ORIG-Performance-13-3",
    "domain": "Performance",
    "prompt": "Distributed clients need optimized long-distance transfers to an eligible S3 bucket. Which option best meets this requirement?",
    "options": [
      "S3 multipart upload",
      "S3 byte-range GET",
      "S3 Transfer Acceleration",
      "S3 prefix distribution"
    ],
    "correct": [
      2
    ],
    "explanation": "Transfer Acceleration uses the AWS edge network.",
    "topic": "S3 Transfer Acceleration",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-13"
  },
  {
    "id": "ORIG-Performance-13-4",
    "domain": "Performance",
    "prompt": "An application needs very high aggregate request rates spread across independently scalable object key prefixes. Which option best meets this requirement?",
    "options": [
      "S3 multipart upload",
      "S3 byte-range GET",
      "S3 Transfer Acceleration",
      "S3 prefix distribution"
    ],
    "correct": [
      3
    ],
    "explanation": "Distributing requests across prefixes can increase aggregate request throughput.",
    "topic": "S3 prefix distribution",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-13"
  },
  {
    "id": "ORIG-Performance-14-1",
    "domain": "Performance",
    "prompt": "A data center needs a dedicated link with predictable network connectivity to AWS. Which option best meets this requirement?",
    "options": [
      "AWS Direct Connect",
      "AWS Global Accelerator",
      "Amazon CloudFront",
      "AWS Site-to-Site VPN"
    ],
    "correct": [
      0
    ],
    "explanation": "Direct Connect supplies dedicated network connectivity.",
    "topic": "AWS Direct Connect",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-14"
  },
  {
    "id": "ORIG-Performance-14-2",
    "domain": "Performance",
    "prompt": "A multi-Region non-cacheable TCP service needs global static anycast IPs and health-aware routing. Which option best meets this requirement?",
    "options": [
      "AWS Direct Connect",
      "AWS Global Accelerator",
      "Amazon CloudFront",
      "AWS Site-to-Site VPN"
    ],
    "correct": [
      1
    ],
    "explanation": "Global Accelerator provides static entry IPs and routes to healthy supported endpoints.",
    "topic": "AWS Global Accelerator",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-14"
  },
  {
    "id": "ORIG-Performance-14-3",
    "domain": "Performance",
    "prompt": "A website should reduce repeated origin fetches for cacheable images. Which option best meets this requirement?",
    "options": [
      "AWS Direct Connect",
      "AWS Global Accelerator",
      "Amazon CloudFront",
      "AWS Site-to-Site VPN"
    ],
    "correct": [
      2
    ],
    "explanation": "CloudFront caches content near viewers.",
    "topic": "Amazon CloudFront",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-14"
  },
  {
    "id": "ORIG-Performance-14-4",
    "domain": "Performance",
    "prompt": "A branch needs encrypted network access over an internet connection. Which option best meets this requirement?",
    "options": [
      "AWS Direct Connect",
      "AWS Global Accelerator",
      "Amazon CloudFront",
      "AWS Site-to-Site VPN"
    ],
    "correct": [
      3
    ],
    "explanation": "Site-to-Site VPN provides IPsec tunnels.",
    "topic": "AWS Site-to-Site VPN",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-14"
  },
  {
    "id": "ORIG-Performance-15-1",
    "domain": "Performance",
    "prompt": "A research team submits many container jobs with dependency and scheduling requirements. Which option best meets this requirement?",
    "options": [
      "AWS Batch",
      "AWS Fargate",
      "Amazon EC2 Auto Scaling",
      "AWS Lambda"
    ],
    "correct": [
      0
    ],
    "explanation": "Batch manages job queues and scheduling.",
    "topic": "AWS Batch",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-15"
  },
  {
    "id": "ORIG-Performance-15-2",
    "domain": "Performance",
    "prompt": "A long-running ECS container service should run without managing EC2 host instances. Which option best meets this requirement?",
    "options": [
      "AWS Batch",
      "AWS Fargate",
      "Amazon EC2 Auto Scaling",
      "AWS Lambda"
    ],
    "correct": [
      1
    ],
    "explanation": "Fargate provides serverless container compute.",
    "topic": "AWS Fargate",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-15"
  },
  {
    "id": "ORIG-Performance-15-3",
    "domain": "Performance",
    "prompt": "A custom server application requires full OS access and an automatically sized instance fleet. Which option best meets this requirement?",
    "options": [
      "AWS Batch",
      "AWS Fargate",
      "Amazon EC2 Auto Scaling",
      "AWS Lambda"
    ],
    "correct": [
      2
    ],
    "explanation": "EC2 Auto Scaling manages instance fleets.",
    "topic": "Amazon EC2 Auto Scaling",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-15"
  },
  {
    "id": "ORIG-Performance-15-4",
    "domain": "Performance",
    "prompt": "An event handler performs short stateless computation with minimal infrastructure administration. Which option best meets this requirement?",
    "options": [
      "AWS Batch",
      "AWS Fargate",
      "Amazon EC2 Auto Scaling",
      "AWS Lambda"
    ],
    "correct": [
      3
    ],
    "explanation": "Lambda runs functions on events.",
    "topic": "AWS Lambda",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-15"
  },
  {
    "id": "ORIG-Performance-16-1",
    "domain": "Performance",
    "prompt": "A serverless REST-style backend needs a lightweight managed API with JWT authorization. Which option best meets this requirement?",
    "options": [
      "Amazon API Gateway HTTP API",
      "Amazon API Gateway WebSocket API",
      "ALB",
      "Amazon CloudFront"
    ],
    "correct": [
      0
    ],
    "explanation": "HTTP APIs support managed HTTP endpoints and JWT authorizers.",
    "topic": "Amazon API Gateway HTTP API",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-16"
  },
  {
    "id": "ORIG-Performance-16-2",
    "domain": "Performance",
    "prompt": "A chat service needs a persistent bidirectional API connection. Which option best meets this requirement?",
    "options": [
      "Amazon API Gateway HTTP API",
      "Amazon API Gateway WebSocket API",
      "ALB",
      "Amazon CloudFront"
    ],
    "correct": [
      1
    ],
    "explanation": "WebSocket APIs support persistent bidirectional communication.",
    "topic": "Amazon API Gateway WebSocket API",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-16"
  },
  {
    "id": "ORIG-Performance-16-3",
    "domain": "Performance",
    "prompt": "Multiple web services on EC2 require HTTP routing based on URL paths. Which option best meets this requirement?",
    "options": [
      "Amazon API Gateway HTTP API",
      "Amazon API Gateway WebSocket API",
      "ALB",
      "Amazon CloudFront"
    ],
    "correct": [
      2
    ],
    "explanation": "ALB supports path-based target routing.",
    "topic": "ALB",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-16"
  },
  {
    "id": "ORIG-Performance-16-4",
    "domain": "Performance",
    "prompt": "A public web application needs a caching edge distribution in front of its origin. Which option best meets this requirement?",
    "options": [
      "Amazon API Gateway HTTP API",
      "Amazon API Gateway WebSocket API",
      "ALB",
      "Amazon CloudFront"
    ],
    "correct": [
      3
    ],
    "explanation": "CloudFront distributes content through edge locations.",
    "topic": "Amazon CloudFront",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-16"
  },
  {
    "id": "ORIG-Performance-17-1",
    "domain": "Performance",
    "prompt": "A warehouse query joins very large tables and needs appropriate data placement to reduce redistribution. Which option best meets this requirement?",
    "options": [
      "Redshift distribution style",
      "Redshift sort key",
      "Athena partition pruning",
      "Parquet columnar format"
    ],
    "correct": [
      0
    ],
    "explanation": "Distribution design affects where rows are placed for joins.",
    "topic": "Redshift distribution style",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-17"
  },
  {
    "id": "ORIG-Performance-17-2",
    "domain": "Performance",
    "prompt": "A warehouse query frequently filters a range of dates and needs more effective block skipping. Which option best meets this requirement?",
    "options": [
      "Redshift distribution style",
      "Redshift sort key",
      "Athena partition pruning",
      "Parquet columnar format"
    ],
    "correct": [
      1
    ],
    "explanation": "Sort keys organize data and can enable block pruning.",
    "topic": "Redshift sort key",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-17"
  },
  {
    "id": "ORIG-Performance-17-3",
    "domain": "Performance",
    "prompt": "A query filters dates in an S3 table laid out by date partition. Which option best meets this requirement?",
    "options": [
      "Redshift distribution style",
      "Redshift sort key",
      "Athena partition pruning",
      "Parquet columnar format"
    ],
    "correct": [
      2
    ],
    "explanation": "Partition pruning limits which partitions are scanned.",
    "topic": "Athena partition pruning",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-17"
  },
  {
    "id": "ORIG-Performance-17-4",
    "domain": "Performance",
    "prompt": "An analytical query reads only a small subset of fields in wide datasets. Which option best meets this requirement?",
    "options": [
      "Redshift distribution style",
      "Redshift sort key",
      "Athena partition pruning",
      "Parquet columnar format"
    ],
    "correct": [
      3
    ],
    "explanation": "Columnar formats allow reading selected columns.",
    "topic": "Parquet columnar format",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-17"
  },
  {
    "id": "ORIG-Performance-18-1",
    "domain": "Performance",
    "prompt": "A file server migration requires incremental scheduled file copies with integrity checking. Which option best meets this requirement?",
    "options": [
      "AWS DataSync",
      "AWS Transfer Family",
      "AWS Storage Gateway Tape Gateway",
      "AWS Application Migration Service"
    ],
    "correct": [
      0
    ],
    "explanation": "DataSync automates supported transfers and verification.",
    "topic": "AWS DataSync",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-18"
  },
  {
    "id": "ORIG-Performance-18-2",
    "domain": "Performance",
    "prompt": "Business partners must continue using SFTP to exchange files with managed AWS storage. Which option best meets this requirement?",
    "options": [
      "AWS DataSync",
      "AWS Transfer Family",
      "AWS Storage Gateway Tape Gateway",
      "AWS Application Migration Service"
    ],
    "correct": [
      1
    ],
    "explanation": "Transfer Family supplies managed file transfer endpoints.",
    "topic": "AWS Transfer Family",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-18"
  },
  {
    "id": "ORIG-Performance-18-3",
    "domain": "Performance",
    "prompt": "A backup application using virtual tape workflows needs cloud-backed tape storage. Which option best meets this requirement?",
    "options": [
      "AWS DataSync",
      "AWS Transfer Family",
      "AWS Storage Gateway Tape Gateway",
      "AWS Application Migration Service"
    ],
    "correct": [
      2
    ],
    "explanation": "Tape Gateway supports virtual tape library integrations.",
    "topic": "AWS Storage Gateway Tape Gateway",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-18"
  },
  {
    "id": "ORIG-Performance-18-4",
    "domain": "Performance",
    "prompt": "A team wants to rehost supported source servers onto EC2 using replication and test cutovers. Which option best meets this requirement?",
    "options": [
      "AWS DataSync",
      "AWS Transfer Family",
      "AWS Storage Gateway Tape Gateway",
      "AWS Application Migration Service"
    ],
    "correct": [
      3
    ],
    "explanation": "Application Migration Service supports server rehosting.",
    "topic": "AWS Application Migration Service",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html",
    "family": "Performance-18"
  },
  {
    "id": "ORIG-Cost-1-1",
    "domain": "Cost",
    "prompt": "An unpredictable short trial cannot accept interruption or a term commitment. Which option best meets this requirement?",
    "options": [
      "EC2 On-Demand",
      "EC2 Spot",
      "Compute Savings Plans",
      "EC2 Dedicated Hosts"
    ],
    "correct": [
      0
    ],
    "explanation": "On-Demand provides flexible usage without term commitment.",
    "topic": "EC2 On-Demand",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-1"
  },
  {
    "id": "ORIG-Cost-1-2",
    "domain": "Cost",
    "prompt": "A retryable parallel rendering job can tolerate interruptions and wants discounted spare capacity. Which option best meets this requirement?",
    "options": [
      "EC2 On-Demand",
      "EC2 Spot",
      "Compute Savings Plans",
      "EC2 Dedicated Hosts"
    ],
    "correct": [
      1
    ],
    "explanation": "Spot uses spare capacity and can be interrupted.",
    "topic": "EC2 Spot",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-1"
  },
  {
    "id": "ORIG-Cost-1-3",
    "domain": "Cost",
    "prompt": "A steady compute budget spans EC2 instance families and supported serverless compute. Which option best meets this requirement?",
    "options": [
      "EC2 On-Demand",
      "EC2 Spot",
      "Compute Savings Plans",
      "EC2 Dedicated Hosts"
    ],
    "correct": [
      2
    ],
    "explanation": "Compute Savings Plans discount eligible compute usage for a committed spend.",
    "topic": "Compute Savings Plans",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-1"
  },
  {
    "id": "ORIG-Cost-1-4",
    "domain": "Cost",
    "prompt": "A software license requires visibility into physical sockets and host affinity. Which option best meets this requirement?",
    "options": [
      "EC2 On-Demand",
      "EC2 Spot",
      "Compute Savings Plans",
      "EC2 Dedicated Hosts"
    ],
    "correct": [
      3
    ],
    "explanation": "Dedicated Hosts provide dedicated physical servers and host visibility.",
    "topic": "EC2 Dedicated Hosts",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-1"
  },
  {
    "id": "ORIG-Cost-2-1",
    "domain": "Cost",
    "prompt": "Frequently accessed production files need multi-AZ storage and no retrieval charge. Which option best meets this requirement?",
    "options": [
      "S3 Standard",
      "S3 Standard-IA",
      "S3 One Zone-IA",
      "S3 Glacier Deep Archive"
    ],
    "correct": [
      0
    ],
    "explanation": "Standard suits frequently accessed objects.",
    "topic": "S3 Standard",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-2"
  },
  {
    "id": "ORIG-Cost-2-2",
    "domain": "Cost",
    "prompt": "Rarely read critical files need immediate access and multi-AZ storage. Which option best meets this requirement?",
    "options": [
      "S3 Standard",
      "S3 Standard-IA",
      "S3 One Zone-IA",
      "S3 Glacier Deep Archive"
    ],
    "correct": [
      1
    ],
    "explanation": "Standard-IA trades lower storage price for retrieval and minimum-duration charges.",
    "topic": "S3 Standard-IA",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-2"
  },
  {
    "id": "ORIG-Cost-2-3",
    "domain": "Cost",
    "prompt": "A reproducible backup copy may use a single AZ and immediate retrieval. Which option best meets this requirement?",
    "options": [
      "S3 Standard",
      "S3 Standard-IA",
      "S3 One Zone-IA",
      "S3 Glacier Deep Archive"
    ],
    "correct": [
      2
    ],
    "explanation": "One Zone-IA is appropriate where single-AZ loss is acceptable.",
    "topic": "S3 One Zone-IA",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-2"
  },
  {
    "id": "ORIG-Cost-2-4",
    "domain": "Cost",
    "prompt": "Long-term records are almost never retrieved and can wait hours for restoration. Which option best meets this requirement?",
    "options": [
      "S3 Standard",
      "S3 Standard-IA",
      "S3 One Zone-IA",
      "S3 Glacier Deep Archive"
    ],
    "correct": [
      3
    ],
    "explanation": "Deep Archive targets very infrequent access with longer restore times.",
    "topic": "S3 Glacier Deep Archive",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-2"
  },
  {
    "id": "ORIG-Cost-3-1",
    "domain": "Cost",
    "prompt": "An object collection has unpredictable access and needs automatic movement between eligible access tiers. Which option best meets this requirement?",
    "options": [
      "S3 Intelligent-Tiering",
      "S3 Glacier Instant Retrieval",
      "S3 Glacier Flexible Retrieval",
      "S3 lifecycle expiration"
    ],
    "correct": [
      0
    ],
    "explanation": "Intelligent-Tiering adapts tier placement to access patterns.",
    "topic": "S3 Intelligent-Tiering",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-3"
  },
  {
    "id": "ORIG-Cost-3-2",
    "domain": "Cost",
    "prompt": "Rarely accessed archives require millisecond retrieval without a restore job. Which option best meets this requirement?",
    "options": [
      "S3 Intelligent-Tiering",
      "S3 Glacier Instant Retrieval",
      "S3 Glacier Flexible Retrieval",
      "S3 lifecycle expiration"
    ],
    "correct": [
      1
    ],
    "explanation": "Glacier Instant Retrieval supports immediate reads.",
    "topic": "S3 Glacier Instant Retrieval",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-3"
  },
  {
    "id": "ORIG-Cost-3-3",
    "domain": "Cost",
    "prompt": "Archives can tolerate minutes to hours of restoration depending on retrieval option. Which option best meets this requirement?",
    "options": [
      "S3 Intelligent-Tiering",
      "S3 Glacier Instant Retrieval",
      "S3 Glacier Flexible Retrieval",
      "S3 lifecycle expiration"
    ],
    "correct": [
      2
    ],
    "explanation": "Glacier Flexible Retrieval supports restore-based access.",
    "topic": "S3 Glacier Flexible Retrieval",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-3"
  },
  {
    "id": "ORIG-Cost-3-4",
    "domain": "Cost",
    "prompt": "Temporary data must be removed automatically once retention ends. Which option best meets this requirement?",
    "options": [
      "S3 Intelligent-Tiering",
      "S3 Glacier Instant Retrieval",
      "S3 Glacier Flexible Retrieval",
      "S3 lifecycle expiration"
    ],
    "correct": [
      3
    ],
    "explanation": "Lifecycle expiration can delete eligible objects.",
    "topic": "S3 lifecycle expiration",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-3"
  },
  {
    "id": "ORIG-Cost-4-1",
    "domain": "Cost",
    "prompt": "Finance wants to analyze historical costs grouped by service and linked account. Which option best meets this requirement?",
    "options": [
      "AWS Cost Explorer",
      "AWS Budgets",
      "AWS Cost Anomaly Detection",
      "AWS Compute Optimizer"
    ],
    "correct": [
      0
    ],
    "explanation": "Cost Explorer supports filtering and grouping historical cost data.",
    "topic": "AWS Cost Explorer",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-4"
  },
  {
    "id": "ORIG-Cost-4-2",
    "domain": "Cost",
    "prompt": "A product owner wants an alert when spending approaches a configured monthly budget. Which option best meets this requirement?",
    "options": [
      "AWS Cost Explorer",
      "AWS Budgets",
      "AWS Cost Anomaly Detection",
      "AWS Compute Optimizer"
    ],
    "correct": [
      1
    ],
    "explanation": "Budgets supports threshold alerts.",
    "topic": "AWS Budgets",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-4"
  },
  {
    "id": "ORIG-Cost-4-3",
    "domain": "Cost",
    "prompt": "Operations wants notifications about unusual spend patterns without manually defining every expected amount. Which option best meets this requirement?",
    "options": [
      "AWS Cost Explorer",
      "AWS Budgets",
      "AWS Cost Anomaly Detection",
      "AWS Compute Optimizer"
    ],
    "correct": [
      2
    ],
    "explanation": "Cost Anomaly Detection identifies anomalous spending.",
    "topic": "AWS Cost Anomaly Detection",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-4"
  },
  {
    "id": "ORIG-Cost-4-4",
    "domain": "Cost",
    "prompt": "An engineer wants utilization-based recommendations for supported resource sizing. Which option best meets this requirement?",
    "options": [
      "AWS Cost Explorer",
      "AWS Budgets",
      "AWS Cost Anomaly Detection",
      "AWS Compute Optimizer"
    ],
    "correct": [
      3
    ],
    "explanation": "Compute Optimizer analyzes supported metrics and recommends changes.",
    "topic": "AWS Compute Optimizer",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-4"
  },
  {
    "id": "ORIG-Cost-5-1",
    "domain": "Cost",
    "prompt": "Private instances frequently access same-Region S3 and want to avoid NAT processing charges for that traffic. Which option best meets this requirement?",
    "options": [
      "S3 gateway endpoint",
      "NAT gateway per AZ",
      "CloudFront caching",
      "VPC endpoint service"
    ],
    "correct": [
      0
    ],
    "explanation": "An S3 gateway endpoint routes eligible S3 traffic without a NAT gateway.",
    "topic": "S3 gateway endpoint",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-5"
  },
  {
    "id": "ORIG-Cost-5-2",
    "domain": "Cost",
    "prompt": "A workload needs resilient internet egress and wants to avoid unnecessary cross-AZ traffic to a single NAT gateway. Which option best meets this requirement?",
    "options": [
      "S3 gateway endpoint",
      "NAT gateway per AZ",
      "CloudFront caching",
      "VPC endpoint service"
    ],
    "correct": [
      1
    ],
    "explanation": "Per-AZ NAT design improves AZ independence but adds hourly costs.",
    "topic": "NAT gateway per AZ",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-5"
  },
  {
    "id": "ORIG-Cost-5-3",
    "domain": "Cost",
    "prompt": "A static website wants to reduce repeat requests to an origin by serving cached content. Which option best meets this requirement?",
    "options": [
      "S3 gateway endpoint",
      "NAT gateway per AZ",
      "CloudFront caching",
      "VPC endpoint service"
    ],
    "correct": [
      2
    ],
    "explanation": "CloudFront can reduce origin load and associated costs.",
    "topic": "CloudFront caching",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-5"
  },
  {
    "id": "ORIG-Cost-5-4",
    "domain": "Cost",
    "prompt": "A provider wants private service access from consumer VPCs without public internet transit. Which option best meets this requirement?",
    "options": [
      "S3 gateway endpoint",
      "NAT gateway per AZ",
      "CloudFront caching",
      "VPC endpoint service"
    ],
    "correct": [
      3
    ],
    "explanation": "An endpoint service can expose a supported private service, with associated endpoint charges.",
    "topic": "VPC endpoint service",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-5"
  },
  {
    "id": "ORIG-Cost-6-1",
    "domain": "Cost",
    "prompt": "A new table has unpredictable demand and the team does not want to configure capacity units. Which option best meets this requirement?",
    "options": [
      "DynamoDB on-demand capacity",
      "DynamoDB provisioned capacity with auto scaling",
      "DynamoDB TTL",
      "DynamoDB projection"
    ],
    "correct": [
      0
    ],
    "explanation": "On-demand charges for requests and manages capacity.",
    "topic": "DynamoDB on-demand capacity",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-6"
  },
  {
    "id": "ORIG-Cost-6-2",
    "domain": "Cost",
    "prompt": "A table has relatively predictable traffic and wants configured capacity with automatic adjustment. Which option best meets this requirement?",
    "options": [
      "DynamoDB on-demand capacity",
      "DynamoDB provisioned capacity with auto scaling",
      "DynamoDB TTL",
      "DynamoDB projection"
    ],
    "correct": [
      1
    ],
    "explanation": "Provisioned capacity with auto scaling adjusts configured capacity to target utilization.",
    "topic": "DynamoDB provisioned capacity with auto scaling",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-6"
  },
  {
    "id": "ORIG-Cost-6-3",
    "domain": "Cost",
    "prompt": "Expired transient records should eventually be deleted automatically without a dedicated cleanup fleet. Which option best meets this requirement?",
    "options": [
      "DynamoDB on-demand capacity",
      "DynamoDB provisioned capacity with auto scaling",
      "DynamoDB TTL",
      "DynamoDB projection"
    ],
    "correct": [
      2
    ],
    "explanation": "TTL deletes eligible expired items asynchronously.",
    "topic": "DynamoDB TTL",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-6"
  },
  {
    "id": "ORIG-Cost-6-4",
    "domain": "Cost",
    "prompt": "A query needs only selected attributes from a GSI and should avoid projecting unnecessary fields into the index. Which option best meets this requirement?",
    "options": [
      "DynamoDB on-demand capacity",
      "DynamoDB provisioned capacity with auto scaling",
      "DynamoDB TTL",
      "DynamoDB projection"
    ],
    "correct": [
      3
    ],
    "explanation": "Index projection controls copied attributes and can reduce index storage/write costs.",
    "topic": "DynamoDB projection",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-6"
  },
  {
    "id": "ORIG-Cost-7-1",
    "domain": "Cost",
    "prompt": "A stable eligible relational database will run continuously and can commit to a term. Which option best meets this requirement?",
    "options": [
      "RDS Reserved DB Instances",
      "RDS stop/start",
      "Aurora Serverless v2",
      "RDS snapshot and delete"
    ],
    "correct": [
      0
    ],
    "explanation": "Reserved DB Instances can discount eligible database instance usage.",
    "topic": "RDS Reserved DB Instances",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-7"
  },
  {
    "id": "ORIG-Cost-7-2",
    "domain": "Cost",
    "prompt": "A test RDS database is unused over a short weekend and must retain its instance configuration. Which option best meets this requirement?",
    "options": [
      "RDS Reserved DB Instances",
      "RDS stop/start",
      "Aurora Serverless v2",
      "RDS snapshot and delete"
    ],
    "correct": [
      1
    ],
    "explanation": "Stopping supported RDS instances avoids compute charges temporarily; storage charges remain.",
    "topic": "RDS stop/start",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-7"
  },
  {
    "id": "ORIG-Cost-7-3",
    "domain": "Cost",
    "prompt": "An Aurora workload requires fine-grained capacity adjustments as demand varies. Which option best meets this requirement?",
    "options": [
      "RDS Reserved DB Instances",
      "RDS stop/start",
      "Aurora Serverless v2",
      "RDS snapshot and delete"
    ],
    "correct": [
      2
    ],
    "explanation": "Serverless v2 scales compute capacity within configured ranges.",
    "topic": "Aurora Serverless v2",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-7"
  },
  {
    "id": "ORIG-Cost-7-4",
    "domain": "Cost",
    "prompt": "An unused test database can be rebuilt later and no continuously running instance is needed. Which option best meets this requirement?",
    "options": [
      "RDS Reserved DB Instances",
      "RDS stop/start",
      "Aurora Serverless v2",
      "RDS snapshot and delete"
    ],
    "correct": [
      3
    ],
    "explanation": "A snapshot and deletion remove running compute while retaining a restore point.",
    "topic": "RDS snapshot and delete",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-7"
  },
  {
    "id": "ORIG-Cost-8-1",
    "domain": "Cost",
    "prompt": "Older objects should be moved into cheaper eligible classes automatically based on age. Which option best meets this requirement?",
    "options": [
      "S3 lifecycle transition",
      "S3 noncurrent version expiration",
      "S3 incomplete multipart abort",
      "S3 storage class analysis"
    ],
    "correct": [
      0
    ],
    "explanation": "Lifecycle transitions move eligible objects according to rules.",
    "topic": "S3 lifecycle transition",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-8"
  },
  {
    "id": "ORIG-Cost-8-2",
    "domain": "Cost",
    "prompt": "A versioned bucket has unnecessary older object versions accumulating. Which option best meets this requirement?",
    "options": [
      "S3 lifecycle transition",
      "S3 noncurrent version expiration",
      "S3 incomplete multipart abort",
      "S3 storage class analysis"
    ],
    "correct": [
      1
    ],
    "explanation": "Noncurrent-version expiration removes eligible older versions.",
    "topic": "S3 noncurrent version expiration",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-8"
  },
  {
    "id": "ORIG-Cost-8-3",
    "domain": "Cost",
    "prompt": "Failed uploads leave uploaded parts consuming storage; cleanup must be automated. Which option best meets this requirement?",
    "options": [
      "S3 lifecycle transition",
      "S3 noncurrent version expiration",
      "S3 incomplete multipart abort",
      "S3 storage class analysis"
    ],
    "correct": [
      2
    ],
    "explanation": "Lifecycle abort rules remove incomplete multipart upload parts.",
    "topic": "S3 incomplete multipart abort",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-8"
  },
  {
    "id": "ORIG-Cost-8-4",
    "domain": "Cost",
    "prompt": "A storage owner wants insight into access patterns to help evaluate storage-class transitions. Which option best meets this requirement?",
    "options": [
      "S3 lifecycle transition",
      "S3 noncurrent version expiration",
      "S3 incomplete multipart abort",
      "S3 storage class analysis"
    ],
    "correct": [
      3
    ],
    "explanation": "Storage class analysis provides supported access-pattern analysis.",
    "topic": "S3 storage class analysis",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-8"
  },
  {
    "id": "ORIG-Cost-9-1",
    "domain": "Cost",
    "prompt": "A general-purpose SSD workload needs modest capacity but configurable IOPS. Which option best meets this requirement?",
    "options": [
      "EBS gp3",
      "EBS st1",
      "EBS sc1",
      "EBS snapshot"
    ],
    "correct": [
      0
    ],
    "explanation": "gp3 allows separate performance provisioning.",
    "topic": "EBS gp3",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-9"
  },
  {
    "id": "ORIG-Cost-9-2",
    "domain": "Cost",
    "prompt": "A sequential throughput-oriented big-data workload needs inexpensive HDD block storage and is not a boot volume. Which option best meets this requirement?",
    "options": [
      "EBS gp3",
      "EBS st1",
      "EBS sc1",
      "EBS snapshot"
    ],
    "correct": [
      1
    ],
    "explanation": "st1 targets throughput-intensive workloads.",
    "topic": "EBS st1",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-9"
  },
  {
    "id": "ORIG-Cost-9-3",
    "domain": "Cost",
    "prompt": "A non-boot, infrequently accessed sequential HDD workload prioritizes storage price. Which option best meets this requirement?",
    "options": [
      "EBS gp3",
      "EBS st1",
      "EBS sc1",
      "EBS snapshot"
    ],
    "correct": [
      2
    ],
    "explanation": "sc1 targets cold HDD workloads.",
    "topic": "EBS sc1",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-9"
  },
  {
    "id": "ORIG-Cost-9-4",
    "domain": "Cost",
    "prompt": "A terminated workload needs recoverable block data without keeping the live volume attached. Which option best meets this requirement?",
    "options": [
      "EBS gp3",
      "EBS st1",
      "EBS sc1",
      "EBS snapshot"
    ],
    "correct": [
      3
    ],
    "explanation": "Snapshots retain a recoverable copy with snapshot storage charges.",
    "topic": "EBS snapshot",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-9"
  },
  {
    "id": "ORIG-Cost-10-1",
    "domain": "Cost",
    "prompt": "Before migration, planners need a modeled monthly cost estimate for selected services. Which option best meets this requirement?",
    "options": [
      "AWS Pricing Calculator",
      "Cost allocation tags",
      "AWS Cost and Usage Reports",
      "Consolidated billing"
    ],
    "correct": [
      0
    ],
    "explanation": "Pricing Calculator estimates planned AWS costs.",
    "topic": "AWS Pricing Calculator",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-10"
  },
  {
    "id": "ORIG-Cost-10-2",
    "domain": "Cost",
    "prompt": "Finance needs to attribute supported resource costs to product teams using metadata. Which option best meets this requirement?",
    "options": [
      "AWS Pricing Calculator",
      "Cost allocation tags",
      "AWS Cost and Usage Reports",
      "Consolidated billing"
    ],
    "correct": [
      1
    ],
    "explanation": "Activated cost allocation tags support cost attribution.",
    "topic": "Cost allocation tags",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-10"
  },
  {
    "id": "ORIG-Cost-10-3",
    "domain": "Cost",
    "prompt": "Analysts need detailed billing line items for their own data pipeline. Which option best meets this requirement?",
    "options": [
      "AWS Pricing Calculator",
      "Cost allocation tags",
      "AWS Cost and Usage Reports",
      "Consolidated billing"
    ],
    "correct": [
      2
    ],
    "explanation": "Cost and Usage Reports or supported data exports provide detailed billing records.",
    "topic": "AWS Cost and Usage Reports",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-10"
  },
  {
    "id": "ORIG-Cost-10-4",
    "domain": "Cost",
    "prompt": "A business wants a combined bill for member accounts in an organization. Which option best meets this requirement?",
    "options": [
      "AWS Pricing Calculator",
      "Cost allocation tags",
      "AWS Cost and Usage Reports",
      "Consolidated billing"
    ],
    "correct": [
      3
    ],
    "explanation": "Consolidated billing aggregates eligible charges.",
    "topic": "Consolidated billing",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-10"
  },
  {
    "id": "ORIG-Cost-11-1",
    "domain": "Cost",
    "prompt": "Analysts scan wide text files but use only two columns; they want to reduce bytes read. Which option best meets this requirement?",
    "options": [
      "Athena compression and columnar layout",
      "Athena partitioning",
      "Athena workgroup data limits",
      "Redshift pause and resume"
    ],
    "correct": [
      0
    ],
    "explanation": "Compressed columnar formats reduce scanned data for suitable queries.",
    "topic": "Athena compression and columnar layout",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-11"
  },
  {
    "id": "ORIG-Cost-11-2",
    "domain": "Cost",
    "prompt": "Most SQL queries filter by event date and should avoid scanning unrelated directories. Which option best meets this requirement?",
    "options": [
      "Athena compression and columnar layout",
      "Athena partitioning",
      "Athena workgroup data limits",
      "Redshift pause and resume"
    ],
    "correct": [
      1
    ],
    "explanation": "Partitioning supports pruning by partition keys.",
    "topic": "Athena partitioning",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-11"
  },
  {
    "id": "ORIG-Cost-11-3",
    "domain": "Cost",
    "prompt": "A shared query environment needs configured limits on bytes scanned per query. Which option best meets this requirement?",
    "options": [
      "Athena compression and columnar layout",
      "Athena partitioning",
      "Athena workgroup data limits",
      "Redshift pause and resume"
    ],
    "correct": [
      2
    ],
    "explanation": "Athena workgroups support per-query data usage controls.",
    "topic": "Athena workgroup data limits",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-11"
  },
  {
    "id": "ORIG-Cost-11-4",
    "domain": "Cost",
    "prompt": "An eligible provisioned warehouse is unused overnight and can tolerate restart before business hours. Which option best meets this requirement?",
    "options": [
      "Athena compression and columnar layout",
      "Athena partitioning",
      "Athena workgroup data limits",
      "Redshift pause and resume"
    ],
    "correct": [
      3
    ],
    "explanation": "Pause and resume can reduce eligible compute charges while paused.",
    "topic": "Redshift pause and resume",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-11"
  },
  {
    "id": "ORIG-Cost-12-1",
    "domain": "Cost",
    "prompt": "A CPU-bound function should be benchmarked at several memory levels to optimize billed duration. Which option best meets this requirement?",
    "options": [
      "Lambda memory tuning",
      "Lambda provisioned concurrency",
      "Lambda asynchronous buffering",
      "Lambda architecture arm64"
    ],
    "correct": [
      0
    ],
    "explanation": "Memory changes CPU allocation; benchmark cost and latency together.",
    "topic": "Lambda memory tuning",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-12"
  },
  {
    "id": "ORIG-Cost-12-2",
    "domain": "Cost",
    "prompt": "A low-latency function wants preinitialized capacity but must account for additional charges. Which option best meets this requirement?",
    "options": [
      "Lambda memory tuning",
      "Lambda provisioned concurrency",
      "Lambda asynchronous buffering",
      "Lambda architecture arm64"
    ],
    "correct": [
      1
    ],
    "explanation": "Provisioned concurrency reduces initialization delay and incurs charges.",
    "topic": "Lambda provisioned concurrency",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-12"
  },
  {
    "id": "ORIG-Cost-12-3",
    "domain": "Cost",
    "prompt": "A bursty workload should queue work so downstream systems are not overloaded by immediate calls. Which option best meets this requirement?",
    "options": [
      "Lambda memory tuning",
      "Lambda provisioned concurrency",
      "Lambda asynchronous buffering",
      "Lambda architecture arm64"
    ],
    "correct": [
      2
    ],
    "explanation": "Buffered asynchronous processing decouples bursts from processing.",
    "topic": "Lambda asynchronous buffering",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-12"
  },
  {
    "id": "ORIG-Cost-12-4",
    "domain": "Cost",
    "prompt": "A compatible function may reduce compute costs by using Graviton architecture. Which option best meets this requirement?",
    "options": [
      "Lambda memory tuning",
      "Lambda provisioned concurrency",
      "Lambda asynchronous buffering",
      "Lambda architecture arm64"
    ],
    "correct": [
      3
    ],
    "explanation": "arm64 can offer price-performance benefits when dependencies are compatible.",
    "topic": "Lambda architecture arm64",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-12"
  },
  {
    "id": "ORIG-Cost-13-1",
    "domain": "Cost",
    "prompt": "An ECS task can be interrupted and restarted and seeks discounted spare Fargate capacity. Which option best meets this requirement?",
    "options": [
      "Fargate Spot",
      "Fargate standard",
      "EC2 Savings Plans",
      "EC2 capacity reservation"
    ],
    "correct": [
      0
    ],
    "explanation": "Fargate Spot suits interruption-tolerant workloads.",
    "topic": "Fargate Spot",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-13"
  },
  {
    "id": "ORIG-Cost-13-2",
    "domain": "Cost",
    "prompt": "A long-running container needs standard serverless compute without Spot interruptions. Which option best meets this requirement?",
    "options": [
      "Fargate Spot",
      "Fargate standard",
      "EC2 Savings Plans",
      "EC2 capacity reservation"
    ],
    "correct": [
      1
    ],
    "explanation": "Standard Fargate avoids Spot-specific interruptions.",
    "topic": "Fargate standard",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-13"
  },
  {
    "id": "ORIG-Cost-13-3",
    "domain": "Cost",
    "prompt": "A predictable EC2 fleet can commit to spend within a Region and instance family. Which option best meets this requirement?",
    "options": [
      "Fargate Spot",
      "Fargate standard",
      "EC2 Savings Plans",
      "EC2 capacity reservation"
    ],
    "correct": [
      2
    ],
    "explanation": "EC2 Instance Savings Plans discount eligible usage within the family and Region.",
    "topic": "EC2 Savings Plans",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-13"
  },
  {
    "id": "ORIG-Cost-13-4",
    "domain": "Cost",
    "prompt": "An upcoming event needs available EC2 capacity in a specific AZ, regardless of discounts. Which option best meets this requirement?",
    "options": [
      "Fargate Spot",
      "Fargate standard",
      "EC2 Savings Plans",
      "EC2 capacity reservation"
    ],
    "correct": [
      3
    ],
    "explanation": "Capacity Reservations reserve matching capacity and may incur charges when unused.",
    "topic": "EC2 capacity reservation",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-13"
  },
  {
    "id": "ORIG-Cost-14-1",
    "domain": "Cost",
    "prompt": "Files become inactive after a known period and should transition to lower-priced eligible storage classes. Which option best meets this requirement?",
    "options": [
      "EFS lifecycle management",
      "EFS One Zone",
      "EFS throughput mode selection",
      "EFS elastic throughput"
    ],
    "correct": [
      0
    ],
    "explanation": "Lifecycle management moves eligible files between EFS storage classes.",
    "topic": "EFS lifecycle management",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-14"
  },
  {
    "id": "ORIG-Cost-14-2",
    "domain": "Cost",
    "prompt": "A disposable development file system does not need multi-AZ durability. Which option best meets this requirement?",
    "options": [
      "EFS lifecycle management",
      "EFS One Zone",
      "EFS throughput mode selection",
      "EFS elastic throughput"
    ],
    "correct": [
      1
    ],
    "explanation": "One Zone uses one AZ and has a different availability profile.",
    "topic": "EFS One Zone",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-14"
  },
  {
    "id": "ORIG-Cost-14-3",
    "domain": "Cost",
    "prompt": "A team wants to compare burst, provisioned and elastic modes based on file-system traffic. Which option best meets this requirement?",
    "options": [
      "EFS lifecycle management",
      "EFS One Zone",
      "EFS throughput mode selection",
      "EFS elastic throughput"
    ],
    "correct": [
      2
    ],
    "explanation": "Throughput mode selection should reflect workload patterns and pricing.",
    "topic": "EFS throughput mode selection",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-14"
  },
  {
    "id": "ORIG-Cost-14-4",
    "domain": "Cost",
    "prompt": "A file system has variable throughput demands and should automatically scale throughput without manual provisioning. Which option best meets this requirement?",
    "options": [
      "EFS lifecycle management",
      "EFS One Zone",
      "EFS throughput mode selection",
      "EFS elastic throughput"
    ],
    "correct": [
      3
    ],
    "explanation": "Elastic throughput automatically adapts throughput and is billed by usage.",
    "topic": "EFS elastic throughput",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-14"
  },
  {
    "id": "ORIG-Cost-15-1",
    "domain": "Cost",
    "prompt": "A server fleet runs far below CPU and memory requirements and should use appropriately sized instances. Which option best meets this requirement?",
    "options": [
      "Rightsizing",
      "Resource scheduling",
      "Storage cleanup",
      "Commitment utilization analysis"
    ],
    "correct": [
      0
    ],
    "explanation": "Rightsizing matches resource capacity to observed demand.",
    "topic": "Rightsizing",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-15"
  },
  {
    "id": "ORIG-Cost-15-2",
    "domain": "Cost",
    "prompt": "Developer environments are unused at night and should stop automatically where supported. Which option best meets this requirement?",
    "options": [
      "Rightsizing",
      "Resource scheduling",
      "Storage cleanup",
      "Commitment utilization analysis"
    ],
    "correct": [
      1
    ],
    "explanation": "Scheduling removes eligible idle compute charges.",
    "topic": "Resource scheduling",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-15"
  },
  {
    "id": "ORIG-Cost-15-3",
    "domain": "Cost",
    "prompt": "A cloud account accumulates unattached volumes and obsolete snapshots that are no longer required. Which option best meets this requirement?",
    "options": [
      "Rightsizing",
      "Resource scheduling",
      "Storage cleanup",
      "Commitment utilization analysis"
    ],
    "correct": [
      2
    ],
    "explanation": "Reviewing retention and deleting unneeded storage can remove recurring charges.",
    "topic": "Storage cleanup",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-15"
  },
  {
    "id": "ORIG-Cost-15-4",
    "domain": "Cost",
    "prompt": "Finance wants to discover whether existing discount commitments are underused before buying more. Which option best meets this requirement?",
    "options": [
      "Rightsizing",
      "Resource scheduling",
      "Storage cleanup",
      "Commitment utilization analysis"
    ],
    "correct": [
      3
    ],
    "explanation": "Utilization analysis identifies unused committed spend.",
    "topic": "Commitment utilization analysis",
    "source": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html",
    "family": "Cost-15"
  }
];
