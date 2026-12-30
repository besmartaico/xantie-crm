// @ts-nocheck
// Learning section course registry.
// Each course is a static HTML page under public/learning built on the shared
// engine (engine.css + engine.js) and embedded on /admin/learning/[slug].
// Add a course by writing its HTML (see scripts/validate-course.mjs) and
// appending an entry here. Visible to every signed-in role.

export const COURSES = [
  {
    slug: 'fabric-architect-prep',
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

export function getCourse(slug) {
  return COURSES.find(c => c.slug === slug) || null
}
