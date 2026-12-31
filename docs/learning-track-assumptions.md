# Certification tracks: sources and assumptions (2026-12-30)

Companion to learning-question-review.md. Each track was built from the vendor's official exam outline where it could be fetched; this file lists what came from secondary sources or memory so it can be checked before anyone relies on it.

## Microsoft Fabric
- **DP-700** and **DP-600**: domains, objectives and weights from the Microsoft Learn study guides (skills measured as of 2026-10-19). Microsoft publishes three domains per exam; the tracks split them into Microsoft's own functional sub-groups (six for DP-700, four for DP-600) so each sub-area gets its own readiness bar. The sub-weights are estimates that sum to the official domain weight. Price US$165 is Microsoft's standard associate price, not shown on the page. Key Vault, Variable library, deployment pipelines and Git facts were checked against the current Learn pages.

## Databricks
- **Data Engineer Associate**: seven sections and weights from the exam guide PDF dated 2026-08-06. Passing score is not published by Databricks; the track uses 70%. Terminology follows the current guide (Lakeflow Declarative Pipelines, Declarative Automation Bundles).
- **Data Engineer Professional**: nine sections and weights from the exam guide PDF dated 2026-10-09. The HTML certification page shows a different ten-section outline; the PDF was used because it calls itself authoritative. Passing score not published; 70% used.

## Snowflake
- **SnowPro Core**: re-cut to **COF-C03** (launched 2026-02-16; COF-C02 English retired 2026-05-14). Weights 31/20/18/21/10 agree across four sources quoting Snowflake; the official study-guide page returned errors, so numbered objectives are reconstructed in vendor style rather than quoted. Fee US$175 confirmed on the live page.
- **SnowPro Advanced: Data Engineer (DEA-C02)**: weights 28/19/14/14/25 from the official English page; objectives from sites quoting the study guide (PDF is behind a login). Question count, minutes, passing and validity from the FAQ and secondary sources.
- **SnowPro Advanced: Architect (ARA-C02)**: re-cut on 2026-12-31 to the new exam. Facts from the official Exam Details tab: 65 questions, 115 minutes, 750/1000 to pass, US$375 (US$300 in India), English and Japanese, SnowPro Core required; four domains at 27/27/20/26 (official table names; the study guide calls the fourth "Performance and Cost Optimization"). Numbered objectives and sub-topics come from a third-party outline that mirrors the official study guide, because the guide itself is behind a registration form. Transition from the official FAQ PDF: ARA-C02 released 2026-12-15, ARA-C01 retires 2027-02-28, Japanese ARA-C02 expected mid-March 2027.
- **dbt Analytics Engineering Certification**: seven topic areas from study guide v1.12 (dbt Core 1.11). dbt Labs publishes no weights; the track's weights are estimates by sub-topic count. 65 questions, 120 minutes, 65% to pass, US$200 from the official pages.

## AWS
- **Data Engineer Associate (DEA-C01)**: four domains and weights from exam guide v1.2 (2026-11-26). 720 scaled passing from the guide; shown as about 72%.
- **Solutions Architect Associate (SAA-C03)**: four domains and weights from the exam guide. Skill Builder deep links redirect to the category page, which is what the track links.

## Product facts stated from memory
Writers hedged these in the text with "check the current docs". The most common: Snowflake VARIANT size limit, Snowpipe per-file charge, warehouse scaling-policy timings, Databricks system-table retention, Firehose buffer ranges, Step Functions payload limits, S3 storage-class minimums, Shield Advanced price, Fabric semantic model refresh limits and mirroring storage allowance.

## Answer-length balancing (2026-12-31)
Jeff found the correct option was usually the longest, so wrong options were lengthened and made more specific across all fifteen quiz files, and padded correct options were trimmed. Target: the correct option is the longest in at most about a third of questions. Both validators (scripts/validate-track.mjs and scripts/validate-course.mjs) now warn when the correct option is the longest in more than 40% of questions or averages more than 1.2x the length of the wrong ones.

## Practice exam forms (2026-12-31)
Each certification track has a hidden bank in public/learning/exams/<track>-exam.js with two fixed full-length forms (A and B) at the real exam's question count and time, plus links to the vendor's own practice material. Form questions never appear in the study path or spaced review; multiple-select items ("Choose two.") are scored all-or-nothing. Counts per form: DP-600 and DP-700 50 (Microsoft publishes 40-60), Databricks Associate 45 and Professional 60 (single answer only, as the real exams), dbt 65, SnowPro Core 100, SnowPro Data Engineer and Architect 65, AWS Data Engineer and Solutions Architect 65. Questions are original; none are copied from vendor practice tests. The writers flagged these as stated from memory rather than re-checked in the docs: exact service limits and prices (Kinesis and DynamoDB throughput ceilings, SQS and Lambda limits, Snowflake Snowpipe and unload defaults, Gen2 and interactive warehouse constants, programmatic access token lifetimes), several Databricks Jobs API and bundle details, Microsoft Fabric guardrail figures and the Lookup activity row cap. Free official practice material exists for Microsoft (practice assessments), AWS (Skill Builder question sets) and Databricks (sample questions in the exam guides); Snowflake and dbt publish only paid or no official practice tests. scripts/validate-exam.mjs checks each bank and scripts/export-exam-questions.mjs writes docs/learning-exam-review.md.

## Engine behaviour worth knowing
- Progress is saved per signed-in user to the Learning_Progress tab and restored on any device; a device that has never opened a track shows "Start track" on the index card until the track page loads and pulls the account copy.
- A test record for learning-test@example.com on the dp-700 track was written to Learning_Progress while verifying the API on 2026-12-30. It can be deleted.
- Sets pass at 70%; mock exams use the real exam's pace and the passing percentage listed in the track; missed questions return in Review the next day.
