// @ts-nocheck
// Learning section registry.
// Two kinds of page live under public/learning, both static HTML embedded on /admin/learning/[slug]:
//   courses: interview prep built on engine.js (quiz game, flashcards, deep dives, scenario drills, glossary)
//   tracks:  certification prep built on track.js (study path, spaced review, mock exam, guide), with progress
//            saved per user through /api/learning/progress so a track resumes on any device.
// Add one by writing its HTML (see scripts/validate-course.mjs or scripts/validate-track.mjs) and appending an
// entry here. Visible to every signed-in role.

export const PLATFORMS = ['Microsoft Fabric', 'Databricks', 'Snowflake', 'AWS']

export const COURSES = [
  {
    slug: 'fabric-architect-prep',
    kind: 'course',
    title: 'Microsoft Fabric architect prep',
    topic: 'Microsoft Fabric',
    summary:
      'Play, drill and study for a Microsoft Fabric architecture interview: OneLake, shortcuts and mirroring, incremental loads, Direct Lake, capacity and throttling, security, networking and Spark.',
    sections: ['Capacity Climb quiz', 'Flashcards', 'Deep dives', 'Scenario drills', 'Glossary'],
    src: '/learning/fabric-architect-prep.html',
    addedOn: '2026-12-29',
    note: 'Fabric changes often. Confirm limits and preview status on Microsoft Learn before quoting them.',
  },
  {
    slug: 'fabric-data-engineer',
    kind: 'course',
    title: 'Microsoft Fabric data engineer prep',
    topic: 'Microsoft Fabric',
    summary:
      'The hands-on side of Fabric: pipelines and Copy jobs, notebooks and Delta, Key Vault and secrets, Variable library and deployment pipelines, Real-Time Intelligence, orchestration, monitoring and performance.',
    sections: ['Capacity Climb quiz', 'Flashcards', 'Deep dives', 'Scenario drills', 'Glossary'],
    src: '/learning/fabric-data-engineer.html',
    addedOn: '2026-12-30',
    note: 'Fabric changes often. Confirm limits and preview status on Microsoft Learn before quoting them.',
  },
  {
    slug: 'databricks',
    kind: 'course',
    title: 'Databricks prep',
    topic: 'Databricks',
    summary:
      'Delta Lake and the lakehouse, Unity Catalog, compute and cost, Lakeflow pipelines and Auto Loader, workflows, Spark performance, Databricks SQL, governance and DevOps with Asset Bundles.',
    sections: ['Cluster Climb quiz', 'Flashcards', 'Deep dives', 'Scenario drills', 'Glossary'],
    src: '/learning/databricks.html',
    addedOn: '2026-12-30',
    note: 'Databricks ships changes monthly. Confirm defaults and limits in the Databricks docs before quoting them.',
  },
  {
    slug: 'snowflake-dbt',
    kind: 'course',
    title: 'Snowflake + dbt prep',
    topic: 'Snowflake',
    summary:
      'Snowflake architecture, virtual warehouses and credits, micro-partitions and clustering, Time Travel and cloning, loading with Snowpipe, streams and tasks, security and sharing, plus dbt models, tests, incremental models, snapshots and CI.',
    sections: ['Warehouse Climb quiz', 'Flashcards', 'Deep dives', 'Scenario drills', 'Glossary'],
    src: '/learning/snowflake-dbt.html',
    addedOn: '2026-12-30',
    note: 'Snowflake and dbt both move fast. Confirm limits, pricing and new features in their docs before quoting them.',
  },
  {
    slug: 'aws-data',
    kind: 'course',
    title: 'AWS data engineering prep',
    topic: 'AWS',
    summary:
      'S3 and storage classes, Glue, Athena, Redshift, Kinesis and MSK, Lambda and Step Functions, EMR, IAM and Lake Formation, DynamoDB and RDS, networking for data, cost and operations.',
    sections: ['Instance Climb quiz', 'Flashcards', 'Deep dives', 'Scenario drills', 'Glossary'],
    src: '/learning/aws-data.html',
    addedOn: '2026-12-30',
    note: 'AWS limits and prices change by region and over time. Confirm them in the AWS docs before quoting them.',
  },
]

const TRACK_SECTIONS = ['Study path', 'Spaced review', 'Practice exams', 'Exam guide', 'Glossary']
const TRACK_NOTE = 'Exam outlines, prices and policies change. Confirm them on the official exam page before you book.'

