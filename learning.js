window.STUDIO_LEARNING = {
  "plan": [
    [
      "Week 1 · Identity, security and networking",
      [
        [
          "IAM fundamentals",
          "Understand principals, policies, roles, temporary credentials, permission boundaries and explicit denies. Trace one identity policy and one resource policy.",
          "01-security"
        ],
        [
          "Encryption and secrets",
          "Compare SSE-S3, SSE-KMS, KMS key policies, Secrets Manager rotation, Parameter Store and TLS termination.",
          "01-security"
        ],
        [
          "VPC building blocks",
          "Draw two AZs, public/private subnets, internet gateway, route tables and NAT. Trace outbound and inbound packets.",
          "04-networking"
        ],
        [
          "Private connectivity",
          "Compare gateway endpoints, PrivateLink, peering, Transit Gateway, VPN and Direct Connect. Identify when transit is unsupported.",
          "04-networking"
        ],
        [
          "Protection and audit",
          "Distinguish WAF, Shield, Network Firewall, GuardDuty, Inspector, Macie, Config and CloudTrail.",
          "01-security"
        ],
        [
          "Applied design",
          "Design a private three-tier application. Write the security group rules, key access policy and audit plan before deploying anything.",
          "04-networking"
        ],
        [
          "Review and recall",
          "Explain each security decision without notes, then revisit uncertain concepts. Use a short self-check and document gaps.",
          "01-security"
        ]
      ]
    ],
    [
      "Week 2 · Compute, resilience and integration",
      [
        [
          "EC2 and scaling",
          "Compare instance families, launch templates, Auto Scaling, load balancers, lifecycle hooks and health checks.",
          "03-compute"
        ],
        [
          "Containers and serverless",
          "Compare ECS, EKS, Fargate and Lambda; reason about execution limits, concurrency, state and operational overhead.",
          "03-compute"
        ],
        [
          "Queues and fan-out",
          "Compare SQS standard/FIFO, SNS, EventBridge and stream retention. Design retries, DLQs and idempotency.",
          "06-integration"
        ],
        [
          "Workflow orchestration",
          "Compare Step Functions Standard and Express, schedules, timeouts, retries and callback patterns.",
          "06-integration"
        ],
        [
          "Database and application availability",
          "Distinguish AZ failure from Region failure, backups from replicas and read scaling from failover.",
          "08-resilience"
        ],
        [
          "Disaster recovery design",
          "Define RPO/RTO; compare backup/restore, pilot light, warm standby and active-active. Outline a restore test.",
          "08-resilience"
        ],
        [
          "Review and practice",
          "Take a timed mock or work through a design case. Record why each wrong answer fails its stated requirement.",
          "08-resilience"
        ]
      ]
    ],
    [
      "Week 3 · Storage, databases and performance",
      [
        [
          "Object storage",
          "Learn S3 storage classes, lifecycle, versioning, replication, Object Lock and transfer options.",
          "02-storage"
        ],
        [
          "Block and file storage",
          "Compare EBS, instance store, EFS and FSx. Choose based on access protocol, AZ scope and throughput.",
          "02-storage"
        ],
        [
          "Relational data",
          "Compare RDS, Aurora, Multi-AZ, read replicas, backups, RDS Proxy and connection pooling.",
          "05-databases"
        ],
        [
          "NoSQL and caching",
          "Model DynamoDB keys and indexes; compare DAX, ElastiCache, DynamoDB capacity modes and TTL.",
          "05-databases"
        ],
        [
          "Edge delivery",
          "Compare CloudFront cache behavior, private origins, Global Accelerator, ALB/NLB and Route 53 policies.",
          "04-networking"
        ],
        [
          "Analytics pipeline",
          "Design ingestion, S3 raw/curated zones, Glue transformations, Athena partition pruning and Redshift analytics.",
          "07-analytics"
        ],
        [
          "Review and practice",
          "Explain storage and database selections for three different workloads; take another randomized mock.",
          "07-analytics"
        ]
      ]
    ],
    [
      "Week 4 · Cost, migration, operations and final review",
      [
        [
          "Cost models",
          "Compare On-Demand, Spot, Savings Plans, reserved discounts, capacity reservations and commitment utilization.",
          "09-cost"
        ],
        [
          "Storage and transfer costs",
          "Evaluate retrieval charges, minimum durations, lifecycle policies, NAT and inter-AZ data transfer.",
          "09-cost"
        ],
        [
          "Migration choices",
          "Compare DMS, DataSync, Transfer Family, Storage Gateway and Application Migration Service; plan validation and rollback.",
          "10-migration"
        ],
        [
          "Monitoring and automation",
          "Compare CloudWatch metrics/logs, CloudTrail audit, Config, Systems Manager and CloudFormation change sets.",
          "11-operations"
        ],
        [
          "AI service awareness",
          "Review the AI/ML service notes and check the official guide for currently in-scope services; avoid overstudying unrelated tools.",
          "12-ai"
        ],
        [
          "Full timed practice",
          "Complete a 65-question practice exam, then review every incorrect or incomplete response and its explanation.",
          "09-cost"
        ],
        [
          "Final readiness review",
          "Revisit the lowest-scoring domains, redraw architectures and use official AWS preparation resources. No raw practice score guarantees a pass.",
          "11-operations"
        ]
      ]
    ]
  ],
  "patterns": [
    [
      "Multi-AZ application",
      [
        "Clients",
        "CloudFront + WAF",
        "Public ALB",
        "Private app tier (AZ A/B)",
        "Managed database + standby/reader"
      ],
      "Trace TLS, target health, database connections and recovery after one AZ fails. A failover standby is not automatically a read replica."
    ],
    [
      "Asynchronous processing",
      [
        "API Gateway",
        "SQS queue",
        "Lambda workers",
        "DynamoDB"
      ],
      "Keep request IDs stable, use conditional writes and configure retry limits. A dead-letter queue isolates repeated failures; avoid treating a queue as an exactly-once transaction."
    ],
    [
      "Data lake",
      [
        "Batch + streaming sources",
        "S3 raw",
        "Glue ETL",
        "S3 curated Parquet",
        "Athena / QuickSight"
      ],
      "Choose file formats and partitioning based on query patterns; protect access with IAM, KMS and Lake Formation where appropriate."
    ],
    [
      "Private static website",
      [
        "Browser",
        "Route 53 DNS resolution",
        "CloudFront HTTPS",
        "Private S3 origin (OAC)"
      ],
      "Route 53 resolves DNS, CloudFront serves the HTTP requests. Block public S3 access, configure OAC, cache controls and invalidation."
    ],
    [
      "Regional recovery",
      [
        "Primary Region",
        "Replication / backups",
        "Recovery Region",
        "Validate data readiness",
        "Switch routing"
      ],
      "Document RPO, RTO, failover and failback. Test restore and application dependencies before relying on a recovery plan."
    ]
  ],
  "roadmap": "<p>Based on the publicly available SAA-C03 guide, not on recalled exam items. The weights describe scored exam domains, not individual service frequency.</p>\n<h2>Week 1 — Security and network foundations</h2>\n<ul><li>IAM roles, policies, temporary credentials, federation, Organizations and least privilege</li><li>KMS, secrets, TLS, certificate management, data protection</li><li>VPC, routing, subnets, endpoints, security groups, ACLs and hybrid connectivity</li><li>WAF, Shield, inspection, threat detection and audit</li></ul>\n<h2>Week 2 — Resilience and compute</h2>\n<ul><li>EC2, load balancing, Auto Scaling and deployment patterns</li><li>Containers, Lambda and managed compute</li><li>Queues, pub/sub, orchestration, retries and idempotency</li><li>Multi-AZ, backups, disaster recovery, RPO/RTO and restore testing</li></ul>\n<h2>Week 3 — Performance and data</h2>\n<ul><li>Object, block, shared-file and hybrid storage</li><li>Relational and NoSQL database design, caching, replicas and connection pooling</li><li>CDN, global routing and network performance</li><li>Batch/stream ingestion, ETL, analytics and data lake governance</li></ul>\n<h2>Week 4 — Cost and review</h2>\n<ul><li>Compute pricing models, rightsizing, scheduling and scaling</li><li>Storage tiers, lifecycle, network transfer and managed database costs</li><li>Migration, monitoring, resource governance and Well-Architected tradeoffs</li><li>Complete selected labs, record results and cleanup</li><li>Review official exam guide task statements and take authorized practice assessments</li><li>Revisit weak concepts and explain architectures independently</li></ul>\n<h2>Coverage status</h2>\n<p>All four official domains have starter notes. This checklist is not a certification completion claim or a guarantee of exhaustive coverage. Consult the <a href=\"https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03.html\" target=\"_blank\" rel=\"noopener noreferrer\">official guide</a> for current task statements and in-scope services. Extend notes as gaps are discovered.</p>\n<h2>Learning journal</h2>\n<div class=\"table-wrap\"><table><thead><tr><th>Date</th><th>Topic</th><th>Resource actually used</th><th>Takeaway</th><th>Lab evidence</th></tr></thead><tbody><tr><td></td><td></td><td></td><td></td><td></td></tr></tbody></table></div>\n<p>Record only resources actually used and labs actually completed.</p>",
  "architecture": "<h2>1. Multi-AZ application</h2>\n<pre class=\"architecture-code\">flowchart LR\nU[Clients] --&gt; CF[CloudFront and WAF]\nCF --&gt; ALB[Public ALB across AZs]\nALB --&gt; A[Private app AZ A]\nALB --&gt; B[Private app AZ B]\nA --&gt; DB[(Managed relational database)]\nB --&gt; DB\nDB -. replication .-&gt; ST[(Standby or reader)]</pre>\n<p>Use separate security groups, TLS, least-privilege roles and database failover. Verify origin restrictions and health checks. Select a standby or readable replica according to the database deployment type.</p>\n<h2>2. Asynchronous processing</h2>\n<pre class=\"architecture-code\">flowchart LR\nAPI[API Gateway] --&gt; Q[SQS]\nQ --&gt; L[Lambda workers]\nL --&gt; D[(DynamoDB)]\nQ -. failed deliveries .-&gt; DLQ[Dead-letter queue]</pre>\n<p>Use stable request IDs, conditional writes, bounded concurrency and alarms.</p>\n<h2>3. Data lake</h2>\n<pre class=\"architecture-code\">flowchart LR\nS[Batch and stream sources] --&gt; R[S3 raw]\nR --&gt; G[Glue ETL]\nG --&gt; C[S3 curated Parquet]\nC --&gt; A[Athena]\nA --&gt; BI[QuickSight]\nK[IAM KMS Lake Formation] -. controls .-&gt; C</pre>\n<p>Use schema contracts, partitioning, data quality checks and restricted access.</p>\n<h2>4. Private static website</h2>\n<pre class=\"architecture-code\">flowchart LR\nU[Browser] --&gt; DNS[Route 53]\nDNS --&gt; CF[CloudFront HTTPS]\nCF --&gt;|OAC signed requests| S[(Private S3 origin)]</pre>\n<p>DNS resolves the distribution; it is not a proxy for HTTP requests. Block public S3 access and configure cache policies and deployment invalidation.</p>\n<h2>5. Regional recovery</h2>\n<p>Primary application and database replicate or back up to a second Region. Maintain infrastructure templates, test restoration and route traffic after data readiness is confirmed. Document RPO, RTO and failback.</p>",
  "labs": "<p>Use a personal sandbox account and synthetic data. Review pricing, permissions and Region availability first; budgets are alerts, not hard spending limits. Do not use work credentials or production datasets. Record screenshots only after removing account IDs and sensitive values.</p>\n<div class=\"table-wrap\"><table><thead><tr><th>Lab</th><th>Build</th><th>Validate</th><th>Cleanup</th></tr></thead><tbody><tr><td>Private S3</td><td>Block public access, versioning, IAM role</td><td>Authorized access succeeds; public access denied; recover test object</td><td>Delete versions and bucket</td></tr><tr><td>VPC design</td><td>Draw public/private subnets, route tables, endpoints</td><td>Trace inbound, outbound and return flows</td><td>Delete billable endpoints/NAT if deployed</td></tr><tr><td>Serverless queue</td><td>SQS + Lambda + DynamoDB</td><td>Retry a synthetic failure, confirm idempotency and DLQ behavior</td><td>Delete mapping, queue, function, table, logs</td></tr><tr><td>Analytics</td><td>S3 synthetic CSV + Glue/Athena</td><td>Convert to Parquet; compare scanned bytes and results</td><td>Delete jobs, catalogs as appropriate, query results and buckets</td></tr><tr><td>Monitoring</td><td>CloudWatch alarm + SNS</td><td>Generate a test metric and confirm notification</td><td>Delete alarms, topics and logs</td></tr><tr><td>Recovery</td><td>Snapshot or backup a small test resource</td><td>Restore to a new resource and measure recovery</td><td>Delete restored resources and permitted backups</td></tr><tr><td>CDN</td><td>Private S3 + CloudFront OAC</td><td>Direct S3 access denied; HTTPS works</td><td>Disable/delete distribution, remove bucket</td></tr></tbody></table></div>\n<p>For each lab record: objective, architecture, configuration, validation evidence, limitations, actual cost and cleanup. No lab is marked completed by this guide.</p>",
  "revision": "<div class=\"table-wrap\"><table><thead><tr><th>Requirement</th><th>Consider</th><th>Distinction</th></tr></thead><tbody><tr><td>Private S3/DynamoDB access from VPC</td><td>Gateway endpoint</td><td>Avoid NAT for supported traffic</td></tr><tr><td>Expose one private service across VPCs</td><td>PrivateLink</td><td>Service-level access rather than network-wide peering</td></tr><tr><td>HTTP content at global edges</td><td>CloudFront</td><td>Caching; HTTP-based delivery</td></tr><tr><td>Global TCP/UDP with static addresses</td><td>Global Accelerator</td><td>Network acceleration, not content cache</td></tr><tr><td>Shared Linux files</td><td>EFS</td><td>NFS rather than block or object</td></tr><tr><td>Shared Windows files</td><td>FSx Windows</td><td>SMB and AD</td></tr><tr><td>Parallel HPC storage</td><td>FSx Lustre</td><td>High-throughput file access</td></tr><tr><td>Unknown object access pattern</td><td>S3 Intelligent-Tiering</td><td>Account for monitoring and optional archive tiers</td></tr><tr><td>Immutable retained object versions</td><td>S3 Object Lock</td><td>Compliance mode versus governance</td></tr><tr><td>Read-heavy relational workload</td><td>Read replicas</td><td>Offload reads; replication lag</td></tr><tr><td>Relational failover</td><td>Multi-AZ</td><td>Availability, not always read scaling</td></tr><tr><td>Too many database connections</td><td>RDS Proxy</td><td>Pool connections; not a query cache</td></tr><tr><td>Shared sessions</td><td>ElastiCache</td><td>External state</td></tr><tr><td>Durable job buffer</td><td>SQS</td><td>Consumers pull independently</td></tr><tr><td>Independent event subscribers</td><td>SNS + SQS</td><td>Fan-out and separate buffers</td></tr><tr><td>Replayable stream</td><td>Kinesis or MSK</td><td>Retention and consumer offsets</td></tr><tr><td>SQL over S3</td><td>Athena</td><td>Pay for scanned data or configured capacity</td></tr><tr><td>Managed ETL</td><td>Glue</td><td>Catalog, transformations and supported bookmarks</td></tr><tr><td>API audit</td><td>CloudTrail</td><td>Who called what</td></tr><tr><td>Resource configuration history</td><td>Config</td><td>State and compliance evaluation</td></tr><tr><td>Runtime metrics and alarms</td><td>CloudWatch</td><td>Performance/operational observability</td></tr><tr><td>Rotate database credentials</td><td>Secrets Manager</td><td>Supported automatic rotation</td></tr><tr><td>Application-layer filtering</td><td>WAF</td><td>HTTP rules; Shield handles DDoS protection</td></tr><tr><td>Predictable compute baseline</td><td>Savings Plans / RIs</td><td>Commitment versus flexibility</td></tr><tr><td>Interruptible batch capacity</td><td>Spot</td><td>Design for interruption</td></tr></tbody></table></div>\n<h2>Self-check prompts (original)</h2>\n<p>Explain a design decision aloud, including an alternative and why it loses under your assumptions:</p>\n<ol><li>Compare an S3 gateway endpoint with an interface endpoint for a private workload.</li><li>Explain how to protect a versioned document from permanent deletion and how to recover it.</li><li>Design a queue consumer that stays correct when a message is delivered twice.</li><li>Compare a standby database with a read replica and a connection proxy.</li><li>Compare a scheduled scaling policy with target tracking.</li><li>Design a private CDN origin without exposing the bucket.</li><li>Contrast preventive access policies with detective configuration checks.</li><li>Explain the cost and recovery tradeoffs of warm standby versus backup and restore.</li><li>Explain how columnar files and partition pruning affect analytics cost.</li><li>Explain how to migrate a database while minimizing downtime and verifying correctness.</li></ol>\n<p>Use official sample assessments and authorized learning resources for additional practice.</p>",
  "resources": [
    [
      "Official SAA-C03 exam guide",
      "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03.html",
      "Exam domains, task statements and scope"
    ],
    [
      "In-scope services",
      "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/saa-03-in-scope-services.html",
      "Check current exam service coverage"
    ],
    [
      "AWS certification preparation",
      "https://aws.amazon.com/certification/certification-prep/",
      "Official preparation and practice resources"
    ],
    [
      "AWS Skill Builder",
      "https://skillbuilder.aws/",
      "Structured AWS learning"
    ],
    [
      "AWS Well-Architected Framework",
      "https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html",
      "Architecture trade-offs and design principles"
    ],
    [
      "AWS Architecture Center",
      "https://aws.amazon.com/architecture/",
      "Reference architectures and patterns"
    ],
    [
      "AWS YouTube",
      "https://www.youtube.com/@amazonwebservices",
      "Official educational videos"
    ],
    [
      "AWS Events YouTube",
      "https://www.youtube.com/@AWSEventsChannel",
      "Technical sessions and architecture talks"
    ],
    [
      "Original study roadmap repository",
      "https://github.com/saisrivatsat/AWS-Certified-Solutions-Architect-Associate-SAA-C03-Roadmap",
      "Source for the imported notes, checklist, labs and references"
    ]
  ]
};