export const TRACKS = [
  {
    slug: 'dp-700',
    kind: 'track',
    title: 'DP-700: Fabric Data Engineer Associate',
    topic: 'Microsoft Fabric',
    vendor: 'Microsoft',
    level: 'Associate',
    summary: 'Microsoft Certified: Fabric Data Engineer Associate. Implement and manage an analytics solution, ingest and transform data, monitor and optimize.',
  },
  {
    slug: 'dp-600',
    kind: 'track',
    title: 'DP-600: Fabric Analytics Engineer Associate',
    topic: 'Microsoft Fabric',
    vendor: 'Microsoft',
    level: 'Associate',
    summary: 'Microsoft Certified: Fabric Analytics Engineer Associate. Semantic models, Direct Lake, DAX, security, deployment and exploring data.',
  },
  {
    slug: 'databricks-de-associate',
    kind: 'track',
    title: 'Databricks Data Engineer Associate',
    topic: 'Databricks',
    vendor: 'Databricks',
    level: 'Associate',
    summary: 'The entry certification: lakehouse and Delta, Unity Catalog, Spark SQL and notebooks, Lakeflow pipelines and jobs, Databricks SQL and governance.',
  },
  {
    slug: 'databricks-de-professional',
    kind: 'track',
    title: 'Databricks Data Engineer Professional',
    topic: 'Databricks',
    vendor: 'Databricks',
    level: 'Professional',
    summary: 'The advanced certification: Structured Streaming, Delta internals, CDC and modeling, performance, governance, monitoring, testing and deployment.',
  },
  {
    slug: 'snowpro-core',
    kind: 'track',
    title: 'SnowPro Core (COF-C03)',
    topic: 'Snowflake',
    vendor: 'Snowflake',
    level: 'Core',
    summary: 'The foundation every SnowPro Advanced exam requires: architecture, access and security, performance, loading and unloading, transformations, protection and sharing.',
  },
  {
    slug: 'snowpro-data-engineer',
    kind: 'track',
    title: 'SnowPro Advanced: Data Engineer (DEA-C02)',
    topic: 'Snowflake',
    vendor: 'Snowflake',
    level: 'Advanced',
    summary: 'Data movement, performance optimization, storage and protection, security and transformation at the advanced level. Requires SnowPro Core.',
  },
  {
    slug: 'snowpro-architect',
    kind: 'track',
    title: 'SnowPro Advanced: Architect (ARA-C02)',
    topic: 'Snowflake',
    vendor: 'Snowflake',
    level: 'Advanced',
    summary: 'Accounts and security, Snowflake architecture including Iceberg, sharing and Cortex AI, data engineering patterns and performance and cost design at the architect level. Requires SnowPro Core.',
  },
  {
    slug: 'dbt-analytics-engineer',
    kind: 'track',
    title: 'dbt Analytics Engineering Certification',
    topic: 'Snowflake',
    vendor: 'dbt Labs',
    level: 'Certification',
    summary: 'Models, materializations, tests, snapshots, documentation, macros, environments, CI and deployment with dbt, with Snowflake as the warehouse.',
  },
  {
    slug: 'aws-data-engineer-associate',
    kind: 'track',
    title: 'AWS Certified Data Engineer - Associate (DEA-C01)',
    topic: 'AWS',
    vendor: 'AWS',
    level: 'Associate',
    summary: 'Ingestion and transformation, data store management, operations and support, security and governance across Glue, Athena, Redshift, Kinesis, Lambda, S3 and Lake Formation.',
  },
  {
    slug: 'aws-solutions-architect-associate',
    kind: 'track',
    title: 'AWS Certified Solutions Architect - Associate (SAA-C03)',
    topic: 'AWS',
    vendor: 'AWS',
    level: 'Associate',
    summary: 'Secure, resilient, high-performing and cost-optimized architectures: IAM, VPC, compute, storage, databases, decoupling, DR and cost.',
  },
].map(t => ({ ...t, sections: TRACK_SECTIONS, src: '/learning/' + t.slug + '.html', addedOn: '2026-12-30', note: TRACK_NOTE }))

export const ALL = [...COURSES, ...TRACKS]

export function getCourse(slug) {
  return ALL.find(c => c.slug === slug) || null
}
