# Certification track questions for review

Generated 2026-12-30 from the track pages under public/learning. Each question lists its options with the correct one marked, then the one-line reason. The fuller explanations, wrong-answer notes, background and analogies live in the track pages themselves.

To request a change, note the track code and question number (for example "DP-700 Q12: the correct answer should be ...").

| Track | Questions | Domains | Glossary |
|---|---|---|---|
| DP-600 · Fabric Analytics Engineer Associate | 59 | 4 | 145 |
| DP-700 · Fabric Data Engineer Associate | 59 | 6 | 120 |
| Databricks Data Engineer Associate | 60 | 7 | 72 |
| Databricks Data Engineer Professional | 60 | 9 | 81 |
| dbt Analytics Engineering Certification | 60 | 7 | 60 |
| SnowPro Advanced: Architect (ARA-C01) | 58 | 4 | 90 |
| SnowPro Advanced: Data Engineer (DEA-C02) | 57 | 5 | 112 |
| SnowPro Core (COF-C03) | 59 | 5 | 159 |
| AWS Certified Data Engineer - Associate (DEA-C01) | 58 | 4 | 87 |
| AWS Certified Solutions Architect - Associate (SAA-C03) | 60 | 4 | 165 |


---

## DP-600 · Fabric Analytics Engineer Associate

**Exam:** Microsoft Certified: Fabric Analytics Engineer Associate (DP-600) · Not published per exam; Microsoft says most of its exams have 40 to 60 questions questions · 100 minutes · passing 700 out of 1000 (scaled score; roughly 70%) · US$165 in the United States (price varies by country; shown when you schedule through Pearson VUE)  
**Official page:** https://learn.microsoft.com/en-us/credentials/certifications/fabric-analytics-engineer-associate/

**Domains and weights:** Maintain a data analytics solution (27%) · Prepare data: get and transform data (30%) · Query and analyze data (16%) · Implement and manage semantic models (27%)

**Free resources listed:**
- Study guide for Exam DP-600 (free): https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-600
- Get started with Microsoft Fabric (learning path) (free): https://learn.microsoft.com/en-us/training/paths/get-started-fabric/
- Implement a Lakehouse with Microsoft Fabric (learning path) (free): https://learn.microsoft.com/en-us/training/paths/implement-lakehouse-microsoft-fabric/
- Design and Manage Semantic Models in Microsoft Fabric (learning path) (free): https://learn.microsoft.com/en-us/training/paths/work-semantic-models-microsoft-fabric/
- Manage a Microsoft Fabric Environment (learning path) (free): https://learn.microsoft.com/en-us/training/paths/manage-analytics-development-lifecycle/
- Practice Assessment for Exam DP-600 (free): https://learn.microsoft.com/en-us/credentials/certifications/fabric-analytics-engineer-associate/practice/assessment?assessment-type=practice&assessmentId=90&practice-assessment-type=certification
- Exam sandbox (free): https://go.microsoft.com/fwlink/?linkid=2226877
- Microsoft Fabric documentation (free): https://learn.microsoft.com/en-us/fabric/

### Maintain a data analytics solution (27%, 16 questions)

**Q1.** A business analyst must create and publish reports in the Sales workspace but must not be able to add other users or change workspace settings. Which workspace role should you assign?

- ✅ Contributor
- ◻ Viewer
- ◻ Member
- ◻ Admin

> Contributor can create, edit and publish items in the workspace but cannot share the workspace or manage its users and settings.

**Q2.** A finance analyst in another department must build her own reports on your certified semantic model from her own workspace. She should not see the other items in your workspace. What do you grant?

- ✅ Build permission on the semantic model
- ◻ Viewer role on your workspace
- ◻ Read permission on the semantic model only
- ◻ Reshare permission on the semantic model

> Build is the item-level permission that lets a user connect to a semantic model and author reports or Analyze in Excel without any workspace role.

**Q3.** Your governance team wants a single sales semantic model to appear as the official source in the OneLake catalog, with only designated reviewers able to grant that status. Which endorsement do you use?

- ✅ Certified
- ◻ Promoted
- ◻ Master data
- ◻ Featured

> Certified is the stronger endorsement; only users the tenant admin has authorized can certify, so the badge means a review happened.

**Q4.** Compliance requires that a Confidential label follow report data when users export to Excel or PDF, without report authors labeling each report by hand. What is the simplest way?

- ✅ Apply the sensitivity label to the semantic model so reports and exports inherit it
- ◻ Set the workspace description to Confidential
- ◻ Add row-level security to the semantic model
- ◻ Certify the semantic model

> Sensitivity labels from Microsoft Purview Information Protection flow downstream from a semantic model to reports built on it and to exported Excel, PowerPoint and PDF files.

**Q5.** You want to give new analysts a file that opens Power BI Desktop already connected to the Sales warehouse, with no tables, measures or visuals predefined. Which file type do you create?

- ✅ .pbids (Power BI data source file)
- ◻ .pbit (Power BI template)
- ◻ .pbip (Power BI project)
- ◻ .pbix (Power BI report)

> A .pbids file holds only connection information in JSON; opening it starts Desktop with the Navigator pointed at that source.

**Q6.** Your team reviews model changes in pull requests and wants readable diffs of measures and relationships. Which Desktop save format should they use?

- ✅ Power BI Project (.pbip) with TMDL model files
- ◻ Power BI report (.pbix)
- ◻ Power BI template (.pbit)
- ◻ Export the model as a .json data source file

> A .pbip saves the model as text (TMDL) and the report as JSON in folders, so git shows exactly which measure or relationship changed.

**Q7.** A team wants version control for the semantic models and reports in a Fabric workspace, with commits, branches and pull requests. What is the first step?

- ✅ A workspace admin connects the workspace to a branch in an Azure DevOps or GitHub repository in workspace settings
- ◻ Create a deployment pipeline with Development, Test and Production stages
- ◻ Download each item as a .pbix and store it in a shared folder
- ◻ Enable the XMLA endpoint for read-write

> Git integration is enabled per workspace in Workspace settings, pointing at a repo, branch and folder; after that, Source control shows changes to commit or update.

**Q8.** You defined a row-level security role in Power BI Desktop with the filter [Region] = 'West' and published the model. Users assigned to the role still see every region. What is the first thing to check?

- ✅ Whether those users are Members, Contributors or Admins of the workspace, which bypasses RLS
- ◻ Whether the Region column is hidden in the model
- ◻ Whether the relationship between Region and Sales is many-to-many
- ◻ Whether the role name contains spaces

> RLS is enforced only for users with read-only access; anyone with Admin, Member or Contributor on the workspace sees all data regardless of role membership.

**Q9.** Three thousand sales representatives must each see only their own rows. The Sales table has a RepEmail column. Which design is correct?

- ✅ One role with the filter [RepEmail] = USERPRINCIPALNAME()
- ◻ One static role per representative with a hardcoded email
- ◻ Object-level security on the RepEmail column
- ◻ A SQL security policy on the lakehouse SQL analytics endpoint

> Dynamic RLS uses one role whose DAX filter compares a column to the signed-in user's principal name, so it scales without maintenance.

**Q10.** A data science team must read Parquet files from the Files area of a lakehouse with Spark in their own workspace, but must not have any role on the lakehouse's workspace. Which item permission do you grant when sharing the lakehouse?

- ✅ Read all OneLake data (ReadAll)
- ◻ Read all SQL endpoint data (ReadData)
- ◻ Build
- ◻ Reshare

> ReadAll grants read access to the lakehouse's OneLake files and tables through Spark, the OneLake APIs and shortcuts.

**Q11.** Analysts query a warehouse with T-SQL from Excel and SQL Server Management Studio. Each may see only rows for their own country. Which feature enforces this for those queries?

- ✅ A T-SQL row-level security policy created with CREATE SECURITY POLICY and a filter predicate function
- ◻ Row-level security roles on the default semantic model
- ◻ A sensitivity label on the warehouse
- ◻ A Viewer role on the workspace

> Warehouse and SQL analytics endpoint RLS is implemented with an inline table-valued predicate function and CREATE SECURITY POLICY, and it applies to every T-SQL client.

**Q12.** A Salary column must be invisible to the Reader role: it must not appear in the field list and any visual that references it must return an error for those users. What do you implement?

- ✅ Object-level security on the column for the role, defined in Tabular Editor or TMDL
- ◻ Hide the column in Model view
- ◻ A row-level security filter on the Salary column
- ◻ A sensitivity label on the semantic model

> Object-level security removes a table or column from the model for members of a role; metadata is hidden and queries referencing it fail.

**Q13.** You plan to rename a column in a warehouse table. Before doing so you need every semantic model and report across all workspaces that depends on the table. What do you use?

- ✅ Impact analysis from the warehouse's item menu (lineage view)
- ◻ Search in the OneLake catalog
- ◻ The deployment pipeline compare view
- ◻ The Monitoring hub

> Impact analysis shows downstream items across workspaces, counts of dependent reports and models, and lets you notify their owners.

**Q14.** A semantic model deployed from the Development to the Test stage of a deployment pipeline must read from the Test lakehouse instead of the Development one. What do you configure?

- ✅ Deployment rules on the Test stage (data source or parameter rules)
- ◻ Republish the model from Power BI Desktop into the Test workspace
- ◻ Edit the connection in the Test workspace by hand after each deployment
- ◻ A separate Git branch for the Test workspace

> Deployment rules are set per stage and per item; after each deployment the data source or parameter values defined in the rule replace the ones from the previous stage.

**Q15.** Tabular Editor can read a published semantic model but saving changes fails with an error that the XMLA endpoint is read-only. What should be changed, and by whom?

- ✅ A capacity admin sets the XMLA endpoint to Read Write in the capacity's Power BI workload settings
- ◻ The workspace admin promotes you to Admin of the workspace
- ◻ The model owner grants you Build permission
- ◻ Enable Git integration on the workspace

> XMLA read-write is a capacity setting (the default is often Read); only a capacity admin can switch it on.

**Q16.** A Direct Lake on OneLake semantic model is promoted through a deployment pipeline. Data source rules are not available for it in the Test stage. How do you make the Test model point at the Test lakehouse?

- ✅ Define the lakehouse connection with M parameters in the model and use parameter rules in the pipeline
- ◻ Convert the model to Import mode so data source rules appear
- ◻ Deploy the lakehouse and the model to the same workspace and rely on auto-binding
- ◻ Use a shortcut from the Test lakehouse to the Development lakehouse

> Direct Lake on OneLake models do not support data source rules; Microsoft's guidance is to express the connection with M parameters and set them per stage with parameter rules.

### Prepare data: get and transform data (30%, 18 questions)

**Q17.** A team of SQL developers needs multi-table transactions, UPDATE and MERGE statements, and stored procedures run from pipelines. Which Fabric store should they use?

- ✅ Warehouse
- ◻ Lakehouse
- ◻ Eventhouse
- ◻ Semantic model

> The Fabric warehouse is the only store with full T-SQL DML and DDL, ACID transactions across tables and stored procedures you can author and schedule.

**Q18.** Data engineers write PySpark notebooks, receive JSON and image files as well as tables, and want a bronze, silver and gold medallion layout. Which store fits best?

- ✅ Lakehouse
- ◻ Warehouse
- ◻ KQL database
- ◻ Mirrored database

> A lakehouse has both a Files area for raw and unstructured data and a Tables area for managed Delta tables, and Spark is its native engine.

**Q19.** You must ingest millions of IoT telemetry events per hour and let analysts run ad hoc time-series queries within seconds of arrival. Which Fabric item do you choose?

- ✅ Eventhouse with a KQL database
- ◻ Warehouse
- ◻ Lakehouse loaded by a nightly pipeline
- ◻ Dataflow Gen2

> Eventhouses are built for high-volume, low-latency streaming data and are queried with KQL, which is optimized for time-series and log analytics.

**Q20.** Curated Delta tables already live in an Azure Data Lake Storage Gen2 account owned by another team. Analysts need them as tables in a Fabric lakehouse without copying data. What do you create?

- ✅ A OneLake shortcut under the lakehouse Tables folder
- ◻ A Copy activity in a pipeline
- ◻ A Dataflow Gen2 that loads the tables
- ◻ A mirrored database

> A shortcut is a pointer; placed under Tables and pointing at a Delta folder, it appears as a regular lakehouse table to Spark, SQL and Direct Lake.

**Q21.** An analyst needs to find which certified semantic models and lakehouses exist across the organization, filtered by owner and endorsement, before building a report. Where should they look?

- ✅ OneLake catalog
- ◻ Real-Time hub
- ◻ Monitoring hub
- ◻ Admin portal

> The OneLake catalog lists Fabric items across workspaces you can access, with filters for item type, endorsement, owner and keyword, plus a Govern tab.

**Q22.** A Dataflow Gen2 must read from a SQL Server instance in your on-premises data center. Which component is required?

- ✅ An on-premises data gateway
- ◻ A virtual network data gateway
- ◻ A OneLake shortcut to the server
- ◻ Mirroring for SQL Server

> Cloud services cannot reach a private network directly; the on-premises data gateway installed on a machine inside the network relays the connection.

**Q23.** You must land 3 TB of CSV files from an Azure storage account into a lakehouse Files area every night with no transformation, as fast and cheaply as possible. Which tool?

- ✅ A pipeline Copy activity
- ◻ Dataflow Gen2
- ◻ Power BI Desktop import
- ◻ Upload through the OneLake file explorer

> Copy activity is the bulk data movement engine in Data Factory pipelines, built for high-throughput transfers with minimal transformation.

**Q24.** Reports on a flat 400-column sales extract are slow and measures are hard to write. You redesign the gold layer. Which design should you implement?

- ✅ A star schema with a Sales fact table and separate dimension tables joined on integer surrogate keys
- ◻ A single wide denormalized table with all attributes
- ◻ A fully normalized third normal form schema
- ◻ Separate fact tables for each year

> A star schema is the recommended shape for lakehouse, warehouse and semantic model: narrow fact tables with keys and measures, descriptive dimensions around them.

**Q25.** A product dimension is snowflaked into Product, Subcategory and Category tables. Report authors complain about extra relationships and slower slicers. What should you do in the gold layer?

- ✅ Denormalize Subcategory and Category into the Product dimension as columns
- ◻ Create a many-to-many relationship between Product and Category
- ◻ Move the three tables into one fact table
- ◻ Add calculated columns in the semantic model to look up the names

> Flattening the snowflake into one dimension removes relationships, speeds up filtering and keeps the semantic model a clean star.

**Q26.** In Dataflow Gen2 you have an Orders query and a Customers query and need customer attributes added to each order row, keeping orders that have no matching customer. Which transformation?

- ✅ Merge queries with a left outer join
- ◻ Append queries
- ◻ Group by
- ◻ Pivot column

> Merge joins two queries on key columns; left outer keeps every row from the first query and adds matching columns from the second.

**Q27.** In a warehouse view, the Discount column is NULL for most rows. Totals computed as Amount * (1 - Discount) return NULL. Which T-SQL change fixes this?

- ✅ Use COALESCE(Discount, 0) in the expression
- ◻ Use NULLIF(Discount, 0)
- ◻ Cast Discount to decimal
- ◻ Wrap the expression in TRIM()

> COALESCE returns the first non-null argument, so missing discounts become 0 and the arithmetic no longer propagates NULL.

**Q28.** A string column holds dates such as 2024-01-15 but a few rows contain text like N/A. Converting the column with CAST(... AS date) fails the whole query. What should you use?

- ✅ TRY_CAST, which returns NULL for values that cannot be converted
- ◻ CONVERT with style 120
- ◻ A CASE expression that compares the string length
- ◻ DATEADD to shift the invalid values

> TRY_CAST (and TRY_CONVERT) return NULL instead of raising an error, so the query completes and you can isolate the bad rows afterwards.

**Q29.** A customer table contains several rows per CustomerID because every change was appended. You need one row per customer, keeping the most recent ModifiedDate. Which T-SQL approach?

- ✅ Use ROW_NUMBER() OVER (PARTITION BY CustomerID ORDER BY ModifiedDate DESC) and keep rows numbered 1
- ◻ SELECT DISTINCT * from the table
- ◻ GROUP BY CustomerID with the maximum of every column
- ◻ UNION the table with itself

> A window function numbers rows within each customer by recency; filtering to row number 1 keeps the latest full row intact.

**Q30.** A nightly pipeline must run parameterized T-SQL logic in the warehouse that updates and inserts into several tables. Which object should hold that logic?

- ✅ A stored procedure, invoked by the pipeline's Stored procedure activity
- ◻ A view
- ◻ An inline table-valued function
- ◻ A notebook that calls the SQL analytics endpoint

> Stored procedures accept parameters, contain multiple DML statements and transactions, and have a dedicated pipeline activity.

**Q31.** You need to load Parquet files from an ADLS Gen2 container into an existing warehouse table using only T-SQL, as part of a scheduled script. Which statement?

- ✅ COPY INTO
- ◻ CREATE TABLE AS SELECT (CTAS)
- ◻ BULK INSERT
- ◻ INSERT ... VALUES

> COPY INTO is the warehouse's high-throughput T-SQL loader for Parquet and CSV files in Azure storage, with options for credentials and error handling.

**Q32.** An import semantic model refreshes hourly from a cloud source. Data engineers want to read its tables with Spark from a lakehouse without rebuilding the pipeline. What do you enable?

- ✅ OneLake integration on the semantic model, so its tables are written as Delta tables to OneLake
- ◻ Direct Lake mode on the model
- ◻ A scheduled export to CSV from Power BI
- ◻ A shortcut from the lakehouse to the semantic model item

> OneLake integration writes import tables to Delta format in OneLake after each refresh; a lakehouse shortcut can then expose them to Spark and SQL.

**Q33.** A KQL database stores clickstream data. The BI team wants to build a Direct Lake semantic model and join it with lakehouse tables in Spark. What must be turned on?

- ✅ OneLake availability on the KQL database tables
- ◻ Mirroring from the eventhouse to a warehouse
- ◻ Continuous export to CSV
- ◻ A DirectQuery connection to the Kusto cluster

> OneLake availability makes KQL database tables available as Delta tables in OneLake, so Spark, the SQL analytics endpoint and Direct Lake on OneLake can read them.

**Q34.** A streaming job writes to a lakehouse Delta table every minute. The table now has tens of thousands of tiny Parquet files and Direct Lake reports have become slow. What is the correct maintenance step?

- ✅ Run OPTIMIZE with V-Order on the table (lakehouse table maintenance) to compact small files
- ◻ Run VACUUM to delete files older than seven days
- ◻ Convert the table to CSV to reduce file count
- ◻ Scale the capacity to a larger F SKU

> OPTIMIZE rewrites many small files into fewer, larger row groups, and V-Order sorts and compresses them in the way the VertiPaq engine reads fastest.

### Query and analyze data (16%, 9 questions)

**Q35.** A business user with no SQL skills needs to join two warehouse tables, filter by year and total sales by region, then save the result as a view. Which tool in the warehouse?

- ✅ The Visual query editor
- ◻ A KQL queryset
- ◻ A Spark notebook
- ◻ DAX query view

> The Visual query editor in the warehouse and SQL analytics endpoint is a no-code, drag-and-drop canvas (Power Query diagram style) that generates T-SQL and can save results as a view.

**Q36.** A data analyst wants to query a lakehouse's Delta tables with T-SQL from SQL Server Management Studio. What do they connect to?

- ✅ The lakehouse's SQL analytics endpoint connection string
- ◻ The Spark cluster endpoint
- ◻ The OneLake file path via the OneLake file explorer
- ◻ The default semantic model's XMLA endpoint

> Every lakehouse gets a SQL analytics endpoint, a read-only T-SQL surface over its Delta tables, with a connection string that SSMS, Azure Data Studio and other TDS clients can use.

**Q37.** Using T-SQL, you need the total sales per product category, showing only categories whose total exceeds 1,000,000. Which clause filters on the aggregate?

- ✅ GROUP BY Category HAVING SUM(Sales) > 1000000
- ◻ WHERE SUM(Sales) > 1000000
- ◻ ORDER BY SUM(Sales) DESC
- ◻ SELECT DISTINCT Category WHERE Sales > 1000000

> HAVING filters groups after aggregation; it is the only clause that can reference an aggregate such as SUM.

**Q38.** In a KQL queryset you must return only the Events rows from the last 24 hours. Which KQL filter is correct?

- ✅ Events | where Timestamp > ago(1d)
- ◻ Events | project Timestamp > ago(1d)
- ◻ Events | summarize Timestamp > ago(1d)
- ◻ Events | take 24h

> where filters rows, and ago(1d) returns the time 24 hours before now, so the comparison keeps only recent events.

**Q39.** You need a count of web requests per hour from a KQL table named Requests, to feed a Real-Time dashboard. Which query?

- ✅ Requests | summarize count() by bin(Timestamp, 1h)
- ◻ Requests | extend Hour = bin(Timestamp, 1h)
- ◻ Requests | project count(), Timestamp
- ◻ Requests | where bin(Timestamp, 1h) == 1

> summarize with count() aggregates, and bin() groups timestamps into one-hour buckets so the result is one row per hour.

**Q40.** In a Fabric notebook that defaults to PySpark, a colleague wants one cell to run a Spark SQL query against a lakehouse table without writing Python. Which cell magic do they use?

- ✅ %%sql
- ◻ %%pyspark
- ◻ %%sparkr
- ◻ %%configure

> The %%sql magic switches a single cell to Spark SQL so you can write SELECT statements against tables in the attached lakehouse.

**Q41.** You want to check what a new measure returns for every region without building a visual, and keep the query for later. Which Power BI Desktop feature?

- ✅ DAX query view, writing EVALUATE SUMMARIZECOLUMNS('Region'[Name], "Sales", [Total Sales])
- ◻ Performance analyzer
- ◻ Model view
- ◻ Format pane

> DAX query view lets you write and run DAX queries (EVALUATE statements) against the model, with quick queries to generate them from measures.

**Q42.** In a single T-SQL query from the warehouse editor, you must join a warehouse table to a table in a lakehouse in the same workspace. What syntax is required?

- ✅ Three-part names such as SalesLakehouse.dbo.Customers (cross-database query)
- ◻ A linked server definition
- ◻ A shortcut from the warehouse to the lakehouse table
- ◻ An OPENROWSET call to the lakehouse's OneLake path

> Within a workspace, warehouses and SQL analytics endpoints can reference each other's tables with database.schema.table names without any setup.

**Q43.** A report shows [Total Sales] by product category. You need a measure that returns each category's share of all categories, unaffected by the category on the row but respecting slicers such as year. Which DAX is correct?

- ✅ DIVIDE([Total Sales], CALCULATE([Total Sales], ALL('Product'[Category])))
- ◻ DIVIDE([Total Sales], CALCULATE([Total Sales], ALL()))
- ◻ [Total Sales] / SUM(Sales[Amount])
- ◻ DIVIDE([Total Sales], CALCULATE([Total Sales], ALLSELECTED()))

> ALL('Product'[Category]) removes only the category filter, so the denominator is the total across categories while the year slicer still applies.

### Implement and manage semantic models (27%, 16 questions)

**Q44.** A gold lakehouse holds a 900 million row fact table that is updated every 15 minutes. Report users expect import-like speed and the team does not want to manage refresh schedules or copy data. Which storage mode?

- ✅ Direct Lake
- ◻ Import
- ◻ DirectQuery
- ◻ Live connection to a dataflow

> Direct Lake loads Delta columns from OneLake into the VertiPaq engine on demand, giving import-class query speed with a metadata-only (framing) refresh instead of a data copy.

**Q45.** A regulated customer requires that transaction data never be copied out of its on-premises SQL Server, and dashboards must show changes within a minute. Which storage mode must you use?

- ✅ DirectQuery through an on-premises data gateway
- ◻ Import with incremental refresh
- ◻ Direct Lake on OneLake
- ◻ Import with a one-minute scheduled refresh

> DirectQuery leaves data at the source and queries it live; it is the only option that satisfies 'no copy' for a non-Delta on-premises source.

**Q46.** Forty measures need year-to-date, prior year and year-over-year variants. Report authors want to pick the variant with a slicer instead of maintaining 120 extra measures. What do you implement?

- ✅ A calculation group with calculation items that use SELECTEDMEASURE()
- ◻ Field parameters
- ◻ A what-if parameter
- ◻ Copies of each measure with time intelligence

> A calculation group applies the same DAX transformation (for example CALCULATE(SELECTEDMEASURE(), DATESYTD('Date'[Date]))) to whichever measure is in the visual.

**Q47.** Customers can belong to many marketing segments, and each segment has many customers. Reports must filter sales by segment correctly. Which modeling approach is recommended?

- ✅ A bridge table of CustomerKey and SegmentKey with one-to-many relationships from Customer and Segment to the bridge
- ◻ A direct many-to-many relationship between Customer and Segment
- ◻ Concatenating segment names into one column on the customer dimension
- ◻ Duplicating the Sales fact table per segment

> A bridge (factless) table resolves the many-to-many with two clean one-to-many relationships; a bidirectional filter or CROSSFILTER in measures carries segment filters to customers and on to sales.

**Q48.** An import semantic model refreshes a 300 million row fact table in full every night and times out. You configure incremental refresh in Power BI Desktop. What must exist in the Power Query before the policy can be set?

- ✅ Two Date/Time parameters named RangeStart and RangeEnd used to filter the fact table
- ◻ A calculated column marking rows as new
- ◻ A date dimension marked as a date table
- ◻ Manually created partitions in the model

> Incremental refresh requires the reserved RangeStart and RangeEnd parameters (Date/Time type) applied as a filter on a datetime column, so the service can generate partitions.

**Q49.** An import model on an F64 capacity will grow past 10 GB in memory next quarter. Refreshes currently succeed. What must you enable before it exceeds that size?

- ✅ Large semantic model storage format
- ◻ Incremental refresh
- ◻ User-defined aggregations
- ◻ Query caching

> Without large format, a semantic model is capped at 10 GB; large format lifts that to the capacity's memory limit (25 GB on F64) and is also needed for OneLake integration.

**Q50.** A measure makes a report page slow. You want to see, for one DAX query, how much time is spent in the storage engine versus the formula engine and how many storage engine queries run. Which tool?

- ✅ DAX Studio with Server Timings
- ◻ Performance analyzer in Power BI Desktop
- ◻ Best Practice Analyzer in Tabular Editor
- ◻ ALM Toolkit

> DAX Studio's Server Timings pane shows total, storage engine and formula engine durations, the number of storage engine queries and the xmSQL text of each.

**Q51.** You need to audit fifty semantic models automatically for rules such as hidden foreign keys, division without DIVIDE, auto date/time left on and unused columns. Which tool does this?

- ✅ Best Practice Analyzer in Tabular Editor
- ◻ VertiPaq Analyzer in DAX Studio
- ◻ Performance analyzer in Power BI Desktop
- ◻ Impact analysis in the Fabric portal

> Best Practice Analyzer applies a downloadable rule set (Microsoft publishes one) to model metadata and lists violations, with one-click fixes for many.

**Q52.** A target measure must display a value only when exactly one product is in the filter context and return blank at subtotal and total levels. Which DAX pattern is correct?

- ✅ IF(HASONEVALUE('Product'[Name]), [Target])
- ◻ IF(ISFILTERED('Product'[Name]), [Target])
- ◻ CALCULATE([Target], ALL('Product'))
- ◻ IF(ISBLANK([Target]), 0, [Target])

> HASONEVALUE returns true when the column has been filtered down to a single value, which is exactly the single-product case.

**Q53.** An import model is 9 GB. VertiPaq Analyzer shows that a single OrderTimestamp column with millisecond precision takes 40% of the memory. What is the most effective fix?

- ✅ Split the column into separate Date and Time columns (or reduce precision) to cut cardinality
- ◻ Enable large semantic model storage format
- ◻ Switch the fact table to DirectQuery
- ◻ Add an index on the source table

> VertiPaq compresses by dictionary and run-length encoding, so unique values drive size; splitting a high-cardinality datetime into a date and a lower-precision time can shrink it by an order of magnitude.

**Q54.** An analyst must add a small Excel budget table to reports built on a certified enterprise semantic model, with no change to the enterprise model. Which approach?

- ✅ Create a composite model: connect with DirectQuery for Power BI semantic models and add the Excel table in import mode
- ◻ Ask the central team to add the budget table to the enterprise model
- ◻ Download the enterprise model as a .pbix and add the table locally
- ◻ Add a calculated table containing the budget values

> DirectQuery for Power BI semantic models lets a new model chain to the enterprise model and extend it with local tables and relationships, leaving the source model untouched.

**Q55.** A Direct Lake semantic model with automatic updates disabled still shows yesterday's totals although the lakehouse table was reloaded this morning. What should you do?

- ✅ Run a refresh of the semantic model, which reframes it to the latest Delta table version, or re-enable the setting that keeps Direct Lake data up to date
- ◻ Run a full import refresh to copy the new data
- ◻ Republish the model from Power BI Desktop
- ◻ Clear the report's visual cache in the service

> A Direct Lake refresh is framing: it reads the current Delta log and points the model at the new files; with automatic updates off, you must trigger it (manually, scheduled or via API).

**Q56.** A Direct Lake on SQL semantic model is slow for one table. You discover that table is bound to a SQL view in the lakehouse's SQL analytics endpoint. What is happening and what should you do?

- ✅ The table falls back to DirectQuery because views are not Delta tables; materialize the view as a Delta table and bind to that
- ◻ The view is missing an index; add a clustered index
- ◻ The table exceeded the row guardrail; move to a larger SKU
- ◻ The model uses import for that table; switch it to Direct Lake

> Direct Lake can only read Delta tables; Direct Lake on SQL silently falls back to DirectQuery for views (and when SQL RLS applies), which is much slower.

**Q57.** You are designing a new semantic model over a lakehouse that must also include an import table from a SharePoint list, and the team wants queries to fail loudly rather than silently slow down. Which Direct Lake flavor?

- ✅ Direct Lake on OneLake
- ◻ Direct Lake on SQL analytics endpoint
- ◻ DirectQuery on the SQL analytics endpoint
- ◻ Import for everything

> Direct Lake on OneLake supports true composite models with import tables from any source and never falls back to DirectQuery; failures surface as errors.

**Q58.** Management requires that a Direct Lake on SQL model must never serve queries through DirectQuery, and any condition that would cause fallback must surface as an error. Which model property do you set?

- ✅ Direct Lake behavior = DirectLakeOnly
- ◻ Direct Lake behavior = Automatic
- ◻ Direct Lake behavior = DirectQueryOnly
- ◻ Large semantic model storage format = Off

> DirectLakeOnly disables fallback so queries fail instead of switching to DirectQuery, making problems visible.

**Q59.** A DirectQuery model over a 5 billion row Azure Synapse fact table makes summary visuals by month and region slow, while detail drill-through must stay DirectQuery. What should you add?

- ✅ A user-defined aggregation table in import mode mapped to the fact, with dimensions set to Dual storage mode
- ◻ A second DirectQuery fact table
- ◻ Calculated columns on the fact table
- ◻ Row-level security to reduce rows per user

> Aggregations let VertiPaq answer summary queries from a small import table while detailed queries fall through to DirectQuery on the big table.

---

## DP-700 · Fabric Data Engineer Associate

**Exam:** Microsoft Certified: Fabric Data Engineer Associate (DP-700) · Not published for this exam; Microsoft says most role-based exams have 40 to 60 questions · 100 minutes · passing 700 out of 1000 (scaled; roughly 70%) · US$165 in the United States; priced by the country where you take it  
**Official page:** https://learn.microsoft.com/en-us/credentials/certifications/fabric-data-engineer-associate/

**Domains and weights:** Implement and manage: workspace settings and lifecycle management (18%) · Implement and manage: security, governance and orchestration (16%) · Ingest and transform: loading patterns and batch data (21%) · Ingest and transform: streaming data (12%) · Monitor and optimize: monitor items and resolve errors (17%) · Monitor and optimize: optimize performance (16%)

**Free resources listed:**
- Study guide for Exam DP-700 (free): https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-700
- Practice Assessment for DP-700 (AI Skills Navigator) (free): https://aka.ms/DP700-PA
- Exam sandbox (free): https://aka.ms/examdemo
- Learning path: Ingest data with Microsoft Fabric (free): https://learn.microsoft.com/en-us/training/paths/ingest-data-with-microsoft-fabric/
- Learning path: Implement a Lakehouse with Microsoft Fabric (free): https://learn.microsoft.com/en-us/training/paths/implement-lakehouse-microsoft-fabric/
- Learning path: Implement a data warehouse with Microsoft Fabric (free): https://learn.microsoft.com/en-us/training/paths/work-with-data-warehouses-using-microsoft-fabric/
- Learning path: Implement Real-Time Intelligence with Microsoft Fabric (free): https://learn.microsoft.com/en-us/training/paths/explore-real-time-analytics-microsoft-fabric/
- Microsoft Fabric documentation (free): https://learn.microsoft.com/en-us/fabric/
- Microsoft Fabric trial (free): https://learn.microsoft.com/en-us/fabric/fundamentals/fabric-trial
- Microsoft Fabric Community (free): https://community.fabric.microsoft.com/

### Implement and manage: workspace settings and lifecycle management (18%, 11 questions)

**Q1.** A new data engineer joins a Fabric workspace and must connect the workspace to an Azure DevOps branch for source control. The engineer is a workspace Member and the connection option is greyed out. Which workspace role is required?

- ✅ Admin
- ◻ Member with the Reshare permission
- ◻ Contributor
- ◻ Viewer with ReadAll on every item

> Only the workspace Admin role can connect a workspace to a Git repository; Members, Contributors and Viewers cannot, whatever item permissions they hold.

**Q2.** A workspace is connected to the main branch of a GitHub repository. A developer wants to build a new pipeline feature without disturbing colleagues who are working in the same workspace. Which Fabric action gives the developer an isolated copy?

- ✅ Branch out to a new workspace from the source control pane
- ◻ Create a second deployment pipeline stage and deploy backwards
- ◻ Export the pipeline as JSON and import it into My workspace
- ◻ Turn on high concurrency mode so sessions do not collide

> Branch out creates a new Git branch from the current one and a new workspace connected to it, so the developer works in isolation and merges through a pull request later.

**Q3.** A team builds a three-stage deployment pipeline (Development, Test, Production). After the first deployment to Test, the lakehouse appears in Test but its tables are empty. Why?

- ✅ Deployment pipelines copy item definitions, not the data inside lakehouses
- ◻ The Test workspace is on a smaller capacity and the data was throttled
- ◻ Deployment rules were not created in the Development stage
- ◻ The lakehouse was not paired, so a duplicate was created

> Deployment pipelines clone metadata and definitions between stages; lakehouse tables and files, warehouse rows and KQL data are not copied, so each stage must load its own data.

**Q4.** An Apache Airflow job in Fabric runs production DAGs every ten minutes. The team notices the first run after a quiet period takes about five minutes to start. What is the cause and the fix?

- ✅ The starter pool shuts down after 20 minutes of inactivity; switch the workspace to a custom pool that stays on
- ◻ Autoscale is off, so the scheduler waits for extra nodes; enable autoscale on the starter pool
- ◻ The DAG files are synced from Git each run; move them to the Files folder
- ◻ The job is in the wrong domain; assign the workspace to a domain with a dedicated capacity

> The starter pool deprovisions after 20 minutes idle and takes up to 5 minutes to resume; a custom pool is always on until paused, which the docs recommend for production.

**Q5.** After a workspace Admin changes the default Spark pool from the starter pool to a custom pool, notebook users complain that sessions now take about three minutes to start instead of a few seconds. What explains this?

- ✅ Starter pools are pre-warmed; custom pools must acquire nodes on demand, so session start is slower
- ◻ The custom pool defaults to single-node mode, which cannot run notebooks
- ◻ High concurrency mode was disabled when the pool changed
- ◻ The custom pool uses an older runtime that compiles libraries on start

> Starter pools are prehydrated live pools that start in 5 to 10 seconds; a custom pool provisions its nodes when a session starts, which the docs note can take around 3 minutes.

**Q6.** A lakehouse has shortcuts to Amazon S3 buckets and the cloud egress bill is climbing because the same files are read many times a day. Which workspace setting reduces the cost?

- ✅ Turn on OneLake shortcut caching in the workspace OneLake settings and set a retention period
- ◻ Enable V-Order on the lakehouse so Parquet files compress better
- ◻ Convert the shortcuts to internal OneLake shortcuts
- ◻ Lower the Spark session timeout so idle sessions stop reading

> Shortcut caching stores files read through S3, S3-compatible, GCS and gateway shortcuts in a workspace cache so repeat reads are served locally; retention is 1 to 28 days and resets on each access.

**Q7.** Your organization uses Fabric domains for a data mesh. Department leads should be able to assign their own workspaces to the Finance domain, but they must not become Fabric administrators or domain admins. What should you configure?

- ✅ Add the department leads as domain contributors in the Finance domain settings
- ◻ Grant them the Admin role on every Finance workspace
- ◻ Set Finance as the tenant default domain
- ◻ Give them the Fabric Capacity administrator role

> The domain setting for who can assign workspaces lets you name specific users or groups as domain contributors; they can then assign workspaces they administer to that domain without wider privileges.

**Q8.** A pipeline connection to Snowflake stores a password. Security wants the password kept in Azure Key Vault so Fabric never holds the value and rotation needs no change in Fabric. How do you set this up?

- ✅ Create an Azure Key Vault reference under Manage connections and gateways, then create the Snowflake connection there and pick the reference for the password field
- ◻ Paste the Key Vault secret URI into the password box of the connection in the Get Data pane
- ◻ Store the password in a Variable library and reference it from the connection
- ◻ Create the connection with a service principal and store the client secret as a pipeline parameter

> Azure Key Vault references are created on their own tab in Manage connections and gateways; connections built on that page can bind Basic, service principal, token or account-key secrets to a vault secret by name, and Fabric fetches the latest version at run time.

**Q9.** A pipeline must read from a dev lakehouse in Development and a prod lakehouse in Production without editing the pipeline after each deployment. Which design is the Fabric-native answer?

- ✅ Put the lakehouse reference in a Variable library with a value set per stage, make the right set active in each workspace, and reference the variable from the pipeline
- ◻ Hard-code both lakehouse IDs and use an If Condition on the workspace name
- ◻ Create a data source deployment rule on the pipeline in each stage
- ◻ Keep two copies of the pipeline and deploy only the matching one

> A Variable library holds variables with alternative value sets; each stage's workspace activates the set for that stage, and consumer items such as pipelines resolve the value at run time.

**Q10.** A notebook deployed from Test to Production still writes to the Test lakehouse. Which fix uses deployment pipelines as designed?

- ✅ In the Production stage, create a default lakehouse deployment rule for the notebook and redeploy
- ◻ Create a data source rule for the notebook in the Development stage
- ◻ Edit the notebook in Production and reattach the lakehouse by hand after every deployment
- ◻ Set the lakehouse as the workspace default environment

> Notebooks support a default lakehouse deployment rule; it is defined in the target stage by the item owner and takes effect on the next deployment into that stage.

**Q11.** A team wants the warehouse schema (tables, views, stored procedures) managed as code in Azure DevOps with a build step that validates the T-SQL and a release that publishes to the warehouse. What should they use?

- ✅ A SQL database project (.sqlproj) built to a DACPAC and published with SqlPackage
- ◻ Workspace Git integration alone, since it already versions the warehouse
- ◻ A Dataflow Gen2 with a SQL destination
- ◻ A notebook that runs CREATE TABLE statements through the SQL analytics endpoint

> SQL database projects (SSDT in Visual Studio or the SQL Database Projects extension in VS Code) compile the schema into a DACPAC that SqlPackage can diff and publish to a Fabric warehouse or SQL database as a pipeline step.

### Implement and manage: security, governance and orchestration (16%, 10 questions)

**Q12.** Each night 2 TB of Parquet files land in a lakehouse. They need a multi-step transformation with window functions, several joins and custom Python logic before loading a gold table. Which Fabric tool should run the transformation?

- ✅ A Spark notebook
- ◻ Dataflow Gen2
- ◻ A pipeline Copy activity
- ◻ A KQL queryset

> Notebooks run Spark, which scales out across nodes and gives full PySpark or Spark SQL for joins, windows and custom code at terabyte volumes.

**Q13.** Compliance requires every item that holds customer data to carry a Highly Confidential label, and the label must follow the data into exports and downstream reports. Which Fabric feature meets this?

- ✅ Microsoft Purview sensitivity labels applied to the items, with label inheritance downstream
- ◻ Endorsing the items as Certified
- ◻ Dynamic data masking on the sensitive columns
- ◻ OneLake security roles with column-level restrictions

> Sensitivity labels from Microsoft Purview Information Protection are applied to Fabric items, inherit to downstream items such as reports built on a labelled semantic model, and travel into exported Excel, PowerPoint and PDF files.

**Q14.** Analysts search the OneLake catalog and find three similar semantic models. You want a visible signal that one of them is the organization's approved, reviewed source and only designated reviewers should be able to mark it so. What should you use?

- ✅ Endorse the model as Certified, with the tenant setting listing who may certify
- ◻ Endorse the model as Promoted
- ◻ Apply a Highly Confidential sensitivity label
- ◻ Make the other two models private to their owners

> Certified endorsement shows a badge in the catalog and in reports, and the Certification tenant setting restricts who may apply it, which gives the reviewer gate you need.

**Q15.** A lakehouse was deleted last week and nobody admits to it. Where does a Fabric admin find who deleted it and when?

- ✅ The Microsoft Purview audit log (Search-UnifiedAuditLog or the audit search) which records Fabric activity events
- ◻ The Monitoring hub filtered to the lakehouse
- ◻ The Capacity Metrics app timepoint drill-through
- ◻ Workspace monitoring, which keeps item logs for 30 days

> Fabric activity events (create, delete, share, view) are written to the Microsoft Purview unified audit log, searchable in the Purview portal, with PowerShell, or through the admin Get Activity Events API.

**Q16.** A user with the Viewer workspace role can query a lakehouse through its SQL analytics endpoint but gets an access error when a notebook tries to read the same table with spark.read. Why?

- ✅ Viewer grants ReadData for the SQL endpoint but not ReadAll, which is needed to read OneLake through Spark
- ◻ The notebook is using the wrong default lakehouse
- ◻ The table is not V-Ordered, so Spark cannot open it
- ◻ Spark reads require the workspace to be on an F64 capacity or larger

> The Viewer role includes ReadData (T-SQL through the TDS endpoint) but not ReadAll (OneLake APIs and Spark); sharing the lakehouse with Read all Apache Spark, or a higher role, fixes it.

**Q17.** In a Fabric warehouse you add a dynamic data mask using the email() function to the CustomerEmail column. When you query the table yourself the values are still fully visible. What is the most likely reason?

- ✅ You are a workspace Admin, Member or Contributor, and those roles hold CONTROL on the warehouse, which includes UNMASK
- ◻ The mask only applies after the next SQL analytics endpoint metadata refresh
- ◻ email() is not a valid masking function in Fabric; use partial()
- ◻ Dynamic data masking only works on columns with a sensitivity label

> Masks apply to users who lack UNMASK; Admin, Member and Contributor have CONTROL on the warehouse by design, so they always see unmasked data. Test with a Viewer or a user who only has SELECT.

**Q18.** Regional managers may only see rows for their own region in the warehouse table dbo.Sales. Which T-SQL construct implements this?

- ✅ An inline table-valued predicate function bound to dbo.Sales by a security policy with a filter predicate
- ◻ A view with a WHERE clause and a deny on the base table
- ◻ GRANT SELECT on the Region column only
- ◻ A default() dynamic data mask on the Region column

> Row-level security in Fabric Warehouse is a security policy that binds a schema-bound predicate function (typically comparing a column to USER_NAME()) to the table as a filter predicate.

**Q19.** Data scientists with the Viewer role must read only two of the forty tables in a lakehouse, and must do so from Spark notebooks and a Direct Lake semantic model, not just T-SQL. What should you implement?

- ✅ A OneLake security role granting Read on just those two tables and adding the scientists as members
- ◻ Row-level security on the SQL analytics endpoint
- ◻ Dynamic data masking on the other thirty-eight tables
- ◻ A separate workspace with shortcuts to the two tables and the scientists as Contributors

> OneLake security roles grant Read (or ReadWrite) on selected tables or folders and are enforced by Spark, the SQL endpoint and Direct Lake, so one role restricts every engine consistently.

**Q20.** A pipeline must run as soon as a supplier drops a file into a specific folder of an Azure Data Lake Storage Gen2 container, not on a fixed schedule. What do you configure?

- ✅ A storage event trigger on the pipeline, which creates an Activator rule on Azure Blob Storage events for that container and folder
- ◻ A schedule trigger every minute with a Get Metadata check
- ◻ A Dataflow Gen2 with incremental refresh pointed at the folder
- ◻ An Eventstream with the folder as a source and the pipeline as a destination

> Fabric pipelines support event triggers: Blob Storage events (and OneLake events) are routed through the Real-Time hub into an Activator rule that starts the pipeline when a matching file is created.

**Q21.** A Notebook activity computes the number of rejected rows. The next pipeline activity must branch on that number. How does the notebook return the value and how does the pipeline read it?

- ✅ Call notebookutils.notebook.exit(value) in the notebook and read @activity('Notebook1').output.result.exitValue in the pipeline
- ◻ Write the value to a pipeline variable from inside the notebook with Set variable
- ◻ Print the value in the last cell and read @activity('Notebook1').output.stdout
- ◻ Return it from the main() function and read @pipeline().parameters.rejected

> notebookutils.notebook.exit() ends the notebook and surfaces the value as exitValue in the activity output, which pipeline expressions can read with @activity('name').output.result.exitValue.

### Ingest and transform: loading patterns and batch data (21%, 13 questions)

**Q22.** Factory sensors emit a few billion events a month. Analysts need to query the last hour of readings in seconds, run time-series aggregations and keep two years of history. Which Fabric data store fits best?

- ✅ An Eventhouse (KQL database)
- ◻ A Fabric warehouse
- ◻ A SQL database in Fabric
- ◻ A lakehouse Files folder with CSV

> Eventhouse is Fabric's engine for high-volume time-series and log data: streaming ingestion in seconds, KQL built for time windows, hot cache plus long retention policies.

**Q23.** An Azure SQL Database must be available for analytics in OneLake within minutes of each change, including deletes, with no ETL code and no scheduled jobs. Which option should you choose?

- ✅ Mirroring
- ◻ A Copy job with incremental copy
- ◻ Dataflow Gen2 on a 5-minute schedule
- ◻ A pipeline Copy activity with a watermark

> Mirroring keeps a near-real-time Delta replica of supported databases in OneLake, including deletes, with no code, free replication compute and a storage allowance tied to the capacity.

**Q24.** Business analysts who know Power Query need to combine SharePoint lists and Excel files, unpivot columns and load a few hundred thousand rows a day into a lakehouse table without writing code. Which tool should they use?

- ✅ Dataflow Gen2
- ◻ A Spark notebook with PySpark
- ◻ T-SQL stored procedures in a warehouse
- ◻ A KQL update policy

> Dataflow Gen2 is Power Query Online with output destinations; it has the SharePoint and Excel connectors and the visual unpivot, merge and clean transforms analysts already know.

**Q25.** A Delta table lives in an external ADLS Gen2 account. Analysts want it to appear as a queryable table in a lakehouse without copying it. Where must the shortcut be created?

- ✅ At the top level of the Tables folder, so the lakehouse recognizes the Delta folder as a table
- ◻ Anywhere under Files, because table discovery runs on both folders
- ◻ In a subfolder of Tables named after the schema
- ◻ In the warehouse, then referenced through a cross-database query

> Table discovery only happens at the top level of Tables (or inside a schema folder in a schema-enabled lakehouse); a shortcut to a Delta folder there becomes a table with its schema kept in sync.

**Q26.** An engineer runs INSERT INTO dbo.Orders through the SQL analytics endpoint of a lakehouse and gets an error that the operation is not supported. What is the correct explanation?

- ✅ The lakehouse SQL analytics endpoint is read-only for table data; write with Spark, a pipeline or a dataflow, or use a warehouse for T-SQL writes
- ◻ The user lacks the Write item permission
- ◻ Delta tables cannot accept inserts; they must be overwritten
- ◻ The table has V-Order enabled, which blocks row-level writes

> The SQL analytics endpoint exposes lakehouse Delta tables to T-SQL for reads, views, functions and security objects only; data changes must come from Spark, pipelines or dataflows, or you use a warehouse.

**Q27.** A nightly pipeline must copy only new and changed rows from a source table that has a LastModified column into a lakehouse. Which activity sequence implements a watermark pattern?

- ✅ Lookup the stored watermark, Copy with a query filtered on LastModified greater than the watermark, then update the watermark with a Script or Stored procedure activity
- ◻ Copy the whole table every night with Overwrite, then dedupe in Spark
- ◻ ForEach over all rows and Copy each one with If Condition on LastModified
- ◻ Get Metadata on the source table, then Copy if the row count changed

> The classic incremental pattern: read the last high-water mark from a control table, copy rows above it, and persist the new maximum so the next run starts from there.

**Q28.** The incremental load above misses rows that were deleted at the source. The source database supports change data capture. What is the simplest Fabric change?

- ✅ Use a Copy job in incremental mode with CDC-based tracking, which replicates inserts, updates and deletes
- ◻ Add a second Copy with a left join to detect missing keys
- ◻ Switch the watermark column to a rowversion type
- ◻ Run a full load weekly to catch up on deletes

> Copy job can track changes with CDC when the source has it enabled; it is the only incremental mode that sees deletes, and it manages the state and merge for you.

**Q29.** Bronze order files contain the same order_id several times when upstream retries occur. In PySpark, which code keeps only the latest row per order_id by updated_at?

- ✅ Window partitioned by order_id ordered by updated_at descending, row_number() == 1
- ◻ df.dropDuplicates(['order_id'])
- ◻ df.distinct()
- ◻ df.groupBy('order_id').count().filter('count = 1')

> A window with row_number() over partitionBy(order_id).orderBy(updated_at desc) lets you keep rank 1 per key, which is the newest version of each order.

**Q30.** A reporting team wants one wide gold table with order lines, product name, category and customer region so that Direct Lake reports need no joins. Which transformation produces it?

- ✅ Join the fact to the dimension tables in Spark and write the flattened result as a new Delta table
- ◻ Create a OneLake shortcut from the gold lakehouse to each dimension
- ◻ Enable V-Order on the fact table
- ◻ Build a KQL materialized view over the fact table

> Denormalizing means joining dimension attributes onto the fact rows and persisting the wide table; in Spark that is df_fact.join(df_product, 'product_id').join(df_customer, 'customer_id') then saveAsTable.

**Q31.** A customer dimension must keep history: when a customer moves region, reports for past months must still show the old region. Which loading pattern and columns do you implement?

- ✅ SCD Type 2: insert a new row with new effective dates, close the old row by setting its end date and current flag
- ◻ SCD Type 1: update the region in place
- ◻ Overwrite the dimension nightly from the source
- ◻ Store region on the fact table only and drop it from the dimension

> Slowly changing dimension Type 2 preserves history by versioning rows with surrogate keys, effective start and end dates and an is-current flag, so facts keep pointing at the version that was true at the time.

**Q32.** A dimension table in a Fabric warehouse needs an integer surrogate key assigned as new rows arrive. What is the recommended approach?

- ✅ Compute keys with ROW_NUMBER() offset by the current maximum key, because Fabric Warehouse does not support identity columns
- ◻ Declare the column as int identity(1,1)
- ◻ Use newid() to generate a unique value per row
- ◻ Reuse the natural key from the source system

> Fabric Warehouse has no identity property, so the documented pattern is select row_number() over (order by natural_key) + (select coalesce(max(key), 0) from dim) when inserting new members.

**Q33.** Sales facts for a new store arrive hours before the store's row reaches the store dimension. Loads must not fail and reports must not lose the sales. How should you handle this late-arriving dimension?

- ✅ Insert an inferred placeholder row in the dimension with the natural key and default attributes, link the fact to it, and update the attributes when the real row arrives
- ◻ Reject the fact rows and reload them next week
- ◻ Map the facts to the unknown member permanently
- ◻ Hold the whole fact load until the dimension catches up

> The inferred-member pattern keeps referential integrity and the sales, and a later Type 1 update fills in the placeholder's attributes once the dimension row arrives.

**Q34.** A lakehouse in workspace A contains an internal shortcut to a table in a warehouse in workspace B. A user who is a Member of workspace A cannot read the shortcut, while a colleague can. Why?

- ✅ Internal OneLake shortcuts pass through the calling user's identity, so the user also needs read permission on the target warehouse in workspace B
- ◻ The shortcut was created with a cached credential that expired
- ◻ Shortcuts to warehouses are read-only for Members
- ◻ The user's Spark session is on a different capacity

> OneLake-to-OneLake shortcuts use passthrough authentication by default: the reader must be allowed on both the shortcut path and the target item, so missing access in workspace B blocks the read.

### Ingest and transform: streaming data (12%, 6 questions)

**Q35.** Clickstream events arrive in Azure Event Hubs. You need to filter out test traffic, add a derived field and route the result to an Eventhouse and a lakehouse, all without code. Which streaming engine should you use?

- ✅ Eventstream with Filter and Manage fields operators and two destinations
- ◻ Spark Structured Streaming in a notebook
- ◻ A pipeline Copy activity on a one-minute schedule
- ◻ A KQL materialized view

> Eventstream ingests from Event Hubs, applies no-code operators (filter, manage fields, aggregate, group by, union, expand, join) and fans out to Eventhouse, lakehouse, Activator, derived streams and custom endpoints.

**Q36.** An Eventstream must count events per device over five-minute periods that do not overlap, emitting one row per device per period. Which window type do you configure in the Group by operator?

- ✅ Tumbling window
- ◻ Hopping window
- ◻ Sliding window
- ◻ Session window

> Tumbling windows are fixed-size, contiguous and non-overlapping, so each event belongs to exactly one five-minute bucket.

**Q37.** In a KQL database, you need the number of readings per sensor for each 15-minute interval over the last day. Which query is correct?

- ✅ Readings | where Timestamp > ago(1d) | summarize count() by SensorId, bin(Timestamp, 15m)
- ◻ Readings | where Timestamp > ago(1d) | group by SensorId, Timestamp / 15
- ◻ select SensorId, count(*) from Readings group by SensorId, datepart(minute, Timestamp)
- ◻ Readings | take 15m | count by SensorId

> summarize with bin() is the KQL windowing idiom: bin rounds each timestamp down to its 15-minute boundary and summarize aggregates per sensor and bucket.

**Q38.** A Spark Structured Streaming job reads from Event Hubs and writes to a Delta table. After a restart it reprocesses old events and produces duplicates. What was missing from the writeStream configuration?

- ✅ A checkpointLocation option so the stream records its progress and resumes exactly where it stopped
- ◻ trigger(availableNow=True) so it processes everything once
- ◻ mode('overwrite') on the writer
- ◻ A partitionBy on the event timestamp

> The checkpoint directory stores offsets and state; with it, Delta's transactional writes give exactly-once output across restarts. Without it the stream starts from the beginning (or latest) with no memory.

**Q39.** Events written to a KQL table through queued ingestion take about five minutes to appear in queries. The business needs them within thirty seconds. What should you change?

- ✅ Lower the table's IngestionBatching policy MaximumBatchingTimeSpan toward 20 to 30 seconds
- ◻ Raise MaximumNumberOfItems so batches seal sooner
- ◻ Enable the streaming policy on the OneLake shortcut
- ◻ Increase the hot cache period

> Queued ingestion seals a batch when time, item count or size is reached; the default time is 5 minutes, so lowering it (minimum 10 seconds, low-latency setting 20 to 30 seconds) cuts the delay at some cost in efficiency.

**Q40.** Delta tables in a lakehouse must be joined with real-time telemetry in an Eventhouse, with query speed close to native KQL tables, but without maintaining a copy. Which option in Real-Time Intelligence should you choose?

- ✅ A OneLake shortcut in the KQL database with a query acceleration policy
- ◻ A standard OneLake shortcut queried through external_table()
- ◻ Ingest the Delta data into a native KQL table on a schedule
- ◻ A Direct Lake semantic model over the lakehouse

> Query acceleration caches and indexes the Delta data behind a shortcut inside the Eventhouse so queries perform like native tables while the data stays in OneLake and stays in sync automatically.

### Monitor and optimize: monitor items and resolve errors (17%, 10 questions)

**Q41.** An operations lead wants one place to see every pipeline, notebook, dataflow and semantic model refresh run across the workspace, with status, start time and duration, and to filter by failures. Where do they look?

- ✅ The Monitoring hub
- ◻ The Capacity Metrics app
- ◻ The OneLake catalog
- ◻ The Admin monitoring workspace

> The Monitoring hub lists runs of all Fabric items the user can see, with filters by status, item type, submitter and time, and drills into each run's details.

**Q42.** A nightly pipeline shows Failed in the Monitoring hub. What is the first thing to check to find the cause?

- ✅ Open the run details and look at the failed activity's output and error message
- ◻ Restart the capacity to clear throttling
- ◻ Re-run the pipeline immediately
- ◻ Check the Git history for the last commit

> The run details view shows each activity's status, input, output and the error code and message; that pinpoints which activity failed and why before you change anything.

**Q43.** A Power BI semantic model in import mode refreshes nightly from a warehouse. Users report stale numbers this morning. Where do you confirm whether last night's refresh ran and see the error if it failed?

- ✅ The semantic model's Refresh history in its settings (also visible in the Monitoring hub)
- ◻ The warehouse query insights views
- ◻ The Capacity Metrics app Overages tab
- ◻ The pipeline's Git source control pane

> Refresh history records each scheduled or on-demand refresh with start time, duration, status and the failure message, which is the direct evidence for a stale model.

**Q44.** When the count of failed payment events in a KQL database exceeds 100 in any five-minute window, the on-call engineer must get a Teams message. Which Fabric feature creates this alert?

- ✅ An Activator alert created from the KQL query in a KQL queryset or Real-Time dashboard
- ◻ A Power BI data alert on a report visual
- ◻ A pipeline with a Wait activity polling the table
- ◻ An Azure Monitor action group attached to the Eventhouse

> Activator (formerly Data Activator) turns a KQL query result into a rule that evaluates on a schedule or on new data and sends Teams, email or Power Automate actions when the condition is met.

**Q45.** A team wants to correlate slow warehouse queries, Eventhouse ingestion failures and pipeline activity logs for one workspace using KQL, with history kept for a month. What should they enable?

- ✅ Workspace monitoring, which collects item logs into an Eventhouse with a 30-day default retention
- ◻ The Capacity Metrics app
- ◻ Spark history server
- ◻ Purview audit log export

> Workspace monitoring is a monitoring item backed by an Eventhouse; supported items (warehouse, SQL endpoint, Eventhouse, Eventstream, pipelines, Dataflow Gen2, Copy job, semantic models, mirrored databases, GraphQL) stream logs into it and Contributors can query them with KQL.

**Q46.** A Dataflow Gen2 that loads 400 million rows from Azure SQL Database into a lakehouse keeps timing out. The transformations are simple column renames. What is the best optimization?

- ✅ Enable Fast copy in the dataflow, or replace the dataflow with a pipeline Copy activity for the bulk move
- ◻ Enable staging and raise the capacity SKU
- ◻ Split the query into 400 smaller dataflows
- ◻ Turn on incremental refresh with a 1-day window

> Fast copy lets a Dataflow Gen2 use the Copy activity backend for large sources such as Azure SQL and ADLS; for simple movement at that scale, a pipeline Copy activity is the cheapest and fastest tool.

**Q47.** A notebook appends rows to a lakehouse table, and a T-SQL query through the SQL analytics endpoint right afterwards does not show the new rows. The query returns no error. What is happening and what is the fix in a pipeline?

- ✅ The SQL endpoint syncs Delta metadata asynchronously; add a Refresh SQL analytics endpoint activity (or trigger a refresh) after the write
- ◻ The notebook wrote Parquet instead of Delta
- ◻ The table has deletion vectors, which T-SQL cannot read
- ◻ The Viewer role only sees data as of the last capacity restart

> Lakehouse Delta changes become visible to the SQL endpoint after a background metadata sync that can lag; Fabric offers a refresh button, an API call and a pipeline activity to force the sync before downstream steps.

**Q48.** A lakehouse shortcut to an Amazon S3 folder worked for months, then every query on it started failing with an authorization error. Nothing changed in Fabric. What is the most likely cause?

- ✅ The access key stored in the shortcut's cloud connection expired or was rotated in AWS; update the connection credentials
- ◻ The S3 bucket moved to a different region
- ◻ The lakehouse ran out of the 100,000-shortcut limit
- ◻ The shortcut was created under Files instead of Tables

> External shortcuts use delegated authentication through a cloud connection; when the key or secret behind that connection is rotated or revoked at the source, every reader fails until the connection is updated.

**Q49.** Rows sent to an Eventhouse table are silently missing. Which KQL management command shows why ingestion rejected them?

- ✅ .show ingestion failures
- ◻ .show table Readings policy caching
- ◻ .show queries
- ◻ .show database schema

> .show ingestion failures lists failed ingestion operations with error codes and details (such as mapping or schema mismatches, bad formats or permission issues), which is the primary diagnostic for missing data.

**Q50.** An Eventstream's lakehouse destination shows errors in runtime logs after a source system started sending a numeric field as a string. Which fix keeps the stream running without changing the source?

- ✅ Add a Manage fields operator before the destination to cast the field to the expected type
- ◻ Delete and recreate the lakehouse table with every column as string
- ◻ Switch the destination from lakehouse to Activator
- ◻ Pause the Eventstream until the source is fixed

> Manage fields can add, remove, rename and change the data type of fields in flight, so casting the value restores the destination schema contract without touching the source.

### Monitor and optimize: optimize performance (16%, 9 questions)

**Q51.** A bronze Delta table receives thousands of small files from a streaming job each day and read queries are getting slower. Which maintenance should you schedule?

- ✅ Run OPTIMIZE to compact small files (optionally with V-Order) and VACUUM to remove unreferenced files
- ◻ Rebuild the table in CSV format for faster scanning
- ◻ Increase the Spark session timeout
- ◻ Convert the table to a warehouse table

> OPTIMIZE rewrites many small Parquet files into fewer large ones (bin-packing) and can apply V-Order; VACUUM deletes files no longer referenced by the Delta log that are older than the retention threshold.

**Q52.** A notebook fails intermittently with executor out-of-memory errors while joining a 2 TB fact table to a 10 MB dimension. Which change is most likely to fix it?

- ✅ Broadcast the small dimension in the join and avoid collecting the large result to the driver
- ◻ Call df.collect() first to materialize the data
- ◻ Decrease the number of shuffle partitions to 1
- ◻ Switch the pool to a single-node configuration

> Broadcasting the small table sends it to every executor, avoids a shuffle of the 2 TB side and removes the skewed partitions that typically cause executor OOM.

**Q53.** A pipeline copies 60 tables sequentially from SQL Server each night and takes six hours. The largest table is 500 million rows. Which two settings most directly shorten the run?

- ✅ Run the ForEach in parallel with a batch count, and set a partition option with a degree of copy parallelism on the big table's Copy activity
- ◻ Enable staging and compression on every Copy
- ◻ Add a Wait activity between tables to reduce source load
- ◻ Move the pipeline to a workspace on a larger capacity

> ForEach runs iterations concurrently when sequential is off (batch count up to 50), and Copy's partition option (physical partitions or dynamic range) with parallel copies splits the big table read into concurrent chunks.

**Q54.** A warehouse report query that joins two large fact tables has become slow over the past month. What should you examine first?

- ✅ The queryinsights views (exec_requests_history and long_running_queries) and whether table statistics are current
- ◻ The lakehouse table maintenance history
- ◻ The Eventhouse caching policy
- ◻ The deployment pipeline comparison between stages

> Query insights is the warehouse's built-in telemetry: it reveals the query's duration trend, row counts and status, and stale or missing statistics are the usual reason plans degrade as data grows.

**Q55.** Dashboards over an Eventhouse are fast for data from the last day but slow for a 14-day trend, and the retention policy is 365 days. What should you change?

- ✅ Extend the table's caching policy so the hot cache covers at least 14 days
- ◻ Shorten the retention policy to 14 days
- ◻ Lower the IngestionBatching time span
- ◻ Add a OneLake shortcut to the table

> The caching policy decides how many days of data sit on local SSD (hot cache); queries over data outside it read from slower storage, so extending it to cover the dashboard window fixes the trend query.

**Q56.** Dozens of analysts run short exploratory notebooks all day. Each notebook starts its own Spark session, which wastes capacity and makes people wait. Which workspace setting helps most?

- ✅ Enable high concurrency mode so multiple notebooks share one Spark session
- ◻ Increase the Spark session timeout to 12 hours
- ◻ Switch every notebook to a Spark job definition
- ◻ Enable the Native execution engine

> High concurrency mode lets notebooks from the same user (and, in pipelines, multiple notebooks) share a single Spark session, cutting session start-up overhead and idle compute.

**Q57.** A team wants to VACUUM a staging Delta table with a one-day retention to save storage, but the maintenance request fails. What must they do, and what is the risk?

- ✅ Set spark.databricks.delta.retentionDurationCheck.enabled to false in the environment's Spark properties; the risk is breaking time travel and concurrent readers of older files
- ◻ Run OPTIMIZE first; VACUUM only works on compacted tables
- ◻ Convert the table to a warehouse table, which supports shorter retention
- ◻ Enable V-Order, which shortens the minimum retention to one day

> Fabric refuses VACUUM intervals under 7 days by default; disabling the retention duration check allows it, at the cost of losing time-travel history and possibly deleting files a long-running reader still needs.

**Q58.** At 9 a.m. report users see the error 'Your organization's Fabric compute capacity has exceeded its limits. Try again later' while a 3 a.m. pipeline is still running. Where do you confirm throttling and what caused it?

- ✅ Open the Capacity Metrics app Compute page: the Throttling and Overages charts and the timepoint drill-through show the smoothed usage and which operations consumed it
- ◻ Open the Monitoring hub; the pipeline run will show the rejected report queries
- ◻ Check the Purview audit log for CapacityLimitExceeded events
- ◻ Query workspace monitoring, which stores capacity utilization per item

> CapacityLimitExceeded is the throttling error; the Capacity Metrics app's Compute page shows the throttling stage, carryforward overages and, through the timepoint page, the interactive and background operations behind it.

**Q59.** On a Fabric capacity, which level of smoothed future usage causes new interactive operations to be rejected while background operations are still allowed to start?

- ✅ Between 60 minutes and 24 hours of future capacity consumed
- ◻ Between 10 and 60 minutes of future capacity consumed
- ◻ Any usage above 100% of the SKU in a single timepoint
- ◻ More than 24 hours of future capacity consumed

> The second throttling stage, interactive rejection, applies when smoothed usage exceeds 60 minutes and up to 24 hours of future capacity; background jobs can still start in that stage.

---

## Databricks Data Engineer Associate

**Exam:** Databricks Certified Data Engineer Associate (DE Associate) · 45 scored multiple choice (up to 10 unscored items may be added) questions · 90 minutes · passing Not published by Databricks; commonly reported as about 70% · US$200 plus applicable taxes; retakes cost the full fee after a 14-day wait  
**Official page:** https://www.databricks.com/learn/certification/data-engineer-associate

**Domains and weights:** Databricks Intelligence Platform (6%) · Data Ingestion and Loading (21%) · Data Transformation and Modeling (22%) · Working with Lakeflow Jobs (16%) · Implementing CI/CD (10%) · Troubleshooting, Monitoring, and Optimization (10%) · Governance and Security (15%)

**Free resources listed:**
- Databricks Certified Data Engineer Associate (official exam page) (free): https://www.databricks.com/learn/certification/data-engineer-associate
- Exam Guide: Databricks Certified Data Engineer Associate (PDF, August 2026) (free): https://www.databricks.com/sites/default/files/2026-10/Databricks-Certified-Data-Engineer-Associate-Exam-Guide-August-2026.pdf
- AI Prep Guide for any Databricks certification (PDF) (free): https://www.databricks.com/sites/default/files/2026-06/ai-prep-guide-any-databricks-certification.pdf
- Databricks Free Edition (free): https://docs.databricks.com/aws/en/getting-started/free-edition
- Get Started with Databricks for Data Engineering (self-paced course) (free): https://www.databricks.com/training/catalog/get-started-with-databricks-for-data-engineering-1511
- Databricks Academy self-paced courses named in the exam guide (free): https://www.databricks.com/learn/training/login
- Databricks documentation (free): https://docs.databricks.com/aws/en/
- Databricks certification FAQ (free): https://www.databricks.com/learn/certification/faq

### Databricks Intelligence Platform (6%, 5 questions)

**Q1.** A new team member asks where the Databricks web application, notebook editor and job scheduler actually run, and where the clusters that process their data run. Which description of the Databricks architecture is correct?

- ✅ The control plane (web app, notebooks, scheduler, metadata) is hosted in the Databricks account; classic compute runs in the customer's cloud account and serverless compute runs in the Databricks account
- ◻ Everything, including all compute, runs inside the customer's cloud account
- ◻ Everything, including the control plane, runs on virtual machines the customer must provision and patch
- ◻ The control plane runs in the customer's account and the data plane runs in the Databricks account

> Databricks splits the platform into a control plane that Databricks hosts and operates, and a compute plane where data is processed: classic compute lives in your own cloud subscription, serverless compute lives in a Databricks-managed account with network isolation.

**Q2.** A nightly ETL notebook runs for 40 minutes and nobody interacts with it. The team currently runs it on an all-purpose cluster that stays up all night. What is the most cost-effective change?

- ✅ Run it as a Lakeflow Job on job compute (or serverless) so the cluster is created for the run and terminated when it finishes
- ◻ Keep the all-purpose cluster but add more worker nodes so the notebook finishes faster
- ◻ Move the notebook to a SQL warehouse
- ◻ Pin the all-purpose cluster so it never auto-terminates

> Job compute is created for a single job run and removed when the run ends, and it carries a lower DBU rate than all-purpose compute; serverless jobs go further by removing cluster start-up management entirely.

**Q3.** A data engineer stores raw Parquet files in cloud storage and wants concurrent writers, rollback after a bad load, and an audit history of changes without building any of that themselves. Which platform component provides this?

- ✅ Delta Lake, the open table format whose transaction log gives ACID transactions, time travel and schema enforcement
- ◻ Plain Parquet directories with a _SUCCESS file written after each job
- ◻ Unity Catalog, which versions the data files for every table
- ◻ The Databricks File System (DBFS) root, which keeps a copy of every write

> Delta Lake adds a transaction log (_delta_log) on top of Parquet files, so every write is an atomic commit, readers see a consistent snapshot, and old versions can be queried or restored.

**Q4.** A query references the table sales.orders.line_items. How does Unity Catalog interpret this three-part name?

- ✅ catalog sales, schema orders, table line_items
- ◻ database sales, table orders, column line_items
- ◻ workspace sales, schema orders, table line_items
- ◻ metastore sales, catalog orders, schema line_items

> Unity Catalog uses a three-level namespace of catalog.schema.table (schema and database are synonyms), all living in a metastore that is attached to one or more workspaces in a region.

**Q5.** Several analysts and engineers need to share one interactive cluster that enforces Unity Catalog permissions between them and runs Python and SQL notebooks. Which compute access mode should the cluster use?

- ✅ Standard access mode (formerly Shared), which isolates users on a shared cluster with Unity Catalog governance
- ◻ Dedicated access mode (formerly Single user), assigned to one of the engineers
- ◻ No isolation shared mode, which gives everyone full access to the cluster's resources
- ◻ A SQL warehouse, because only warehouses support multiple users

> Standard access mode is the multi-user, Unity Catalog-enabled mode: users share the cluster but cannot see each other's data or credentials, and Python and SQL are supported.

### Data Ingestion and Loading (21%, 12 questions)

**Q6.** An analyst has a 20 MB CSV file on their laptop and wants it as a Unity Catalog table in a few clicks, without writing code. What should they use?

- ✅ The Add data UI to create or modify a table from a file upload into a chosen catalog and schema
- ◻ A COPY INTO statement pointing at their laptop's file path
- ◻ An Auto Loader stream reading from C:\Users on the laptop
- ◻ A Lakeflow Connect managed connector for local files

> The file upload UI (Catalog Explorer, Add data) lets a user drag in local files, preview and adjust column types, and create or append to a Unity Catalog table with no code.

**Q7.** A job runs every hour and must load any new CSV files from a cloud storage folder into an existing Delta table. Files already loaded must never be inserted twice, even if the job is rerun. The folder holds a few thousand files. Which approach fits best?

- ✅ COPY INTO the target table from the folder, which tracks loaded files and skips them on reruns
- ◻ INSERT INTO ... SELECT * FROM csv.`/folder/` on every run
- ◻ A one-off CREATE TABLE AS SELECT each hour that replaces the table
- ◻ A manual spark.read.csv followed by append, keeping a spreadsheet of loaded files

> COPY INTO is idempotent: it records which files it has already loaded into the target table and only ingests new ones, which is exactly the hourly incremental-load pattern for a modest number of files.

**Q8.** A pipeline must ingest JSON files that arrive continuously in a cloud storage bucket that already contains millions of files, with schema inference and the ability to resume after failure. Which Databricks feature is designed for this?

- ✅ Auto Loader (the cloudFiles Structured Streaming source) with a schema location and checkpoint
- ◻ COPY INTO run on a schedule
- ◻ spark.read.json over the whole bucket every run
- ◻ A JDBC connection to the storage bucket

> Auto Loader incrementally discovers new files at very large scale, tracks what it has processed in a checkpoint (a RocksDB store), infers and evolves the schema, and is the recommended tool for millions of files or streaming ingestion.

**Q9.** A team likes Auto Loader's file tracking but wants to run it once a night as a batch that processes everything new and then stops, instead of keeping a cluster running. How should they configure the stream writer?

- ✅ Use .trigger(availableNow=True) so the stream processes all available new files in batches and then shuts down
- ◻ Use .trigger(processingTime='24 hours') so it fires once a day
- ◻ Set outputMode('complete') so the stream finishes after one pass
- ◻ Replace Auto Loader with a plain spark.read, because Auto Loader cannot run in batch

> The availableNow trigger turns a streaming source into an incremental batch: it consumes everything that has arrived since the last checkpoint, respecting rate limits, and then stops, which pairs perfectly with a scheduled Lakeflow Job.

**Q10.** An Auto Loader stream keeps failing whenever the upstream vendor adds a new field to the JSON. The team wants the stream to keep running, keep the known columns stable, and still capture any unexpected fields somewhere for later review. Which option meets this?

- ✅ Set cloudFiles.schemaEvolutionMode to rescue, so unexpected columns are captured in the _rescued_data column without changing the table schema
- ◻ Keep the default addNewColumns mode, which never fails on new columns
- ◻ Set cloudFiles.schemaEvolutionMode to failOnNewColumns
- ◻ Set cloudFiles.inferColumnTypes to false

> In rescue mode the schema is frozen; any data that does not fit (new columns, type mismatches) is stored as JSON in the _rescued_data column, so nothing is lost and the stream does not stop.

**Q11.** An Auto Loader stream on a bucket with tens of millions of files is slow to notice new arrivals and the cloud storage list-operation bill is rising. Which change addresses both problems?

- ✅ Switch from directory listing to file notification mode (file events), so arrivals are pushed instead of discovered by listing
- ◻ Increase the cluster size so the directory listing runs faster
- ◻ Lower the trigger interval so the listing happens more often
- ◻ Move the stream to COPY INTO on a tighter schedule

> File notification mode subscribes to storage events (or uses Databricks-managed file events on the external location), so new files are discovered without scanning the directory, cutting both latency and listing costs.

**Q12.** A company needs daily Salesforce opportunity data in Unity Catalog. They have no appetite to write and maintain API pagination, rate-limit handling and incremental logic. Which option should the data engineer recommend?

- ✅ A Lakeflow Connect managed connector for Salesforce, which runs as a managed ingestion pipeline into Unity Catalog tables
- ◻ A notebook with a hand-written REST client and a scheduled job
- ◻ Auto Loader pointed at Salesforce
- ◻ COPY INTO from the Salesforce API

> Managed connectors are fully managed, incremental ingestion pipelines for SaaS applications and databases; Salesforce is one of the supported sources, so the team gets governed Delta tables without custom code.

**Q13.** A Lakeflow Connect managed connector will replicate tables from an on-premises SQL Server database using change data capture. Which extra component does a database connector use that a SaaS connector does not?

- ✅ An ingestion gateway that runs in the customer's network and extracts change data before the ingestion pipeline loads it
- ◻ A dedicated SQL warehouse to host the gateway
- ◻ A Delta Sharing recipient configured on the SQL Server
- ◻ A DBFS mount of the database's data files

> Database managed connectors use an ingestion gateway (classic compute running in your cloud network) to capture snapshots and change-tracking or CDC data from the source, staged for the ingestion pipeline that writes the Unity Catalog tables.

**Q14.** A small third-party vendor exposes a paginated REST API with no Lakeflow Connect connector and no file export. The data must be landed in a Unity Catalog table every morning. Which approach is appropriate?

- ✅ A notebook that calls the API with a Python HTTP client, builds a DataFrame and writes a Delta table, scheduled with Lakeflow Jobs
- ◻ Auto Loader with cloudFiles.format set to rest
- ◻ A Lakeflow Connect managed connector, which supports any HTTP endpoint
- ◻ A SQL warehouse query using read_files on the API URL

> When no connector exists, the exam guide expects you to use JDBC, ODBC or REST clients in notebooks to land data in storage or directly in Unity Catalog tables, orchestrated and scheduled with Lakeflow Jobs.

**Q15.** A bronze table has a string column payload that holds JSON such as {"customer":{"id":42,"address":{"city":"Denver"}}}. In Spark SQL on Databricks, what is the shortest way to read the city from each row?

- ✅ SELECT payload:customer.address.city FROM bronze
- ◻ SELECT payload.customer.address.city FROM bronze
- ◻ SELECT explode(payload) FROM bronze
- ◻ SELECT get_json_object(payload) FROM bronze

> The colon syntax (column:path) extracts fields from JSON strings directly in Spark SQL on Databricks, returning a string you can cast; it is the idiomatic shorthand for semi-structured data.

**Q16.** A streaming job reads from Kafka with spark.readStream and writes to a Delta table with writeStream. The engineer omitted the checkpointLocation option and the write failed. What does the checkpoint provide?

- ✅ Durable storage of the source offsets and stream state so the query can restart exactly where it stopped without duplicating or losing data
- ◻ A copy of the Delta table used for time travel
- ◻ The schema of the Kafka topic
- ◻ A cache that speeds up reads from Kafka

> Structured Streaming writes its progress (offsets consumed, aggregation state) to the checkpoint location, which is what makes restarts and exactly-once delivery into Delta possible; Databricks requires it for streaming writes.

**Q17.** A data engineer must pick an ingestion method for 300 new CSV files per day that land in an ADLS container, with occasional schema drift, loaded incrementally into a Declarative Pipeline that other tables depend on. Which is the best fit?

- ✅ A streaming table defined with Auto Loader, for example CREATE OR REFRESH STREAMING TABLE raw AS SELECT * FROM STREAM read_files('abfss://.../landing', format => 'csv')
- ◻ A Lakeflow Connect managed connector for ADLS
- ◻ A JDBC read of the container on a scheduled notebook
- ◻ A materialized view over spark.read.csv of the container

> Auto Loader inside a Declarative Pipeline streaming table gives incremental file discovery, schema inference with evolution, and managed checkpoints, and the table can feed downstream silver and gold objects in the same pipeline.

### Data Transformation and Modeling (22%, 14 questions)

**Q18.** A bronze DataFrame of orders contains rows where order_id is null. Before writing the silver table, the engineer must remove only those rows. Which PySpark call does that?

- ✅ df.na.drop(subset=["order_id"])
- ◻ df.na.fill(0, subset=["order_id"])
- ◻ df.dropDuplicates(["order_id"])
- ◻ df.filter(col("order_id").isNull())

> na.drop (alias dropna) removes rows with nulls; with subset it only considers the listed columns, so rows with a null order_id are dropped and other nulls are untouched.

**Q19.** The silver table needs the column cust_nm renamed to customer_name. Which DataFrame method renames a column without touching the others?

- ✅ df.withColumnRenamed("cust_nm", "customer_name")
- ◻ df.withColumn("cust_nm", "customer_name")
- ◻ df.select("customer_name")
- ◻ df.drop("cust_nm")

> withColumnRenamed returns a new DataFrame with the one column renamed and everything else unchanged.

**Q20.** Each row of an events DataFrame has an items column that is an array of structs. The gold model requires one row per item. Which function achieves this?

- ✅ explode(col("items"))
- ◻ split(col("items"), ",")
- ◻ flatten(col("items"))
- ◻ array_contains(col("items"), item)

> explode produces one output row per element of the array (or map), repeating the other columns, which is the standard way to normalise nested arrays into rows.

**Q21.** A customer table received the same customer several times with identical customer_id and email but different ingestion timestamps. The team wants exactly one row per customer_id and email combination. Which call is correct?

- ✅ df.dropDuplicates(["customer_id", "email"])
- ◻ df.distinct()
- ◻ df.groupBy("customer_id").count()
- ◻ df.dropna(subset=["customer_id", "email"])

> dropDuplicates with a column list keeps the first row seen for each distinct combination of those columns, ignoring differences in the other columns such as the timestamp.

**Q22.** An analyst needs a quick estimate of how many distinct device IDs appear in a 5-billion-row table and is happy with a small error margin if the query is much faster. Which function fits?

- ✅ approx_count_distinct(device_id)
- ◻ count(distinct device_id)
- ◻ count(device_id)
- ◻ summary(device_id)

> approx_count_distinct uses the HyperLogLog algorithm to estimate cardinality in a single pass with bounded memory, trading a small configurable error (default about 5%) for speed on very large data.

**Q23.** A 2 TB fact table is joined to a 5 MB country lookup table. The join is slow because Spark shuffles both sides. What is the simplest way to make the join avoid the shuffle?

- ✅ Use a broadcast join hint on the small table, for example fact.join(broadcast(countries), "country_code")
- ◻ Increase spark.sql.shuffle.partitions to 2000
- ◻ Repartition the fact table by country_code before the join
- ◻ Convert the join to a cross join followed by a filter

> Broadcasting sends the small table to every executor so each partition of the large table joins locally, removing the shuffle of the 2 TB side; Spark does this automatically below spark.sql.autoBroadcastJoinThreshold (default 10 MB), and the hint forces it.

**Q24.** Two DataFrames with the same columns in a different order must be combined into one, keeping all rows including duplicates. The engineer used df1.union(df2) and found values landing in the wrong columns. What should they use instead?

- ✅ df1.unionByName(df2), which matches columns by name rather than position
- ◻ df1.join(df2, how="outer")
- ◻ df1.union(df2).distinct()
- ◻ df1.crossJoin(df2)

> DataFrame.union is positional: it stacks the second DataFrame underneath the first column by column regardless of names. unionByName resolves by column name, which fixes the misalignment while keeping duplicates.

**Q25.** A marketing model needs every combination of 12 product sizes and 30 colours as rows for a planning table. Which operation produces the 360 rows?

- ✅ sizes.crossJoin(colours)
- ◻ sizes.join(colours, "id", "inner")
- ◻ sizes.union(colours)
- ◻ sizes.join(colours, "id", "left_anti")

> A cross join (Cartesian product) pairs each row of one DataFrame with every row of the other, giving 12 times 30 rows, which is exactly what a combination table needs.

**Q26.** A small nightly aggregation job over 2 GB of data creates 200 tasks in its shuffle stage, most of which finish in under a second, and the stage overhead dominates the runtime. Which setting is the usual lever to reduce the number of tiny tasks?

- ✅ Lower spark.sql.shuffle.partitions from its default of 200 to a value that matches the data size
- ◻ Increase spark.executor.memory
- ◻ Increase spark.default.parallelism
- ◻ Raise spark.sql.autoBroadcastJoinThreshold

> spark.sql.shuffle.partitions (default 200) sets the number of partitions after a shuffle for DataFrame and SQL operations; for small data, fewer partitions mean fewer, better-filled tasks and less scheduling overhead.

**Q27.** A gold-layer dashboard runs a heavy aggregation over a 500 GB silver table dozens of times per hour. The silver data changes about once an hour. BI users complain the dashboard is slow. Which gold object should the engineer create?

- ✅ A materialized view, which stores the precomputed result and is refreshed on a schedule or by a pipeline, incrementally where possible
- ◻ A regular view, because views are always faster than tables
- ◻ A streaming table reading from the silver table
- ◻ A temporary view created in the dashboard query

> A materialized view caches the aggregated result as a Delta table managed by Unity Catalog and refreshes it when the source changes, so dozens of dashboard reads per hour hit precomputed data instead of re-aggregating 500 GB.

**Q28.** A Declarative Pipeline must maintain a silver orders table that is fed by an append-only stream of order events, with new events processed incrementally rather than recomputing the whole table. Which object type and syntax is correct?

- ✅ A streaming table: CREATE OR REFRESH STREAMING TABLE silver_orders AS SELECT ... FROM STREAM bronze_orders
- ◻ A materialized view: CREATE OR REFRESH MATERIALIZED VIEW silver_orders AS SELECT ... FROM bronze_orders
- ◻ A temporary view: CREATE TEMPORARY VIEW silver_orders AS SELECT ... FROM bronze_orders
- ◻ A plain Delta table rebuilt with CREATE OR REPLACE TABLE each run

> Streaming tables read their sources incrementally with the STREAM() keyword (or spark.readStream in Python), appending only new records on each update, which is the right model for append-only event feeds.

**Q29.** A pipeline must reject silver records whose email is null but keep processing the rest, and record how many were rejected. Which Declarative Pipeline expectation does this?

- ✅ CONSTRAINT valid_email EXPECT (email IS NOT NULL) ON VIOLATION DROP ROW
- ◻ CONSTRAINT valid_email EXPECT (email IS NOT NULL) ON VIOLATION FAIL UPDATE
- ◻ CONSTRAINT valid_email EXPECT (email IS NOT NULL)
- ◻ ALTER TABLE silver ADD CONSTRAINT valid_email CHECK (email IS NOT NULL)

> ON VIOLATION DROP ROW removes the failing rows from the target while the update continues, and the pipeline event log records the number of violations for the expectation.

**Q30.** A gold table must never contain a negative quantity, and any job that tries to write one should fail immediately so the error is caught at the source. Which Delta Lake feature enforces this on every write, from any tool?

- ✅ ALTER TABLE gold.sales ADD CONSTRAINT positive_qty CHECK (quantity > 0)
- ◻ A Declarative Pipeline expectation with ON VIOLATION DROP ROW
- ◻ A WHERE quantity > 0 filter in the dashboard query
- ◻ A comment on the column documenting the rule

> Delta CHECK constraints are table properties enforced by the Delta writer on every INSERT, UPDATE and MERGE from any client, so a violating write fails rather than landing bad data.

**Q31.** Each night a batch of customer updates arrives in a staging table. Existing customers must be updated, new ones inserted, and customers flagged is_deleted removed from the silver table, all in one atomic operation. Which statement is designed for this?

- ✅ MERGE INTO silver.customers t USING staging s ON t.id = s.id WHEN MATCHED AND s.is_deleted THEN DELETE WHEN MATCHED THEN UPDATE SET * WHEN NOT MATCHED THEN INSERT *
- ◻ INSERT OVERWRITE silver.customers SELECT * FROM staging
- ◻ INSERT INTO silver.customers SELECT * FROM staging
- ◻ CREATE OR REPLACE TABLE silver.customers AS SELECT * FROM staging

> MERGE INTO performs an upsert in a single ACID transaction with separate clauses for matched updates, matched deletes and unmatched inserts, which is the Delta Lake way to apply incremental change sets.

### Working with Lakeflow Jobs (16%, 9 questions)

**Q32.** A workflow must first run a Declarative Pipeline that refreshes silver and gold tables and then refresh an AI/BI dashboard that reads the gold tables. How should the Lakeflow Job be built?

- ✅ Two tasks: a Pipeline task, then a Dashboard task that depends on it
- ◻ One notebook task that calls the pipeline API and then sleeps until the dashboard reloads
- ◻ Two separate jobs with no dependency, scheduled ten minutes apart
- ◻ A SQL query task that runs the pipeline's SQL and the dashboard's queries

> Lakeflow Jobs model work as a directed acyclic graph of tasks; the pipeline task runs a pipeline update and the dashboard task refreshes a dashboard, and the Depends on setting makes the second wait for the first.

**Q33.** A job has an extract task followed by a cleanup task that deletes temporary files. The cleanup must run whether the extract succeeded or failed. Which Run if dependencies setting should the cleanup task use?

- ✅ All done
- ◻ All succeeded
- ◻ At least one succeeded
- ◻ None failed

> All done runs the task once every upstream dependency has finished regardless of outcome, which is exactly the always-run cleanup pattern.

**Q34.** A notebook task calls an external API that intermittently times out. Reruns almost always succeed. Which configuration minimises manual intervention?

- ✅ Set task retries (for example 3) with a retry interval so the task re-executes automatically on failure
- ◻ Raise the job's maximum concurrent runs so another run can take over
- ◻ Switch the job trigger to continuous
- ◻ Add a second identical task in parallel

> Retries are configured per task: on failure the task is retried up to the chosen count after the interval, so a transient API hiccup resolves itself without a human repairing the run.

**Q35.** A job should load a file only if an upstream task found new records, otherwise skip the expensive load. The upstream task publishes new_rows with dbutils.jobs.taskValues.set. Which task implements the branch?

- ✅ An If/else condition task whose expression compares {{tasks.check.values.new_rows}} with 0, with the load task depending on the true branch
- ◻ A For each task iterating over the row count
- ◻ A Run job task that calls the load job unconditionally
- ◻ A second notebook task that checks the value and calls sys.exit if it is 0

> If/else condition tasks evaluate an expression built from dynamic value references (job parameters or task values) and route downstream tasks to the true or false outcome, which is the supported branching mechanism.

**Q36.** An upstream team refreshes a Unity Catalog table at irregular times during the day. A downstream job must run shortly after each refresh, without polling on a schedule and without missing updates. Which trigger type is appropriate?

- ✅ A table update trigger that monitors the Unity Catalog table and starts a run when it changes
- ◻ A scheduled trigger every 5 minutes
- ◻ A continuous trigger
- ◻ A file arrival trigger on the job's own output location

> Table update triggers start a run when the monitored Unity Catalog table (or tables) receive new commits, which is the data-driven trigger for table dependencies.

**Q37.** Finance reports must be produced at 06:00 every weekday in the New York time zone, after the overnight loads, which reliably finish by 04:00. Which trigger and expression fit?

- ✅ A scheduled trigger with Quartz cron 0 0 6 ? * MON-FRI and time zone America/New_York
- ◻ A file arrival trigger watching the reports folder
- ◻ A continuous trigger with a 24-hour timeout
- ◻ A table update trigger on the finance gold table with a 6 am condition

> When upstream timing is predictable, a time-based trigger is simplest; Lakeflow Jobs schedules use Quartz cron syntax (seconds, minutes, hours, day of month, month, day of week) and an explicit time zone.

**Q38.** The same job must run against the dev catalog in development and the prod catalog in production, with the catalog name supplied at run time and visible to every task. Which mechanism should be used?

- ✅ A job parameter such as catalog that each notebook reads with dbutils.widgets.get or {{job.parameters.catalog}} in task settings
- ◻ A task value set by the first task and read by the others
- ◻ Hard-coding the catalog in each notebook and keeping two copies of the job
- ◻ A Spark configuration key set on the cluster

> Job parameters are defined once at the job level, can be overridden per run (manually, by the API or by a bundle target), and are automatically available to every task as widgets, arguments or dynamic references.

**Q39.** A run of a 12-task job failed at task 9 after 50 minutes because of a bad configuration value. The team fixes the value and wants to finish the run without redoing the first 8 tasks. What should they do?

- ✅ Use Repair run on the failed run, which reruns only the failed and skipped tasks and keeps the successful ones
- ◻ Run the job again from the start
- ◻ Clone the job and delete the first eight tasks
- ◻ Enable queueing so the next run starts automatically

> Repair run lets you rerun a subset of tasks (by default the failed and skipped ones) within the same job run, reusing the successful upstream results and optionally supplying new parameters.

**Q40.** A production job needs isolated, reproducible compute for each run and the lowest cost per DBU, and it must not compete with analysts using interactive clusters. Which compute choice is recommended?

- ✅ Job compute (a new job cluster defined in the task, or serverless compute for jobs) created for the run and terminated afterwards
- ◻ The team's shared all-purpose cluster, selected in the task
- ◻ A SQL warehouse for all tasks
- ◻ A single-node all-purpose cluster pinned so it never terminates

> Job compute is created per run from the task's cluster definition (or provided serverlessly), isolating the job from interactive users, giving reproducible configuration and a lower DBU rate than all-purpose compute.

### Implementing CI/CD (10%, 6 questions)

**Q41.** A data engineer is working in a Databricks Git folder linked to the team's GitHub repository. They need to start work on a new feature without affecting the main branch, then share it for review. What is the correct sequence inside the Databricks workspace?

- ✅ Open the Git dialog, create a new branch from main, make changes, commit and push, then open a pull request in the Git provider
- ◻ Edit directly on main, then export the notebook as a file and email it for review
- ◻ Create a second Git folder for the feature and copy the files across
- ◻ Use the notebook's revision history as the branch

> Databricks Git folders (formerly Repos) support branch creation and switching, commit and push, pull, and conflict resolution in the workspace UI; the pull request itself is created in the Git provider from the pushed branch.

**Q42.** Two engineers share a Git folder branch. One of them pushed changes from their laptop, and the other sees an out-of-date notebook in the workspace. What should the second engineer do in the Git dialog?

- ✅ Pull the branch to bring the latest remote commits into the Git folder, resolving any conflicts if prompted
- ◻ Push, which overwrites the remote with the workspace copy
- ◻ Create a new branch, which refreshes the files
- ◻ Delete the Git folder and clone it again before every edit

> Pull fetches and merges the remote branch into the workspace copy; if both sides changed the same lines, Databricks shows a merge conflict view where you choose which version to keep.

**Q43.** A team deploys the same job to dev, test and prod workspaces with a Declarative Automation Bundle (formerly Databricks Asset Bundles). Each environment must write to a different catalog, but the job definition must stay in one file. How is this expressed?

- ✅ Declare a variable (for example catalog) in databricks.yml with a default, reference it as ${var.catalog} in the job definition, and override its value in each target's configuration
- ◻ Create three copies of databricks.yml, one per environment
- ◻ Hard-code the prod catalog and let dev users change it in the UI after deployment
- ◻ Use a notebook widget and ask the operator to type the catalog on every run

> Bundles support variables with defaults and per-target overrides, so the resource definitions are written once and the environment-specific values live in the targets block.

**Q44.** A CI pipeline should check a bundle for configuration errors and then release it to the production target. Which Databricks CLI command sequence is correct?

- ✅ databricks bundle validate, then databricks bundle deploy -t prod (and optionally databricks bundle run -t prod job_key)
- ◻ databricks bundle init, then databricks bundle destroy -t prod
- ◻ databricks jobs create --json-file databricks.yml
- ◻ databricks workspace import databricks.yml

> validate checks the bundle configuration and resolves variables; deploy with -t selects the target and creates or updates the declared resources in that workspace; run launches a job or pipeline from the deployed bundle.

**Q45.** A bundle variable db_password must be supplied by GitHub Actions secrets at deploy time and must never appear in databricks.yml or the repository. How should the value be provided?

- ✅ Export an environment variable named BUNDLE_VAR_db_password in the CI job so the CLI injects it into the declared variable
- ◻ Put the password in the default of the variable and rely on repository permissions
- ◻ Commit an encrypted string produced by databricks bundle encrypt
- ◻ Store the password in a notebook cell and reference the notebook from the bundle

> The Databricks CLI resolves bundle variables from environment variables prefixed BUNDLE_VAR_, so a CI secret can be mapped to the variable without touching source files; --var="name=value" on the command line is the other option.

**Q46.** After deploying a bundle to the dev target, an engineer notices the job name in the workspace is [dev jsmith] nightly_load and its schedule is paused. Why?

- ✅ The dev target uses development mode, which prefixes resource names with the user and pauses schedules so developers can deploy side by side without triggering production-like runs
- ◻ The deploy failed partway and left a placeholder
- ◻ Someone edited the job in the UI after the deploy
- ◻ Development mode is misconfigured; names should never be changed

> mode: development is designed for individual developer deployments: it namespaces resources per user, pauses schedules and triggers, and relaxes checks so multiple engineers can work in one workspace.

### Troubleshooting, Monitoring, and Optimization (10%, 6 questions)

**Q47.** A manager says the nightly job 'feels slower lately'. Where in Lakeflow Jobs can an engineer compare recent run durations against earlier ones without writing any code?

- ✅ The job's run history view (including the matrix view), which plots each run's duration and status over time
- ◻ The Spark UI of the most recent run only
- ◻ The cluster event log
- ◻ The Unity Catalog lineage tab

> The job run history shows every run with start time, duration and outcome, and the matrix view visualises per-task durations across runs, making trends and the point of degradation visible at a glance.

**Q48.** In a run's task graph, task load_gold shows the status Upstream failed and task clean_silver shows Failed. What should the engineer fix first?

- ✅ The clean_silver task, because load_gold never ran; it was skipped only because its dependency failed
- ◻ The load_gold task, because it is the last one in the graph
- ◻ The job's schedule, because the run started too early
- ◻ The dashboard task, because it never refreshed

> Upstream failed means the task did not execute because a dependency failed; the real error is in the failed upstream task, which is the first place to look.

**Q49.** In the Spark UI, a join stage shows most tasks completing in 20 seconds while two tasks run for 15 minutes with shuffle read sizes 50 times the median. What is the most likely cause?

- ✅ Data skew: a few join keys hold most of the rows, so those partitions are far larger than the rest
- ◻ Too few executors
- ◻ Disk spill caused by an undersized driver
- ◻ A missing checkpoint location

> A handful of long-running tasks with disproportionate shuffle read is the signature of key skew; AQE can split skewed partitions for sort-merge and shuffle-hash joins, and otherwise salting the key or broadcasting the small side helps.

**Q50.** A large Delta table is frequently filtered by customer_id and event_date, but the right partitioning scheme keeps changing as query patterns evolve. Which Delta feature should replace Hive-style partitioning and Z-ordering here?

- ✅ Liquid clustering with CLUSTER BY (customer_id, event_date), whose keys can be changed later without rewriting the table
- ◻ Partitioning by customer_id, which has millions of distinct values
- ◻ Running VACUUM more often
- ◻ Increasing the number of files with a small target file size

> Liquid clustering replaces partitioning and ZORDER with incremental, flexible data layout: you can alter the clustering columns as patterns change, and OPTIMIZE clusters only new data incrementally.

**Q51.** A team has dozens of Unity Catalog managed tables and keeps forgetting to run OPTIMIZE and VACUUM, leading to small-file problems and ballooning storage. What is the least-effort fix?

- ✅ Enable predictive optimization (at the account, catalog or schema level), which automatically runs OPTIMIZE, VACUUM and statistics collection on managed tables as needed
- ◻ Add OPTIMIZE and VACUUM commands to the end of every notebook
- ◻ Convert the tables to external tables
- ◻ Set a smaller target file size on each table

> Predictive optimization is a Unity Catalog feature that observes table usage and schedules maintenance (OPTIMIZE, VACUUM, ANALYZE) automatically on managed tables, billed on serverless compute, with no jobs to write.

**Q52.** A notebook task fails with an out-of-memory error on the driver after the line result = big_df.collect() while the executors show plenty of free memory. What is the right fix?

- ✅ Avoid pulling the whole DataFrame to the driver: write it to a table, aggregate first, or use limit or display for inspection
- ◻ Increase spark.executor.memory
- ◻ Add more worker nodes
- ◻ Enable autoscaling

> collect brings every row to the single driver process; when the result does not fit in driver memory the driver dies, no matter how large the cluster is. Keep large data distributed and only collect small results.

### Governance and Security (15%, 8 questions)

**Q53.** A data engineer runs DROP TABLE on a Unity Catalog managed table by mistake and realises it two days later. What is the situation?

- ✅ The table can be recovered with UNDROP TABLE because managed table data is kept for a recovery period (7 days by default) before being deleted
- ◻ The data is gone immediately because managed tables delete their files on DROP
- ◻ Nothing was deleted because managed tables only remove the metadata
- ◻ Only the Delta transaction log was deleted; the Parquet files are still readable by path

> Dropping a managed table removes it from the catalog and schedules its files for deletion after a recovery window; within that window UNDROP TABLE restores both the metadata and the data.

**Q54.** A team must register existing Parquet-converted Delta files in an S3 bucket as a Unity Catalog table without copying them, because another system also writes to that path. Which statement and prerequisites are needed?

- ✅ CREATE TABLE cat.sch.events USING DELTA LOCATION 's3://bucket/events', with an external location (and storage credential) covering the path and CREATE EXTERNAL TABLE privilege on it
- ◻ CREATE TABLE cat.sch.events AS SELECT * FROM delta.`s3://bucket/events`
- ◻ A managed table, since Unity Catalog can only govern data it stores itself
- ◻ A DBFS mount of the bucket followed by CREATE TABLE on the mount point

> Specifying LOCATION creates an external table that points at the existing files; Unity Catalog allows the path only through a registered external location, which in turn uses a storage credential, and the user needs the CREATE EXTERNAL TABLE privilege on that location.

**Q55.** Analysts in the group analysts need read access to every current and future table in the schema sales.reporting, and nothing else. Which set of grants is correct and minimal?

- ✅ GRANT USE CATALOG ON CATALOG sales TO `analysts`; GRANT USE SCHEMA ON SCHEMA sales.reporting TO `analysts`; GRANT SELECT ON SCHEMA sales.reporting TO `analysts`
- ◻ GRANT SELECT ON CATALOG sales TO `analysts`
- ◻ GRANT ALL PRIVILEGES ON SCHEMA sales.reporting TO `analysts`
- ◻ GRANT SELECT ON TABLE sales.reporting.orders TO `analysts` for each existing table

> Unity Catalog privileges are inherited downward: SELECT granted on the schema applies to all current and future tables in it, but the group also needs USE CATALOG and USE SCHEMA to traverse the hierarchy.

**Q56.** A production job writes to gold tables. Today it runs as the engineer who created it, and it broke when she left the company. What is the recommended fix?

- ✅ Run the job as a service principal that has been granted the required privileges on the tables
- ◻ Run the job as the team lead's user account instead
- ◻ Grant ALL PRIVILEGES to all users on the gold schema so any owner works
- ◻ Disable Unity Catalog for the job's cluster

> Service principals are non-human identities designed for automation; a job owned by and run as a service principal is unaffected by staff changes and can be given exactly the privileges it needs.

**Q57.** Regional managers may only see rows of sales.gold.orders for their own region, while the group hq sees everything. Which Unity Catalog feature enforces this in the table itself, for every query tool?

- ✅ A row filter function attached with ALTER TABLE sales.gold.orders SET ROW FILTER region_filter ON (region)
- ◻ A separate view per region that managers must remember to use
- ◻ A dashboard filter set by the analyst
- ◻ A column mask on the region column

> Row filters are SQL user-defined functions registered on the table; Unity Catalog applies them transparently to every query from every client, returning only rows where the function is true for the current user.

**Q58.** Only members of finance_team may see full credit card numbers in a table; everyone else must see a masked value, with no need to duplicate the table. Which configuration should be used?

- ✅ Create a masking function that returns the real value when is_account_group_member('finance_team') is true and a masked string otherwise, then apply it with ALTER TABLE ... ALTER COLUMN credit_card_number SET MASK
- ◻ Create two copies of the table, one redacted
- ◻ GRANT SELECT on the column to finance_team and REVOKE it from everyone else
- ◻ Attach the column to an IAM role in the table properties

> Column masks are SQL functions bound to a column; Unity Catalog evaluates them per query so the same table serves masked and unmasked results according to the caller's group membership.

**Q59.** A company has hundreds of tables across several schemas with columns tagged pii. Security wants a single policy that masks every pii-tagged column for everyone except the privacy group, applied automatically to tables created in the future. Which feature is designed for this?

- ✅ A Unity Catalog attribute-based access control (ABAC) policy defined at the catalog or schema level that applies a mask to columns carrying the pii governed tag
- ◻ Writing ALTER TABLE ... SET MASK on each of the hundreds of tables
- ◻ A dynamic view for each table
- ◻ Encrypting the columns in the source system

> ABAC policies attach row filters or column masks to objects based on tags rather than to one table at a time, and because they are inherited down the hierarchy they cover existing and future tagged columns centrally.

**Q60.** A silver table is backed by files that an external system also needs to read directly, so it was created as an external table. The team now wants Databricks to manage its lifecycle and take advantage of predictive optimization, and the external system no longer needs direct access. What should they do, and what is a key caveat?

- ✅ Convert it with ALTER TABLE ... SET MANAGED; afterwards the data is in managed storage, and the conversion can be rolled back with UNSET MANAGED only within a limited window (14 days per the exam guide)
- ◻ Drop the external table and recreate it with CREATE TABLE AS SELECT; nothing else changes
- ◻ Nothing is needed because external tables already receive predictive optimization
- ◻ Change the LOCATION clause to a managed path with ALTER TABLE ... SET LOCATION

> SET MANAGED converts an external table to a Unity Catalog managed table in place, making it eligible for managed-table features; the exam guide notes a rollback with UNSET MANAGED that is available only for a limited period and has conditions.

---

## Databricks Data Engineer Professional

**Exam:** Databricks Certified Data Engineer Professional (Data Engineer Professional) · 60 scored multiple choice (unscored items may be added) questions · 120 minutes · passing Not published; Databricks sets it statistically and it can change. Plan for 70% or better · US$200 plus applicable taxes per attempt; retakes allowed after 14 days at full price  
**Official page:** https://www.databricks.com/learn/certification/data-engineer-professional

**Domains and weights:** Developing code for data processing using Python and SQL (23%) · Data ingestion and acquisition (12%) · Data manipulation (12%) · Monitoring and alerting (10%) · Cost and performance optimization (15%) · Ensuring data security and compliance (8%) · Data governance (5%) · Debugging and deploying (10%) · Data modeling (5%)

**Free resources listed:**
- Databricks Certified Data Engineer Professional exam guide (Oct 2026) (free): https://www.databricks.com/sites/default/files/2026-10/Databricks-Certified-Data-Engineer-Professional-Exam-Guide-9-Oct-2026.pdf
- Databricks AI Prep Guide (any Databricks exam) (free): https://www.databricks.com/sites/default/files/2026-06/ai-prep-guide-any-databricks-certification.pdf
- Databricks Free Edition (free): https://www.databricks.com/learn/free-edition
- Databricks Academy self-paced courses (login required) (free): https://www.databricks.com/learn/training/login
- Structured Streaming documentation (free): https://docs.databricks.com/aws/en/structured-streaming/
- Delta Lake documentation (free): https://docs.databricks.com/aws/en/delta/
- Unity Catalog documentation (free): https://docs.databricks.com/aws/en/data-governance/unity-catalog/
- Databricks Asset Bundles documentation (free): https://docs.databricks.com/aws/en/dev-tools/bundles/

### Developing code for data processing using Python and SQL (23%, 13 questions)

**Q1.** A gold object in a Lakeflow pipeline holds daily order totals. Dashboards read it every hour, and the totals must reflect late corrections to earlier days, not only newly appended rows. Which object should you define?

- ✅ A materialized view, refreshed on the pipeline schedule
- ◻ A streaming table reading the bronze orders table
- ◻ A temporary view over the bronze table
- ◻ A streaming table with a foreachBatch merge

> A materialized view recomputes (incrementally where it can) the full aggregate from its source on every refresh, so corrections to earlier days change the stored totals.

**Q2.** An hourly job reads new files from a bronze location with a Structured Streaming query and must process everything available, then shut down so the job cluster terminates. The team used trigger(once=True) and the job sometimes runs out of memory on big backlogs. What should they switch to?

- ✅ trigger(availableNow=True), which processes the backlog in multiple micro-batches then stops
- ◻ trigger(processingTime='1 hour'), so the stream polls once per hour
- ◻ trigger(continuous='1 second') for lower latency
- ◻ Removing the trigger so the default micro-batch trigger runs

> availableNow consumes all data present at start in rate-limited micro-batches (honouring options such as maxFilesPerTrigger) and then stops, which is exactly the incremental batch pattern.

**Q3.** A streaming aggregation was changed from counting events per key to summing an amount per key. On restart the query fails with a state schema incompatibility error at the existing checkpoint. What is the correct remediation?

- ✅ Start the query with a new checkpoint location and plan for the reprocessing that implies
- ◻ Delete only the offsets folder inside the existing checkpoint
- ◻ Set spark.sql.streaming.stateStore.providerClass to RocksDB and retry
- ◻ Refresh the sink table's cached metadata and restart

> The checkpoint persists the operator state with its schema; a different aggregation cannot reuse it, so a fresh checkpoint (and a decision about the sink, often a rebuild) is the only safe path.

**Q4.** A 10-minute tumbling-window count with a 15-minute watermark writes to a Delta table in append output mode. For the first 25 minutes after start the target table stays empty even though events are flowing. What explains this?

- ✅ Append mode only emits a window once the watermark passes the window end, so the first result is delayed by roughly window plus lateness
- ◻ The checkpoint has not been created yet, so results are buffered
- ◻ Delta tables cannot be written in append mode from a stateful query
- ◻ The watermark is dropping all events because they arrive late

> With append mode the engine waits until the watermark guarantees no more late rows for the window, then writes the final count once; that is by design.

**Q5.** A foreachBatch function writes each micro-batch to two Delta tables in sequence. After a driver crash between the two writes, the restarted stream re-ran the batch and the first table now holds duplicates. Which change makes the writes idempotent?

- ✅ Pass txnVersion set to the batchId and a stable txnAppId option on each Delta write inside foreachBatch
- ◻ Wrap both writes in a Python try/except and retry on failure
- ◻ Call df.persist() at the start of the function so both writes see the same data
- ◻ Add dropDuplicates() to the batch DataFrame before writing

> Delta uses the txnAppId and txnVersion pair to skip a write whose version it has already committed, so a replayed batch is ignored by the table that already has it.

**Q6.** You join a stream of ad impressions with a stream of clicks on impression_id. State grows without bound and the job eventually fails. Which configuration bounds the state?

- ✅ Define watermarks on both streams and add an event-time range condition to the join, for example click_time between impression_time and impression_time plus 1 hour
- ◻ Set a watermark on the clicks stream only and use an inner join
- ◻ Switch to a left outer join so unmatched rows are released
- ◻ Enable spark.sql.adaptive.enabled so the join partitions shrink

> Stream-stream joins can only evict buffered rows when both sides have watermarks and the join has a time constraint telling the engine how long a row might still match.

**Q7.** A stream must remove duplicate events that may be re-sent by the producer up to 10 minutes apart. The current code uses dropDuplicates(['event_id']) and the state store keeps growing. What should you use instead?

- ✅ withWatermark('event_time', '10 minutes') followed by dropDuplicatesWithinWatermark(['event_id'])
- ◻ distinct() on the streaming DataFrame
- ◻ dropDuplicates(['event_id','event_time']) so the key includes time
- ◻ A foreachBatch that runs DISTINCT on each micro-batch

> dropDuplicatesWithinWatermark keeps a key only as long as the watermark says a duplicate could still arrive, so state is bounded to the lateness window.

**Q8.** A Lakeflow pipeline ingests CDC rows (operation, sequence number, key, payload) from a bronze streaming table into a customers dimension that must keep full history with validity ranges. Which definition is correct?

- ✅ Use AUTO CDC (apply changes) with keys set to the business key, sequence_by on the sequence column, stored_as_scd_type set to 2 and apply_as_deletes for delete operations
- ◻ Use MERGE INTO in a materialized view keyed on the business key with when-matched updates
- ◻ Use a streaming table with dropDuplicates on the key so only the latest row survives
- ◻ Use AUTO CDC with stored_as_scd_type set to 1 and add an effective_date column manually

> SCD type 2 through AUTO CDC generates __START_AT and __END_AT columns and closes the previous version when a newer sequence arrives, handling out-of-order events via sequence_by.

**Q9.** A team must write enriched events to a Kafka topic consumed by another company, apply a custom Python library per record, and control the exact checkpoint path and trigger. Which engine fits?

- ✅ Structured Streaming in a notebook or job task, because it supports arbitrary sinks, foreachBatch and explicit checkpoint control
- ◻ A Lakeflow pipeline, because expectations and automatic retries are mandatory for production
- ◻ A Databricks SQL scheduled query with INSERT INTO on the topic
- ◻ A materialized view with a Kafka connector option

> Spark Declarative Pipelines manage checkpoints and targets for you and write to Delta (and some sinks); when you need full control over sinks, triggers and checkpoints, Structured Streaming is the right tool.

**Q10.** A Lakeflow job must load data for a list of regions produced by an upstream task, running up to four regions at the same time, and then run a reconciliation task only if any region failed a row-count check. Which job features should you use?

- ✅ A For Each task iterating over the upstream task value with concurrency 4, followed by an If/else condition task that reads a task value set by the loop
- ◻ Four hard-coded notebook tasks with Run if set to All succeeded, then a final notebook that queries the job run state
- ◻ A single notebook that loops over regions with a Python for loop and calls dbutils.notebook.run for each
- ◻ A separate job per region triggered by the Jobs API from the upstream task

> For Each fans out one task definition over a list from dbutils.jobs.taskValues with a concurrency limit, and If/else branches on a boolean expression built from task values.

**Q11.** A notebook task on serverless compute fails with ModuleNotFoundError for a company Python package published as a wheel. On classic clusters the team used a cluster-scoped init script to pip install it. What is the right fix on serverless?

- ✅ Add the wheel (stored in a Unity Catalog volume) to the task's serverless environment specification so it is installed before the task runs
- ◻ Add the same init script to the serverless compute policy
- ◻ Run %sh pip install from a shell cell at the top of the notebook
- ◻ Install the package with the Libraries tab on the serverless SQL warehouse

> Serverless notebooks and job tasks use an environment definition (base environment version plus pip dependencies, which can reference volume paths) instead of init scripts or cluster libraries.

**Q12.** You want to unit test a function that takes a DataFrame of raw orders and returns a cleaned DataFrame, without touching production tables, and fail the test if any column type drifts. Which approach is best?

- ✅ Build a small in-memory input DataFrame, call the function via DataFrame.transform, and compare to an expected DataFrame with pyspark.testing.assertDataFrameEqual, which also checks schema
- ◻ Write the output to a temp Delta table and compare row counts with the source
- ◻ Run the notebook end to end on production data and eyeball the display output
- ◻ Call df.collect() and compare Python lists with the == operator, ignoring schema

> assertDataFrameEqual compares both schema and content (row order ignored by default) and gives a readable diff; pure transform functions make such tests possible.

**Q13.** A PySpark job applies a Python UDF that computes a per-row score with numpy. Profiling shows most time is spent in Python serialization. The logic cannot be expressed with built-in functions. What should you do?

- ✅ Rewrite it as a pandas UDF so rows are processed in Arrow batches instead of one at a time
- ◻ Register it as a Unity Catalog SQL function and call it from SQL
- ◻ Increase spark.sql.shuffle.partitions so more tasks run in parallel
- ◻ Cache the input DataFrame before applying the UDF

> Pandas (vectorized) UDFs move data between the JVM and Python in Arrow batches and apply the function to whole pandas Series, removing the per-row pickling cost.

### Data ingestion and acquisition (12%, 7 questions)

**Q14.** An Auto Loader stream over JSON files fails with an unknown field error after the producer added a column. The team wants the new column to be added to the table and the stream to continue after restart, with any malformed values preserved rather than dropped. Which settings achieve this?

- ✅ Keep cloudFiles.schemaEvolutionMode at its default addNewColumns and rely on the rescued data column, restarting the stream (jobs retry automatically) so the schema update takes effect
- ◻ Set cloudFiles.schemaEvolutionMode to none so the schema is frozen
- ◻ Set cloudFiles.schemaEvolutionMode to failOnNewColumns
- ◻ Set cloudFiles.inferColumnTypes to false so all columns become strings

> addNewColumns is the default: the stream stops once, records the new schema in cloudFiles.schemaLocation, and on restart the new column is part of the table while bad values land in _rescued_data.

**Q15.** An Auto Loader job discovers new files in a bucket that already holds millions of objects, and each micro-batch spends most of its time listing the directory. What should you change?

- ✅ Switch to file notification mode (cloudFiles.useNotifications or the managed file events option) so new files are pushed through a queue instead of listed
- ◻ Increase cloudFiles.maxFilesPerTrigger so each batch handles more files
- ◻ Set cloudFiles.includeExistingFiles to false
- ◻ Partition the source path by date and use a glob pattern

> File notification mode subscribes to the storage service's event notifications, so discovery cost no longer scales with the number of existing objects.

**Q16.** A Structured Streaming job reads a Kafka topic whose messages are JSON. The developer selects the value column and tries from_json on it directly, but it errors because value is not a string. What is the correct read pattern?

- ✅ Cast value to STRING, then apply from_json with a schema, selecting key, topic, partition, offset and timestamp as needed
- ◻ Set the option kafka.value.deserializer to the JSON deserializer class
- ◻ Use the Auto Loader cloudFiles source with format kafka
- ◻ Read the topic with spark.read.format('json') and the bootstrap servers option

> The Kafka source always delivers key and value as binary; you cast to string and parse with from_json (or parse into a VARIANT column) in the query.

**Q17.** An operations team needs inserts, updates and deletes from a production SQL Server database replicated into the lakehouse continuously, with as little custom code as possible. What should they set up?

- ✅ A Lakeflow Connect managed SQL Server connector: an ingestion gateway plus an ingestion pipeline, with change tracking or CDC enabled on the source database
- ◻ A nightly JDBC full read in a notebook that overwrites the target table
- ◻ A Debezium cluster writing to Kafka, consumed by a custom Structured Streaming job
- ◻ Lakehouse Federation over the SQL Server with a scheduled CREATE TABLE AS SELECT

> Lakeflow Connect provides managed database connectors that capture change data, including deletes, from SQL Server, PostgreSQL, MySQL and others through a gateway and pipeline, with the source database needing CDC or change tracking turned on.

**Q18.** A data product must be readable by an external engine that only understands Apache Iceberg, while Databricks continues to write it as a Delta table with Unity Catalog governance. What should you do?

- ✅ Enable Iceberg reads on the Delta table (UniForm) so Iceberg metadata is generated alongside the Delta log, and point the client at the Unity Catalog Iceberg REST endpoint
- ◻ Export the table to Parquet every night and register it in the external engine's catalog
- ◻ Rewrite the table as a plain Iceberg table and stop using Delta
- ◻ Share the table with Delta Sharing and ask the engine to read the shared Parquet files

> UniForm keeps a single copy of Parquet data and writes Iceberg metadata in addition to the Delta log, and Unity Catalog exposes it through an Iceberg REST catalog endpoint.

**Q19.** Your company wants a partner, who does not use Databricks, to read a gold Delta table securely with no copying by you, and wants a second partner who does use Databricks to query it from their own workspace. Which sharing setup is correct?

- ✅ Use Delta Sharing: an open sharing recipient with a credential file for the first partner, and a Databricks-to-Databricks recipient identified by their metastore sharing identifier for the second
- ◻ Create a dynamic view for each partner and grant them accounts in your workspace
- ◻ Export the table to CSV and send it through secure email to both
- ◻ Mount your storage account in each partner's environment

> Delta Sharing supports both recipient types from one share: open recipients authenticate with a bearer token in an activation credential, Databricks recipients are tied to a Unity Catalog metastore and see the share as a catalog.

**Q20.** Analysts need to join a PostgreSQL operational table with lakehouse tables for ad-hoc analysis, with access governed by Unity Catalog grants and without building an ingestion pipeline. What should you create?

- ✅ A Unity Catalog connection to the PostgreSQL instance using a service account credential, then a foreign catalog over it, granting USE CATALOG and SELECT on the foreign objects
- ◻ An external location pointing at the PostgreSQL data directory
- ◻ A Lakeflow Connect pipeline that copies the table every 15 minutes
- ◻ A JDBC read in each analyst's notebook with the database password in a widget

> Lakehouse Federation stores the credentials once on the connection object and exposes the remote schemas as a foreign catalog, so normal Unity Catalog privileges and lineage apply to live queries against the source.

### Data manipulation (12%, 6 questions)

**Q21.** A silver table contains multiple rows per customer with an updated_at timestamp. You need exactly one row per customer, the most recent, including all columns. Which query is correct and efficient?

- ✅ SELECT * FROM t QUALIFY ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY updated_at DESC) = 1
- ◻ SELECT customer_id, MAX(updated_at) FROM t GROUP BY customer_id
- ◻ SELECT DISTINCT customer_id, * FROM t ORDER BY updated_at DESC
- ◻ SELECT * FROM t WHERE updated_at = (SELECT MAX(updated_at) FROM t)

> A window function ranks rows within each customer by recency and QUALIFY keeps the top row with every column intact in one pass.

**Q22.** A bronze table stores raw event payloads as a STRING with wildly varying JSON shapes. Engineers want fast extraction of a few paths without declaring a fixed schema and without parsing the string on every query. What is the recommended modeling choice?

- ✅ Store the payload in a VARIANT column via parse_json and extract fields with the colon path syntax or variant_get
- ◻ Store it as a STRUCT inferred with schema_of_json at ingestion
- ◻ Keep it as STRING and use get_json_object in every query
- ◻ Explode the JSON into a key-value MAP column

> VARIANT is an open binary encoding of semi-structured data that stores once, is faster to read than string parsing and keeps schema flexibility, with path access and typed extraction.

**Q23.** A pipeline must classify incoming support tickets into categories using a custom model deployed on a Databricks Model Serving endpoint, inside a SQL transformation step. Which function should you use?

- ✅ ai_query('ticket-classifier-endpoint', ticket_text) in the SELECT, with an optional returnType
- ◻ ai_classify(ticket_text, ARRAY('billing','bug','other')), which calls the custom endpoint
- ◻ predict() from a registered MLflow model loaded in SQL
- ◻ A scalar Python UDF that calls the endpoint's REST URL for each row

> ai_query is the SQL function that calls a Model Serving endpoint (custom models, foundation models or external models) for batch inference inside queries and pipelines.

**Q24.** In a Lakeflow pipeline, records that fail a validity check must not reach the silver table, but the team needs to inspect them later. Which expectations design meets this?

- ✅ Write a quarantine table with an expectation that drops valid rows (inverted rule) and a main table with CONSTRAINT ... EXPECT ... ON VIOLATION DROP ROW
- ◻ A single expectation with ON VIOLATION FAIL UPDATE so the pipeline stops for review
- ◻ A single expectation with no ON VIOLATION clause so metrics are recorded
- ◻ A try/except around the transformation that logs bad rows to the driver log

> Expectations have no built-in quarantine action, so the documented pattern is two targets: the main table drops violators, and a second table keeps only violators using the inverted condition (or a flag column plus a filter).

**Q25.** A pipeline loads financial transactions where every row must have a non-null account_id and a positive amount. The business says any violation indicates a broken upstream feed and the load must not continue. Which expectation is correct?

- ✅ CONSTRAINT valid_txn EXPECT (account_id IS NOT NULL AND amount > 0) ON VIOLATION FAIL UPDATE
- ◻ CONSTRAINT valid_txn EXPECT (account_id IS NOT NULL AND amount > 0) ON VIOLATION DROP ROW
- ◻ CONSTRAINT valid_txn EXPECT (account_id IS NOT NULL AND amount > 0)
- ◻ ALTER TABLE transactions ADD CONSTRAINT valid_txn CHECK (amount > 0)

> FAIL UPDATE stops the flow update immediately when any row violates the expectation, which is the behaviour required when a single bad record means the feed is broken.

**Q26.** You must list orders whose customer_id does not exist in the customers dimension, returning only order columns. Which join expresses this most directly?

- ✅ SELECT o.* FROM orders o LEFT ANTI JOIN customers c ON o.customer_id = c.customer_id
- ◻ SELECT o.* FROM orders o LEFT JOIN customers c ON o.customer_id = c.customer_id
- ◻ SELECT o.* FROM orders o LEFT SEMI JOIN customers c ON o.customer_id = c.customer_id
- ◻ SELECT o.* FROM orders o FULL OUTER JOIN customers c ON o.customer_id = c.customer_id WHERE c.customer_id IS NULL

> A left anti join returns rows from the left side that have no match on the right, with no right-side columns, which is exactly the orphan check.

### Monitoring and alerting (10%, 5 questions)

**Q27.** Finance asks which jobs and SQL warehouses drove last month's DBU spend, in dollars, using governed data. Which source should you query?

- ✅ system.billing.usage joined to system.billing.list_prices, grouping by usage_metadata.job_id and usage_metadata.warehouse_id
- ◻ The Spark UI event timeline for each cluster
- ◻ Cluster driver logs downloaded from the workspace
- ◻ The account console usage dashboard exported to PDF

> The billing usage system table records DBUs per SKU with metadata identifying the job, cluster, warehouse or pipeline, and list_prices turns DBUs into list-price dollars.

**Q28.** A pipeline owner must report, per table and per expectation, how many rows failed quality rules in last night's update. Where does this data live?

- ✅ In the pipeline event log, under details:flow_progress.data_quality.expectations, queryable via the event_log table-valued function or the published event log table
- ◻ In system.billing.usage filtered to the pipeline
- ◻ In the Delta history of each target table
- ◻ In the driver log of the pipeline's compute

> Every flow update writes flow_progress events with expectation names and passed_records and failed_records counts to the pipeline's event log, which is itself a Delta table.

**Q29.** Security asks who read a specific Unity Catalog table in the last 30 days and from which workspace. What is the fastest governed answer?

- ✅ Query system.access.audit filtering on the table name in request_params and relevant action names such as getTable or commandSubmit, with workspace_id
- ◻ Enable verbose audit logging on each cluster and grep the cluster logs
- ◻ Open DESCRIBE HISTORY on the table and read the userName column
- ◻ Check the query history page in Databricks SQL

> The audit system table consolidates Unity Catalog and workspace audit events across the account, including who accessed what and from where, so a SQL query answers the question.

**Q30.** The business wants to be notified when the gold daily_revenue table's latest value drops more than 20 percent below the 7-day average, checked every morning, sent to a Slack channel. Which Databricks feature fits?

- ✅ A Databricks SQL alert on a scheduled query against the gold table, with a condition on the computed column and a notification destination for Slack
- ◻ A job email notification on failure of the gold pipeline
- ◻ A Delta table CHECK constraint on daily_revenue
- ◻ A Lakehouse Monitoring drift metric on the bronze table

> SQL alerts evaluate a query on a schedule, compare a result column to a threshold or condition, and send notifications to configured destinations such as Slack, Teams, webhooks or email.

**Q31.** A CI pipeline triggers a Databricks job with the CLI and must wait, then fail the build if the run did not succeed. Which fields on which API decide the outcome?

- ✅ Poll jobs/runs/get for the run_id until state.life_cycle_state is TERMINATED, then check state.result_state equals SUCCESS
- ◻ Call jobs/run-now and treat an HTTP 200 as success
- ◻ Read system.lakeflow.job_run_timeline immediately after triggering
- ◻ Check the job's last_run field on jobs/get

> run-now only returns a run_id; the run's lifecycle state tells you when it finished and result_state tells you whether it succeeded, failed, timed out or was canceled.

### Cost and performance optimization (15%, 8 questions)

**Q32.** A 3 TB fact table is partitioned by customer_id (two million distinct values). Queries filter by event_date and customer_id and are slow; the table has millions of tiny files. What is the right fix?

- ✅ Rebuild as a Unity Catalog managed table with liquid clustering on (event_date, customer_id) and no partitioning
- ◻ Add a second partition column event_date to narrow the scan
- ◻ Run OPTIMIZE ZORDER BY (event_date) inside each partition
- ◻ Increase the number of executors so more files are read in parallel

> Partitioning on a high-cardinality key creates a file-per-value explosion; liquid clustering keeps files sized well while still skipping data on both columns.

**Q33.** A team runs a nightly job that executes OPTIMIZE and VACUUM on three hundred Unity Catalog managed Delta tables, costing a few hours of compute whether or not the tables changed. What is the recommended replacement?

- ✅ Enable predictive optimization for the catalog or schema so Databricks runs OPTIMIZE, VACUUM and clustering on serverless compute only when it pays off
- ◻ Convert the tables to external tables so maintenance is skipped
- ◻ Shorten VACUUM retention to zero hours so the job finishes faster
- ◻ Move the maintenance job to an all-purpose cluster so it reuses a warm cluster

> Predictive optimization is a Unity Catalog managed-table feature that decides which tables need compaction, clustering, statistics or cleanup and schedules those operations automatically, billed as serverless jobs.

**Q34.** A 10 TB sales table is partitioned by region (12 values) and Z-ordered by order_date. Analysts have started filtering mainly by product_id with order_date ranges, and the nightly OPTIMIZE ZORDER rewrites a large share of the table. What should you do?

- ✅ Migrate to liquid clustering with CLUSTER BY (order_date, product_id), which can be changed later with ALTER TABLE and clusters only new data incrementally
- ◻ Add product_id to the ZORDER BY list and keep partitioning by region
- ◻ Partition by product_id instead of region
- ◻ Create a materialized view sorted by product_id

> Liquid clustering lets you change keys without rewriting the whole table, clusters incrementally and handles the new access pattern; Z-order would need full rewrites whenever patterns change.

**Q35.** A new managed Delta table will be queried by several teams whose filter patterns are not yet known, and nobody wants to revisit the layout later. Which option is most appropriate?

- ✅ Create the table with CLUSTER BY AUTO so Databricks selects and adjusts clustering keys from observed query patterns
- ◻ Partition by the ingestion date and revisit in six months
- ◻ Z-order on the primary key
- ◻ Leave the table unclustered and rely on the Delta cache

> CLUSTER BY AUTO is automatic liquid clustering: it analyzes query history on the table and chooses or changes clustering columns as patterns evolve, with predictive optimization applying the layout.

**Q36.** An interactive analytics cluster re-reads the same 500 GB of Parquet and Delta files many times a day with different queries. Which caching layer helps without code changes, and what is its scope?

- ✅ The Databricks disk cache (Delta cache), which keeps copies of remote files on local SSDs of the workers; it is per cluster and automatic on supported instance types
- ◻ Spark's df.cache(), which persists the DataFrame in executor memory for all users
- ◻ The Databricks SQL query result cache, which stores results in Unity Catalog
- ◻ Delta table checkpoints, which cache Parquet data in the transaction log

> The disk cache transparently stores file blocks on the node's local storage on first read and serves repeated reads from there; nothing in the query changes.

**Q37.** A downstream job rebuilds a 2 TB silver table from the bronze table every night even though only a small fraction of bronze rows change through MERGE. What is the efficient incremental design?

- ✅ Enable change data feed on bronze (delta.enableChangeDataFeed) and have the downstream job read table_changes since its last processed version, applying _change_type semantics
- ◻ Add a last_modified column and filter bronze by it each night
- ◻ Read bronze with Structured Streaming, which automatically captures updates and deletes
- ◻ Use time travel to diff the two latest versions with a set-difference query

> Change data feed records row-level inserts, updates (pre and post images) and deletes per commit, so consumers process only what changed, in batch with table_changes or as a stream with readChangeFeed.

**Q38.** A query profile for a slow join shows a sort-merge join with a large shuffle, and one task in the shuffle stage processed 200 times more rows than the others and spilled to disk. What is the most likely issue and first remedy?

- ✅ Data skew on the join key; enable adaptive query execution's skew join handling (on by default in recent runtimes) and consider salting or a broadcast if one side is small
- ◻ The dimension side is too large; raise spark.sql.autoBroadcastJoinThreshold to broadcast it
- ◻ The cluster lacks memory; double the worker count
- ◻ The table has too many columns; run OPTIMIZE to compact files

> One task doing most of the work with spill is the signature of skew; AQE splits oversized partitions at runtime, and salting or broadcast joins remove the hotspot entirely.

**Q39.** A query filtering a 5 TB Delta table on ingest_ts reads nearly every file even though the column is highly selective. The table was created with a wide schema and ingest_ts is the fortieth column. What is the first thing to check?

- ✅ Whether ingest_ts is outside the first 32 columns covered by data-skipping statistics; set delta.dataSkippingStatsColumns to include it (or reorder) and recompute statistics
- ◻ Whether the cluster has Photon enabled
- ◻ Whether the table is cached in the disk cache
- ◻ Whether VACUUM has run recently

> Delta collects min, max and null-count statistics on the first 32 columns by default, so a filter on column forty cannot skip files until statistics cover that column.

### Ensuring data security and compliance (8%, 5 questions)

**Q40.** Regional managers may only see rows from their own region in a shared sales table, decided by their group membership, and the rule must apply however they query the table. Which implementation is correct?

- ✅ Create a SQL function using is_account_group_member to return true for allowed regions and attach it with ALTER TABLE sales SET ROW FILTER fn ON (region)
- ◻ Create one view per region and grant each group its view
- ◻ Add a WHERE clause to every dashboard query
- ◻ Grant SELECT on the table and rely on workspace-level access control

> Row filters are enforced by Unity Catalog on every read of the table, in any client, using a governed function that evaluates the caller's identity.

**Q41.** A company has hundreds of tables with columns tagged pii and wants one centrally managed rule that masks those columns everywhere, including tables created next year, without editing each table. What should they implement?

- ✅ An attribute-based access control policy that applies a column mask function to any column carrying the governed pii tag, scoped at the catalog or metastore level
- ◻ An ALTER COLUMN SET MASK statement on every existing table, scheduled nightly
- ◻ A dynamic view that masks the column for each base table
- ◻ A row filter attached to each schema

> ABAC policies in Unity Catalog bind a masking or filtering function to governed tags, so the rule follows the tag to every current and future securable in scope.

**Q42.** Analysts must be able to join customer records across tables on email without ever seeing or recovering the email, and the same input must produce the same output tomorrow. Which de-identification method fits?

- ✅ Pseudonymization with a keyed or salted hash, for example sha2(concat(secret_salt, email), 256) with the salt stored in a secret scope
- ◻ Suppression, replacing the email with NULL
- ◻ Generalization, keeping only the email domain
- ◻ Reversible encryption with the key stored in the same table

> A deterministic keyed hash keeps joinability (same input, same token) while preventing recovery of the original value when the salt is protected.

**Q43.** A customer invokes their right to erasure. The team runs DELETE FROM customers WHERE id = 42 on a Delta table with deletion vectors enabled and reports completion. Why is this insufficient, and what completes it?

- ✅ The rows are only marked deleted and remain in Parquet files and in old versions; run REORG TABLE customers APPLY (PURGE), then VACUUM after the retention period, and also handle change data feed and downstream copies
- ◻ Deletes are not allowed on Delta tables with deletion vectors; disable them first
- ◻ The DELETE must be run inside a Lakeflow pipeline to be recorded
- ◻ Nothing: Delta deletes are physical and immediate

> With deletion vectors a DELETE writes a small bitmap, the data stays in the file, and earlier versions keep it anyway; physical removal requires a rewrite (REORG PURGE) plus VACUUM once retention expires.

**Q44.** A production job authenticates to an external API with a token hard-coded in the notebook and runs under the identity of an engineer who is leaving the company. What is the correct remediation?

- ✅ Store the token in a secret scope read with dbutils.secrets.get, and set the job's Run as to a service principal that has only the permissions the job needs
- ◻ Move the token into a job parameter so it is not in the notebook
- ◻ Change Run as to the team lead
- ◻ Encrypt the token in the notebook with base64

> Secrets keep credentials out of code and logs (values are redacted in notebook output), and a service principal gives the job a stable, least-privilege identity independent of any person.

### Data governance (5%, 5 questions)

**Q45.** You grant SELECT on catalog analytics to group analysts. A week later a new schema and tables are created inside it. Assuming no conflicting grants, what can analysts do?

- ✅ Read the new tables, because privileges granted on a catalog are inherited by all current and future schemas and objects within it
- ◻ Nothing, until SELECT is granted on each new table
- ◻ Read only tables that existed at the time of the grant
- ◻ Read and modify the new tables, because catalog grants imply ownership

> Unity Catalog privileges flow down the hierarchy at evaluation time, so a catalog-level grant covers objects created afterwards.

**Q46.** A user was granted SELECT on table finance.gold.revenue but gets a permission error when querying it. Catalog finance and schema gold have no grants for the user. What is missing?

- ✅ USE CATALOG on finance and USE SCHEMA on finance.gold, which are required to reach the table even with SELECT granted
- ◻ BROWSE on the metastore
- ◻ EXECUTE on the schema
- ◻ Ownership of the table

> USE CATALOG and USE SCHEMA are gate privileges: without them the principal cannot traverse the namespace, regardless of object-level grants.

**Q47.** Data stewards want every table to carry a data classification such as public, internal or confidential, chosen from a fixed list, with only stewards allowed to assign it, so that policies can later key on it. Which mechanism is correct?

- ✅ Governed tags defined in the account with allowed values and assignment permissions, applied as key-value tags on the tables
- ◻ Free-form table comments describing the classification
- ◻ Unity Catalog table properties set with TBLPROPERTIES
- ◻ A naming convention prefix on the table name

> Governed tags are centrally defined, can restrict allowed values and who may assign them, and are the attributes that ABAC policies and search can rely on.

**Q48.** The engineer who owns a critical schema has left, and the team cannot grant new access on its tables. Who can fix this and how?

- ✅ A metastore admin or the catalog owner transfers ownership with ALTER SCHEMA ... OWNER TO a group (and the tables similarly), so a group rather than a person owns the objects
- ◻ Any user with SELECT on the schema can GRANT to others
- ◻ Recreate the schema and reload every table
- ◻ Account admins can grant on the tables directly without changing ownership

> Ownership can be transferred by the current owner, the owner of the containing object or a metastore admin; assigning it to a group avoids repeating the problem.

**Q49.** Before dropping a column from a widely used silver table, a team must find every downstream table, dashboard and job that depends on it. Where is this answered automatically?

- ✅ Unity Catalog lineage: the Lineage tab in Catalog Explorer and the system.access.table_lineage and column_lineage tables
- ◻ The table's DESCRIBE HISTORY
- ◻ Each notebook's revision history
- ◻ The Spark UI SQL tab of recent clusters

> Unity Catalog captures table and column lineage automatically from every supported workload that reads or writes governed tables, and exposes it in the UI and system tables for impact analysis.

### Debugging and deploying (10%, 6 questions)

**Q50.** A team wants identical job and pipeline definitions deployed to dev, staging and prod from Git, with per-environment overrides such as catalog names and a production service principal, and deployment driven by CI. Which approach meets this?

- ✅ Declare the resources in a databricks.yml asset bundle with targets for each environment and deploy with databricks bundle deploy -t prod
- ◻ Create the jobs in the prod UI, then export JSON and import it into the other workspaces
- ◻ Keep one workspace for all environments to avoid drift
- ◻ Copy notebooks between workspaces with the workspace import CLI

> Declarative Automation Bundles (Databricks Asset Bundles) describe jobs, pipelines, dashboards and other resources as code, with targets that override variables per environment and a CLI that validates and deploys them.

**Q51.** After running databricks bundle deploy against the dev target, an engineer notices the deployed job is named [dev alice] nightly_load and its schedule shows as paused. What explains this?

- ✅ The target has mode development, which prefixes resource names with the user, pauses schedules and triggers, and deploys to the user's own workspace path to isolate work
- ◻ The deploy failed partway and left a placeholder job
- ◻ The bundle's job definition contains a typo in the name
- ◻ The service principal lacks permission to create schedules

> Development mode applies safety presets so that every engineer's deployment is isolated and nothing runs automatically from a personal copy.

**Q52.** A nightly job with eight tasks failed at task five because of a bad input file; tasks six to eight were skipped. The file has been fixed. What is the most efficient way to complete the run, and what happens to tasks one to four?

- ✅ Use Repair run on the failed run: it re-runs the failed task and the dependent skipped tasks, keeps the successful tasks' results, and lets you override job parameters for the repair
- ◻ Trigger a new run with Run now so all tasks run again
- ◻ Rerun tasks five to eight manually from their notebooks
- ◻ Clone the job without the first four tasks and run the clone

> Repair run is designed for this: it continues the same run id from the point of failure, optionally with new parameter values, without repeating work that already succeeded.

**Q53.** A production job must always run the exact code of a tagged release from the company's GitHub repository, and no engineer should be able to change what production runs by editing files in the workspace. How should the job be configured?

- ✅ Set the job's source to Git (git_source) pointing at the repository with the release tag or commit, so each run checks out that version
- ◻ Point the job at a notebook in a shared Git folder that engineers keep updated with pull
- ◻ Point the job at a notebook exported to the Shared workspace area with read-only permissions
- ◻ Have CI copy the notebook into a user's home folder before each run

> Jobs with a remote Git source clone the specified branch, tag or commit at run start, which removes the workspace copy as something anyone can edit and makes the deployed version explicit.

**Q54.** A notebook task fails intermittently with the driver becoming unresponsive and the run ending with an error about the Spark driver. The code ends with df.toPandas() on a result of tens of millions of rows for a plotting step. Which diagnostic confirms the cause, and what is the fix?

- ✅ Check the driver's stderr log and the run's metrics for an out-of-memory signal; fix by aggregating or sampling in Spark before collecting, or by using a high-memory driver, rather than pulling the full result to the driver
- ◻ Check the executor logs for shuffle spill; fix by increasing spark.sql.shuffle.partitions
- ◻ Check system.billing.usage for the task; fix by enabling Photon
- ◻ Check the Delta history of the source; fix by running OPTIMIZE

> toPandas and collect materialize the whole DataFrame in driver memory, and the driver log shows the resulting memory failure; the cure is to keep data distributed or size the driver for the collect.

**Q55.** A CI workflow on GitHub Actions must validate and deploy a bundle to production on every merge to main, without any person's credentials. How should authentication be set up?

- ✅ Create a service principal, generate an OAuth secret, store DATABRICKS_CLIENT_ID and DATABRICKS_CLIENT_SECRET (and the host) as CI secrets, and run databricks bundle validate and deploy -t prod with that identity
- ◻ Use the release manager's personal access token stored in the repository as a variable
- ◻ Have the workflow call the Databricks UI through a headless browser
- ◻ Store a workspace admin password in the bundle's databricks.yml

> OAuth machine-to-machine authentication with a service principal is the supported, auditable way for automation to call Databricks, and bundle targets can set run_as to the same principal.

### Data modeling (5%, 5 questions)

**Q56.** A 60 GB clickstream table is partitioned by event_hour, giving thousands of partitions holding a few megabytes each. Query planning is slow and files are tiny. What should the layout be?

- ✅ Remove partitioning and use liquid clustering on event_time (and the next most common filter column) so files stay large and skipping still works
- ◻ Partition by event_day instead of event_hour
- ◻ Partition by event_hour and user_id
- ◻ Keep the layout and run OPTIMIZE hourly

> Databricks advises against partitioning tables below about a terabyte and against partitions smaller than a gigabyte; clustering on the time column gives pruning without the directory explosion.

**Q57.** A streaming job appends every minute to a silver table and a daily batch merge updates it. Read performance decays through the day as thousands of small files accumulate. Which table settings address this without a separate maintenance job?

- ✅ Enable optimized writes and auto compaction (delta.autoOptimize.optimizeWrite and delta.autoOptimize.autoCompact), or rely on predictive optimization for the managed table
- ◻ Set delta.targetFileSize to 10 GB
- ◻ Increase the streaming trigger interval to once per hour
- ◻ Set spark.sql.files.maxPartitionBytes higher

> Optimized writes shuffle before writing to produce fewer, larger files, and auto compaction runs a small OPTIMIZE after writes that leave many small files; both are table properties that need no scheduler.

**Q58.** You are building a star schema in Delta and need integer surrogate keys for the customer dimension, generated automatically on insert. Which feature should you use, and what is its main limitation?

- ✅ An identity column (GENERATED ALWAYS AS IDENTITY); the limitation is that tables with identity columns do not support concurrent transactions and the values may have gaps
- ◻ monotonically_increasing_id(), which guarantees dense sequential values
- ◻ A SQL sequence object (create sequence)
- ◻ A hash of the natural key, which is always unique

> Delta identity columns assign unique increasing values on write, which is what a surrogate key needs; the trade-off is serialized writers and non-contiguous values.

**Q59.** Finance dashboards compute 'net revenue' with slightly different SQL in each dashboard and all of them are slow because they recompute large joins at query time. What is the recommended fix?

- ✅ Define net revenue once in a Unity Catalog metric view, and serve pre-computed aggregates through materialized views that the dashboards read
- ◻ Add a comment on each dashboard describing the correct formula
- ◻ Create a Python UDF with the formula and paste it into every notebook
- ◻ Cache each dashboard's query result in the SQL warehouse

> Metric views give one governed, reusable definition of a measure with its dimensions, and materialized views precompute the expensive joins and aggregations so queries are fast and consistent.

**Q60.** A fact table of 8 TB is joined to a customer dimension on customer_id and almost always filtered on order_date ranges. You are choosing liquid clustering keys. Which choice follows Databricks guidance?

- ✅ CLUSTER BY (order_date, customer_id): the most selective common filter first, plus the join key, keeping to the four-column limit
- ◻ CLUSTER BY (customer_id) only, because joins matter more than filters
- ◻ CLUSTER BY (order_id), the primary key, for uniqueness
- ◻ Partition by order_date and Z-order by customer_id

> Clustering keys should be the columns most often used in filters and joins; combining the date filter with the join key gives pruning for both, within the key limit.

---

## dbt Analytics Engineering Certification

**Exam:** dbt Analytics Engineering Certification Exam (dbt-AE) · 65 (an undisclosed number are unscored research items) questions · 120 minutes · passing 65% or higher of scored questions; result shown immediately · US$200 per attempt and per retake; discounts for dbt Labs partners  
**Official page:** https://www.getdbt.com/dbt-certification

**Domains and weights:** Developing and optimizing dbt models (30%) · Managing dbt models governance (10%) · Debugging data modeling errors (14%) · Troubleshooting and optimizing dbt pipelines (10%) · Implementing dbt tests (16%) · Implementing and maintaining external dependencies (8%) · Leveraging the dbt state (12%)

**Free resources listed:**
- dbt Analytics Engineering Certification (official exam page) (free): https://www.getdbt.com/dbt-certification
- dbt Certificate Study Guide, version 1.12 (official) (free): https://www.getdbt.com/dbt-assets/certifications/dbt-certificate-study-guide-version-1-12
- dbt Learn: dbt Fundamentals (free course) (free): https://learn.getdbt.com/learn/course/dbt-fundamentals
- dbt Learn: Jinja, Macros and Packages (free course) (free): https://learn.getdbt.com/learn/course/jinja-macros-and-packages
- dbt Learn: Advanced Materializations (free course) (free): https://learn.getdbt.com/learn/course/advanced-materializations
- dbt Learn catalog: Refactoring SQL for Modularity, Advanced Testing, Advanced Deployment (free courses) (free): https://learn.getdbt.com/catalog
- dbt Developer Hub: reference docs (free): https://docs.getdbt.com/reference/references-overview
- dbt Community: Slack and Discourse (free): https://www.getdbt.com/community/join-the-community

### Developing and optimizing dbt models (30%, 19 questions)

**Q1.** A new teammate writes select * from analytics.prod.stg_shop__orders inside a mart model instead of using ref(). The model works in production. What is the main reason to change it to {{ ref('stg_shop__orders') }}?

- ✅ ref() records the dependency so dbt builds parents first and resolves the name to the right database and schema for each environment
- ◻ ref() makes the query run faster because dbt caches the parent table
- ◻ ref() is required or dbt refuses to compile the file
- ◻ ref() automatically adds a unique test on the parent model

> ref() does two jobs: it resolves to the fully qualified name in the current target, so the same code works in dev, CI and prod, and it adds an edge to the DAG so dbt orders the build and shows lineage.

**Q2.** A model has no materialized config in its file, in its properties yml or in dbt_project.yml. What does dbt create in Snowflake when it runs?

- ✅ A view
- ◻ A table
- ◻ An incremental table
- ◻ Nothing; the model is ephemeral by default

> The default materialization is view, which is why staging models rarely need any config at all.

**Q3.** Raw tables land in Snowflake database raw, schema shop, through a loader. You want staging models to point at them without hard-coding the database and to be able to check how stale they are. What should you create?

- ✅ A sources yml declaring the shop source with its tables, then reference them with source('shop', 'orders')
- ◻ A seed for each raw table so dbt owns the data
- ◻ A snapshot of each raw table
- ◻ An exposure for the loader

> Sources declare raw inputs once; models reference them with source(), freshness and tests can be configured on them, and the database and schema can be overridden per environment.

**Q4.** You run dbt build on a project with seeds, snapshots, models and tests. A test on stg_customers fails with severity error. What happens to dim_customers, which depends on stg_customers?

- ✅ It is skipped, because build runs resources in DAG order and does not run children of a failed resource
- ◻ It runs anyway, because tests never block models
- ◻ It runs, but its own tests are skipped
- ◻ The whole run stops immediately at the first failure

> dbt build interleaves seeds, snapshots, models and tests in dependency order and marks everything downstream of a failure as skipped so bad data does not propagate.

**Q5.** A model is configured as ephemeral. A developer tries dbt show --select that model and also tries to query it in Snowflake. What is true?

- ✅ No object exists in Snowflake; dbt inlines the model as a CTE into every model that refs it, so it can only be seen through its dependents or compiled code
- ◻ It exists as a temporary table for the length of the session
- ◻ It exists as a view that dbt drops at the end of each run
- ◻ It exists only in the development target, never in production

> Ephemeral models are compiled into a __dbt__cte__ block at the top of each dependent query and never create a relation of their own.

**Q6.** The finance team maintains a 40-row mapping of country codes to regions that rarely changes, and they want it version controlled with the project. What is the right dbt resource?

- ✅ A seed: a CSV in the seeds folder loaded with dbt seed and referenced with ref()
- ◻ A source pointing at a spreadsheet export
- ◻ A snapshot of the mapping
- ◻ A Python model that downloads the mapping

> Seeds are small static CSV files committed to the repo and loaded into the warehouse by dbt seed; they are referenced with ref() and can be tested and documented like models.

**Q7.** dbt_project.yml sets +materialized: table for the models/marts folder. The file fct_orders.sql in that folder has {{ config(materialized='incremental', unique_key='order_id') }}. How is fct_orders built?

- ✅ As an incremental model, because a config in the model file overrides the folder setting in dbt_project.yml
- ◻ As a table, because dbt_project.yml is the project-wide authority
- ◻ dbt raises a compilation error for conflicting configs
- ◻ As a table on the first run and incremental afterwards

> Config precedence is model config block, then properties yml, then dbt_project.yml, with the most specific definition winning.

**Q8.** A model has +schema: marketing in dbt_project.yml. The developer target schema is dbt_jeff. Where does dbt build the model by default?

- ✅ In schema dbt_jeff_marketing, because the default generate_schema_name macro concatenates target schema and custom schema
- ◻ In schema marketing
- ◻ In schema dbt_jeff, ignoring the custom schema in development
- ◻ dbt fails because the schema does not exist

> The built-in generate_schema_name returns target_schema plus underscore plus custom_schema when a custom schema is set, which keeps developers from colliding in shared schemas.

**Q9.** You want to use the dbt_utils package in a project. What is the minimum you must do?

- ✅ Add it to packages.yml with a version range and run dbt deps
- ◻ Copy the macros from GitHub into your macros folder
- ◻ Add it under dependencies in dbt_project.yml and run dbt run
- ◻ Install it with pip alongside dbt-core

> packages.yml declares packages from the dbt Hub, git or a local path; dbt deps downloads them into dbt_packages and records versions in package-lock.yml.

**Q10.** Three tables need incremental models on Snowflake: an immutable clickstream event table with billions of rows, an orders table where rows are updated for days after creation, and a daily sales summary that is recomputed per day. Which strategies match in that order?

- ✅ append for clickstream, merge with unique_key for orders, delete+insert keyed on the date for daily sales
- ◻ merge for all three, because merge is the Snowflake default
- ◻ delete+insert for clickstream, append for orders, merge for daily sales
- ◻ insert_overwrite for all three

> append is cheapest when rows never change; merge updates existing rows by unique_key; delete+insert replaces whole partitions such as a day when a key is the partition column.

**Q11.** An incremental model filters with where loaded_at > (select max(loaded_at) from {{ this }}). Some source rows arrive two days late with an older loaded_at and are never picked up. What is the standard fix that keeps the model incremental?

- ✅ Subtract a lookback window, for example loaded_at > (select dateadd('day', -3, max(loaded_at)) from {{ this }}), with a unique_key so reprocessed rows merge instead of duplicating
- ◻ Run every job with --full-refresh
- ◻ Switch the model to a view
- ◻ Remove the is_incremental() block so every run scans all rows

> A lookback window reprocesses a few recent days, and merge on unique_key makes that idempotent; this is the classic late-arriving-data pattern.

**Q12.** A source team adds a new column to a table feeding an incremental model. After the next run the new column is missing from the incremental table and no error was raised. Why, and what config changes it?

- ✅ on_schema_change defaults to ignore; set on_schema_change='append_new_columns' or 'sync_all_columns' so new columns are added
- ◻ The merge strategy never adds columns; switch to append
- ◻ dbt only detects schema changes with --full-refresh, so schedule one weekly
- ◻ Snowflake blocks column additions on tables created by dbt

> on_schema_change controls what an incremental run does when the compiled columns differ from the existing table; ignore (the default) silently keeps the old shape.

**Q13.** A merge-based incremental model on a multi-terabyte Snowflake table takes hours because the merge scans the whole existing table to find matches, even though new rows only touch the last week. Which config narrows the scan?

- ✅ incremental_predicates, for example ["DBT_INTERNAL_DEST.session_start > dateadd('day', -7, current_date)"], so the merge only considers recent rows of the target
- ◻ unique_key set to a list of columns
- ◻ on_schema_change='sync_all_columns'
- ◻ A larger lookback in the is_incremental() filter

> incremental_predicates adds conditions on the existing table side of the merge, letting Snowflake prune micro-partitions instead of scanning the full table.

**Q14.** You need a slowly changing dimension history of a customers table. The source has no reliable updated_at column, but you care about changes to status and plan. How should the snapshot be configured in YAML?

- ✅ strategy: check with check_cols: ['status', 'plan'] and a unique_key
- ◻ strategy: timestamp with updated_at: created_at
- ◻ strategy: check with check_cols: 'all' and no unique_key
- ◻ materialized: incremental with unique_key: customer_id

> The check strategy compares the listed columns (or all) between runs and opens a new row when any differ, which is exactly what you need without a trustworthy timestamp.

**Q15.** A data scientist wants a dbt model written in Python on Snowflake that reads an upstream dbt model and returns a DataFrame. Which signature and return are correct?

- ✅ def model(dbt, session): with dbt.config(materialized='table'), df = dbt.ref('stg_orders') and return df
- ◻ def run(context): returning a SQL string
- ◻ def model(): returning a pandas DataFrame with no arguments
- ◻ A .py file containing a select statement wrapped in a Jinja block

> Python models define a model function taking dbt and session, use dbt.ref and dbt.source for inputs, configure through dbt.config and return a DataFrame that dbt writes as a table.

**Q16.** Before merging a large refactor you want to confirm every model compiles and the column names and types line up, without paying to scan any data. Which command fits?

- ✅ dbt build --empty, which adds limit 0 to every ref() and source() so models and tests run against zero rows
- ◻ dbt compile, which runs the models in a transaction and rolls back
- ◻ dbt test --select state:modified
- ◻ dbt run --full-refresh on a development warehouse

> The --empty flag makes dbt run and build execute the real DDL and SQL with zero-row inputs, so it catches schema and syntax errors cheaply.

**Q17.** A clickstream model uses incremental_strategy='microbatch' with event_time='event_ts', batch_size='day' and begin='2024-01-01'. A bug corrupted the rows for 2 to 4 March. What is the cleanest way to reprocess only those days?

- ✅ dbt run --select the model --event-time-start '2024-03-02' --event-time-end '2024-03-05', which rebuilds just those daily batches
- ◻ dbt run --full-refresh on the model
- ◻ Delete the rows by hand in Snowflake and rerun the model normally
- ◻ Set lookback to 60 and rerun

> Microbatch processes each batch independently and the event-time flags select exactly the batches to replace, so a backfill is a bounded rerun.

**Q18.** Production models must be readable by the reporting role. You want dbt to grant select automatically after each build without a separate script, and a few marts need an extra role on top of the project default. How do you configure it?

- ✅ Set +grants: {select: ['reporter']} in dbt_project.yml and in the extra marts use grants={'select': ['+finance_reader']} so the role is added instead of replacing the default
- ◻ Write grant statements in a post-hook on every model
- ◻ Give the dbt service role ownership of nothing and let Snowflake future grants handle it
- ◻ Set access: public on the models

> The grants config issues grant statements after each model builds, and the plus prefix on a role merges with grants inherited from higher levels instead of overwriting them.

**Q19.** Several models share a long description of what a customer is, and analysts complain that column descriptions are not visible when they open the table in Snowflake. Which two features solve this together?

- ✅ A doc block in a markdown file referenced with '{{ doc("customer_definition") }}', plus persist_docs: {relation: true, columns: true} so descriptions are written as Snowflake comments
- ◻ Comments in the SQL file plus dbt docs serve
- ◻ An exposure per table plus dbt docs generate
- ◻ A seed holding the descriptions plus a post-hook

> Doc blocks let one description be reused across models, and persist_docs writes relation and column descriptions as object comments in the warehouse.

### Managing dbt models governance (10%, 6 questions)

**Q20.** A downstream team asks that fct_orders never change shape without warning. You set contract: {enforced: true} on the model. What must now be true in the properties yml, and when does dbt check it?

- ✅ Every column must be listed with a name and data_type, and dbt compares the compiled query to that list before building, failing the run on a mismatch
- ◻ Only the primary key column must be listed, checked after the build by a test
- ◻ Columns are optional; dbt infers them from the last successful run
- ◻ Descriptions are required on every column

> An enforced contract is a promise about the columns and types; dbt validates the compiled SQL against the yml and refuses to build if names or types differ.

**Q21.** On Snowflake a contracted model declares constraints primary_key on order_id and not_null on customer_id. Duplicate order_id values appear in the table without any error. Why?

- ✅ Snowflake records primary_key, unique and foreign_key constraints as informational and does not enforce them; only not_null is enforced, so a unique test is still needed
- ◻ The contract was not enforced
- ◻ Constraints only apply to incremental models
- ◻ dbt only applies constraints with --full-refresh

> Platform enforcement varies: Snowflake enforces not_null but treats key constraints as metadata, so dbt warns that they are not enforced and data tests remain the real guard.

**Q22.** dim_customers has versions v1 and v2 with latest_version: 2. A downstream model uses {{ ref('dim_customers') }} and another uses {{ ref('dim_customers', v=1) }}. Which objects do they read?

- ✅ The first reads dim_customers_v2 (the latest version), the second reads dim_customers_v1
- ◻ Both read v2 because the latest version always wins
- ◻ Both read v1 because unversioned refs default to the oldest version
- ◻ The first fails because a version argument is required once versions exist

> An unversioned ref resolves to latest_version, and a pinned ref reads the specific version, so consumers can migrate at their own pace.

**Q23.** You set deprecation_date: 2026-03-31 on version 1 of a public model. What is the effect on projects that ref() version 1?

- ✅ dbt raises warnings for refs to the deprecated version so consumers see a deadline, and after the date warns that the version should be removed; the model still builds
- ◻ dbt stops building version 1 on that date
- ◻ References to version 1 fail immediately
- ◻ The version is dropped from the warehouse by the next dbt run

> deprecation_date is a communication tool: it produces warnings at parse time so owners and consumers coordinate, without breaking anything automatically.

**Q24.** The finance group owns int_revenue_calc and does not want other teams to ref() it, while fct_revenue must be usable from a separate dbt project through cross-project references. Which access settings fit?

- ✅ int_revenue_calc with group: finance and access: private; fct_revenue with access: public
- ◻ Both models with access: protected
- ◻ int_revenue_calc with access: public; fct_revenue with access: private
- ◻ Grant select to the other project's role and leave access unset

> private restricts refs to models in the same group, protected (the default) allows refs within the project, and public is required for a downstream project to ref() the model.

**Q25.** A contracted, public model must change the data type of amount from integer to decimal(18,2). Downstream teams in other projects depend on it. What is the recommended rollout?

- ✅ Add a new model version with the new type, set it as latest_version when ready, keep the old version with a deprecation_date and let consumers migrate their refs
- ◻ Change the type in place; the contract will fail until every consumer updates
- ◻ Remove the contract, change the type, then re-enable the contract
- ◻ Rename the model and update every consumer in the same pull request

> Contracts plus versions exist for exactly this: a breaking change ships as a new version while the old one stays available for a deprecation window.

### Debugging data modeling errors (14%, 8 questions)

**Q26.** dbt run fails with: Compilation Error in model fct_orders: Model 'model.shop.fct_orders' depends on a node named 'stg_orders' which was not found. What is the first thing to check?

- ✅ The name inside ref() in fct_orders against the actual file name of the staging model, because ref() names must match a model name exactly
- ◻ Whether the Snowflake warehouse is suspended
- ◻ Whether stg_orders has a unique test
- ◻ The threads setting in the profile

> This message means the DAG has no node with that name: a typo in ref(), a renamed file, a disabled model or a model in a package that was not installed.

**Q27.** A model compiles but dbt reports Database Error in model dim_customers: 000904 SQL compilation error: invalid identifier 'CUSTOMER_NAME'. Where should you look to reproduce the problem?

- ✅ Open target/compiled/.../dim_customers.sql, run that select in Snowflake and check the column names the upstream model actually produces
- ◻ Open dbt_project.yml and check the materialization
- ◻ Run dbt debug to check the connection
- ◻ Open the logs for a Jinja error

> A Database Error is Snowflake rejecting the compiled SQL; the compiled file is the exact query, so running it in a worksheet shows the problem immediately.

**Q28.** What is the difference between target/compiled and target/run after a dbt run?

- ✅ compiled contains the rendered select for each model; run contains that select wrapped in the DDL or DML dbt sent to the warehouse, such as create or replace or merge
- ◻ compiled holds models that succeeded; run holds models that failed
- ◻ compiled is written only by dbt compile; run is written only by dbt run
- ◻ compiled is the manifest; run is run_results.json

> Both folders hold SQL per node; compiled is the pure query and run is what actually executed, which is what you need when the error is in the wrapper rather than the select.

**Q29.** After editing a properties yml, every command fails with Compilation Error: Error reading shop: models/marts/_marts.yml - Runtime Error ... while parsing a block mapping ... expected , but found ''. What is the most likely cause?

- ✅ Inconsistent indentation in the yml, such as a tab or a list item at the wrong depth
- ◻ A model referenced in the yml does not exist
- ◻ A circular ref between two models
- ◻ The Snowflake role lacks permission to read the schema

> That message comes from the yml parser, and indentation errors are by far the most common cause; yml is whitespace-sensitive and does not allow tabs.

**Q30.** A new developer gets Runtime Error: Could not find profile named 'shop' when running any dbt command locally. Which command helps diagnose the setup, and what does it check?

- ✅ dbt debug, which checks the profiles.yml location, the profile and target, dbt_project.yml, dependencies and the warehouse connection
- ◻ dbt deps, which installs the profile
- ◻ dbt compile, which validates the profile
- ◻ dbt clean, which resets the profile

> dbt debug is the health check for the environment: it reports the profiles directory, whether the named profile and target exist, project validity and whether a connection test succeeds.

**Q31.** A scheduled job fails intermittently with a Snowflake timeout, but the console summary only shows the model name. Where do you find the exact query, its timing and the full error text?

- ✅ In logs/dbt.log, which records every query with timestamps and tracebacks; in dbt Cloud, the run step debug logs
- ◻ In manifest.json
- ◻ In catalog.json
- ◻ In packages.yml

> dbt.log is the verbose record of a run with each SQL statement, its elapsed time and full exceptions, and the dbt Cloud run page exposes the same debug log per step.

**Q32.** After upgrading dbt, the run prints deprecation warnings about a behaviour change, and the team wants dbt to use the new behaviour now and to fail CI on any such warning. Where is this configured?

- ✅ Behaviour change flags go in the flags: block of dbt_project.yml, and --warn-error or --warn-error-options promote warnings to errors in CI
- ◻ In profiles.yml under outputs
- ◻ In packages.yml with a version pin
- ◻ By setting severity: error on the model

> dbt introduces behaviour changes behind flags that default to off for a few versions; flags: in dbt_project.yml opts in, and --warn-error-options controls which warnings become errors.

**Q33.** You found the cause of a broken mart in production. What is the recommended order of steps to deliver the fix?

- ✅ Create a branch, fix the model, run dbt build --select the model and its children in your development schema, open a pull request so CI runs, merge after review and let the production job deploy it
- ◻ Edit the model and run it against the production schema from the IDE, then commit to main
- ◻ Run the fix with --full-refresh in production first, then open a pull request
- ◻ Disable the failing tests, merge, and fix the model later

> The exam wants the git flow: develop and test in an isolated schema, prove it in a pull request with CI, then promote through the deployment job; nobody writes to production by hand.

### Troubleshooting and optimizing dbt pipelines (10%, 6 questions)

**Q34.** A nightly dbt build of 300 models failed at model 180 because of a transient Snowflake error, leaving 120 downstream models skipped. The cause has gone away. What is the fastest correct way to finish the run?

- ✅ dbt retry, which reads run_results.json from the failed run and re-executes only the nodes that errored or were skipped
- ◻ dbt build again from the start
- ◻ dbt run --select the 120 skipped models by name
- ◻ dbt build --full-refresh

> dbt retry resumes the previous command with the same selection, running only the failed and skipped nodes, so the 180 successful models are not rebuilt.

**Q35.** Developers wait hours for dbt run to populate their personal schemas with large production tables before they can test a change. Which dbt feature gives them production data in seconds on Snowflake?

- ✅ dbt clone --state path/to/prod/manifest, which creates zero-copy clones of the production relations in the development schema
- ◻ dbt seed with the production data exported to CSV
- ◻ dbt run --empty
- ◻ dbt snapshot of the production models

> dbt clone uses Snowflake zero-copy clone for tables and incremental models, so a full-size copy appears instantly without copying data.

**Q36.** After dbt clone --select marts+ into a CI schema, the team notices the views in that schema were not zero-copy cloned. Why?

- ✅ Views cannot be cloned; dbt recreates them as views whose SQL points at the same upstream relations, while tables and incremental models use clone
- ◻ dbt clone only works on incremental models
- ◻ The --state manifest was from the wrong environment
- ◻ Views must be cloned with --full-refresh

> Snowflake clone applies to tables; for views dbt re-issues the view definition against the cloned or original relations, which is the designed behaviour.

**Q37.** A job runs 400 small models and takes 40 minutes although each model finishes in seconds and the warehouse is mostly idle. Which setting is the usual first lever?

- ✅ Increase threads in the job or profile (default 4) so more independent nodes run in parallel, within what the DAG shape allows
- ◻ Change every model to incremental
- ◻ Use a larger Snowflake warehouse
- ◻ Add --fail-fast to the job

> threads is the number of nodes dbt executes concurrently; with many independent small models, raising it from the default 4 to 8 or 16 cuts wall time without changing SQL.

**Q38.** In a CI job you want dbt to stop the entire run at the first failure so that engineers get feedback quickly instead of waiting for every branch of the DAG to finish. Which flag?

- ✅ --fail-fast (or -x), which stops scheduling new nodes as soon as one fails
- ◻ --warn-error
- ◻ --full-refresh
- ◻ --no-partial-parse

> --fail-fast aborts the invocation on the first failure instead of letting independent branches continue, which is a good default for CI feedback loops.

**Q39.** Three jobs run the same long --select and --exclude strings, and a change to the list must be made in three places. How should this be expressed instead?

- ✅ Define a named selector in selectors.yml and run dbt build --selector nightly_marts
- ◻ Put the model list in a seed
- ◻ Use tags on every model and keep the long strings
- ◻ Create a macro that returns the list

> selectors.yml stores named selection definitions with union, intersection and exclude logic in yml, so jobs reference one name and the logic lives in version control.

### Implementing dbt tests (16%, 9 questions)

**Q40.** Which option lists only the four generic data tests that ship with dbt?

- ✅ unique, not_null, accepted_values, relationships
- ◻ unique, not_null, positive_values, recency
- ◻ unique, not_null, accepted_values, expression_is_true
- ◻ not_null, accepted_values, relationships, unique_combination_of_columns

> The four built-ins cover primary keys, nulls, enumerations and referential integrity; everything else comes from packages or your own generic tests.

**Q41.** You need to assert that total revenue in fct_orders never exceeds the sum of line amounts in fct_order_lines for the same day, a rule that involves two models. What kind of test is this and where does it live?

- ✅ A singular test: a SQL file in the tests folder that selects the rows violating the rule and passes when it returns zero rows
- ◻ A generic test declared under the revenue column
- ◻ A unit test with given and expect
- ◻ A source freshness check

> Singular tests are one-off SQL assertions written as a query of failing rows; they are the tool for multi-model business rules that no column-level generic test expresses.

**Q42.** A not_null test on an optional column fails a few rows every day and blocks the nightly build, but the business accepts a small number of nulls. Which configuration keeps the signal without blocking?

- ✅ Set severity: warn, or keep severity error with warn_if: '>0' and error_if: '>100' so only a large failure count errors
- ◻ Delete the test
- ◻ Set store_failures: true
- ◻ Wrap the test in a where clause that excludes nulls

> Test severity can be warn or error (the default), and warn_if and error_if accept thresholds on the failing row count so you can tolerate a few and alert on many.

**Q43.** A not_null test on a large incremental model scans the full multi-terabyte table every run although only new rows could have changed. Which test config limits the rows tested?

- ✅ where, for example where: 'loaded_at >= dateadd(day, -3, current_date)', so the test only checks recent rows
- ◻ limit
- ◻ store_failures
- ◻ error_if

> The where config adds a filter to the compiled test query, which is the official way to scope a test to a slice of a table.

**Q44.** Analysts want to see which rows failed a test last night without rerunning it. Which config, and where do the rows go by default on Snowflake?

- ✅ store_failures: true (or store_failures_as: table) writes the failing rows to a table in the dbt_test__audit schema, one per test
- ◻ persist_docs: true writes failures to the docs site
- ◻ severity: warn writes failures to run_results.json
- ◻ --store-failures writes a CSV to the target folder

> store_failures materializes the test query results as a relation named after the test in a suffix schema (dbt_test__audit by default), and the test output prints the query to see them.

**Q45.** The team writes the same singular test for five models: a column must be greater than or equal to zero. How do you make it reusable as a generic test with the column passed in?

- ✅ Write a macro using {% test non_negative(model, column_name) %} ... {% endtest %} in tests/generic (or macros), then apply it in yml under the column as non_negative
- ◻ Copy the SQL into five files in the tests folder with different refs
- ◻ Use dbt_utils.recency
- ◻ Add a constraint type: check in the contract

> Custom generic tests are Jinja test blocks taking model and column_name (plus any extra arguments) and are applied like the built-ins in properties yml.

**Q46.** You want to check that a model's discount logic maps three fixed input rows to exactly the expected outputs, without depending on real data. Which feature, and when does it run during dbt build?

- ✅ A unit test in yml with given inputs and expect rows; dbt build runs it before the model is built and skips the model if it fails
- ◻ A singular test; it runs after the model is built
- ◻ A data test with where; it runs after the model is built
- ◻ An exposure; it runs at the end of the job

> Unit tests (dbt 1.8 and later) assert model logic against fixed inputs and run ahead of the model in dbt build, acting as a gate on the SQL itself.

**Q47.** A unit test is written for an incremental model and you want to exercise the branch inside {% if is_incremental() %}. What must the unit test include?

- ✅ An overrides section setting macros: is_incremental: true, and a given entry for this so the existing-table rows are supplied
- ◻ A --full-refresh flag
- ◻ A where config on the test
- ◻ Nothing; dbt runs both branches automatically

> Unit tests let you override macro results and supply rows for {{ this }}, which is how the incremental branch is tested deterministically.

**Q48.** Freshly loaded raw data sometimes contains duplicate order ids, and you want to catch it before any model runs. Where do you declare the test and how do you run only source tests?

- ✅ Under the table's columns in the sources yml with data_tests: [unique, not_null], then dbt test --select source:shop (or source:*)
- ◻ In a post-hook on the staging model
- ◻ In a unit test on the staging model
- ◻ In the exposure for the raw table

> Sources support the same generic and singular tests as models, and the source: selection method runs just those tests, which jobs often do before dbt build.

### Implementing and maintaining external dependencies (8%, 5 questions)

**Q49.** A Looker dashboard reads fct_orders and dim_customers. You want it in lineage, with an owner people can contact, so changes to those models can be assessed. Which resource, and what is required in it?

- ✅ An exposure with a name, type (dashboard), owner with name or email, and depends_on listing the models
- ◻ A model with access: public
- ◻ A source pointing at Looker
- ◻ A group named after the dashboard

> Exposures declare downstream consumers; name, type and an owner (name or email) are required and depends_on connects them to the DAG.

**Q50.** Before the weekly board meeting you want to run only the models and tests that feed the exposure named board_pack. Which command?

- ✅ dbt build --select +exposure:board_pack
- ◻ dbt build --select board_pack+
- ◻ dbt run --select exposure:board_pack+
- ◻ dbt build --select tag:board_pack

> The exposure: method selects the exposure and the plus prefix selects all of its ancestors, which are exactly the models the dashboard depends on.

**Q51.** Orders should be loaded every hour. You want dbt to warn when the newest row is older than 2 hours and error after 6, based on the loaded_at column. Which configuration and command?

- ✅ In the sources yml set loaded_at_field: loaded_at and freshness with warn_after: {count: 2, period: hour} and error_after: {count: 6, period: hour}, then run dbt source freshness
- ◻ A not_null test on loaded_at and dbt test
- ◻ A snapshot with strategy timestamp and dbt snapshot
- ◻ An exposure with maturity high

> Source freshness compares max(loaded_at_field) to the current time against warn_after and error_after thresholds, and dbt source freshness is the command that evaluates them.

**Q52.** A source has freshness configured at the source level for all tables. One table, country_codes, is a static reference table and keeps erroring as stale. What is the right fix?

- ✅ Override freshness on that table with freshness: null so it is excluded from the check
- ◻ Raise the source-level error_after to 365 days
- ◻ Remove loaded_at_field from the source
- ◻ Add a where filter to the table's unique test

> Table-level config overrides source-level config, and freshness: null tells dbt not to check that table at all.

**Q53.** Your project depends on an internal package hosted in a private git repository, and you want builds to be reproducible even if the package maintainers push new commits. How do you declare it?

- ✅ In packages.yml with git: the repository URL and revision: a tag or commit hash, then dbt deps
- ◻ In packages.yml with package: the repository URL and version: latest
- ◻ By cloning the repository into the macros folder
- ◻ In dependencies.yml with project: the package name

> Git packages take git and revision; pinning revision to a tag or commit makes dbt deps fetch the same code every time.

### Leveraging the dbt state (12%, 7 questions)

**Q54.** Which artifact does dbt use to decide what state:modified means, and which one does dbt retry read?

- ✅ state:modified compares the current project to a previous manifest.json; dbt retry reads run_results.json
- ◻ Both read catalog.json
- ◻ state:modified reads run_results.json; retry reads manifest.json
- ◻ Both read sources.json

> manifest.json is the full description of the project graph and configs, so it is the basis for comparison; run_results.json records what happened in the last invocation, which retry needs.

**Q55.** A developer runs dbt build --select state:modified+ and gets an error that no comparison manifest was found. What is missing?

- ✅ The --state flag (or DBT_STATE) pointing at a folder containing the production manifest.json to compare against
- ◻ The --full-refresh flag
- ◻ A packages.yml entry for the state package
- ◻ A selectors.yml file

> state: selectors need a reference manifest; without --state dbt has nothing to compare the current project to.

**Q56.** In CI only fct_orders was modified, and it refs stg_orders and dim_customers, which are not built in the pull-request schema. dbt build --select state:modified+ --defer --state prod-artifacts succeeds. Why?

- ✅ --defer makes refs to unselected, unbuilt models resolve to their relations in the state manifest, so fct_orders reads the production stg_orders and dim_customers
- ◻ --defer builds the parents first in the pull-request schema
- ◻ --defer skips any model whose parents are missing
- ◻ --defer clones the parents into the pull-request schema

> Deferral rewrites ref() for nodes that are not selected and do not exist in the current target to the location recorded in the comparison manifest, usually production.

**Q57.** Which command line most completely describes a Slim CI run in dbt Core?

- ✅ dbt build --select state:modified+ --defer --state prod-artifacts
- ◻ dbt run --select +fct_orders --full-refresh
- ◻ dbt build --select tag:ci
- ◻ dbt test --select state:new

> Slim CI builds only modified nodes and their descendants, with deferral for unchanged parents and the production manifest as the comparison.

**Q58.** After dbt retry, a developer complains that it reran nothing and printed that there was nothing to do. What is the likely reason?

- ✅ The previous invocation completed without errors or skips, so run_results.json has no failed or skipped nodes to retry
- ◻ retry requires --select to be passed again
- ◻ retry only works in dbt Cloud
- ◻ The target folder had no manifest.json

> retry resumes the last invocation; when that invocation succeeded, every node already passed and there is nothing left to run.

**Q59.** A developer has an old, half-built copy of dim_customers in their personal schema from last week. Running with --defer, dbt still uses that stale local copy instead of production. Which flag changes that?

- ✅ --favor-state, which makes dbt prefer the relation from the state manifest even when a relation with that name exists in the current target
- ◻ --full-refresh
- ◻ --no-partial-parse
- ◻ --empty

> By default deferral only applies to refs whose relation is missing in the current target; --favor-state tells dbt to defer whenever the node is not selected, regardless of local copies.

**Q60.** A dbt Cloud CI job is configured on a project. When a pull request is opened, where does the job build, what does it compare against, and what happens to the objects afterwards?

- ✅ Into a temporary schema named with the job and pull request ids, deferring to and comparing with the production (or staging) environment's latest manifest, and the schema is dropped when the pull request is closed or merged
- ◻ Into the production schema with a --full-refresh, kept permanently
- ◻ Into the developer's personal schema, kept until the next run
- ◻ Into a clone of the whole production database that is kept for audit

> dbt Cloud CI isolates each pull request in a schema named dbt_cloud_pr__, runs Slim CI against the chosen deferral environment and cleans up the schema automatically.

---

## SnowPro Advanced: Architect (ARA-C01)

**Exam:** SnowPro Advanced: Architect Certification (ARA-C01) · 65 questions · 115 minutes · passing 750 on a scaled score of 0 to 1000 · US$375 per attempt (US$300 in India); SnowPro Core must be active to register  
**Official page:** https://learn.snowflake.com/en/certifications/snowpro-advanced-architect/

**Domains and weights:** Accounts and Security (25%) · Snowflake Architecture (30%) · Data Engineering (25%) · Performance Optimization (20%)

**Free resources listed:**
- SnowPro Advanced: Architect official certification page (free): https://learn.snowflake.com/en/certifications/snowpro-advanced-architect/
- SnowPro Advanced: Architect Study Guide (Snowflake University) (free): https://learn.snowflake.com/courses/course-v1:snowflake+SPSG-ARA+A/about
- Snowflake University course catalog (free): https://learn.snowflake.com/en/courses/
- Snowflake Well Architected On-Demand Training (free): https://learn.snowflake.com/en/courses/OD-SWAF/
- Snowflake Documentation (free): https://docs.snowflake.com/
- Snowflake Quickstarts (free): https://quickstarts.snowflake.com/
- Snowflake 30-day free trial (free): https://signup.snowflake.com/
- SnowPro Continuing Education program (free): https://learn.snowflake.com/en/snowpro-continuing-education/

### Accounts and Security (25%, 15 questions)

**Q1.** A bank needs AWS PrivateLink connectivity to Snowflake and wants to hold its own master key so it can cut Snowflake's access to the data in an emergency. Which is the LOWEST edition that supports both requirements?

- ✅ Business Critical
- ◻ Enterprise
- ◻ Standard
- ◻ Virtual Private Snowflake

> Private connectivity and Tri-Secret Secure (customer-managed keys) are both Business Critical features, along with HIPAA and PCI support and failover groups.

**Q2.** A company wants one person to create new Snowflake accounts in several regions, enable replication between them and see consolidated usage for all of them. Which role and construct should the architect use?

- ✅ The ORGADMIN role in the organization that contains all the accounts
- ◻ ACCOUNTADMIN in each account, with manual cross-account sharing of usage data
- ◻ SECURITYADMIN with MANAGE GRANTS in a central account
- ◻ SYSADMIN in a central account that owns the other accounts as databases

> ORGADMIN is the organization-level role that runs CREATE ACCOUNT, enables account replication and reads the ORGANIZATION_USAGE schema across every account.

**Q3.** An analyst role must be able to read every table a data engineering team will create in the RAW schema in the coming months, without the engineers remembering to grant anything. Which approach meets this with the least ongoing work?

- ✅ GRANT SELECT ON FUTURE TABLES IN SCHEMA RAW TO ROLE ANALYST
- ◻ GRANT SELECT ON ALL TABLES IN SCHEMA RAW TO ROLE ANALYST
- ◻ Create RAW as a managed access schema and grant USAGE on it to ANALYST
- ◻ Transfer ownership of RAW to ANALYST so it inherits privileges on new tables

> Future grants apply a privilege automatically to objects created later in the schema, so every new table is readable the moment it exists.

**Q4.** Engineers who create tables in the CURATED schema keep granting SELECT on their tables directly to friends' roles, bypassing the data governance team. How should the architect stop this without taking away their ability to create tables?

- ✅ Recreate CURATED as a managed access schema so only the schema owner or a role with MANAGE GRANTS can grant privileges
- ◻ Add future grants on CURATED so the engineers' grants are overwritten
- ◻ Move all tables to a database role and share it internally
- ◻ Set a network policy that blocks the friends' roles from connecting

> In a managed access schema, object owners lose the ability to grant on their objects; grant decisions move to the schema owner or roles holding MANAGE GRANTS.

**Q5.** A company uses Okta for identity. They want Snowflake users and their role memberships created, updated and deactivated automatically when HR changes Okta, not just single sign-on. Which integration should the architect add?

- ✅ A SCIM security integration that lets Okta provision users and groups into Snowflake
- ◻ A SAML2 security integration for federated authentication
- ◻ An External OAuth security integration trusting Okta tokens
- ◻ Key pair authentication with public keys stored on each user

> SCIM is the provisioning standard: the identity provider pushes user and group lifecycle events to Snowflake, creating users and mapping groups to roles.

**Q6.** An ETL tool runs nightly under a Snowflake service user. Security policy forbids stored passwords and requires MFA for interactive users, but the tool cannot answer an MFA prompt. Which authentication design fits?

- ✅ Key pair authentication: an RSA public key on the service user, the private key in the tool's secret store, rotated with the second key slot
- ◻ A long random password with MFA enrolled on a shared phone
- ◻ Browser-based SSO through the SAML integration
- ◻ A Snowflake OAuth integration with the ETL tool's user clicking consent each night

> Key pair authentication is the non-interactive method Snowflake recommends for service accounts; no password is stored and MFA does not apply.

**Q7.** All human users must connect only from the corporate IP ranges. One BI service user must instead connect only from the BI vendor's IP ranges. Which network policy design satisfies both?

- ✅ An account-level network policy with the corporate ranges, plus a user-level network policy with the vendor ranges assigned to the BI service user
- ◻ Two account-level network policies, one activated for humans and one for services
- ◻ One account-level policy that lists both the corporate and the vendor ranges
- ◻ Private connectivity for humans and no policy for the BI user

> Only one network policy can be active at account level, and a user-level policy overrides the account policy for that user, which is exactly what the BI user needs.

**Q8.** A healthcare customer requires that traffic between its Azure virtual network and Snowflake never cross the public internet. What should the architect design?

- ✅ Azure Private Link to Snowflake on a Business Critical account, with a network policy that blocks public endpoints
- ◻ A network policy listing the virtual network's public IP addresses
- ◻ A site-to-site VPN terminated inside the Snowflake deployment
- ◻ Tri-Secret Secure so traffic is encrypted with the customer's key

> Private connectivity (AWS PrivateLink, Azure Private Link, Google Private Service Connect) gives a private endpoint in the customer's network and requires Business Critical.

**Q9.** What does Tri-Secret Secure change about how a Snowflake account's data is protected?

- ✅ The account master key becomes a composite of a customer-managed key in the cloud KMS and a Snowflake-managed key, so revoking the customer key makes the data unreadable
- ◻ Each micro-partition is encrypted only with the customer's key, so Snowflake never holds any key
- ◻ Data files are encrypted on the client before upload so Snowflake only stores ciphertext
- ◻ Snowflake rotates keys every 30 days and rekeys old data every year

> Tri-Secret Secure wraps the account master key with both parties' keys; without the customer key Snowflake cannot decrypt, which gives the customer a kill switch.

**Q10.** Social security numbers appear as a column in forty tables. HR analysts must see the full value, everyone else must see only the last four digits, and new tables with the column keep appearing. Which design scales best?

- ✅ One masking policy attached to a tag such as PII_SSN, with the tag applied to the column in each table
- ◻ A secure view over every table with a CASE expression on the role
- ◻ A row access policy that filters rows by role
- ◻ Separate schemas for HR and non-HR copies of each table

> Tag-based masking attaches the policy once to a tag; any column carrying the tag inherits the masking, so new tables need only the tag, not a new policy assignment.

**Q11.** Regional managers may only see sales rows for their own region. The region-to-role mapping changes often and must be maintained by the business, not by engineers editing SQL. What should the architect implement?

- ✅ A row access policy on the sales table that joins to a mapping table of role names and regions
- ◻ A secure view per region with a hard-coded WHERE clause
- ◻ A masking policy on the region column
- ◻ A separate share per region

> A row access policy evaluates a boolean per row and can look up a mapping table, so the business maintains the mapping and the policy never changes.

**Q12.** A provider wants to share a database with a partner but let the partner grant access to only a subset of the shared schemas to its own account roles. Which object makes this possible inside the share?

- ✅ Database roles created in the shared database and granted to the share
- ◻ Account roles from the provider granted to the share
- ◻ Secure views only, one per subset
- ◻ A reader account per subset

> Database roles are the only role type that can be added to a share; the consumer grants them to its own account roles to expose subsets of the shared database.

**Q13.** Tableau Server users must sign in to Snowflake with tokens issued by Microsoft Entra ID, and Snowflake must validate those tokens without acting as the authorization server. Which integration type is correct?

- ✅ A security integration with TYPE = EXTERNAL_OAUTH and the Entra issuer, audience and JWS keys configured
- ◻ A security integration with TYPE = OAUTH for the Tableau client
- ◻ A SAML2 security integration
- ◻ A SCIM security integration with SCIM_CLIENT = 'AZURE'

> External OAuth makes Snowflake a resource server that trusts tokens from an external authorization server such as Microsoft Entra ID, Okta, Ping or a custom provider.

**Q14.** Protected health information lives in a Business Critical account. A partner in the same region runs an Enterprise edition account and needs a live share of a de-identified subset. What must happen for the share to work?

- ✅ The provider's ACCOUNTADMIN adds the consumer with SHARE_RESTRICTIONS set to false on the share, after confirming compliance allows it
- ◻ Nothing special: shares work between any editions in the same region by default
- ◻ The consumer must upgrade to Business Critical before any share can be added
- ◻ The provider must replicate the database to the consumer instead of sharing

> By default a Business Critical account cannot share with a lower edition; ACCOUNTADMIN can override per share with SHARE_RESTRICTIONS = FALSE when the business accepts the risk.

**Q15.** Before dropping a column from a widely used table, the architect must find every view, masking policy and other object that references it. Which source gives this in one query?

- ✅ SNOWFLAKE.ACCOUNT_USAGE.OBJECT_DEPENDENCIES
- ◻ SNOWFLAKE.ACCOUNT_USAGE.ACCESS_HISTORY
- ◻ GET_DDL on the table
- ◻ INFORMATION_SCHEMA.TABLE_PRIVILEGES

> OBJECT_DEPENDENCIES lists referencing and referenced objects (views, policies, functions, tasks, streams), which is the impact analysis needed before a schema change.

### Snowflake Architecture (30%, 17 questions)

**Q16.** A new team asks which of these objects are created at the account level rather than inside a database or schema. Which set is correct?

- ✅ Warehouses, roles, users, resource monitors and integrations
- ◻ Stages, file formats and sequences
- ◻ Tasks, streams and pipes
- ◻ Schemas, tables and views

> Account-level objects sit directly under the account: users, roles, warehouses, resource monitors, integrations, network policies and databases themselves.

**Q17.** Developers need a full copy of the 20 TB production database to test a release, by tomorrow, with no extra storage cost until they change something. What should the architect do?

- ✅ CREATE DATABASE dev_test CLONE prod
- ◻ CREATE TABLE ... AS SELECT for each table into a new database
- ◻ Replicate prod to a second account and test there
- ◻ Unload prod to cloud storage and reload it

> Zero-copy cloning duplicates metadata and points at the same micro-partitions, so it is near-instant and free until either copy writes new partitions.

**Q18.** Finance wants to be able to recover from an accidental DELETE on an Enterprise edition account for up to 60 days without calling Snowflake Support. What should the architect configure?

- ✅ Set DATA_RETENTION_TIME_IN_DAYS to 60 on the relevant databases or tables
- ◻ Rely on Fail-safe, which keeps 60 days of history
- ◻ Enable account replication so the secondary keeps old rows
- ◻ Schedule a daily COPY INTO an external stage as a backup

> Time Travel retention is configurable from 0 to 90 days on Enterprise and above, and lets users query or restore data with AT or BEFORE and UNDROP themselves.

**Q19.** Which statement about Fail-safe is accurate?

- ✅ It gives 7 days of recovery after Time Travel ends, performed only by Snowflake Support, for permanent tables
- ◻ It can be configured up to 90 days on Enterprise edition
- ◻ Users can run UNDROP on objects that are in Fail-safe
- ◻ Transient tables get 7 days of Fail-safe but no Time Travel

> Fail-safe is a fixed, non-configurable 7-day window for permanent tables that Snowflake uses to recover data after a disaster; it is not a user feature.

**Q20.** An ELT process truncates and reloads a 5 TB staging table every night. Storage cost is a concern and the table can be rebuilt from source files at any time. Which table type should the architect choose?

- ✅ Transient table
- ◻ Temporary table
- ◻ Permanent table with 90 days of Time Travel
- ◻ External table

> Transient tables persist across sessions but have no Fail-safe and at most one day of Time Travel, so a nightly reload does not accumulate 7 days of protected storage.

**Q21.** A retailer ingests from 40 source systems that change schema often, must keep a full audit trail of every value as received, and wants loads to run in parallel. Analysts still need simple star schemas. Which modeling approach fits best on Snowflake?

- ✅ A raw Data Vault (hubs, links, satellites) as the integration layer with Kimball star schemas as information marts on top
- ◻ A single Kimball star schema loaded directly from the sources
- ◻ One wide denormalized table per subject area
- ◻ An Inmon third normal form warehouse queried directly by analysts

> Data Vault's insert-only hubs, links and satellites absorb source changes and keep history, load in parallel, and are then projected into star schemas for the analysts.

**Q22.** A provider shares a database with a consumer account in the same region and cloud. Which statement is true about costs and data movement?

- ✅ No data is copied; the provider pays storage and the consumer pays for its own warehouse compute
- ◻ The data is copied to the consumer account and the consumer pays storage
- ◻ The provider pays for the consumer's queries
- ◻ The consumer must be on the same edition as the provider

> Secure Data Sharing exposes the provider's micro-partitions directly, so the consumer reads live data with its own warehouses and pays only for that compute.

**Q23.** A provider wants to share data with a small supplier that does not have a Snowflake account and is not willing to sign up for one. Which option should the architect use?

- ✅ Create a reader account from the provider account and share the data to it; the provider pays its compute
- ◻ Publish a free listing on the Snowflake Marketplace
- ◻ Replicate the database to the supplier's cloud storage
- ◻ Send the supplier a Snowflake trial link and share to the trial account

> A reader (managed) account is created and owned by the provider for exactly this case: consumers without Snowflake who can query shared data with warehouses the provider pays for.

**Q24.** A provider on AWS us-east-1 must share live data with a customer whose account is on Azure West Europe. What is the supported design?

- ✅ Replicate the database to a provider account in the consumer's region and cloud, then share from there (or publish a listing with cross-cloud auto-fulfillment, which does this for you)
- ◻ Add the Azure account directly to the share; shares work across regions and clouds
- ◻ Create a reader account in Azure West Europe for the customer
- ◻ Unload the data to Azure Blob storage nightly for the customer to load

> Direct shares work only within a region and cloud; the provider replicates to its own account in the consumer's region and shares there, which listings can automate.

**Q25.** Why must views included in a share be created as secure views rather than regular views?

- ✅ Regular views cannot be shared at all, and secure views hide the view definition and prevent optimizations that could leak underlying rows
- ◻ Secure views are faster because their results are cached longer
- ◻ Secure views are automatically materialized for consumers
- ◻ Secure views allow Time Travel on the shared data

> Only secure views (and secure UDFs) can go in a share; the SECURE keyword hides the SQL text from consumers and stops the optimizer from reordering filters in ways that could expose protected data.

**Q26.** A Business Critical customer needs to fail over to another region: not only databases but also users, roles, warehouses, resource monitors and network policies must exist in the secondary, and the secondary must be promotable in a disaster. Which design is correct?

- ✅ A failover group containing the databases and the account objects, replicated on a schedule to an account in the other region
- ◻ Database replication for each database plus a script to recreate account objects
- ◻ A replication group containing the databases and account objects
- ◻ Zero-copy clones of each database in the other region

> Failover groups replicate databases together with account objects and, unlike replication groups, can be promoted to primary when the source region is down.

**Q27.** After a failover to the secondary region, hundreds of applications must reconnect to the new primary without anyone editing connection strings. Which feature should be part of the design?

- ✅ Client Redirect: a connection object with an organization-level URL that is repointed with ALTER CONNECTION ... PRIMARY
- ◻ A CNAME record in the customer's own DNS pointing at the account URL
- ◻ Updating every driver to the latest version so it discovers the primary automatically
- ◻ A network policy that forwards traffic to the secondary

> A connection object provides a stable URL (org-connectionname.snowflakecomputing.com); promoting the connection in the secondary account moves that URL to the new primary.

**Q28.** A company wants its lakehouse data stored in Parquet in its own S3 bucket, readable by Spark and Trino as well as Snowflake, with Snowflake able to write to it. Which table type should the architect design around?

- ✅ An Apache Iceberg table on an external volume, using the Snowflake catalog so Snowflake can write and other engines read the Iceberg metadata
- ◻ An external table over the Parquet files
- ◻ A transient table loaded with COPY INTO
- ◻ A hybrid table

> Iceberg tables store data and metadata in the customer's object storage in an open format; with Snowflake as the catalog, Snowflake supports full DML and other engines read the snapshots.

**Q29.** An application needs single-row lookups and updates by primary key with thousands of operations per second, enforced uniqueness, and the ability to join that data to the analytics tables in the same account. Which Snowflake feature fits?

- ✅ Hybrid tables (Unistore), which store rows in a row store with enforced primary and foreign keys and indexes
- ◻ A standard table with a clustering key on the primary key
- ◻ Search optimization on the primary key column
- ◻ A materialized view over the analytics tables

> Hybrid tables are built for operational workloads: row storage with a required primary key that is enforced, secondary indexes, locking at row level and high single-row throughput, while still joinable with standard tables.

**Q30.** A data vendor wants to sell a dataset with usage-based pricing to any Snowflake customer, with Snowflake handling discovery, trials and billing. Which approach should the architect recommend?

- ✅ A paid public listing on the Snowflake Marketplace
- ◻ A direct share to each customer that signs a contract
- ◻ A private listing to named accounts
- ◻ A Data Exchange hosted by the vendor

> Public Marketplace listings support free, trial and paid plans with Snowflake handling consumer discovery and billing to unknown consumers.

**Q31.** A company is migrating a large Teradata warehouse with hundreds of ETL jobs and stored procedures to Snowflake. Which approach reduces risk the most?

- ✅ Migrate in phases by subject area, run old and new in parallel, and validate row counts, aggregates and sample rows before each cutover
- ◻ Cut over everything in one weekend after converting all code automatically
- ◻ Recreate every Teradata index as a Snowflake clustering key before loading data
- ◻ Rewrite all stored procedures in Python before moving any data

> Phased migration with parallel runs and reconciliation catches conversion errors early and limits the blast radius of any one cutover.

**Q32.** Auditors require that developers who administer the development environment can never see production data, even through metadata queries, and that production costs are billed separately. Which design satisfies this?

- ✅ Separate development and production accounts in the same organization, with clones or replication used to seed development with scrubbed data
- ◻ Separate databases for dev and prod in one account, protected by role grants
- ◻ Separate schemas per environment inside one database
- ◻ One account where developers use a role without SELECT on production tables

> An account is the hard security and billing boundary in Snowflake; a separate account means no shared roles, warehouses or metadata and its own invoice line.

### Data Engineering (25%, 14 questions)

**Q33.** A nightly batch of 2 TB of CSV files lands in an S3 bucket. The architect wants the simplest high-throughput load into a Snowflake table with no cloud keys stored in Snowflake. Which design is correct?

- ✅ A storage integration, an external stage that uses it, and COPY INTO the table from the stage
- ◻ Snowpipe Streaming through the ingest SDK
- ◻ PUT the files to an internal stage from a server, then COPY INTO
- ◻ INSERT statements generated by the ETL tool

> Bulk loads are COPY INTO from an external stage; a storage integration delegates access to an IAM role so no access keys live in the stage definition.

**Q34.** Files should optimally be what size for COPY INTO and Snowpipe loads to balance parallelism and per-file overhead?

- ✅ Roughly 100 to 250 MB compressed
- ◻ Over 5 GB so fewer files are needed
- ◻ Under 1 MB so each thread gets many files
- ◻ Exactly one file per table load

> Snowflake recommends files of about 100 to 250 MB compressed; each warehouse thread takes one file, so this size keeps all threads busy without large per-file overhead.

**Q35.** Hundreds of small JSON files arrive in an Azure container throughout the day and must appear in a Snowflake table within a couple of minutes without anyone running loads. Which design is correct?

- ✅ A Snowpipe with AUTO_INGEST = TRUE triggered by Event Grid notifications on the container
- ◻ A task that runs COPY INTO every five minutes on a warehouse
- ◻ Snowpipe Streaming with the Kafka connector
- ◻ An external table over the container queried directly

> Snowpipe with auto-ingest subscribes to the cloud storage event notifications and loads each new file on serverless compute shortly after it lands.

**Q36.** Click events are produced to a Kafka topic at 50,000 events per second and must be queryable in Snowflake within seconds, without writing intermediate files. Which ingestion method should the architect choose?

- ✅ Snowpipe Streaming through the Snowflake Kafka connector configured for streaming ingestion
- ◻ Snowpipe auto-ingest fed by the Kafka connector writing files to a stage
- ◻ COPY INTO from an external stage every minute
- ◻ An external table refreshed by the connector

> Snowpipe Streaming writes rows directly from the Kafka connector or the ingest SDK into tables with second-level latency and no staged files.

**Q37.** A pipeline must process only the rows inserted into an append-only events table since the last run. Updates and deletes never happen. Which change-tracking object is cheapest and correct?

- ✅ An append-only stream on the table
- ◻ A standard stream on the table
- ◻ An insert-only stream on the table
- ◻ A Time Travel query comparing the table to its state one hour ago

> Append-only streams track inserts only, skipping the join work a standard stream does to detect updates and deletes, so they are cheaper for insert-only sources.

**Q38.** A stored procedure must merge changes from a stream into a target table and send a notification, but it should not run when there is nothing new. What is the correct orchestration?

- ✅ A task with WHEN SYSTEM$STREAM_HAS_DATA('s') that calls the procedure on a schedule
- ◻ A task that runs every minute unconditionally
- ◻ A dynamic table with a one-minute target lag
- ◻ A pipe on the target table

> The WHEN clause with SYSTEM$STREAM_HAS_DATA skips the task run (and its warehouse cost) when the stream is empty, and tasks can call procedures.

**Q39.** A team maintains a chain of six stream-and-task pairs that join several tables into a reporting table and must be fresh within 10 minutes. They want to remove the hand-built orchestration. Which feature should the architect propose?

- ✅ A dynamic table defined by the final query with TARGET_LAG = '10 minutes' (and DOWNSTREAM for intermediates)
- ◻ A materialized view over the joined tables
- ◻ A single large task running every 10 minutes with all six steps
- ◻ Snowpipe loading the reporting table

> Dynamic tables declare the result and the freshness; Snowflake builds the refresh graph, refreshes incrementally where possible and manages the ordering, replacing the stream and task chain.

**Q40.** Orders arrive as JSON documents where each order holds an array of line items. Analysts need one row per line item with the order's fields alongside. Which SQL construct does this?

- ✅ LATERAL FLATTEN on the line items array joined to the order columns from the VARIANT
- ◻ PARSE_JSON on the array column
- ◻ OBJECT_CONSTRUCT over the order columns
- ◻ ARRAY_AGG grouped by order

> FLATTEN is the table function that explodes an array or object into rows; LATERAL lets each row's array be flattened next to that row's other fields.

**Q41.** A vendor delivers Parquet files whose schema gains new columns every few weeks. Loads must not fail and the target table should pick up the new columns automatically. Which load configuration should the architect choose?

- ✅ Create the table with INFER_SCHEMA, enable ENABLE_SCHEMA_EVOLUTION = TRUE and load with MATCH_BY_COLUMN_NAME = CASE_INSENSITIVE
- ◻ Load everything into a single VARIANT column and never change the table
- ◻ Set ERROR_ON_COLUMN_COUNT_MISMATCH = FALSE so extra columns are ignored
- ◻ Run INFER_SCHEMA manually before each load and ALTER TABLE by hand

> Schema evolution lets COPY INTO (and Snowpipe) add new columns from the source files when loading by column name, so new vendor columns appear without failures or manual DDL.

**Q42.** A downstream partner wants a daily extract of a table as Parquet files in the company's S3 bucket, split into folders by country code. Which command pattern fits?

- ✅ COPY INTO @ext_stage/orders/ FROM (SELECT ...) PARTITION BY ('country=' || country) FILE_FORMAT = (TYPE = PARQUET)
- ◻ GET @ext_stage to the partner's server
- ◻ Create an external table over the orders table
- ◻ Share the table and ask the partner to unload it

> COPY INTO a stage is the unload command; PARTITION BY writes files into subfolders per expression value and FILE_FORMAT chooses Parquet.

**Q43.** A data science team wants to query raw files in a data lake bucket without loading them, and needs the file list kept current automatically as new files arrive. Which option fits?

- ✅ An external table on the stage with AUTO_REFRESH = TRUE driven by storage event notifications
- ◻ A COPY INTO load scheduled every hour
- ◻ A directory table on the stage queried directly
- ◻ An Iceberg table on the same files

> External tables expose files in a stage as a queryable table and can auto-refresh their file metadata from cloud event notifications, with optional partition columns from the path.

**Q44.** A nightly process must run a load step, then three transformation steps that depend on it, then one final aggregation that depends on all three, in the right order with no overlapping runs. How should the architect build it?

- ✅ A task graph: one root task with a schedule, child tasks declared with AFTER, and a final task AFTER the three transformations
- ◻ Five tasks each with a cron schedule staggered by ten minutes
- ◻ One stored procedure that calls all steps in sequence from a single task
- ◻ Five dynamic tables

> Task graphs express dependencies directly: a scheduled root task triggers children with AFTER, and a task can list several predecessors so the final step waits for all three.

**Q45.** Dozens of small maintenance tasks run throughout the day. The team is tired of sizing warehouses and paying the 60-second minimum for each tiny run. What should the architect change?

- ✅ Convert them to serverless tasks by omitting WAREHOUSE and setting USER_TASK_MANAGED_INITIAL_WAREHOUSE_SIZE
- ◻ Run them on a single 2X-Large warehouse so they finish faster
- ◻ Put them on a multi-cluster warehouse with Economy scaling
- ◻ Enable query acceleration on the task warehouse

> Serverless tasks use Snowflake-managed compute billed per second with no minimum charge and automatic sizing based on run history, which fits many short jobs.

**Q46.** An ingestion design relies on COPY INTO from the same stage path every hour. The team worries about loading the same file twice after a retry. What protects against duplicates, and what breaks it?

- ✅ COPY tracks loaded files in load metadata for 64 days and skips them, unless FORCE = TRUE is set or the metadata expires
- ◻ Snowflake checks row hashes on insert and rejects duplicate rows
- ◻ The stage deletes files after a successful load automatically
- ◻ Nothing; the team must deduplicate afterwards with a MERGE

> COPY INTO records each loaded file's name and ETag for 64 days, so retries skip files already loaded; FORCE = TRUE overrides this and reloads them.

### Performance Optimization (20%, 12 questions)

**Q47.** A single nightly aggregation over 8 TB runs for 90 minutes on a Medium warehouse and the Query Profile shows gigabytes spilled to remote storage. Nothing else runs at that time. What is the FIRST change to make?

- ✅ Scale up to a larger warehouse size so the query has more memory and local SSD
- ◻ Convert the warehouse to multi-cluster with three clusters
- ◻ Enable search optimization on the aggregated columns
- ◻ Add a resource monitor to cap the run

> Remote spilling means the working set does not fit in memory or local disk; a larger size doubles memory and cache per step and usually cuts both time and spilling.

**Q48.** At 9 a.m. three hundred dashboard users hit the BI warehouse and queries queue for minutes, although each query is small. Which change fixes the queuing?

- ✅ Make the warehouse multi-cluster with MAX_CLUSTER_COUNT above 1 so clusters are added when queries queue
- ◻ Scale the warehouse up to 2X-Large
- ◻ Enable the query acceleration service
- ◻ Raise STATEMENT_QUEUED_TIMEOUT_IN_SECONDS

> Queuing of many small concurrent queries is a concurrency problem, solved by scaling out with additional clusters, an Enterprise feature.

**Q49.** A finance team accepts some queuing on its reporting warehouse if it saves credits. Which multi-cluster setting matches that preference?

- ✅ SCALING_POLICY = ECONOMY
- ◻ SCALING_POLICY = STANDARD
- ◻ MIN_CLUSTER_COUNT equal to MAX_CLUSTER_COUNT
- ◻ AUTO_SUSPEND = 0

> Economy starts a new cluster only when it estimates there is at least six minutes of queued work for it, trading some queuing for fewer credits.

**Q50.** Morning dashboards run the same scans each day and are slow for the first hour, then fast. The warehouse auto-suspends after one minute overnight. What is the most likely cause and fix?

- ✅ The warehouse cache is lost on suspend; keep the warehouse running during business hours or raise auto-suspend so the local SSD cache survives short idle gaps
- ◻ The result cache expired; set it to last longer
- ◻ The tables need a clustering key
- ◻ Cloud services is throttling the dashboards

> The warehouse (local disk) cache holds recently read micro-partitions and is discarded when the warehouse suspends, so each morning starts cold until the cache warms.

**Q51.** A user reruns an identical query ten minutes later on a different warehouse and it still runs for 40 seconds instead of returning instantly. Which explanation is most likely?

- ✅ Data in one of the underlying tables changed since the first run, so the result cache entry could not be used
- ◻ The result cache only works on the same warehouse
- ◻ The result cache only works for the same user
- ◻ The query ran on a suspended warehouse

> Result cache reuse requires that the underlying data has not changed; a load or merge in between invalidates the cached result.

**Q52.** A 50 TB fact table is nearly always filtered by event_date and customer_region, yet Query Profile shows almost all micro-partitions scanned. What should the architect do?

- ✅ Define a clustering key on (event_date, customer_region) and let automatic clustering maintain it
- ◻ Enable the search optimization service on the table
- ◻ Create a materialized view with the same columns
- ◻ Scale the warehouse to 4X-Large

> A clustering key co-locates rows with similar values so min and max partition statistics let Snowflake prune most partitions for range and equality filters on those columns.

**Q53.** Support agents look up single customers by email address in a 2 billion row table; each lookup returns a handful of rows but scans most partitions because email is high cardinality and unrelated to load order. Which feature fits?

- ✅ Enable the search optimization service on the table for the email column
- ◻ Add email as the first column of a clustering key
- ◻ Create a materialized view sorted by email
- ◻ Increase MAX_CONCURRENCY_LEVEL

> Search optimization builds a persistent search access path for selective equality and IN lookups on high-cardinality columns, exactly the point-lookup pattern.

**Q54.** A dashboard repeatedly computes daily totals by product over a 10 TB sales table that changes only a few times a day. Which feature cuts the query time most with the least redesign?

- ✅ A materialized view with the aggregation, maintained automatically and used transparently by the optimizer
- ◻ A regular view with the same aggregation
- ◻ A clustering key on product
- ◻ A larger warehouse for the dashboard

> Materialized views precompute and store the aggregation, keep it in sync with the base table in the background, and are substituted automatically even when queries hit the base table.

**Q55.** A shared Small warehouse serves dozens of light queries plus a few ad hoc analyst queries that scan terabytes and slow everyone down. The team does not want to size the whole warehouse for the outliers. Which feature should the architect enable?

- ✅ The query acceleration service on the warehouse with a scale factor, so eligible large scans use extra serverless compute
- ◻ Multi-cluster scaling to six clusters
- ◻ Search optimization on every large table
- ◻ Resizing the warehouse to X-Large

> Query acceleration offloads portions of eligible queries (large scans with filters or aggregations) to serverless compute, so outliers finish faster without resizing the warehouse for everyone.

**Q56.** The analytics warehouse must never spend more than 1,000 credits in a month; the team wants an email at 80 percent and queries blocked at 100 percent. Which control delivers this?

- ✅ A resource monitor with CREDIT_QUOTA = 1000, FREQUENCY = MONTHLY and triggers NOTIFY at 80 and SUSPEND at 100, assigned to the warehouse
- ◻ A Snowflake budget of 1,000 credits on the warehouse
- ◻ AUTO_SUSPEND = 60 on the warehouse
- ◻ STATEMENT_TIMEOUT_IN_SECONDS = 3600 on the warehouse

> Resource monitors meter credits per interval and act on thresholds: NOTIFY sends alerts, SUSPEND stops new queries after running ones finish, SUSPEND_IMMEDIATE cancels running work.

**Q57.** Data scientists train models in Python UDFs that load large in-memory datasets and keep failing with out-of-memory errors on an X-Large warehouse. What should the architect provision?

- ✅ A Snowpark-optimized warehouse, which provides many times more memory per node
- ◻ A 4X-Large standard warehouse
- ◻ A multi-cluster warehouse with Economy scaling
- ◻ The query acceleration service

> Snowpark-optimized warehouses give about 16 times the memory per node of a standard warehouse, built for memory-heavy Python, Java and Scala code and model training.

**Q58.** A company wants to find which queries and users spend the most credits each week and alert when any warehouse's daily usage doubles versus the previous week, without buying a tool. What should the architect use?

- ✅ Queries over ACCOUNT_USAGE views such as WAREHOUSE_METERING_HISTORY, QUERY_HISTORY and QUERY_ATTRIBUTION_HISTORY, with a Snowflake alert that emails when the condition is met
- ◻ A resource monitor per user
- ◻ The Query Profile for each query
- ◻ Snowsight's warehouse page checked by hand daily

> ACCOUNT_USAGE holds a year of metering and query history, query attribution assigns credits to queries and users, and alerts can run a condition on a schedule and notify by email.

---

## SnowPro Advanced: Data Engineer (DEA-C02)

**Exam:** SnowPro Advanced: Data Engineer (DEA-C02) · 65 (some unscored) questions · 115 minutes · passing 750 on a scaled 0 to 1000 scale · US$375 per attempt (20% regional discount in India)  
**Official page:** https://learn.snowflake.com/en/certifications/snowpro-advanced-dataengineer-C02

**Domains and weights:** Data Movement (28%) · Performance Optimization (19%) · Storage and Data Protection (14%) · Data Governance (14%) · Data Transformation (25%)

**Free resources listed:**
- SnowPro Advanced: Data Engineer (DEA-C02) certification page and study guide (free): https://learn.snowflake.com/en/certifications/snowpro-advanced-dataengineer-C02
- DEA-C02 exam FAQs (free): https://learn.snowflake.com/en/pages/snowpro-dataengineer-C02-FAQs
- Data Engineering Workshop (Badge 5) (free): https://learn.snowflake.com/en/courses/OD-ESS-DNGW/
- Data Lake Workshop (Badge 4) (free): https://learn.snowflake.com/en/courses/OD-ESS-DLKW/
- Level Up: Data Loading (free): https://learn.snowflake.com/en/courses/OD-LVLUP-106/
- Snowflake Documentation: Overview of data loading (free): https://docs.snowflake.com/en/user-guide/data-load-overview
- Snowflake developer guides (Quickstarts) (free): https://quickstarts.snowflake.com/
- Snowflake free trial (free): https://signup.snowflake.com/

### Data Movement (28%, 16 questions)

**Q1.** A nightly job lands one 40 GB gzip file in an S3 stage and a single COPY INTO statement on a Large warehouse takes over an hour while most warehouse nodes sit idle. What should you change first?

- ✅ Split the export into many files of roughly 100 to 250 MB compressed so the warehouse can load them in parallel
- ◻ Resize the warehouse to 4X-Large so the one file loads with more memory
- ◻ Set SIZE_LIMIT on the COPY statement so it processes the file in chunks
- ◻ Create a Snowpipe with AUTO_INGEST so the file loads continuously instead of in a batch

> COPY parallelism is per file: each node thread takes a file, so one giant file is loaded by one thread no matter how big the warehouse is. Snowflake's guidance is files of about 100 to 250 MB compressed, which lets every node take part.

**Q2.** A bulk COPY INTO from an internal stage fails with a parse error on one row and loads nothing. The team wants the good rows loaded tonight and a list of the bad rows afterwards. Which option meets both needs?

- ✅ Run COPY with ON_ERROR = CONTINUE and then call the VALIDATE table function with the query ID to list the rejected rows
- ◻ Run COPY with ON_ERROR = SKIP_FILE so the bad file is skipped and the others load
- ◻ Run COPY with FORCE = TRUE so files are loaded regardless of errors
- ◻ Run COPY with VALIDATION_MODE = RETURN_ERRORS to load the clean rows and return the bad ones

> CONTINUE loads every parseable row and skips the rest, and VALIDATE(table, JOB_ID => '') replays that load's errors so you get the exact rows and reasons without reloading.

**Q3.** Before loading a new vendor's CSV files for the first time, a data engineer wants to see every parse error the files would cause without inserting anything into the table. Which COPY option should they use?

- ✅ VALIDATION_MODE = RETURN_ALL_ERRORS
- ◻ ON_ERROR = CONTINUE
- ◻ RETURN_FAILED_ONLY = TRUE
- ◻ PURGE = FALSE

> VALIDATION_MODE validates the staged files against the table and file format and returns the problems; RETURN_ALL_ERRORS reports every error in every file and no rows are loaded.

**Q4.** A source file was loaded, found to be wrong, corrected upstream and re-uploaded to the same stage path with the same name. The next COPY INTO reports 0 files processed. Why, and what is the safest fix?

- ✅ COPY keeps load metadata for 64 days and skips files it has already loaded; remove the bad rows and rerun with FORCE = TRUE, or re-upload under a new file name
- ◻ The stage still has the old file cached; run ALTER STAGE REFRESH to clear it
- ◻ The file is in Fail-safe for 7 days and cannot be reloaded until it expires
- ◻ The table has CHANGE_TRACKING enabled, which blocks reloading of previously seen files

> Bulk COPY records each loaded file name and ETag or checksum for 64 days to prevent duplicates, so an identical path is skipped. FORCE = TRUE overrides that history, which is why you must delete the earlier rows first or you get duplicates.

**Q5.** Security review rejects an external stage definition because it embeds a long-lived cloud access key in the CREATE STAGE statement. Which object removes the secret from the stage while still letting Snowflake read the bucket?

- ✅ A storage integration that holds the cloud IAM role Snowflake assumes, referenced by the stage with STORAGE_INTEGRATION
- ◻ An external volume that stores the key encrypted
- ◻ A secret object attached to the stage through a security integration
- ◻ A network policy that allows only Snowflake's IP ranges to use the key

> A storage integration is an account-level object that delegates authentication to a cloud identity (an IAM role on AWS, a service principal on Azure, a service account on Google Cloud). Stages reference it by name, so no credentials appear in any stage definition.

**Q6.** You created a pipe with AUTO_INGEST = TRUE over an S3 external stage, but files landing in the bucket are never loaded. SYSTEM$PIPE_STATUS shows executionState RUNNING and pendingFileCount 0. What is most likely missing?

- ✅ The S3 bucket event notification pointing at the SQS queue shown in the pipe's notification_channel column
- ◻ A warehouse assigned to the pipe so it has compute to run COPY
- ◻ A task that calls the pipe on a schedule
- ◻ The insertFiles REST call that tells the pipe which files to load

> Auto-ingest relies on the cloud storage sending an event to a Snowflake-managed SQS queue (or SNS topic) whose ARN appears as notification_channel in SHOW PIPES. If the bucket has no notification configured, the pipe sits healthy with nothing queued.

**Q7.** A fleet of devices publishes readings from an application that must be queryable in Snowflake within about 10 seconds. There are no files involved. Which ingestion path fits?

- ✅ Snowpipe Streaming, writing rows into a table through channels from the Ingest SDK
- ◻ Snowpipe with AUTO_INGEST and the application writing a small file per second
- ◻ A task on a 1 minute schedule running COPY INTO from an internal stage
- ◻ The Snowflake Connector for Spark writing micro-batches every 10 seconds

> Snowpipe Streaming skips files entirely: the SDK opens channels and pushes rows that become queryable in seconds, which is what a sub-10-second target with no files requires.

**Q8.** A change-data-capture feed must preserve per-source ordering and never apply the same change twice. Which Snowpipe Streaming channel design should the team choose?

- ✅ Named channels, one per source partition, using offset tokens so each channel is ordered and exactly-once
- ◻ Elastic channels so Snowflake scales writers automatically
- ◻ A single shared channel for all sources to keep ordering simple
- ◻ Separate pipes per source with AUTO_INGEST = TRUE

> Named channels guarantee ordering and exactly-once delivery within a channel, and the client records an offset token on each commit so it can resume from the last acknowledged position after a restart.

**Q9.** The Kafka connector lands every message as RECORD_METADATA and RECORD_CONTENT columns and analysts complain about parsing VARIANT in every query. How do you get typed columns per message field without a second transformation step?

- ✅ Enable schematization in the connector (snowflake.enable.schematization = true) using the Snowpipe Streaming method, so columns are detected and evolved from the messages
- ◻ Switch the connector to the Snowpipe method, which always creates typed columns
- ◻ Add a dynamic table over the landing table that flattens RECORD_CONTENT
- ◻ Define the target table with typed columns first; the connector will map fields by name automatically

> Schematization is a connector feature available with the Snowpipe Streaming ingestion method: it infers columns from the message schema (JSON or Avro with a schema registry) and adds new columns as the schema evolves.

**Q10.** An auto-ingest pipe was paused for maintenance 20 days ago. After resuming, files uploaded during the pause are not loading. ALTER PIPE ... REFRESH picks up some but not all of them. What explains the gap?

- ✅ REFRESH only queues files staged within the last 7 days; older files must be loaded with a manual COPY INTO that skips already-loaded files
- ◻ The pipe's load history expired after 64 days, so it has forgotten which files exist
- ◻ Files older than 14 days are moved to Fail-safe by the stage
- ◻ REFRESH only works on pipes without AUTO_INGEST

> ALTER PIPE REFRESH copies the stage's file list into the pipe's queue but only for files whose last-modified time is within the past 7 days. Everything older needs a bulk COPY, which also consults load history so it will not duplicate files the pipe did load.

**Q11.** Files appear in the bucket but rows stop showing up in the target table of an auto-ingest pipe. What is the FIRST thing to check?

- ✅ SYSTEM$PIPE_STATUS for the pipe's executionState, pendingFileCount and the last received message timestamp
- ◻ PIPE_USAGE_HISTORY to see credits billed in the last hour
- ◻ The warehouse the pipe runs on, in case it is suspended
- ◻ QUERY_HISTORY filtered to COPY statements run by the pipe's owner

> SYSTEM$PIPE_STATUS is the designed first stop: it tells you whether the pipe is RUNNING, STALLED_* or PAUSED, how many files are queued, and when the last notification arrived, which immediately separates notification problems from load errors.

**Q12.** A partner delivers Parquet files with 300 columns that change occasionally. The team wants to create the table and load without hand-writing the column list, and later loads must tolerate columns arriving in a different order. Which approach is correct?

- ✅ Create the table with CREATE TABLE ... USING TEMPLATE over INFER_SCHEMA on the stage, then COPY with MATCH_BY_COLUMN_NAME = CASE_INSENSITIVE
- ◻ Create a single VARIANT column table and load with a FLATTEN transformation
- ◻ Create the table manually from the first file and COPY with a positional SELECT $1:col1, $1:col2 transformation
- ◻ Use an external table with AUTO_REFRESH so columns are always discovered at query time

> INFER_SCHEMA reads the Parquet metadata and USING TEMPLATE turns it into column definitions, and MATCH_BY_COLUMN_NAME maps file columns to table columns by name instead of position, so reordering does not break the load.

**Q13.** Analysts need to run UPDATE and DELETE on a 5 TB dataset stored as Parquet in the company's own S3 bucket, keep it open for Spark readers, and get full Snowflake performance and Time Travel. Which table type should you create?

- ✅ An Apache Iceberg table that uses Snowflake as the catalog, backed by an external volume on the bucket
- ◻ An external table over the Parquet files with AUTO_REFRESH
- ◻ An Iceberg table that uses an AWS Glue catalog integration
- ◻ A standard Snowflake table loaded by COPY, with periodic unloads back to S3

> A Snowflake-managed Iceberg table (Snowflake as catalog) supports full DML, Time Travel and the same optimisations as native tables, while the data and metadata stay in your bucket in the open Iceberg format that Spark can read.

**Q14.** An Iceberg table that uses an AWS Glue catalog integration shows data that is hours behind what Spark wrote. Spark jobs succeed. What should you do?

- ✅ Refresh the table's metadata (ALTER ICEBERG TABLE ... REFRESH) or enable automated refresh so Snowflake picks up the new snapshots
- ◻ Recreate the external volume so credentials are renewed
- ◻ Run ALTER TABLE ... RECLUSTER to rebuild the micro-partition metadata
- ◻ Convert the table to Snowflake-managed, since externally managed tables are read once at creation

> For externally managed Iceberg tables Snowflake caches the snapshot it last read; it only sees later snapshots after a manual or automated metadata refresh, so missing refreshes are the classic cause of stale reads.

**Q15.** An external table over three years of daily log files in cloud storage is slow because every query scans every file. The path layout is logs/yyyy/mm/dd/file.json. What change makes queries that filter on a date touch only the relevant files?

- ✅ Define partition columns derived from METADATA$FILENAME in the external table definition and filter on those columns
- ◻ Enable search optimization on the external table
- ◻ Add a clustering key on the date column
- ◻ Set AUTO_REFRESH = TRUE so the table knows which files are new

> External tables support user-defined partition columns computed from the file path (via METADATA$FILENAME), and the PARTITION BY clause lets Snowflake prune whole directories when a query filters on them.

**Q16.** A supplier in another cloud region wants read access to a curated database with as little operational work as possible on their side and no copying by hand. What should you set up?

- ✅ Publish a listing with cross-cloud auto-fulfillment so Snowflake replicates the share to the consumer's region
- ◻ A direct share to the consumer account; shares work across regions and clouds natively
- ◻ A nightly task that unloads the data to the supplier's object storage
- ◻ A zero-copy clone of the database created in the supplier's account

> Direct shares only work within the same region and cloud. Listings with auto-fulfillment have Snowflake replicate the shared data to the consumer's region on a schedule you set, so the consumer gets a live, read-only database without any manual copying.

### Performance Optimization (19%, 11 questions)

**Q17.** A 3 TB fact table is queried almost always with a filter on event_date. The Query Profile shows TableScan taking 90% of the time with partitions scanned nearly equal to partitions total. Which change is most likely to help?

- ✅ Define a clustering key on event_date so micro-partitions are pruned by the date filter
- ◻ Enable search optimization on the whole table
- ◻ Increase the warehouse to 2X-Large so more nodes scan the partitions
- ◻ Create a materialized view that selects all columns ordered by event_date

> Scanning almost every micro-partition means the date values are spread across all partitions and the pruning metadata cannot help. A clustering key on the filter column co-locates rows by date so Snowflake can skip most partitions.

**Q18.** A long-running aggregation shows 'Bytes spilled to remote storage' in its Query Profile on a Medium warehouse that otherwise has no queueing. What is the most effective fix?

- ✅ Scale up to a larger warehouse size so each node has more memory and local disk
- ◻ Scale out by adding clusters to a multi-cluster warehouse
- ◻ Enable the query acceleration service on the warehouse
- ◻ Set STATEMENT_TIMEOUT_IN_SECONDS lower so the query fails fast

> Spilling means intermediate results no longer fit in memory, then not even in local SSD, and go to object storage. A larger size gives more memory and local cache per query, which is the direct remedy.

**Q19.** Between 8 and 10 a.m. hundreds of analysts hit a dashboard warehouse and queries queue for minutes, although each query is small and fast. Which configuration removes the queueing with the least cost outside that window?

- ✅ Convert the warehouse to multi-cluster with MIN_CLUSTER_COUNT 1 and a higher MAX_CLUSTER_COUNT in Auto-scale mode
- ◻ Resize the warehouse from Small to 2X-Large
- ◻ Create a second warehouse and ask half of the analysts to use it
- ◻ Enable the query acceleration service for the dashboard warehouse

> Queueing with small queries is a concurrency problem; a multi-cluster warehouse in Auto-scale mode starts extra clusters as the queue builds and shuts them down afterwards, so you pay for the extra capacity only during the rush.

**Q20.** Two analysts run the identical SELECT one minute apart. The first takes 40 seconds and the second takes 200 milliseconds with no warehouse compute. A third analyst adds CURRENT_TIMESTAMP() to the select list and it takes 40 seconds again. What explains this?

- ✅ The result cache returned the second run because the SQL text and underlying data were identical, but non-deterministic functions make a query ineligible for the result cache
- ◻ The warehouse cache kept the micro-partitions in SSD for the second query, and the third analyst's query was routed to a different warehouse
- ◻ The second run hit a materialized view that Snowflake created automatically
- ◻ The metadata cache answered the second query from micro-partition statistics

> The result cache in the cloud services layer returns a previous result for 24 hours when the query text matches, the tables are unchanged and the user has the privileges; functions such as CURRENT_TIMESTAMP or RANDOM make the result non-deterministic, so the cache is skipped.

**Q21.** A support team looks up single orders by order_id in a 5 TB table that is clustered on order_date. The lookups are slow because order_id values are scattered across partitions, and re-clustering on order_id would hurt the date-range reports. What should you add?

- ✅ Search optimization on the table for equality predicates on order_id
- ◻ A second clustering key on order_id
- ◻ A materialized view clustered by order_id containing all columns
- ◻ A multi-cluster warehouse for the support team

> The search optimization service builds a separate search access path that records which partitions contain which values, so point lookups on a high-cardinality column prune effectively without changing the table's clustering.

**Q22.** A shared Medium warehouse mostly runs short queries, but a few ad hoc queries each day scan hundreds of gigabytes and crowd out everyone else. The team does not want to resize the warehouse for everyone. What is the best option?

- ✅ Enable the query acceleration service on the warehouse so eligible large scans are offloaded to serverless compute
- ◻ Set a resource monitor on the warehouse with a notify-and-suspend action
- ◻ Set MAX_CONCURRENCY_LEVEL to 1 so the big queries do not share the cluster
- ◻ Turn on auto-suspend after 60 seconds

> The query acceleration service identifies portions of eligible queries (large scans and filters) and runs them on Snowflake-managed compute, so the outliers finish faster without upsizing the warehouse for the ordinary workload.

**Q23.** A dashboard repeatedly computes daily sales totals from a single 2 TB table. Results must always reflect committed data, and the BI tool's query cannot be rewritten. Which object gives the optimiser something it can use transparently?

- ✅ A materialized view of the daily aggregate, which the optimiser can substitute automatically for queries against the base table
- ◻ A dynamic table with TARGET_LAG = '1 minute' containing the aggregate
- ◻ A regular view with the aggregate query
- ◻ A transient table rebuilt by a task every five minutes

> A materialized view is maintained by Snowflake as base-table data changes, and the query optimiser can rewrite a matching query on the base table to read the materialized view even though the BI tool never references it.

**Q24.** A Python stored procedure that trains a model on a large pandas DataFrame fails with out-of-memory errors on a 2X-Large standard warehouse. Which change addresses the cause rather than the symptom?

- ✅ Run it on a Snowpark-optimized warehouse, which provides much more memory per node for memory-intensive workloads
- ◻ Run it on a 4X-Large standard warehouse
- ◻ Enable the query acceleration service for the warehouse
- ◻ Convert the procedure to a Python UDF so it is vectorised

> Snowpark-optimized warehouses are built for memory-heavy single-node workloads such as model training and provide many times the memory per node of a standard warehouse of the same size.

**Q25.** In the Query Profile of a slow report, a Join node receives 2 million rows from the left and 3 million from the right but emits 900 million rows, and the query ends with a DISTINCT. What is the most likely root cause?

- ✅ The join condition is incomplete or the right side has duplicate keys, producing an exploding join; fix the join key or de-duplicate the input
- ◻ The warehouse is too small to hold the join hash table
- ◻ Micro-partition pruning is not happening on the right-hand table
- ◻ The result cache is disabled for the session

> Output far larger than either input is the signature of a many-to-many join on a non-unique key or a missing predicate; the trailing DISTINCT is the usual symptom of someone cleaning up the duplicates instead of fixing the join.

**Q26.** A task graph loads data every 15 minutes. Last week a child task began failing on every run and nobody noticed for three days. Which combination gives visibility and stops the bleeding?

- ✅ Set SUSPEND_TASK_AFTER_NUM_FAILURES on the root task and attach an ERROR_INTEGRATION so failures publish a notification, then monitor TASK_HISTORY
- ◻ Query QUERY_HISTORY daily for statements run by the task's owner role
- ◻ Set ALLOW_OVERLAPPING_EXECUTION = FALSE so a failed run blocks the next one
- ◻ Add a resource monitor to the task's warehouse with a notify action

> SUSPEND_TASK_AFTER_NUM_FAILURES suspends the task after a number of consecutive failures so it stops burning credits, and an error notification integration pushes a message to a cloud queue (or email, via alerts) the moment a run fails; TASK_HISTORY is where you confirm what happened.

**Q27.** A dynamic table has TARGET_LAG = '5 minutes' but DYNAMIC_TABLE_REFRESH_HISTORY shows each refresh taking 9 minutes and the actual lag creeping up. The table refreshes with REFRESH_MODE = FULL even though you asked for INCREMENTAL. What is the first thing to check?

- ✅ Whether the table's query uses a construct that is not supported for incremental refresh, which silently forces full refresh and makes every run rebuild the result
- ◻ Whether the warehouse has auto-suspend enabled
- ◻ Whether the base tables have a clustering key
- ◻ Whether SCHEDULER is set to DISABLE on the dynamic table

> If the defining query includes something incremental refresh cannot handle, Snowflake falls back to full refresh, which rewrites the whole table on every run and cannot keep a 5 minute lag on a large result. SHOW DYNAMIC TABLES exposes the effective refresh mode and the reason.

### Storage and Data Protection (14%, 7 questions)

**Q28.** An Enterprise Edition account creates a permanent table without specifying DATA_RETENTION_TIME_IN_DAYS, and nothing was changed at the account, database or schema level. How long can the team query the table AS OF a past time?

- ✅ 1 day, the default; it could be raised to a maximum of 90 days for permanent objects on Enterprise
- ◻ 90 days, because Enterprise Edition defaults to the maximum
- ◻ 7 days, which is the standard Time Travel plus Fail-safe window
- ◻ 0 days until Time Travel is explicitly enabled

> Time Travel is on for every account with a default retention of 1 day; Enterprise Edition and above allow raising it up to 90 days for permanent tables, schemas and databases, but the default stays at 1 unless someone changes it.

**Q29.** A developer dropped a permanent table 5 days ago in an account whose retention is the default. The data is needed back. What is the only route?

- ✅ Open a case with Snowflake Support, because the table left Time Travel after 1 day and is now in the 7 day Fail-safe period
- ◻ Run UNDROP TABLE; dropped tables are recoverable for 14 days
- ◻ Clone the table AS OF 5 days ago using Time Travel
- ◻ Query the table with AT(OFFSET => -5*86400) and insert the rows into a new table

> With 1 day of retention the dropped table was in Time Travel for one day, then moved to Fail-safe for 7 days. Fail-safe is not user accessible; only Snowflake Support can restore from it, and it is a best-effort last resort.

**Q30.** An analyst ran a bad UPDATE on the orders table an hour ago, no one has touched the table since, and retention is 1 day. What is the fastest way to restore the table's exact prior state?

- ✅ CREATE OR REPLACE TABLE orders CLONE orders BEFORE (STATEMENT => ''), or insert from a SELECT with the same BEFORE clause
- ◻ Ask Snowflake Support to restore the table from Fail-safe
- ◻ UNDROP TABLE orders to roll back the last statement
- ◻ Restore the table from the last Snowpipe load history

> Time Travel's BEFORE (STATEMENT => id) reads the table as it was immediately before a specific statement, and cloning at that point recreates the exact pre-update data without copying storage.

**Q31.** The team clones the production database each sprint to create a dev environment. After cloning, developers find they can see the tables but their roles have no grants on the new database itself. What explains this and how should the process change?

- ✅ A clone does not inherit the privileges granted on the source object itself, while child objects inside it keep their grants; add explicit GRANT statements on the cloned database to the deployment script
- ◻ Cloning copies data but never copies any privileges at any level; every grant must be recreated
- ◻ Clones are created with ownership transferred to ACCOUNTADMIN, which blocks other roles
- ◻ The clone is read-only until Time Travel for the source expires

> Snowflake's rule is that the cloned object itself does not get the source's grants, but privileges on child objects (schemas, tables, views) inside a cloned database or schema are copied. The fix is to grant USAGE and whatever else is needed on the new database as part of the script.

**Q32.** SYSTEM$CLUSTERING_INFORMATION on a clustered table returns average_depth 48 and average_overlaps 44 on a column with 50 distinct values per day of data. Which conclusion and action are correct?

- ✅ The table is poorly clustered on that key; most micro-partitions overlap, so pruning is weak. Check whether Automatic Clustering is suspended and whether the key is too high-cardinality, and consider a different key or expression
- ◻ The table is well clustered because depth below 50 is the recommended target
- ◻ The table needs search optimization instead of clustering
- ◻ The numbers are fine for this table; depth only matters above 1000

> Depth is how many overlapping partitions a value could appear in; 1 is perfect and high numbers mean many partitions must be scanned for one value. A depth of 48 with 44 overlaps means almost no pruning benefit.

**Q33.** Finance mandates that the production database survive a regional outage with clients reconnecting to the surviving region without changing connection strings. Which features and edition are required?

- ✅ A failover group replicating the database and account objects to a secondary account in another region plus a connection object for client redirect, on Business Critical Edition or higher
- ◻ Database replication with a replication group on Enterprise Edition, since replication groups include failover
- ◻ A zero-copy clone refreshed nightly into an account in the other region
- ◻ Cross-region data sharing to a second account that clients query during the outage

> Replication groups copy data; failover groups add the ability to promote the secondary to primary, and connection objects with client redirect move the connection URL to the promoted account. Failover groups and client redirect require Business Critical Edition.

**Q34.** A stream on a table with 1 day of retention is consumed only by a weekly job. SHOW STREAMS shows STALE = true after a few weeks and the job silently loads nothing. What is happening and how do you prevent it?

- ✅ The stream's offset fell outside the table's retention; Snowflake extends retention for unconsumed streams only up to MAX_DATA_EXTENSION_TIME_IN_DAYS (14 by default), so raise that parameter or the table's retention above the consumption interval, or consume the stream more often
- ◻ The stream was created as append-only, which expires after 7 days
- ◻ The weekly task lost the EXECUTE TASK privilege so the stream could not advance
- ◻ Streams must be recreated weekly with CREATE OR REPLACE STREAM

> A stream reads change data from the table's Time Travel history; once its offset points to history older than retention it becomes stale and must be recreated. Snowflake temporarily extends retention for an unconsumed stream up to MAX_DATA_EXTENSION_TIME_IN_DAYS, so the fix is to keep that window longer than the gap between consumptions.

### Data Governance (14%, 8 questions)

**Q35.** Customer email addresses must appear in full for the SUPPORT role and as a hashed value for everyone else, in every query path including views and shares, without duplicating tables. Which feature should you use?

- ✅ A dynamic data masking policy on the email column whose body returns the raw value when CURRENT_ROLE() is SUPPORT and SHA2(val) otherwise
- ◻ A secure view per role that selects either the raw or hashed column
- ◻ A row access policy that filters out rows for roles other than SUPPORT
- ◻ Column-level GRANT SELECT restricted to the SUPPORT role

> A masking policy is a schema-level object attached to the column; Snowflake rewrites every query that touches the column at run time, so views, shares and ad hoc queries all respect it from a single definition.

**Q36.** Regional managers may only see orders from their own region. Regions and the managers assigned to them change weekly and are maintained by the business in a table. Which design keeps the rule in one place?

- ✅ A row access policy on the orders table that joins the region column to a mapping table of role-to-region assignments
- ◻ A masking policy on the region column that nulls out other regions
- ◻ A secure view per region with a hard-coded region filter and grants per role
- ◻ Separate orders tables per region loaded by a task

> A row access policy is a boolean expression evaluated per row; it can look up a mapping table so the assignments stay data-driven, and the policy applies wherever the table is queried.

**Q37.** Dozens of tables across several schemas contain columns that hold personal data. Security wants every such column masked, including new ones added by other teams, without editing each table. What should you implement?

- ✅ Create a tag such as PII, attach a masking policy to the tag with ALTER TAG ... SET MASKING POLICY, and tag the columns (or let classification tag them)
- ◻ Apply the masking policy directly to each column and schedule a task to find new columns
- ◻ Grant SELECT only on secure views that exclude sensitive columns
- ◻ Enable the Data Clean Room feature on the schemas

> Tag-based masking attaches a policy to a tag; any column carrying that tag (directly or through a tagged table or schema) is masked, and newly tagged columns are covered automatically.

**Q38.** A new data platform is being designed. Analysts should get read access to curated schemas, engineers should own pipelines, and nobody should need ACCOUNTADMIN day to day. Which role design follows Snowflake's recommended pattern?

- ✅ Create access roles per object scope (for example CURATED_READ, RAW_WRITE), grant those to functional roles (ANALYST, ENGINEER), and grant the functional roles to SYSADMIN so the hierarchy rolls up; use future grants so new objects are covered
- ◻ Grant privileges directly to each user so access is explicit and auditable
- ◻ Create one role per team and make each team's role the owner of everything it uses, including warehouses
- ◻ Use ACCOUNTADMIN for engineers and PUBLIC for analysts

> The documented pattern is a two-layer hierarchy: access roles hold privileges on objects, functional roles collect access roles and are granted to people, and everything rolls up to SYSADMIN so administrators can see and manage all custom objects.

**Q39.** A provider shares a view built on a table with proprietary filtering logic. Consumers must get the results but must not be able to see the view definition or use optimiser tricks to infer the hidden rows. Which object should be in the share?

- ✅ A secure view, which hides its definition from non-owners and prevents the optimiser from pushing predicates that could expose underlying data
- ◻ A regular view with GRANT SELECT to the share
- ◻ A materialized view so the consumer only sees precomputed rows
- ◻ A dynamic table so the logic runs on the provider's warehouse

> Only secure views (and secure materialized views and secure UDFs) can be added to a share. They hide the definition from anyone without ownership and disable optimisations that could leak data through error messages or filter evaluation order.

**Q40.** Compliance asks which users have actually read the ssn column of a table in the last 30 days, including reads through views and through a stored procedure. Which source answers this directly?

- ✅ The ACCESS_HISTORY view in the SNOWFLAKE.ACCOUNT_USAGE schema, which records the base columns each query accessed
- ◻ QUERY_HISTORY, filtered on query text containing the column name
- ◻ OBJECT_DEPENDENCIES, which shows views referencing the column
- ◻ The LOGIN_HISTORY view joined to GRANTS_TO_USERS

> ACCESS_HISTORY logs, per query, the objects and columns read (base_objects_accessed and direct_objects_accessed) and written, resolving views and procedures back to the base columns, which is precisely the read-lineage question compliance asked.

**Q41.** The warehouse team wants Snowflake itself to flag when the nightly customers load produces nulls in the customer_id column or an unexpected row count, with history they can query. What should they set up?

- ✅ Attach system data metric functions such as SNOWFLAKE.CORE.NULL_COUNT and ROW_COUNT to the table with a DATA_METRIC_SCHEDULE and query DATA_QUALITY_MONITORING_RESULTS
- ◻ A stream on the table and a task that counts nulls into a log table
- ◻ A masking policy that fails when the value is null
- ◻ A resource monitor on the load warehouse with a notify action

> Data metric functions are Snowflake's built-in data quality feature: system functions (and custom ones) run on a schedule or on DML, and their results land in a monitoring table you can query and alert on.

**Q42.** A table is shared with a partner who must be able to compute aggregate statistics but never retrieve individual rows, even by filtering down to one customer. Which policy enforces that?

- ✅ An aggregation policy on the table that requires a minimum group size for every query
- ◻ A row access policy that hides rows the partner has not been approved for
- ◻ A projection policy on every column so none can be selected
- ◻ A masking policy that hashes the customer key

> Aggregation policies force queries against the table to aggregate over at least a configured number of rows, so single-row answers and tiny groups are blocked while statistics still work.

### Data Transformation (25%, 15 questions)

**Q43.** A table has a VARIANT column payload containing JSON like {"customer":{"id":42,"name":"Ada"},"items":[...]}. Which expression returns the customer name as a string type?

- ✅ payload:customer.name::string
- ◻ payload.customer.name
- ◻ GET(payload, 'customer.name')
- ◻ FLATTEN(payload:customer).name

> Colon notation addresses the first-level key, dot notation walks nested keys, and the double-colon cast converts the VARIANT result to a string so comparisons and joins behave as expected.

**Q44.** A JSON file is a single top-level array of 200,000 order objects. COPY INTO a table with one VARIANT column fails with a size error for the row. What is the fix?

- ✅ Set STRIP_OUTER_ARRAY = TRUE in the JSON file format so each element becomes its own row
- ◻ Increase the file format's MAX_ROW_SIZE option
- ◻ Load the file with ON_ERROR = CONTINUE so the oversized row is skipped
- ◻ Switch to NDJSON by setting RECORD_DELIMITER to a newline

> Without STRIP_OUTER_ARRAY the whole array is one JSON value and therefore one row, which exceeds the per-value size limit of a VARIANT; stripping the outer array turns each element into a separate row.

**Q45.** You explode an orders table's items array with LATERAL FLATTEN, and orders with an empty items array vanish from the result. Which change keeps them with NULL item columns?

- ✅ Add OUTER => TRUE to the FLATTEN call
- ◻ Use a LEFT JOIN instead of LATERAL
- ◻ Set RECURSIVE => TRUE so empty arrays are still expanded
- ◻ Wrap the array in ARRAY_COMPACT before flattening

> FLATTEN behaves like an inner join by default and drops inputs that produce zero elements; OUTER => TRUE emits one row with NULL values for such inputs, like a left outer join.

**Q46.** A pipeline must take a normalised set of tables (customers, addresses, phones) and produce one JSON document per customer for an API consumer. Which approach builds the document in a single SQL statement?

- ✅ Aggregate the child rows with ARRAY_AGG(OBJECT_CONSTRUCT(...)) per customer and wrap them with OBJECT_CONSTRUCT into one VARIANT
- ◻ Use LATERAL FLATTEN on the customers table to attach the child rows
- ◻ Export each table to CSV and merge the files with a Python UDF
- ◻ Create an external table over the three tables with a JSON file format

> OBJECT_CONSTRUCT builds an object from name and value pairs, ARRAY_AGG collects the related child objects into an array, and nesting them yields a complete document per customer that TO_JSON can serialise.

**Q47.** A developer wants a reusable piece of logic that creates a table, loads it and returns a status message, and wants to call it from a task. Which object type is appropriate, and why not the other?

- ✅ A stored procedure, because procedures can run DDL and multiple statements and are invoked with CALL; a UDF must return a value inside a query and cannot execute DDL
- ◻ A UDF, because tasks can only invoke functions
- ◻ A SQL UDTF, because it can return a status table
- ◻ An external function, because tasks run outside the warehouse

> Stored procedures are the unit of procedural work: they can execute DDL and DML, use transactions and are invoked with CALL, which a task's body can run directly.

**Q48.** An analyst needs a function that takes a customer id and returns multiple rows of that customer's recent orders, usable in a FROM clause and joinable to other tables. What should you create?

- ✅ A SQL UDTF declared with RETURNS TABLE (...) and called as TABLE(fn(id)) in the FROM clause
- ◻ A scalar SQL UDF that returns an ARRAY of order objects
- ◻ A stored procedure that returns a result set
- ◻ A secure view with a parameterised WHERE clause

> A user-defined table function returns a set of rows and is invoked inside TABLE() in the FROM clause, optionally with LATERAL to pass per-row arguments from another table.

**Q49.** A Python UDF uses the requests library to call a third-party geocoding service for each row. It fails at runtime with a connection error even though the package was listed in PACKAGES. What is required?

- ✅ An external access integration (with a network rule and optionally a secret) attached to the UDF via EXTERNAL_ACCESS_INTEGRATIONS, because UDFs have no outbound network access by default
- ◻ A network policy allowing the geocoder's IP ranges
- ◻ Running the UDF on a Snowpark-optimized warehouse
- ◻ Replacing PACKAGES with IMPORTS so the package is loaded from a stage

> Python code in Snowflake runs in a sandbox without network access. External network access is granted explicitly: create a network rule listing allowed hosts, wrap it in an external access integration, and reference that integration in the function definition.

**Q50.** A stored procedure must read a temporary table that the calling session created, and it should run with the caller's own privileges rather than the owner's. Which clause makes this work?

- ✅ EXECUTE AS CALLER, so the procedure runs with the caller's role and sees the session's temporary objects and session variables
- ◻ EXECUTE AS OWNER, which is the default and is required for session access
- ◻ SECURE, which allows the procedure to see session state
- ◻ RETURNS TABLE, which binds the procedure to the caller's session

> Caller's rights procedures run in the context of the calling session and role, so they can see session-scoped objects such as temporary tables and session variables and act only with the caller's privileges.

**Q51.** A Snowpark for Python script builds a chain of DataFrame filters, joins and aggregations and then prints the result's row count. Which statement about execution is correct?

- ✅ Nothing runs on Snowflake until an action such as count, collect, show or save_as_table is called; the chain is compiled into one SQL query at that point
- ◻ Each DataFrame method sends a query to Snowflake and holds the intermediate rows in the client
- ◻ The data is pulled to the client once and all transformations run locally in pandas
- ◻ Snowpark requires a Snowpark-optimized warehouse for any DataFrame operation

> Snowpark DataFrames are lazily evaluated: transformations build a logical plan and only actions trigger SQL generation and execution in the warehouse, which is why intermediate DataFrames cost nothing and why the whole pipeline is optimised as one query.

**Q52.** Thousands of PDF contracts are uploaded to an internal stage. Analysts need a table of the file names, sizes and last-modified times that updates as files arrive, plus a way to hand a file to a Python procedure for text extraction. What should you enable?

- ✅ A directory table on the stage (DIRECTORY = (ENABLE = TRUE)) with AUTO_REFRESH, queried as DIRECTORY(@stage), and scoped file URLs from BUILD_SCOPED_FILE_URL passed to the procedure
- ◻ An external table with a PDF file format
- ◻ A COPY INTO with a binary file format that loads the PDF bytes into a VARIANT
- ◻ A Snowpipe that triggers on each PDF

> Directory tables are the catalog of files on a stage: they expose file metadata as rows, refresh automatically from storage events, and pair with the file URL functions and SnowflakeFile to let UDFs and procedures open the files.

**Q53.** A task should apply changes from a raw table to a target table only when new changes exist, using a stream, and the stream must not advance if the task's statement fails. Which design is correct?

- ✅ Create a stream on the raw table and a task with WHEN SYSTEM$STREAM_HAS_DATA('stream') whose body is a MERGE that reads the stream; the offset advances only when that DML commits
- ◻ Create the task with a SELECT from the stream and a separate task that runs the MERGE
- ◻ Query the stream in the task's WHEN clause with SELECT COUNT(*) > 0
- ◻ Set the stream's offset manually after each successful run

> SYSTEM$STREAM_HAS_DATA is a cheap boolean check that skips the run when the stream is empty, and because the offset advances only when a DML statement that reads the stream commits, a failed MERGE leaves the changes in place for the next run.

**Q54.** A graph of 12 tasks has a root task on a 10 minute schedule and children chained with AFTER. After a deploy that recreated several tasks, only the root runs. What is the quickest correct way to get the whole graph running?

- ✅ Call SYSTEM$TASK_DEPENDENTS_ENABLE('root_task') to resume every dependent task, since tasks are created suspended and the root must be resumed last
- ◻ Resume the root task; child tasks run automatically because they are dependents
- ◻ Set ALLOW_OVERLAPPING_EXECUTION = TRUE on the root task
- ◻ Recreate the children without AFTER and give each its own schedule

> Every task is created in a suspended state, and a graph only runs children that are resumed; SYSTEM$TASK_DEPENDENTS_ENABLE resumes all tasks downstream of the root in one call so you do not miss any.

**Q55.** A pipeline has three dynamic tables: bronze from a raw table, silver from bronze, and gold from silver. Gold needs data no more than 15 minutes old; bronze and silver are never queried directly. How should the lags be set to minimise refreshes?

- ✅ TARGET_LAG = '15 minutes' on gold and TARGET_LAG = DOWNSTREAM on bronze and silver, so the intermediates refresh only when gold needs them
- ◻ TARGET_LAG = '15 minutes' on all three tables
- ◻ TARGET_LAG = '5 minutes' on bronze, '10 minutes' on silver and '15 minutes' on gold
- ◻ TARGET_LAG = DOWNSTREAM on gold and '15 minutes' on bronze and silver

> DOWNSTREAM tells an intermediate dynamic table to refresh on demand from its consumers, so the whole chain is driven by gold's 15 minute requirement and no table refreshes more than necessary.

**Q56.** A fraud model is exposed to partners as a function in a share. Partners must be able to call it but never read its logic, and it must not be callable on data outside the share's tables except through the function. Which object type should be shared?

- ✅ A secure UDF, which hides the function body from consumers and is the only kind of function allowed in a share
- ◻ A regular SQL UDF with GRANT USAGE to the share
- ◻ A stored procedure with EXECUTE AS OWNER
- ◻ An external function so the model stays in the provider's cloud account

> Secure UDFs hide their definition and the optimiser's intermediate results from callers, and shares accept only secure views, secure materialized views and secure UDFs.

**Q57.** The team keeps DDL scripts in GitHub and wants deployments to run from the main branch inside Snowflake without copying files into a stage by hand. Which native feature supports this?

- ✅ A Git repository object (CREATE GIT REPOSITORY with an API integration), then EXECUTE IMMEDIATE FROM @repo/branches/main/deploy.sql after ALTER GIT REPOSITORY ... FETCH
- ◻ A Snowpipe on an external stage pointing at the GitHub raw files
- ◻ A storage integration to the repository's bucket
- ◻ A task that calls a Python UDF to download the repository

> Git repository objects clone a remote repository into a read-only Snowflake stage; you fetch to update it and run scripts from branches, tags or commits with EXECUTE IMMEDIATE FROM, which also supports Jinja templating for environment parameters.

---

## SnowPro Core (COF-C03)

**Exam:** SnowPro Core Certification (COF-C03) · 100 questions · 115 minutes · passing 750 on a scaled score of 0 to 1000 (scaled, not a raw percentage) · US$175 per attempt (US$140 for exams delivered in India)  
**Official page:** https://learn.snowflake.com/en/certifications/snowpro-core-c03

**Domains and weights:** Snowflake AI Data Cloud Features and Architecture (31%) · Account Management and Data Governance (20%) · Data Loading, Unloading, and Connectivity (18%) · Performance Optimization, Querying, and Transformation (21%) · Data Collaboration (10%)

**Free resources listed:**
- SnowPro Core Certification (official exam page) (free): https://learn.snowflake.com/en/certifications/snowpro-core-c03
- SnowPro Core Certification Prep Course (OD-COREPREP) (free): https://learn.snowflake.com/en/courses/OD-COREPREP
- SnowPro Core Certification Exam Study Guide (SPSG-CORE) (free): https://learn.snowflake.com/courses/course-v1:snowflake+SPSG-CORE+B/about
- Snowflake University course catalog (free): https://learn.snowflake.com/en/courses/
- Snowflake 30-day free trial (free): https://signup.snowflake.com/
- Snowflake Documentation (free): https://docs.snowflake.com/
- Snowflake Quickstarts (free): https://quickstarts.snowflake.com/
- Snowflake Community forums (free): https://community.snowflake.com/

### Snowflake AI Data Cloud Features and Architecture (31%, 18 questions)

**Q1.** A new analyst asks you to name the three layers of Snowflake's architecture. Which answer is correct?

- ✅ Database storage, query processing (virtual warehouses) and cloud services
- ◻ Storage nodes, compute nodes and a coordinator node that owns the catalog
- ◻ A data lake, a data warehouse and a semantic layer
- ◻ Object storage, a Spark cluster and a Hive metastore

> Snowflake's multi-cluster, shared-data design keeps one copy of the data in the storage layer, runs queries on independent virtual warehouses and coordinates everything through cloud services.

**Q2.** A query returns instantly without any virtual warehouse running because an identical query ran ten minutes ago. Which layer served the answer?

- ✅ Cloud services, from the result cache
- ◻ The virtual warehouse, from its local SSD cache
- ◻ Database storage, from the micro-partition metadata
- ◻ The client driver, from a cached result set on the laptop

> The result cache lives in the cloud services layer, so a matching query is answered without resuming a warehouse at all.

**Q3.** Which Snowflake edition is the first to include multi-cluster warehouses, 90 days of Time Travel and dynamic data masking?

- ✅ Enterprise
- ◻ Standard
- ◻ Business Critical
- ◻ Virtual Private Snowflake

> Enterprise is the step above Standard that unlocks scaling out, longer retention, materialized views, search optimization and the governance policies.

**Q4.** A data engineer wants to run a folder of SQL scripts from a Windows terminal and upload local CSV files to an internal stage. Which Snowflake tool should they use?

- ✅ SnowSQL
- ◻ Snowsight
- ◻ SnowCD
- ◻ Snowpark

> SnowSQL is the command-line client; it runs scripts, supports variables and is the standard way to issue PUT and GET, which Snowsight worksheets cannot execute.

**Q5.** Which statement about micro-partitions is correct?

- ✅ Each holds 50 to 500 MB of uncompressed data, stored columnar and immutable, with per-column metadata used for pruning
- ◻ Each is a fixed 1 GB block that is rewritten in place when rows are updated
- ◻ They are created only when a clustering key is defined on the table
- ◻ They are row-oriented files that Snowflake loads fully into memory on every query

> Micro-partitions are small, immutable, columnar chunks; Snowflake tracks the min, max, distinct and null counts of every column in each one so it can skip partitions that cannot match a filter.

**Q6.** An ETL team needs a staging table that persists across sessions, is cheap, has no Fail-safe period and at most one day of Time Travel. Which table type fits?

- ✅ Transient table
- ◻ Temporary table
- ◻ Permanent table
- ◻ External table

> Transient tables persist until dropped but skip Fail-safe and cap Time Travel at one day, which cuts storage cost for data you can reload.

**Q7.** Two analysts in separate sessions each create a table named TMP_RESULTS with CREATE TEMPORARY TABLE. What happens?

- ✅ Each session gets its own private table that is dropped when that session ends
- ◻ The second CREATE fails because the name already exists in the schema
- ◻ Both analysts share one table and see each other's rows
- ◻ The table persists after both sessions end until a DROP is run

> Temporary tables are scoped to the session that created them, so neither analyst can see the other's table and both disappear at session end.

**Q8.** A data scientist wants to write Python DataFrame code that is pushed down and executed inside Snowflake instead of pulling data to her laptop. Which feature should she use?

- ✅ Snowpark
- ◻ The Snowflake Python connector with pandas
- ◻ SnowSQL with a Python script
- ◻ Snowpipe

> Snowpark provides DataFrame APIs for Python, Java and Scala whose operations are lazily compiled to SQL and run on a Snowflake warehouse, so the data never leaves Snowflake.

**Q9.** In the Snowflake object hierarchy, which container sits directly above a schema?

- ✅ Database
- ◻ Account
- ◻ Organization
- ◻ Warehouse

> Objects such as tables, views and stages live in schemas, schemas live in databases, databases in an account, and accounts in an organization.

**Q10.** How is the cloud services layer billed?

- ✅ Metered in credits, but waived up to 10% of the account's daily virtual warehouse credit usage
- ◻ A fixed monthly fee per account regardless of use
- ◻ Included in the credits of whichever warehouse ran each query
- ◻ Never billed, because it runs in the customer's own cloud account

> Only accounts whose cloud services usage exceeds 10% of their daily warehouse usage pay anything, which usually means metadata-heavy or very chatty workloads.

**Q11.** A team wants new files landing in a cloud bucket to be loaded into a table automatically within minutes, without scheduling a warehouse. Which object should they create?

- ✅ A pipe (Snowpipe) with AUTO_INGEST enabled
- ◻ A task that runs COPY INTO every hour
- ◻ A stream on the target table
- ◻ An external table over the bucket

> A pipe wraps a COPY statement and, with auto-ingest, reacts to the cloud provider's event notifications using serverless compute.

**Q12.** You run SYSTEM$CLUSTERING_INFORMATION on a 5 TB table using the columns your queries filter on. Which result indicates the table is well clustered for those columns?

- ✅ A low average depth and low average overlaps
- ◻ A high total_partition_count
- ◻ A high average depth with many partitions in the deepest histogram bucket
- ◻ A null result, because the table has no clustering key

> Depth measures how many micro-partitions overlap on the same value range; the closer the average depth is to 1, the more partitions pruning can skip.

**Q13.** A finance manager asks why the storage bill is higher than the size of the tables shown in Snowsight. Which explanation is correct?

- ✅ Storage is billed on compressed bytes and includes Time Travel, Fail-safe and staged files, not only active table data
- ◻ Storage is billed on uncompressed bytes, so every table costs more than it shows
- ◻ Each virtual warehouse keeps a copy of the tables it queries, and those copies are billed
- ◻ Cloned tables are charged twice because the data is duplicated

> Active data, Time Travel history, Fail-safe history and files sitting in internal stages all count toward the monthly average storage charge.

**Q14.** A provider wants to share a filtered view with another account without exposing the view's SQL definition or letting the consumer infer hidden rows through optimizer tricks. Which object should they share?

- ✅ A secure view
- ◻ A regular view
- ◻ A materialized view
- ◻ A table with a row access policy

> Secure views hide their definition from non-owners and disable optimizations that could leak data that is filtered out, which is why only secure views can be included in a share.

**Q15.** How many credits per hour does an X-Large virtual warehouse consume while running?

- ✅ 16
- ◻ 8
- ◻ 32
- ◻ 4

> Sizes double from X-Small at 1 credit per hour: Small 2, Medium 4, Large 8, X-Large 16, 2X-Large 32, up to 6X-Large at 512.

**Q16.** A warehouse set to auto-suspend after 60 seconds resumes, runs a 3-second query and suspends again. How much compute is billed for that cycle?

- ✅ 60 seconds, because every resume carries a one-minute minimum
- ◻ Exactly 3 seconds, because billing is per second
- ◻ Nothing, because queries under one minute are free
- ◻ One full hour, because credits are quoted per hour

> Billing is per second only after the first minute; each start or resume charges a minimum of 60 seconds.

**Q17.** A multi-cluster warehouse uses the Economy scaling policy. How does it decide to start an additional cluster compared with the Standard policy?

- ✅ It starts a cluster only when it estimates at least six minutes of queued work to keep it busy, and it shuts clusters down more slowly
- ◻ It starts a cluster as soon as a single query queues but uses a smaller size for the extra cluster
- ◻ It starts clusters only during business hours defined on the warehouse
- ◻ It never starts more than two clusters, regardless of MAX_CLUSTER_COUNT

> Economy favours credits over responsiveness: it tolerates some queueing to avoid spinning up a cluster that would sit idle, while Standard starts a cluster immediately.

**Q18.** An analyst wants to summarize thousands of support call transcripts stored in a table and score each one's sentiment using only SQL, without deploying or hosting a machine learning model. Which Snowflake feature should she use?

- ✅ Cortex AI functions such as SUMMARIZE and SENTIMENT called in SQL
- ◻ A Snowpark-optimized warehouse
- ◻ Document AI
- ◻ An external function that calls a third-party model API

> Cortex AI exposes hosted large language models as SQL and Python functions (COMPLETE, SUMMARIZE, TRANSLATE, SENTIMENT, CLASSIFY_TEXT) that run inside Snowflake with no model management.

### Account Management and Data Governance (20%, 12 questions)

**Q19.** A new administrator needs a role whose purpose is to create users and roles, and nothing else. Which system-defined role is intended for this?

- ✅ USERADMIN
- ◻ SYSADMIN
- ◻ ACCOUNTADMIN
- ◻ PUBLIC

> USERADMIN holds CREATE USER and CREATE ROLE and sits under SECURITYADMIN in the default hierarchy.

**Q20.** You create custom roles analyst and engineer and grant them to users. Administrators complain that SYSADMIN cannot see the tables those roles own. What is the recommended fix?

- ✅ Grant the custom roles to the SYSADMIN role so they roll up the hierarchy
- ◻ Grant OWNERSHIP of every object to SYSADMIN
- ◻ Give every administrator the ACCOUNTADMIN role as their default
- ◻ Grant the custom roles to PUBLIC

> Privileges inherit upward: when analyst and engineer are granted to SYSADMIN, anyone using SYSADMIN inherits everything those roles can do.

**Q21.** In a schema created WITH MANAGED ACCESS, a developer owns a table but receives an error when trying to grant SELECT on it to a colleague's role. Why?

- ✅ In a managed access schema only the schema owner or a role with MANAGE GRANTS can grant privileges on its objects
- ◻ Table owners can never grant privileges; only ACCOUNTADMIN can
- ◻ Grants on tables require the SECURITYADMIN role in every schema
- ◻ The table must be made transient before it can be shared

> Managed access schemas centralize privilege management: object owners keep ownership but lose the ability to hand out access themselves.

**Q22.** An account network policy lists 10.0.0.0/8 in ALLOWED_IP_LIST and 10.0.5.0/24 in BLOCKED_IP_LIST. A user connects from 10.0.5.17. What happens?

- ✅ The connection is denied, because the blocked list takes precedence over the allowed list
- ◻ The connection is allowed, because the allowed list is evaluated first
- ◻ The connection is allowed, because the more specific range wins only if it is in the allowed list
- ◻ The policy is invalid and cannot be created with overlapping ranges

> When an address matches both lists, Snowflake blocks it; the blocked list is meant to carve exceptions out of an allowed range.

**Q23.** A service account must connect from an automated pipeline without a password or interactive MFA prompt. Which authentication method should you configure?

- ✅ Key pair authentication with an RSA public key assigned to the user
- ◻ Password with MFA enrolled through Duo
- ◻ SAML federated authentication through the company identity provider
- ◻ A network policy that allows the pipeline's IP range

> Key pair authentication lets a client sign a JWT with its private key; Snowflake verifies it against the RSA_PUBLIC_KEY stored on the user, with no password and no MFA prompt.

**Q24.** A company wants employees to sign in to Snowsight with their corporate Okta credentials and have their Snowflake users and roles created and removed automatically when human resources changes happen. Which combination delivers this?

- ✅ SAML 2.0 federated authentication for sign-in plus SCIM for provisioning
- ◻ Key pair authentication plus a network policy
- ◻ Snowflake OAuth plus a resource monitor
- ◻ Password authentication plus a stored procedure that creates users nightly

> Federated authentication delegates login to the identity provider over SAML 2.0, and a SCIM security integration lets that provider push user and role changes into Snowflake.

**Q25.** Support staff should see customer email addresses as ***MASKED*** while the FRAUD_ANALYST role sees real values, and the stored data must not change. Which feature should you implement?

- ✅ A dynamic data masking policy attached to the email column
- ◻ A secure view that rewrites the email column for support staff
- ◻ Encrypting the email column with a customer-managed key
- ◻ A row access policy on the customers table

> A masking policy is a column-level rule evaluated at query time that returns the real value for some roles and a masked value for others, without altering stored data.

**Q26.** A single sales table holds rows for many regions. Each regional manager role must see only its own region's rows in every query, including through views and BI tools. Which feature should you use?

- ✅ A row access policy that filters on region using a mapping table of roles
- ◻ Dynamic data masking on the region column
- ◻ Separate secure views per region granted to each manager role
- ◻ Object tags on the table with a value per region

> A row access policy is attached to the table and evaluated for every query, so the filter follows the data regardless of which view or tool reads it.

**Q27.** Auditors ask which users read the ssn column of the employees table during the past six months, including through views. Where do you look?

- ✅ SNOWFLAKE.ACCOUNT_USAGE.ACCESS_HISTORY
- ◻ INFORMATION_SCHEMA.QUERY_HISTORY in the human resources database
- ◻ SNOWFLAKE.ACCOUNT_USAGE.LOGIN_HISTORY
- ◻ The Query Profile of each query in Snowsight

> ACCESS_HISTORY records, per query, the base objects and columns read and written, with a year of history, so it answers column-level lineage questions.

**Q28.** A governance team wants every column tagged PII_TYPE = 'phone' across hundreds of tables to be masked automatically, including columns added later. Which approach requires the least ongoing work?

- ✅ Create an object tag, attach a masking policy to the tag, and set the tag on the columns
- ◻ Attach the masking policy directly to each column with ALTER TABLE
- ◻ Create a secure view over each table that masks the phone column
- ◻ Use Data Classification to automatically mask any column it flags

> Tag-based masking links a policy to a tag, so any column carrying that tag value, now or in future, inherits the masking without per-column grants.

**Q29.** A resource monitor on the BI warehouse has a trigger at 100% of its monthly quota. Which action blocks new queries but lets the queries already running finish?

- ✅ SUSPEND
- ◻ SUSPEND_IMMEDIATE
- ◻ NOTIFY
- ◻ Throttle

> SUSPEND is the graceful stop: running statements complete, then the warehouse is suspended; SUSPEND_IMMEDIATE cancels them; NOTIFY only sends alerts.

**Q30.** A bank's policy says Snowflake must be unable to decrypt their data without a key the bank controls. Which feature satisfies this, and on which edition?

- ✅ Tri-Secret Secure on Business Critical, combining a customer-managed key with Snowflake's key into a composite master key
- ◻ Periodic rekeying on Enterprise
- ◻ Client-side encryption of files in an external stage on Standard
- ◻ Key pair authentication on any edition

> Tri-Secret Secure wraps the account master key with both Snowflake's key and the customer's key in their cloud key management service, so revoking the customer key makes the data unreadable.

### Data Loading, Unloading, and Connectivity (18%, 10 questions)

**Q31.** Every Snowflake user automatically has a personal storage location for staging files, referenced with the @~ prefix. What is it called?

- ✅ A user stage
- ◻ A table stage
- ◻ A named internal stage
- ◻ An external stage

> The user stage is allocated to each user, needs no creation, and is referenced as @~; it is convenient for one person's files headed to several tables.

**Q32.** Which statement about the PUT command is correct?

- ✅ It uploads files from a local machine to an internal stage, compressing them with gzip and encrypting them in transit by default, and it cannot be run from a Snowsight worksheet
- ◻ It copies files from an external stage into an internal stage
- ◻ It loads staged files directly into a table
- ◻ It downloads files from an internal stage to the local file system

> PUT is the client-side upload step before COPY; it runs from SnowSQL or a driver, auto-compresses with gzip unless told otherwise, and uses parallel threads.

**Q33.** A single 20 GB compressed CSV file is loading slowly on a Large warehouse. What is Snowflake's recommendation?

- ✅ Split it into files of roughly 100 to 250 MB compressed so the warehouse can load them in parallel
- ◻ Switch the warehouse to a 6X-Large so the file loads faster
- ◻ Convert the file to XML before loading
- ◻ Use a single-threaded INSERT from an external table

> COPY parallelizes across files, one file per thread, so many medium files use all the warehouse's threads while one giant file cannot be split.

**Q34.** A COPY INTO command loading 500 CSV files must skip individual bad rows and keep loading the rest of each file. Which ON_ERROR setting should you use?

- ✅ CONTINUE
- ◻ ABORT_STATEMENT
- ◻ SKIP_FILE
- ◻ SKIP_FILE_10%

> CONTINUE loads every valid row and skips rows that fail parsing, reporting the error counts in the COPY output.

**Q35.** A pipe is defined with AUTO_INGEST = TRUE over an external stage on Amazon S3. What tells Snowpipe that a new file has arrived?

- ✅ An event notification from the bucket delivered through an SQS queue that Snowflake provides for the pipe
- ◻ A task that polls the stage every minute
- ◻ A warehouse that scans the stage whenever it resumes
- ◻ A COPY INTO command the user runs after each upload

> Auto-ingest pipes expose a notification channel; the bucket's event notifications are routed to it, and Snowpipe loads each file with serverless compute.

**Q36.** An analyst wants to unload a table from Snowflake into files in an external stage for a partner. Which output format is NOT supported by COPY INTO location?

- ✅ Avro
- ◻ CSV (delimited text)
- ◻ JSON
- ◻ Parquet

> Unloading supports delimited text, JSON and Parquet; Avro, ORC and XML can be loaded but not written.

**Q37.** After unloading query results into a named internal stage, a developer needs the files on her laptop. Which command should she run, and from where?

- ✅ GET @my_stage file:///C:/exports/ from SnowSQL or a driver, not from a Snowsight worksheet
- ◻ PUT @my_stage file:///C:/exports/ from Snowsight
- ◻ COPY INTO file:///C:/exports/ FROM @my_stage
- ◻ LIST @my_stage, which returns the file contents

> GET is the client-side download from an internal stage; like PUT it is executed by a client such as SnowSQL and is unavailable in worksheets.

**Q38.** Clickstream events arrive on a Kafka topic at thousands of rows per second and must be queryable in Snowflake within seconds, without writing files to a stage. Which ingestion option fits?

- ✅ Snowpipe Streaming through the Kafka connector
- ◻ Snowpipe with AUTO_INGEST over an external stage
- ◻ A task running COPY INTO every minute
- ◻ An external table over the Kafka topic

> Snowpipe Streaming writes rows directly into a table from the Kafka connector or the streaming SDK, with latency of seconds and no staged files.

**Q39.** A data engineer must create an external stage on an Amazon S3 bucket, and the security team forbids putting access keys in SQL statements or in Snowflake objects. What should be created first?

- ✅ A storage integration that references an IAM role the bucket trusts, then a stage that uses it
- ◻ A network policy allowing the bucket's IP range
- ◻ An API integration pointing at the bucket
- ◻ A key pair on the service user, with the public key stored on the bucket

> A storage integration stores the cloud identity Snowflake assumes to reach your bucket, so CREATE STAGE references the integration instead of embedding credentials.

**Q40.** A serverless cloud function must run one short SQL statement against Snowflake over HTTPS, and the platform does not allow installing database drivers. Which connectivity option should the developer use?

- ✅ The Snowflake SQL REST API, authenticated with OAuth or a key pair JWT
- ◻ The JDBC driver
- ◻ The Snowflake CLI
- ◻ The Snowpipe REST API

> The SQL REST API accepts statements as HTTP requests and returns JSON results, so any environment that can make an HTTPS call can query Snowflake without a driver.

### Performance Optimization, Querying, and Transformation (21%, 13 questions)

**Q41.** At 9 a.m. dozens of dashboard queries queue on a Medium warehouse even though each query finishes in two seconds when run alone. What should you change?

- ✅ Convert it to a multi-cluster warehouse so extra clusters start when queries queue
- ◻ Resize it to 2X-Large
- ◻ Enable the query acceleration service on the warehouse
- ◻ Add a clustering key to the fact table

> Fast queries that wait for a slot are a concurrency problem, so scale out with more clusters rather than up with a bigger one.

**Q42.** A nightly aggregation on a Large warehouse takes 40 minutes, and the Query Profile shows several gigabytes of 'Bytes spilled to remote storage'. What is the most effective single change?

- ✅ Run it on a larger warehouse so the operation fits in memory and local disk
- ◻ Make the warehouse multi-cluster
- ◻ Increase the warehouse's auto-suspend period
- ◻ Enable the result cache for the session

> Spilling to remote storage means even the cluster's SSD overflowed; a bigger warehouse brings more memory and local cache per query, which is the documented fix.

**Q43.** Queries on a 20 TB events table filter on CUSTOMER_ID, but the Query Profile shows nearly every micro-partition scanned because rows were loaded in time order. Which change improves pruning for those queries?

- ✅ Define a clustering key on CUSTOMER_ID so automatic clustering reorganizes the micro-partitions
- ◻ Create a materialized view that selects all columns from events
- ◻ Increase the warehouse size to 4X-Large
- ◻ Enable the search optimization service on the EVENT_TIMESTAMP column

> A clustering key tells Snowflake to keep micro-partitions sorted on the chosen columns so filters on them can skip most partitions.

**Q44.** A support application runs thousands of queries a day of the form SELECT * FROM tickets WHERE ticket_id = ? on a 10 TB table that is clustered by created date. Queries take 30 seconds. Which feature targets this pattern?

- ✅ The search optimization service on the tickets table
- ◻ A materialized view with the same columns
- ◻ A multi-cluster warehouse with ten clusters
- ◻ Increasing DATA_RETENTION_TIME_IN_DAYS

> Search optimization builds a persistent search access path that makes selective equality lookups on high-cardinality columns fast without reorganizing the table.

**Q45.** On a shared warehouse, a few ad hoc queries scan huge date ranges and slow everyone else, while most queries are small. The team does not want a bigger warehouse all day. Which feature best fits?

- ✅ Enable the query acceleration service so scan-heavy outlier queries offload work to serverless compute
- ◻ Enable the Economy scaling policy
- ◻ Create a materialized view for each ad hoc query
- ◻ Set a lower MAX_CONCURRENCY_LEVEL

> Query acceleration gives eligible outlier queries extra serverless scan capacity on demand, so the warehouse size can stay right for the typical workload.

**Q46.** Which Snowflake data type stores a complete JSON document so that nested fields can be queried without defining a schema first?

- ✅ VARIANT
- ◻ VARCHAR
- ◻ OBJECT
- ◻ BINARY

> VARIANT holds any semi-structured value (objects, arrays, scalars); Snowflake stores it in an optimized columnar form and extracts paths at query time.

**Q47.** A VARIANT column src holds {"customer":{"id":42,"name":"Ada"}}. Which expression returns the id as a number?

- ✅ src:customer.id::number
- ◻ src.customer.id
- ◻ src->customer->id
- ◻ JSON_VALUE(src, 'customer.id')

> The colon reaches into the VARIANT, dot notation walks nested keys, and the double-colon cast converts the result from VARIANT to a typed value.

**Q48.** An orders table has a VARIANT column with an items array in each order. You need one output row per item with the order id alongside it. Which construct do you use?

- ✅ A LATERAL FLATTEN on the array, joined to each order row
- ◻ A recursive common table expression over the array
- ◻ GROUP BY on the array column
- ◻ The ARRAY_AGG function on the array column

> FLATTEN is a table function that explodes an array or object into rows; LATERAL lets it reference the current order's array so the order id can sit beside each item.

**Q49.** A product manager needs the approximate number of distinct visitors across 50 billion page views every hour, and a small error is acceptable. Which function keeps the query cheap?

- ✅ APPROX_COUNT_DISTINCT(visitor_id)
- ◻ COUNT(DISTINCT visitor_id)
- ◻ COUNT(visitor_id)
- ◻ APPROX_PERCENTILE(visitor_id, 0.5)

> APPROX_COUNT_DISTINCT uses HyperLogLog to estimate cardinality in one pass with a small, bounded error and a tiny memory footprint.

**Q50.** You need a reproducible 10% sample of a 2 TB table for development, and the sampling itself should be as cheap as possible even if the rows are a bit clumpy. Which clause fits?

- ✅ SAMPLE SYSTEM (10) SEED (42)
- ◻ SAMPLE BERNOULLI (10)
- ◻ SAMPLE (1000 ROWS)
- ◻ LIMIT 10 PERCENT

> SYSTEM (also called BLOCK) sampling picks whole micro-partitions, so it reads far less data than row sampling, and SEED makes the choice repeatable.

**Q51.** A developer must write reusable logic that runs several DDL and DML statements in order, with IF and loop control, and is invoked on demand by a scheduler. Which object should they create?

- ✅ A stored procedure, called with CALL
- ◻ A scalar UDF, used in a SELECT
- ◻ A user-defined table function used in the FROM clause
- ◻ A secure view

> Stored procedures run procedural code (Snowflake Scripting, JavaScript, Python, Java or Scala), can execute multiple statements with side effects and transactions, and are invoked with CALL.

**Q52.** A stage holds thousands of PDF contracts. Analysts need a queryable list of the files with size and last-modified time, and a URL they can open from a dashboard that expires automatically. Which combination should you set up?

- ✅ Enable a directory table on the stage and use BUILD_SCOPED_FILE_URL in a view
- ◻ Load the PDFs into a VARIANT column and parse them with FLATTEN
- ◻ Create an external table over the stage and use GET_DDL
- ◻ Use LIST on the stage from the dashboard and share the file path

> A directory table catalogs the staged files (path, size, last modified, file URL) and BUILD_SCOPED_FILE_URL produces an encoded temporary URL that works for users with access to the view.

**Q53.** A team wants a transformed table kept within 10 minutes of its source tables with no streams, tasks or MERGE logic to maintain. Which object should they create?

- ✅ A dynamic table with TARGET_LAG = '10 minutes'
- ◻ A materialized view over the joined sources
- ◻ A task scheduled every 10 minutes that truncates and reloads the table
- ◻ A standard stream on each source table

> A dynamic table is defined by a SELECT and a target lag; Snowflake computes the refresh (incremental where possible) and schedules it to meet the lag.

### Data Collaboration (10%, 6 questions)

**Q54.** A developer accidentally runs DROP TABLE sales on a permanent table in an Enterprise account with the default retention. What is the quickest way to get it back?

- ✅ UNDROP TABLE sales, as long as it is within the Time Travel retention period
- ◻ Open a support case to restore it from Fail-safe
- ◻ Recreate the table and reload it from source files
- ◻ Run CREATE TABLE sales CLONE SALES_BACKUP

> UNDROP restores a dropped table, schema or database instantly from Time Travel history, which by default lasts one day.

**Q55.** Which statement about Fail-safe is correct?

- ✅ It provides 7 days of recovery after Time Travel ends for permanent tables, is not configurable, and is accessible only through Snowflake Support
- ◻ It can be extended to 90 days on Enterprise edition
- ◻ It applies to transient and temporary tables as well as permanent tables
- ◻ Users can query it with the AT or BEFORE clause

> Fail-safe is a fixed, non-configurable seven-day safety net for permanent tables that Snowflake Support uses to recover data after a catastrophic event.

**Q56.** A team clones a 10 TB production database into dev with CREATE DATABASE dev CLONE prod. What is true about storage immediately after the clone?

- ✅ Almost no extra storage is used, because the clone shares the original micro-partitions until either copy changes them
- ◻ Storage doubles, because the data is copied into the new database
- ◻ The clone costs nothing ever, because clones never own storage
- ◻ The clone is read-only until it is fully materialized

> Cloning is a metadata operation: the clone points at the same micro-partitions, and only partitions modified afterwards in either database add storage.

**Q57.** Provider account A shares a database with consumer account B in the same region. Who pays for what when B queries the shared tables?

- ✅ A pays for the storage; B pays for the compute of the warehouses it runs the queries on
- ◻ B pays for storage and compute, because the data is copied into B's account
- ◻ A pays for both storage and compute, because the data belongs to A
- ◻ Neither pays, because secure data sharing is free

> No data is copied, so the provider keeps the single stored copy and the consumer uses its own warehouses to query it.

**Q58.** A regulated company needs its production database to fail over to another cloud region with minimal data loss, and to fail back afterwards. Which Snowflake capability and edition are required?

- ✅ Database replication with failover groups, which requires Business Critical
- ◻ Zero-copy cloning into a second account, available on Standard
- ◻ Fail-safe, available on all editions
- ◻ Time Travel with 90-day retention, available on Enterprise

> Replication keeps a secondary database in another region or cloud; promoting it and failing back are failover features gated to Business Critical.

**Q59.** A data provider wants to offer a dataset to a private group of fifty partner companies, with descriptions, sample queries and usage terms, and have it delivered automatically to partners in other cloud regions. Which option fits best?

- ✅ A private listing, with auto-fulfillment to other regions
- ◻ A direct share added to each partner account
- ◻ Fifty reader accounts
- ◻ Publishing the dataset on a public website for download

> Listings add metadata, terms and discovery to a share, can be targeted to specific accounts rather than the public Marketplace, and cross-cloud auto-fulfillment replicates the data to consumers' regions.

---

## AWS Certified Data Engineer - Associate (DEA-C01)

**Exam:** AWS Certified Data Engineer - Associate (DEA-C01) · 65 (50 scored, 15 unscored) questions · 130 minutes · passing 720 on a scaled score of 100 to 1,000 (about 72%) · US$150 (plus local taxes; see AWS exam pricing)  
**Official page:** https://aws.amazon.com/certification/certified-data-engineer-associate/

**Domains and weights:** Data Ingestion and Transformation (34%) · Data Store Management (26%) · Data Operations and Support (22%) · Data Security and Governance (18%)

**Free resources listed:**
- AWS Certified Data Engineer - Associate official exam page (free): https://aws.amazon.com/certification/certified-data-engineer-associate/
- DEA-C01 Exam Guide (AWS Certification docs) (free): https://docs.aws.amazon.com/aws-certification/latest/data-engineer-associate-01/data-engineer-associate-01.html
- AWS Skill Builder: DEA-C01 exam prep plan (Standard Course and Official Practice Question Set) (free): https://skillbuilder.aws/category/exam-prep/data-engineer-associate-DEA-C01
- AWS Documentation hub (free): https://docs.aws.amazon.com/
- AWS Well-Architected Framework: Data Analytics Lens (free): https://docs.aws.amazon.com/wellarchitected/latest/analytics-lens/analytics-lens.html
- AWS Free Tier (free): https://aws.amazon.com/free/
- AWS Big Data Blog (free): https://aws.amazon.com/blogs/big-data/

### Data Ingestion and Transformation (34%, 20 questions)

**Q1.** A retailer lands daily CSV exports in S3 and wants a serverless job that converts them to Parquet, with no cluster to manage and pay-per-second billing. Which service fits best?

- ✅ AWS Glue ETL job (Spark) writing Parquet to S3
- ◻ Amazon EMR on EC2 with a long-running cluster
- ◻ AWS Lambda reading each CSV and writing Parquet
- ◻ Amazon Redshift COPY followed by UNLOAD

> Glue ETL runs Spark serverlessly, bills per DPU-second with a 1-minute minimum, and converts formats with a built-in Parquet writer, so there is nothing to provision.

**Q2.** A mobile game emits 200,000 click events per second. The team wants to buffer the stream and deliver it to S3 in near real time with no consumer code to write. Which service should they use?

- ✅ Amazon Data Firehose delivering to S3
- ◻ Amazon Kinesis Data Streams with a custom consumer
- ◻ Amazon SQS standard queue drained by Lambda
- ◻ Amazon MSK with Kafka Connect

> Firehose is the fully managed delivery service: it buffers by size or time, optionally converts and compresses, and writes to S3, Redshift, OpenSearch or third parties with zero consumer code.

**Q3.** A data engineer needs an ETL job to pick up only the files that arrived in S3 since the last run, without maintaining a list of processed keys. Which Glue feature provides this?

- ✅ Job bookmarks
- ◻ Glue crawlers
- ◻ Glue triggers
- ◻ Glue DataBrew recipes

> Job bookmarks persist state between runs so a Glue job processes only new data from S3 or new rows from JDBC sources based on a monotonically increasing key.

**Q4.** Every night at 02:00 UTC a Glue workflow must start, and a second workflow must start whenever a specific S3 object lands. What is the simplest way to configure both triggers?

- ✅ EventBridge Scheduler rule for the nightly run and an S3 Event Notification routed through EventBridge for the object arrival
- ◻ Two Lambda functions that poll S3 and the clock every minute
- ◻ A single MWAA environment with sensors for both
- ◻ A Step Functions Wait state looping until the time and object exist

> EventBridge schedules fire cron or rate expressions and S3 can send object-created events to EventBridge, which starts the Glue workflow directly; no polling or custom code.

**Q5.** A Kinesis Data Streams shard is receiving 2,000 records per second and producers are getting ProvisionedThroughputExceededException. What is the correct first fix?

- ✅ Split the hot shard or switch the stream to on-demand capacity mode
- ◻ Increase the Lambda consumer's memory
- ◻ Raise the retention period to 7 days
- ◻ Enable server-side encryption on the stream

> A shard accepts 1,000 records or 1 MB per second on write; exceeding that throttles producers, so you add capacity by splitting shards or using on-demand mode.

**Q6.** A Lambda function consumes a Kinesis Data Streams stream. One malformed record causes the function to throw, and the same batch is retried forever, stalling the shard. Which configuration stops the stall while preserving the bad records for inspection?

- ✅ Set a maximum retry attempts value with bisect-on-error and an on-failure destination such as SQS
- ◻ Increase the function timeout to 15 minutes
- ◻ Switch the event source mapping to start from the latest position
- ◻ Enable Lambda provisioned concurrency

> The Kinesis event source mapping can retry a limited number of times, split the batch in two to isolate the poison record, and send the failed record metadata to an SQS queue or SNS topic.

**Q7.** A company replicates an on-premises Oracle database into S3 continuously so that analytics stays within minutes of production. Which service performs the ongoing change capture?

- ✅ AWS DMS with a full-load-plus-CDC task
- ◻ AWS Glue crawler on a JDBC connection
- ◻ AWS DataSync scheduled hourly
- ◻ AWS Transfer Family over SFTP

> DMS reads the source database's transaction logs for change data capture and can target S3 with Parquet output after an initial full load.

**Q8.** A Glue Spark job reading 20,000 small JSON files from S3 is slow and the driver runs out of memory. Which change most directly addresses this?

- ✅ Enable the S3 grouping option (groupFiles and groupSize) so Glue reads many small files per task
- ◻ Switch the job from G.1X to G.2X workers only
- ◻ Turn on job bookmarks
- ◻ Convert the job to Python shell

> Glue's groupFiles setting coalesces small files into larger input groups so the driver does not create one task per tiny file, which is the usual cause of small-file slowness and driver memory pressure.

**Q9.** Three independent teams need to read the same Kinesis Data Streams stream at the same time, each with low latency. Default shared throughput causes read throttling. What should the engineer enable?

- ✅ Enhanced fan-out consumers using SubscribeToShard
- ◻ A second stream with a Lambda copying records
- ◻ Kinesis Data Streams on-demand mode
- ◻ Larger GetRecords batch sizes for each consumer

> Enhanced fan-out gives each registered consumer its own 2 MB/s per shard pipe pushed over HTTP/2, so consumers no longer share the 2 MB/s GetRecords limit.

**Q10.** A pipeline runs nightly: a Glue crawler, then a Glue job, then a Redshift stored procedure, then a notification. The team wants visual branching, retries with backoff and a 24-hour maximum run, all serverless. Which orchestrator is the best fit?

- ✅ AWS Step Functions Standard workflow
- ◻ AWS Step Functions Express workflow
- ◻ A chain of Lambda functions calling each other
- ◻ Amazon EventBridge Scheduler alone

> Standard workflows run up to one year, provide built-in Retry with backoff, Catch, Parallel and Choice states, exactly-once execution and direct SDK integrations for Glue and Redshift Data API.

**Q11.** A Lambda function fronting a data API is throttled with 429 errors during a daily batch. The account's Lambda concurrency quota is 1,000 and other functions share it. What should the engineer configure for this function?

- ✅ Reserved concurrency to guarantee a slice of the account quota
- ◻ A larger memory size so each invocation finishes faster
- ◻ Lambda SnapStart
- ◻ A Lambda function URL

> Reserved concurrency carves out a dedicated maximum for one function that other functions cannot consume, which stops noisy neighbours from starving it.

**Q12.** A Kafka-based application must move to AWS with minimal code changes, keep topic ordering by key, and retain messages for 30 days. Which service should it use?

- ✅ Amazon MSK (provisioned or Serverless)
- ◻ Amazon Kinesis Data Streams
- ◻ Amazon SQS FIFO queues
- ◻ Amazon Data Firehose

> MSK runs Apache Kafka, so existing producers and consumers connect unchanged, partition ordering is preserved and retention is configurable per topic.

**Q13.** A team wants to ingest Salesforce objects into S3 every hour without writing extraction code. Which service is designed for this?

- ✅ Amazon AppFlow
- ◻ AWS DMS
- ◻ AWS Glue crawler
- ◻ Amazon API Gateway

> AppFlow is the managed SaaS integration service with native connectors for Salesforce, ServiceNow, Zendesk and others, running on a schedule or on event to S3, Redshift and more.

**Q14.** Firehose delivers JSON clickstream to S3 and Athena queries are slow and expensive. The team wants Firehose itself to produce a columnar format partitioned by event date without adding a Glue job. What should they enable?

- ✅ Record format conversion to Parquet with a Glue Data Catalog schema plus dynamic partitioning
- ◻ A Lambda transformation that gzips each record
- ◻ Delivery to OpenSearch instead of S3
- ◻ A smaller buffer interval of 60 seconds

> Firehose can convert JSON to Parquet or ORC in flight using a table in the Glue Data Catalog as the schema, and dynamic partitioning writes objects under keys derived from record fields such as date.

**Q15.** A Glue job must load 50 million rows nightly into Redshift. Loading row by row over JDBC takes hours. What is the recommended approach?

- ✅ Write the data to S3 and issue a Redshift COPY command from the job, loading from many files in parallel
- ◻ Increase the Glue job's number of workers to 100
- ◻ Use Redshift INSERT statements in batches of 1,000
- ◻ Load the rows into DynamoDB and then export to Redshift

> COPY from S3 is the fastest path into Redshift: it loads files in parallel across slices, so splitting the data into a multiple of the slice count maximises throughput.

**Q16.** A streaming pipeline must compute 1-minute tumbling-window aggregates over a Kinesis stream with exactly-once state and SQL or Java, then write results to another stream. Which service is purpose-built for this?

- ✅ Amazon Managed Service for Apache Flink
- ◻ Amazon Data Firehose with a Lambda transform
- ◻ AWS Glue streaming ETL job with a 24-hour window
- ◻ Amazon Athena with a scheduled query

> Managed Service for Apache Flink runs stateful stream processing with event-time windows, checkpoints and exactly-once semantics, consuming Kinesis or MSK and writing to many sinks.

**Q17.** A Lambda-based ingestion pipeline needs to process 8 GB reference files that must be unpacked to local disk, and 512 MB of ephemeral storage is not enough. What should the engineer do?

- ✅ Mount an Amazon EFS file system to the function via a VPC, or raise ephemeral storage up to 10 GB
- ◻ Attach an EBS volume to the Lambda function
- ◻ Write the file to the function's deployment package
- ◻ Stream the file into DynamoDB

> Lambda can mount EFS access points for shared, persistent storage of any size, and /tmp ephemeral storage can be configured from 512 MB up to 10,240 MB.

**Q18.** An engineer must deploy a serverless pipeline of Lambda functions, a Step Functions state machine and a DynamoDB table repeatably across dev, test and prod. Which tool is purpose-built to package and deploy this with the least template code?

- ✅ AWS SAM with sam build and sam deploy
- ◻ AWS CodeDeploy alone
- ◻ AWS Config conformance packs
- ◻ Manually creating resources in the console and exporting

> SAM extends CloudFormation with shorthand resource types for functions, state machines, APIs and tables, and its CLI builds, packages and deploys them per environment.

**Q19.** A Step Functions workflow fans out a Glue job across 500 S3 prefixes. The state machine fails with a payload size error because the list of prefixes exceeds 256 KB. Which change fixes it?

- ✅ Use a Distributed Map state that reads the item list from S3
- ◻ Switch to an Express workflow
- ◻ Increase the Lambda memory that builds the list
- ◻ Use a Parallel state with 500 branches

> Distributed Map reads its input items directly from an S3 object or prefix listing, runs up to 10,000 concurrent child executions and avoids the 256 KB state payload limit.

**Q20.** A nightly Glue ETL job sometimes fails halfway and is re-run. Because it appends to S3, the re-run creates duplicate rows downstream. What design makes the pipeline replayable without duplicates?

- ✅ Make the job idempotent: write to a date-partitioned output path with overwrite semantics (or Iceberg MERGE on a key) so a re-run replaces, not appends
- ◻ Disable job bookmarks so every run reads everything
- ◻ Add a Lambda that deletes random duplicates after each run
- ◻ Shorten the Glue job timeout so it fails faster

> Idempotent, partition-overwrite or merge-on-key writes mean running the same input twice yields the same output, which is the definition of a replayable pipeline.

### Data Store Management (26%, 15 questions)

**Q21.** Raw log files in S3 are queried heavily for 30 days, rarely for the next year, and must be kept for 7 years for compliance with retrieval within 12 hours acceptable. Which lifecycle design costs least?

- ✅ S3 Standard for 30 days, transition to S3 Standard-IA, then to S3 Glacier Deep Archive, expire after 7 years
- ◻ Keep everything in S3 Standard with versioning
- ◻ S3 Intelligent-Tiering for 7 years with no expiration
- ◻ Transition to S3 Glacier Instant Retrieval at day 1 and delete after 7 years

> Lifecycle transitions step data down to cheaper classes as access drops, and Deep Archive is the cheapest class with a 12-hour standard retrieval, which matches the stated tolerance.

**Q22.** A fraud-detection service needs single-digit millisecond reads of a customer profile by customer ID at any scale, with no schema changes requiring downtime. Which data store fits?

- ✅ Amazon DynamoDB
- ◻ Amazon Redshift
- ◻ Amazon RDS for PostgreSQL
- ◻ Amazon Athena over S3

> DynamoDB is the managed key-value and document store delivering consistent single-digit millisecond latency at any scale with a flexible schema beyond the key attributes.

**Q23.** A Glue crawler runs nightly over s3://lake/sales/ which gains a new dt=2026-01-15 style folder each day. Athena queries do not see the latest day until the crawler finishes. Which approach registers the new partition fastest at lowest cost?

- ✅ Use Athena partition projection or have the writing job call ALTER TABLE ADD PARTITION (or MSCK REPAIR TABLE) when it finishes
- ◻ Run the crawler every 5 minutes
- ◻ Recreate the table with a new location daily
- ◻ Move the data to Redshift

> Partition projection computes partitions from a template with no catalog updates at all, and an explicit add-partition from the writer registers the day the moment it lands; both avoid waiting on a crawl.

**Q24.** A Redshift RA3 cluster will join a 2 TB fact table to a 50 MB dimension table on customer_id in nearly every query. Which distribution styles minimise data movement?

- ✅ Fact table DISTKEY on customer_id and dimension table DISTSTYLE ALL
- ◻ Both tables DISTSTYLE EVEN
- ◻ Both tables DISTSTYLE ALL
- ◻ Fact table DISTSTYLE ALL and dimension table DISTKEY on customer_id

> Co-locating fact rows by the join key keeps matching rows on the same slice, and copying the small dimension to every node means the join never redistributes data.

**Q25.** A company stores 10 years of history in S3 and keeps the last 12 months in Redshift. Analysts want one SQL query to span both without loading the history into the cluster. Which feature should be used?

- ✅ Amazon Redshift Spectrum external tables over the S3 data
- ◻ Redshift federated query to an RDS database
- ◻ Redshift data sharing to another cluster
- ◻ Redshift UNLOAD to S3

> Spectrum queries S3 files directly through external schemas backed by the Glue Data Catalog, letting one query join hot cluster tables with cold lake data.

**Q26.** A DynamoDB table stores session records that must disappear 24 hours after creation at no extra cost. What should the engineer configure?

- ✅ Enable Time to Live (TTL) on an epoch timestamp attribute
- ◻ A scheduled Lambda that scans and deletes old items
- ◻ A Global Secondary Index on created_at
- ◻ Point-in-time recovery

> TTL deletes expired items in the background for free, typically within a few days of expiry, without consuming write capacity.

**Q27.** Multiple engines (Athena, EMR Spark and Redshift) must read and write the same S3 tables with ACID transactions, schema evolution and time travel. Which table format and AWS option best support this?

- ✅ Apache Iceberg tables registered in the Glue Data Catalog (or Amazon S3 Tables)
- ◻ Plain Parquet files with a Hive-style partition layout
- ◻ CSV files with S3 versioning
- ◻ Redshift internal tables shared via data sharing

> Iceberg is the open table format AWS engines share: Athena, EMR, Glue, Redshift and Firehose all read or write it, and S3 Tables is the managed Iceberg-native bucket type with automatic compaction and snapshot expiry.

**Q28.** A Redshift workload is spiky: heavy for 4 hours each morning and nearly idle otherwise. The team wants to stop paying for idle nodes and avoid managing resizes. What should they choose?

- ✅ Amazon Redshift Serverless with a base RPU setting and usage limits
- ◻ A larger RA3 provisioned cluster with reserved nodes
- ◻ A DC2 cluster with concurrency scaling disabled
- ◻ Pause the cluster manually each afternoon

> Redshift Serverless bills per RPU-second only while queries run, scales automatically, and lets you cap spend with usage limits.

**Q29.** An application must store chat-message embeddings and find the nearest neighbours of a query vector in a PostgreSQL-compatible managed database. Which option and index type should the engineer propose?

- ✅ Amazon Aurora PostgreSQL with the pgvector extension using an HNSW index
- ◻ Amazon DynamoDB with a Global Secondary Index on the vector
- ◻ Amazon Redshift with a SORTKEY on the embedding column
- ◻ Amazon Keyspaces with a secondary index

> Aurora PostgreSQL supports pgvector, and HNSW indexes give fast approximate nearest-neighbour search with high recall, which is what similarity search over embeddings needs.

**Q30.** A DynamoDB table uses order_id as the partition key. Analysts now need to list all orders for a given customer_id, sorted by order_date, without scanning the table. What should be added?

- ✅ A Global Secondary Index with partition key customer_id and sort key order_date
- ◻ A Local Secondary Index on customer_id
- ◻ A DynamoDB Stream to S3
- ◻ Increase provisioned read capacity

> A GSI provides an alternate partition and sort key over the table, so a Query on customer_id returns that customer's orders ordered by date.

**Q31.** A team is migrating an Oracle data warehouse to Redshift. Stored procedures, data types and DDL need translating before DMS moves the rows. Which tool does the translation?

- ✅ AWS Schema Conversion Tool (SCT) or DMS Schema Conversion
- ◻ AWS Glue crawler
- ◻ Amazon Redshift federated query
- ◻ AWS DataSync

> SCT and its managed successor DMS Schema Conversion assess the source schema, convert DDL and procedural code to the target engine, and flag what needs manual work.

**Q32.** An analytics team needs a business-facing catalog where domain owners publish datasets with descriptions and glossary terms, and consumers subscribe to them across accounts, with lineage captured automatically. Which service provides this?

- ✅ Amazon SageMaker Catalog (Amazon DataZone) within SageMaker Unified Studio
- ◻ AWS Glue Data Catalog alone
- ◻ AWS Lake Formation data filters
- ◻ AWS Config aggregator

> SageMaker Catalog is the business data catalog: domains, domain units, projects, publishing and subscription workflows, business glossaries and lineage, built on top of technical catalogs like Glue.

**Q33.** A Redshift table receives thousands of updates and deletes daily. Queries have slowed and the table shows a large percentage of unsorted rows and deleted-but-unreclaimed space. What should be run?

- ✅ VACUUM to reclaim space and re-sort, and ANALYZE to refresh statistics
- ◻ An elastic resize to add nodes
- ◻ UNLOAD and COPY the table to S3 and back
- ◻ Enable concurrency scaling

> VACUUM removes rows marked for deletion and restores sort order; ANALYZE updates the planner statistics, both of which directly address the symptoms.

**Q34.** A nightly Glue job appends Parquet files to an S3 table, and the schema occasionally gains new columns. Athena queries now fail with mismatched column errors on older partitions. What is the most robust fix?

- ✅ Store the table as Iceberg, which supports in-place schema evolution, or configure the crawler to update the table schema and read Parquet by column name
- ◻ Delete the old partitions
- ◻ Convert the files to CSV so there is no schema
- ◻ Pin the Athena query to one partition

> Iceberg tracks column IDs so added, renamed or dropped columns resolve correctly across old and new files; for plain Parquet, name-based (not index-based) column resolution plus a crawler that merges new columns handles additive changes.

**Q35.** A team needs to protect a critical S3 data lake against accidental deletion and a regional outage, with recovery within hours. Which combination is most appropriate?

- ✅ Enable versioning and Cross-Region Replication to a bucket in a second Region, with lifecycle rules on non-current versions
- ◻ Rely on S3's 11 nines of durability without further configuration
- ◻ Copy the bucket to an EBS snapshot weekly
- ◻ Enable S3 Transfer Acceleration

> Versioning keeps prior versions after overwrites and deletes, and Cross-Region Replication copies objects asynchronously to another Region so the lake survives a regional event.

### Data Operations and Support (22%, 13 questions)

**Q36.** An analyst wants to run ad hoc SQL over Parquet files in S3 and pay only for what is scanned, with no infrastructure. Which service should they use?

- ✅ Amazon Athena
- ◻ Amazon Redshift provisioned cluster
- ◻ Amazon EMR with Presto
- ◻ Amazon RDS for MySQL

> Athena is serverless, queries data in place in S3 through the Glue Data Catalog, and bills US$5 per TB scanned with no clusters to run.

**Q37.** A business team needs dashboards over Redshift and S3 data with in-memory acceleration and row-level permissions, delivered to hundreds of readers without managing servers. Which service fits?

- ✅ Amazon QuickSight (Amazon Quick) with SPICE datasets
- ◻ Amazon Managed Grafana
- ◻ AWS Glue DataBrew
- ◻ Amazon OpenSearch Dashboards

> QuickSight is the serverless BI service with the SPICE in-memory engine, row-level security and per-reader pricing for broad distribution.

**Q38.** A Glue job fails intermittently and the engineer needs to see executor-level details and the Spark event timeline after the fact. What should be enabled?

- ✅ Continuous logging to CloudWatch Logs and the Spark UI with event logs written to S3
- ◻ AWS CloudTrail data events on the script bucket
- ◻ A Glue Data Quality ruleset
- ◻ Job bookmarks

> Glue can stream driver and executor logs continuously to CloudWatch and persist Spark history event logs to S3 so the Spark UI can be opened later for the failed run.

**Q39.** Before loading customer records into the warehouse, a team must reject any batch where more than 1% of email addresses are null or malformed, and record the result. Which feature does this with rules rather than code?

- ✅ AWS Glue Data Quality rules written in DQDL evaluated in the ETL job or against the catalog table
- ◻ Amazon Macie sensitive data discovery
- ◻ AWS Glue crawler schema validation
- ◻ CloudWatch Logs metric filters

> Glue Data Quality uses Data Quality Definition Language rules such as Completeness and ColumnValues with thresholds, can fail or flag a job run, and publishes scores and results to CloudWatch and S3.

**Q40.** An MWAA environment's DAGs fail to start and the scheduler logs show tasks stuck in queued state. The environment class is mw1.small with the default worker settings. What is the most likely fix?

- ✅ Increase the environment's worker count or environment class so the Celery workers have capacity for the queued tasks
- ◻ Rewrite the DAGs in Step Functions
- ◻ Disable the Airflow web server
- ◻ Move the DAG files out of S3

> MWAA schedules tasks onto a pool of workers; when every worker slot is busy, tasks sit in queued, and raising min and max workers or the environment class adds capacity.

**Q41.** Security asks for a report of every DeleteObject call made against a specific S3 data lake bucket in the last 90 days, including the IAM principal. Where should the engineer look?

- ✅ CloudTrail with S3 data events enabled for that bucket, queried in CloudTrail Lake or Athena
- ◻ CloudWatch Logs for the Lambda functions
- ◻ S3 Storage Lens
- ◻ Amazon Macie findings

> CloudTrail records object-level S3 operations only when data events are enabled; those events carry the caller identity and can be queried with CloudTrail Lake SQL or Athena over the S3 trail logs.

**Q42.** Operators must be paged whenever a nightly Glue job fails, without polling. What is the most direct configuration?

- ✅ An EventBridge rule matching Glue Job State Change events for failed runs that targets an SNS topic
- ◻ A CloudWatch dashboard reviewed each morning
- ◻ A Lambda that lists job runs every minute
- ◻ Glue job bookmarks with alerts

> Glue emits job state change events to EventBridge; a rule filtering on the failed state can publish to SNS for email, SMS or paging integrations with no code.

**Q43.** A Lambda consumer on a Kinesis stream is falling behind: records are being processed, but hours late. Which CloudWatch metric confirms the lag and what is the first remedy?

- ✅ IteratorAgeMilliseconds is climbing; raise the ParallelizationFactor or add shards
- ◻ Throttles is zero; nothing is wrong
- ◻ Duration is low; reduce memory to save money
- ◻ ConcurrentExecutions is high; add reserved concurrency of 1

> IteratorAge measures how old the newest processed record is, so a rising value means the consumer cannot keep up; more concurrent batches per shard or more shards increases consumption rate.

**Q44.** A data scientist wants to explore a 300 GB dataset interactively with PySpark in a notebook but does not want to start or size any cluster. Which option meets this?

- ✅ Amazon Athena for Apache Spark notebooks (or EMR Serverless interactive)
- ◻ Amazon EMR on EC2 with a long-running cluster
- ◻ Amazon Redshift Query Editor v2
- ◻ AWS Glue DataBrew projects

> Athena for Apache Spark starts a serverless Spark session in seconds inside a notebook and bills per DPU-hour of actual use, with no cluster to manage.

**Q45.** An EMR cluster running nightly Spark jobs costs too much. Jobs are fault tolerant and can be retried. Which change cuts cost the most while keeping reliability?

- ✅ Keep core nodes on On-Demand and run task nodes on Spot instances with managed scaling, and store data on S3 rather than HDFS
- ◻ Move all nodes including the primary to Spot
- ◻ Double the core node count to finish faster
- ◻ Switch storage from S3 to larger HDFS volumes

> Task nodes hold no HDFS data, so losing Spot capacity only loses in-flight work that retries; keeping core nodes On-Demand protects the file system while S3 keeps data off the cluster entirely.

**Q46.** Athena queries against a 5 TB CSV table are slow and costly. Which single change gives the largest improvement?

- ✅ Convert the data to partitioned, compressed Parquet with CTAS and query the new table
- ◻ Add a LIMIT clause to every query
- ◻ Run the queries from a larger workgroup
- ◻ Increase the S3 bucket's request rate

> Columnar Parquet reads only needed columns and partitioning prunes whole prefixes, typically cutting bytes scanned and cost by an order of magnitude; CTAS can do the conversion in one statement.

**Q47.** A Redshift cluster shows queries queuing during the morning rush while short dashboard queries wait behind long ETL statements. What should the administrator configure?

- ✅ Automatic workload management (WLM) with query priorities and short query acceleration, and concurrency scaling for read bursts
- ◻ A single manual WLM queue with concurrency 5
- ◻ Disable result caching
- ◻ Run VACUUM during the rush

> Auto WLM with priorities lets dashboards jump ahead of ETL, short query acceleration routes sub-second queries to a dedicated space, and concurrency scaling adds clusters when queues form.

**Q48.** Ops engineers must search 2 TB per day of application logs with free-text queries and near-real-time dashboards, retaining 30 days hot. Which destination suits best?

- ✅ Amazon OpenSearch Service fed by Firehose
- ◻ Amazon S3 queried with Athena only
- ◻ Amazon Redshift
- ◻ Amazon DynamoDB

> OpenSearch is built for full-text search and log analytics with Dashboards, and Firehose delivers log streams to it with buffering and optional transformation.

### Data Security and Governance (18%, 10 questions)

**Q49.** A Glue job must read a password for an on-premises database. The password rotates every 30 days and must never appear in the job script or parameters. Where should it live?

- ✅ AWS Secrets Manager, read at run time by the job's IAM role
- ◻ Hard-coded in the Glue job arguments
- ◻ An S3 object in a private bucket
- ◻ A CloudWatch Logs group

> Secrets Manager stores, encrypts with KMS and automatically rotates secrets, and Glue connections and SDK calls retrieve them at run time under IAM control.

**Q50.** A data lake has hundreds of tables, and analysts in several accounts need column-level and row-level access through Athena and Redshift Spectrum, managed centrally without editing S3 bucket policies. Which service should be used?

- ✅ AWS Lake Formation with grants, data filters and LF-Tags
- ◻ S3 bucket policies per analyst
- ◻ IAM policies on each Glue table
- ◻ Amazon Macie

> Lake Formation centralises permissions on Data Catalog resources, supports column, row and cell-level filters, tag-based access and cross-account sharing, and the engines enforce them.

**Q51.** Data in an S3 analytics bucket must be encrypted at rest with keys the company controls, with every use of the key logged. Which option meets this?

- ✅ Server-side encryption with a customer managed AWS KMS key (SSE-KMS)
- ◻ SSE-S3 with Amazon-managed keys
- ◻ Client-side gzip compression
- ◻ S3 bucket versioning

> SSE-KMS with a customer managed key gives the organisation control over key policy and rotation, and every Encrypt, Decrypt and GenerateDataKey call is recorded in CloudTrail.

**Q52.** A Lambda function needs to write to one specific DynamoDB table and read from one S3 prefix, nothing more. What is the correct way to grant access?

- ✅ Attach an IAM execution role to the function with a custom policy scoped to those resource ARNs
- ◻ Store an IAM user's access keys in the function's environment variables
- ◻ Attach the AdministratorAccess managed policy to the role
- ◻ Make the S3 bucket and table publicly accessible

> Lambda assumes an execution role at invocation; a custom least-privilege policy naming the table ARN and bucket prefix grants exactly the needed actions and nothing else.

**Q53.** An EMR cluster in a private subnet must read and write S3 without traffic leaving the AWS network, and the security team wants bucket access restricted to that path. What should be configured?

- ✅ An S3 gateway VPC endpoint with a bucket policy condition on aws:SourceVpce
- ◻ A NAT gateway and an internet gateway
- ◻ Public IPs on the EMR nodes
- ◻ AWS Direct Connect

> A gateway endpoint routes S3 traffic privately within the VPC, and the bucket policy can deny requests that do not arrive through that endpoint ID.

**Q54.** A compliance rule requires customer email addresses to be hidden from analysts in Athena except for a fraud team, while the underlying Parquet files stay unchanged. What is the least-effort solution?

- ✅ A Lake Formation column-level grant (or data filter) that excludes the email column for the analyst role
- ◻ Rewrite the Parquet files without the column for analysts
- ◻ A separate copy of the table per team
- ◻ An S3 bucket policy denying the email column

> Lake Formation lets you grant SELECT on all columns except a list, or with a filter, and Athena enforces it at query time with no data duplication.

**Q55.** A team must prove which configuration changes were made to a Redshift cluster and an S3 bucket over the past year, including who turned off bucket encryption and when. Which service shows the configuration timeline?

- ✅ AWS Config with configuration history and timeline
- ◻ Amazon CloudWatch metrics
- ◻ AWS Trusted Advisor
- ◻ Amazon Inspector

> AWS Config records each supported resource's configuration items over time, shows a timeline of changes and links to the CloudTrail event that caused each one.

**Q56.** A producer account must share a set of live Redshift tables with a consumer account for reporting, with no data copying and no ETL. What should be used?

- ✅ Redshift data sharing (datashare) from the producer namespace to the consumer namespace
- ◻ Nightly UNLOAD to S3 and COPY into the consumer cluster
- ◻ Redshift federated query from the consumer
- ◻ Cross-account DynamoDB global tables

> Data sharing exposes live, read-only access to tables across RA3 or Serverless namespaces, including across accounts and Regions, without moving data.

**Q57.** Data in Redshift must be classified for PII before analysts get access, and S3 exports must be scanned automatically for unexpected personal data. Which combination is appropriate?

- ✅ Amazon Macie to scan S3, with findings driving Lake Formation permissions and Redshift masking policies
- ◻ Amazon GuardDuty on the VPC
- ◻ AWS Shield Advanced
- ◻ Amazon Inspector on the Redshift cluster

> Macie uses managed and custom data identifiers to discover PII such as names, cards and credentials in S3, publishes findings to EventBridge, and those findings can gate access through Lake Formation or masking in Redshift.

**Q58.** A Glue job in account A must write to an S3 bucket in account B encrypted with a KMS key owned by account B. Writes fail with AccessDenied even though the bucket policy allows account A. What is missing?

- ✅ The KMS key policy in account B must grant account A's job role kms:GenerateDataKey and kms:Encrypt (and the role's IAM policy must allow those actions on that key)
- ◻ A VPC peering connection between the accounts
- ◻ Public access on the bucket
- ◻ An S3 Access Point in account A

> Cross-account KMS use needs permission from both sides: the key policy must allow the external principal, and the caller's IAM policy must allow the key actions; otherwise S3 cannot obtain a data key for the object.

---

## AWS Certified Solutions Architect - Associate (SAA-C03)

**Exam:** AWS Certified Solutions Architect - Associate (SAA-C03) · 65 (50 scored plus 15 unscored, not identified) questions · 130 minutes · passing 720 on a scaled score of 100 to 1,000 · US$150 (plus any foreign exchange charges; see the exam pricing page)  
**Official page:** https://aws.amazon.com/certification/certified-solutions-architect-associate/

**Domains and weights:** Design Secure Architectures (30%) · Design Resilient Architectures (26%) · Design High-Performing Architectures (24%) · Design Cost-Optimized Architectures (20%)

**Free resources listed:**
- AWS Certified Solutions Architect - Associate (official exam page) (free): https://aws.amazon.com/certification/certified-solutions-architect-associate/
- SAA-C03 Exam Guide (AWS Documentation) (free): https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html
- AWS Skill Builder: SAA-C03 exam prep plan (Exam Prep Standard Course and Official Practice Question Set) (free): https://skillbuilder.aws/category/exam-prep/solutions-architect-associate
- SAA-C03 Official Sample Questions (PDF) (free): https://d1.awsstatic.com/training-and-certification/docs-sa-assoc/AWS-Certified-Solutions-Architect-Associate_Sample-Questions.pdf
- AWS Well-Architected Framework (free): https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html
- AWS Documentation (free): https://docs.aws.amazon.com/
- AWS Free Tier (free): https://aws.amazon.com/free/
- AWS Architecture Center (free): https://aws.amazon.com/architecture/

### Design Secure Architectures (30%, 18 questions)

**Q1.** A company has just opened a new AWS account. Before anyone builds anything, the security lead asks what the first protection to apply to the account root user should be. Which action should the architect recommend?

- ✅ Enable MFA on the root user, remove any root access keys, and use IAM Identity Center users or IAM roles for daily work
- ◻ Create a pair of root access keys so the CLI can be used without a password
- ◻ Attach the AdministratorAccess managed policy to the root user so its permissions are explicit
- ◻ Add the root user to an IAM group that has a restricted permissions policy

> The root user has unrestricted power that no policy can limit, so AWS best practice is to lock it with MFA, delete its access keys and keep it for the handful of tasks only root can do.

**Q2.** An application running on EC2 instances must upload files to an S3 bucket. The security team requires that no long-term credentials be stored on the instances. What should the architect do?

- ✅ Create an IAM role with s3:PutObject permission on the bucket and attach it to the instances through an instance profile
- ◻ Create an IAM user, generate access keys, and store them in the application's configuration file on each instance
- ◻ Use the account root user's access keys inside an environment variable on the instances
- ◻ Grant public write access to the bucket with a bucket ACL so no credentials are needed

> An IAM role attached to an instance supplies temporary credentials through the instance metadata service, rotated automatically, so nothing long-lived is stored on disk.

**Q3.** A three-tier application has web servers in an Auto Scaling group and an RDS for MySQL database. The database must accept connections on port 3306 only from the web servers, whose IP addresses change as the group scales. What is the most secure and maintainable way to configure this?

- ✅ In the database security group, add an inbound rule for port 3306 whose source is the web tier's security group ID
- ◻ In the database security group, add an inbound rule for port 3306 from 0.0.0.0/0 and rely on database passwords
- ◻ In the subnet network ACL, allow inbound port 3306 from the web subnet CIDR and deny everything else
- ◻ Place the database in a public subnet with an Elastic IP so the web servers can reach it reliably

> A security group rule can reference another security group as its source, so any instance that joins the web tier is allowed automatically and anything else is denied.

**Q4.** EC2 instances in private subnets must download operating system patches from the internet, but must never be reachable from the internet. Which design meets both requirements?

- ✅ Deploy a NAT gateway in a public subnet and add a 0.0.0.0/0 route from the private subnets' route table to it
- ◻ Attach an internet gateway to the VPC and add a 0.0.0.0/0 route to it from the private subnets' route table
- ◻ Create an egress-only internet gateway and route 0.0.0.0/0 from the private subnets to it
- ◻ Peer the VPC with another VPC that has an internet gateway and route 0.0.0.0/0 through the peering connection

> A NAT gateway lets instances with private addresses initiate outbound connections to the internet while refusing unsolicited inbound connections.

**Q5.** Public web servers are being probed by a single malicious IP address. The servers sit in a public subnet and are reached directly, without a load balancer. Which control blocks that address with the least effort?

- ✅ Add a deny rule for the IP address to the subnet's network ACL, numbered lower than the allow rules
- ◻ Add a deny rule for the IP address to the web servers' security group
- ◻ Add a blackhole route for the IP address to the subnet's route table
- ◻ Detach the internet gateway from the VPC until the attack stops

> Network ACLs support explicit deny rules evaluated in number order, so one low-numbered deny entry blocks the address for the whole subnet.

**Q6.** An application stores the password for its RDS database. The compliance team requires that the password be rotated automatically every 30 days without redeploying the application. Which service should the architect use?

- ✅ AWS Secrets Manager with a rotation schedule using the built-in RDS rotation function
- ◻ AWS Systems Manager Parameter Store with a SecureString parameter
- ◻ An AWS KMS data key saved in an environment variable on the application servers
- ◻ An S3 object encrypted with SSE-KMS that the application reads at startup

> Secrets Manager stores the secret encrypted with KMS and can rotate it on a schedule with a Lambda function; it has ready-made rotation for RDS, Aurora, Redshift and DocumentDB credentials.

**Q7.** A company runs its website behind an Application Load Balancer and must serve HTTPS with a certificate that renews automatically at no additional cost. What should the architect do?

- ✅ Request a public certificate from AWS Certificate Manager and attach it to the ALB's HTTPS listener
- ◻ Generate a self-signed certificate on each EC2 instance and terminate TLS there
- ◻ Buy a certificate from a third party, store it in Secrets Manager, and have the instances load it
- ◻ Create a private certificate authority in CloudHSM and issue a certificate from it

> ACM issues public certificates free of charge, installs them on integrated services such as ALB, CloudFront and API Gateway, and renews them automatically before expiry.

**Q8.** Developers in AWS account A occasionally need to read objects from an S3 bucket owned by account B. The solution must avoid creating new long-term credentials and must be easy to audit. What should the architect do?

- ✅ Create an IAM role in account B that trusts account A and grants read access to the bucket; developers assume the role with AWS STS
- ◻ Create an IAM user in account B for each developer and distribute access keys
- ◻ Share the access keys of an existing account B user through a password manager
- ◻ Make the bucket public and restrict access with an IP address condition in the bucket policy

> Cross-account roles let identities from one account obtain temporary credentials in another through sts:AssumeRole, with CloudTrail recording every assumption.

**Q9.** A company with 2,000 employees uses Microsoft Active Directory on premises. It wants employees to sign in once and access several AWS accounts with permissions based on their AD group membership. Which approach requires the least ongoing administration?

- ✅ Connect AWS IAM Identity Center to the existing Active Directory and assign permission sets to AD groups across the accounts
- ◻ Create an IAM user for each employee in every AWS account and synchronize passwords with a script
- ◻ Create an Amazon Cognito user pool and import the employees so they can log in to the AWS Management Console
- ◻ Issue each team a shared IAM role and distribute temporary credentials from the STS GetSessionToken API by email

> IAM Identity Center provides single sign-on to all accounts in an organization, federates with AD (through AD Connector or AWS Managed Microsoft AD) and maps groups to permission sets centrally.

**Q10.** A mobile application lets users sign up with email or with social identity providers such as Google and Apple. After signing in, the app must upload photos directly to a specific S3 prefix for that user using temporary AWS credentials. Which combination should the architect use?

- ✅ Amazon Cognito user pools for sign-in and Cognito identity pools to exchange the token for temporary, user-scoped AWS credentials
- ◻ IAM Identity Center with a permission set per application user
- ◻ An IAM user per app user with access keys embedded in the app at install time
- ◻ Amazon API Gateway with an IAM authorizer and a shared access key distributed by the app

> User pools handle authentication and federation with social providers; identity pools then issue short-lived credentials from an IAM role whose policy can be scoped with the user's identity variable.

**Q11.** A public web application behind an Application Load Balancer is receiving SQL injection attempts and unwanted traffic from countries where it does not operate. Which solution blocks both with the least operational effort?

- ✅ Associate an AWS WAF web ACL with the ALB that uses the AWS Managed Rules SQL database rule group and a geo-match rule
- ◻ Enable AWS Shield Standard on the ALB to inspect and drop malicious requests
- ◻ Add network ACL rules that deny traffic from the countries' IP ranges and inspect request bodies
- ◻ Enable Amazon GuardDuty on the account so it blocks the malicious requests in real time

> AWS WAF inspects HTTP requests at the ALB, CloudFront, API Gateway or AppSync and can block by managed rule groups (SQLi, XSS, known bad inputs), geography, IP sets and rate.

**Q12.** An online retailer suffers periodic large DDoS attacks against its CloudFront distribution and Route 53 hosted zone. Leadership wants 24/7 access to AWS DDoS experts and protection from the extra scaling charges that attacks cause. Which service meets these requirements?

- ✅ AWS Shield Advanced
- ◻ AWS Shield Standard
- ◻ An AWS WAF rate-based rule
- ◻ Amazon GuardDuty with Amazon Detective

> Shield Advanced adds tailored detection, near real-time visibility, access to the Shield Response Team and cost protection credits for scaling charges caused by attacks on protected resources.

**Q13.** EC2 instances in private subnets write objects to Amazon S3. Security policy states that this traffic must not traverse the public internet, and the team wants to avoid NAT gateway data processing charges. What should the architect do?

- ✅ Create a gateway VPC endpoint for S3, add it to the private route tables, and restrict the bucket policy with the aws:SourceVpce condition
- ◻ Route the traffic through a NAT gateway and enforce HTTPS with a bucket policy
- ◻ Set up AWS Direct Connect between the VPC and S3
- ◻ Enable S3 Transfer Acceleration so uploads use the AWS backbone

> A gateway endpoint for S3 adds a route to the AWS network for S3 prefixes, is free of charge, and the bucket policy can require that requests arrive through that endpoint.

**Q14.** A company uses AWS Organizations. Accounts in the Sandbox organizational unit must be prevented from creating resources outside the us-east-1 and eu-west-1 Regions, even by users who have administrator permissions. What should the architect do?

- ✅ Attach a service control policy to the Sandbox OU that denies all actions when aws:RequestedRegion is not one of the two Regions
- ◻ Attach an IAM policy to every administrator user in the Sandbox accounts that denies the other Regions
- ◻ Deploy an AWS Config rule that detects resources outside the allowed Regions
- ◻ Enable only the two Regions in the account settings of the management account

> SCPs set the maximum permissions for every identity in an account or OU, including administrators, and a deny with a Region condition is the standard guardrail pattern.

**Q15.** Regulators require that an S3 data set be encrypted at rest with keys that rotate automatically every year, that every use of the key be recorded in AWS CloudTrail, and that the company control exactly which IAM principals can use the key. Which option satisfies all three requirements?

- ✅ SSE-KMS with a customer managed key, automatic key rotation enabled, and a key policy granting use to specific principals
- ◻ SSE-S3 with Amazon S3 managed keys
- ◻ SSE-C with keys supplied by the application on every request
- ◻ Client-side encryption with a static key stored in the application's configuration file

> Customer managed KMS keys support automatic annual rotation, log every Encrypt, Decrypt and GenerateDataKey call in CloudTrail, and have a key policy (plus IAM policies and grants) that controls usage.

**Q16.** A company stores customer records in dozens of S3 buckets and must continuously discover and report any buckets or objects containing personally identifiable information, such as credit card numbers and national ID numbers. Which service should the architect use?

- ✅ Amazon Macie
- ◻ Amazon GuardDuty
- ◻ Amazon Inspector
- ◻ AWS Security Hub

> Macie uses machine learning and pattern matching to discover sensitive data in S3 and reports buckets that are public, unencrypted or shared, plus findings for sensitive objects.

**Q17.** A financial firm must keep trade records in S3 for seven years in a form that no user, including the account root user and AWS administrators, can delete or overwrite before the retention period ends. Which configuration meets the requirement?

- ✅ Enable S3 Versioning and S3 Object Lock in compliance mode with a seven-year retention period on the objects
- ◻ Enable S3 Object Lock in governance mode with a seven-year retention period
- ◻ Attach a bucket policy that denies s3:DeleteObject and s3:PutObject for all principals
- ◻ Enable MFA Delete on the bucket so that deletions require a hardware token

> Compliance mode is write-once-read-many protection that cannot be shortened or removed by anyone, including root, until the retention date passes; it requires Versioning.

**Q18.** A payment processor must store cryptographic keys in a single-tenant hardware security module that is FIPS 140-2 Level 3 validated, where AWS has no access to the key material and the company manages the users and keys itself. Which service should the architect choose?

- ✅ AWS CloudHSM
- ◻ AWS KMS with a customer managed key
- ◻ AWS Secrets Manager
- ◻ AWS Certificate Manager

> CloudHSM provides dedicated, single-tenant HSMs in your VPC; you control the HSM users and keys, and AWS manages only the hardware and backups, not the key material.

### Design Resilient Architectures (26%, 15 questions)

**Q19.** A company's web application runs on a single EC2 instance in one Availability Zone. An outage of that Availability Zone last month took the site down for hours. Which change makes the application survive an Availability Zone failure with the least re-architecture?

- ✅ Put the instances in an Auto Scaling group that spans at least two Availability Zones behind an Application Load Balancer, with a minimum of two instances
- ◻ Move the application to a larger instance type with more vCPUs and memory
- ◻ Schedule hourly EBS snapshots of the instance so it can be restored quickly
- ◻ Launch a second identical instance in the same Availability Zone and use a Route 53 record for each

> Spreading an Auto Scaling group across Availability Zones behind a load balancer removes the single point of failure; if one zone fails, the balancer routes to healthy instances and Auto Scaling replaces the lost capacity.

**Q20.** A web tier sends image-processing jobs directly to a worker tier of EC2 instances. During traffic spikes the workers fall behind and jobs are lost. Which design makes the system loosely coupled and prevents lost jobs?

- ✅ Place an Amazon SQS queue between the tiers and scale the worker Auto Scaling group on the ApproximateNumberOfMessagesVisible metric
- ◻ Publish each job to an Amazon SNS topic and subscribe the worker instances to it
- ◻ Write each job to an Amazon Kinesis Data Streams shard and have workers read the stream
- ◻ Replace the worker instances with larger instance types so they never fall behind

> SQS stores messages durably until a worker processes and deletes them, so bursts queue up instead of being dropped, and queue depth is the natural scaling signal for the workers.

**Q21.** A company runs several HTTP microservices on EC2. Requests to /api must go to one target group and requests to /images to another, with health checks on each. Which load balancer should the architect choose?

- ✅ An Application Load Balancer with path-based routing rules on its listener
- ◻ A Network Load Balancer with one target group per port
- ◻ A Gateway Load Balancer in front of the microservices
- ◻ Amazon Route 53 weighted records pointing at each service

> ALB operates at layer 7 and can route by path, host header, HTTP header, query string or source IP to different target groups, each with its own health check.

**Q22.** An RDS for MySQL instance supports an order-entry application. The business requires that an Availability Zone outage cause no more than a minute or two of downtime and no committed-transaction loss, with failover handled automatically. What should the architect do?

- ✅ Convert the instance to a Multi-AZ deployment
- ◻ Create a read replica in a second Availability Zone and promote it manually during an outage
- ◻ Take automated snapshots every hour and restore to a new instance when needed
- ◻ Create an Aurora global database in a second Region

> Multi-AZ keeps a synchronously replicated standby in another AZ and fails over the DNS endpoint automatically, typically in 60 to 120 seconds, with no committed data lost.

**Q23.** Nightly reporting queries against a production RDS for PostgreSQL database are slowing the application for customers. Reports can tolerate data that is a few seconds old. What is the most cost-effective way to remove the impact?

- ✅ Create a read replica and point the reporting tool at the replica's endpoint
- ◻ Enable Multi-AZ and point the reporting tool at the standby instance
- ◻ Scale the primary instance to the largest available instance class
- ◻ Cache every reporting query result in Amazon ElastiCache for Redis

> Read replicas receive asynchronous copies of the primary's changes and serve read-only queries, so heavy reporting runs on separate compute without touching the primary.

**Q24.** A company hosts its main website in AWS and keeps a simple static version in an S3 bucket configured for website hosting. If the main site fails its health check, DNS should send users to the static page automatically. Which Route 53 routing policy should be used?

- ✅ Failover routing with a health check on the primary record and the S3 website as the secondary
- ◻ Weighted routing with 90 percent to the main site and 10 percent to the static page
- ◻ Latency-based routing between the main site and the static page
- ◻ Geolocation routing based on the user's country

> Failover routing serves the primary record while its health check passes and switches to the secondary record when it fails, which is exactly an active-passive fallback.

**Q25.** When an order is placed, three independent systems (billing, inventory and analytics) must each receive the event and process it at their own pace without affecting each other. Which design achieves this?

- ✅ Publish the event to an Amazon SNS topic with a separate Amazon SQS queue subscribed for each consuming system
- ◻ Send the event to a single Amazon SQS queue that all three systems poll
- ◻ Write the event to Amazon Kinesis Data Firehose with three destinations
- ◻ Invoke three Lambda functions in sequence from the order service

> The SNS-to-SQS fan-out pattern delivers one published message to many queues, so each consumer has its own durable buffer, retries and scaling.

**Q26.** A mobile gaming company stores player profiles in DynamoDB and wants players in North America, Europe and Asia to read and write to a table in their nearest Region, with changes replicated to the other Regions automatically. Which feature should the architect use?

- ✅ DynamoDB global tables
- ◻ DynamoDB Streams with a Lambda function that copies items to tables in other Regions
- ◻ An Aurora global database with the profiles stored as JSON
- ◻ On-demand backups restored into the other Regions every hour

> Global tables are multi-Region, multi-active replicas of a DynamoDB table with automatic replication, typically within a second, and last-writer-wins conflict resolution.

**Q27.** A bank processes customer transactions that must be handled exactly once and in order for each customer, while different customers can be processed in parallel. Which messaging configuration meets the requirement?

- ✅ An Amazon SQS FIFO queue with the customer ID as the message group ID and content-based deduplication enabled
- ◻ An Amazon SQS standard queue with a long visibility timeout
- ◻ An Amazon Kinesis Data Streams stream with a single shard
- ◻ An Amazon SQS standard queue with a dead-letter queue

> FIFO queues preserve order within a message group and deduplicate messages for five minutes, so each customer's transactions are ordered and not duplicated while groups run in parallel.

**Q28.** A serverless application uses hundreds of concurrent Lambda functions that connect to an RDS for PostgreSQL database. Under load the database rejects connections with 'too many connections' errors. What is the best way to fix this?

- ✅ Add Amazon RDS Proxy between the Lambda functions and the database
- ◻ Increase the max_connections parameter in the database parameter group to the maximum
- ◻ Create a read replica and send half the connections to it
- ◻ Migrate the database to Aurora Serverless v2

> RDS Proxy pools and shares database connections, so bursts of short-lived Lambda invocations reuse a small set of warm connections instead of opening a new one each time.

**Q29.** An order fulfilment process runs several Lambda functions in sequence, needs automatic retries with backoff, must wait up to three days for a human approval step, and operations staff must be able to see where each order is in the process. Which service should coordinate the process?

- ✅ AWS Step Functions Standard Workflows
- ◻ A chain of Amazon SQS queues with a Lambda function per step
- ◻ A single Lambda function that calls the others and sleeps until approval arrives
- ◻ Amazon EventBridge rules that trigger each step in turn

> Step Functions Standard Workflows run up to one year, support retry and catch per state, wait for callbacks with task tokens (human approval), and show a visual execution history for each order.

**Q30.** Compliance requires that objects written to an S3 bucket in us-east-1 be copied to a bucket in eu-west-1 within 15 minutes, with metrics and notifications when replication falls behind. What should the architect configure?

- ✅ Enable Versioning on both buckets and configure S3 Cross-Region Replication with S3 Replication Time Control
- ◻ Add a lifecycle rule that transitions objects to the eu-west-1 bucket after one day
- ◻ Schedule an AWS DataSync task between the buckets every hour
- ◻ Create an S3 Multi-Region Access Point that spans the two buckets

> Replication Time Control backs cross-Region replication with a service level agreement to replicate 99.99 percent of objects within 15 minutes and provides replication metrics and events.

**Q31.** A global retailer runs its catalogue on Aurora MySQL in us-east-1. It wants read-only copies in Europe and Asia with replication lag of about a second, and the ability to promote a secondary Region to full read-write within about a minute if us-east-1 fails. Which option meets the requirements?

- ✅ Amazon Aurora Global Database with secondary clusters in eu-west-1 and ap-southeast-1
- ◻ Cross-Region RDS read replicas promoted manually during a failure
- ◻ Amazon DynamoDB global tables fed by AWS Database Migration Service
- ◻ An Aurora Multi-AZ cluster with reader instances in three Availability Zones

> Aurora Global Database replicates at the storage layer to up to ten secondary Regions with typical lag under one second and supports managed failover or detach-and-promote with an RTO of about a minute.

**Q32.** A company requires a disaster recovery design for a critical application with a recovery point objective of seconds for its database and a recovery time objective of about ten minutes. The business will not pay for a full duplicate production fleet. Which disaster recovery strategy fits best?

- ✅ Warm standby: a scaled-down but fully functional copy of the stack running in a second Region with continuous data replication, scaled up at failover
- ◻ Backup and restore: regular snapshots copied to a second Region and restored when needed
- ◻ Pilot light: only data replicated and core services kept running, with application servers created at failover
- ◻ Multi-site active-active: full capacity running in both Regions serving traffic at all times

> Warm standby already runs every component at reduced capacity, so failover is a scale-up and DNS switch measured in minutes, which fits a ten-minute RTO at a fraction of full-fleet cost.

**Q33.** During a disaster recovery test, the warm standby environment in the secondary Region failed to scale: Auto Scaling reported VcpuLimitExceeded errors when launching additional EC2 instances. What should the architect do first to prevent this in a real event?

- ✅ Review the EC2 service quotas in the secondary Region and request increases so the standby can reach full production capacity
- ◻ Lower the TTL on the Route 53 failover records
- ◻ Copy the latest AMIs to the secondary Region
- ◻ Increase the maximum size of the Auto Scaling group

> Service quotas are per account per Region; a Region used only for standby often still has default vCPU limits, so the quota must be raised in advance because increases are not instant.

### Design High-Performing Architectures (24%, 15 questions)

**Q34.** A fleet of Linux web servers in three Availability Zones must read and write the same set of user-uploaded files through a standard file system interface. The storage must grow automatically with no capacity planning. Which service should the architect choose?

- ✅ Amazon EFS mounted on every instance over NFS
- ◻ An Amazon EBS volume with Multi-Attach shared across the instances
- ◻ Amazon S3 with the files copied to each instance on boot
- ◻ Instance store volumes replicated with a cron job

> EFS is a Regional, elastic NFS file system that can be mounted concurrently from thousands of instances across Availability Zones and scales to petabytes automatically.

**Q35.** A database on EC2 needs a single volume that consistently delivers 50,000 IOPS with sub-millisecond latency. Which EBS volume type meets the requirement?

- ✅ io2 Block Express (Provisioned IOPS SSD)
- ◻ gp3 (General Purpose SSD)
- ◻ st1 (Throughput Optimized HDD)
- ◻ sc1 (Cold HDD)

> io2 Block Express volumes provide up to 256,000 IOPS and 4,000 MB/s per volume with sub-millisecond latency, designed for the most demanding databases.

**Q36.** A company runs a research workload that processes hundreds of terabytes of data stored in S3 and needs a POSIX file system with throughput of hundreds of gigabytes per second across a cluster of EC2 instances. Which storage service fits best?

- ✅ Amazon FSx for Lustre linked to the S3 bucket
- ◻ Amazon EFS in Max I/O performance mode
- ◻ Amazon FSx for Windows File Server
- ◻ Amazon S3 mounted on each instance with a third-party tool

> FSx for Lustre is built for high-performance computing: it delivers hundreds of GB/s and millions of IOPS and can lazily load and write back data from a linked S3 bucket.

**Q37.** An in-memory analytics application needs about 500 GB of RAM on a single instance and is not CPU-bound. Which EC2 instance family should the architect choose for the best price-performance?

- ✅ Memory optimized (R family, or X family for even larger memory)
- ◻ Compute optimized (C family)
- ◻ Storage optimized (I family)
- ◻ Accelerated computing (P family)

> Memory optimized instances have the highest memory-to-vCPU ratio, so you get the RAM you need without paying for CPU you will not use.

**Q38.** An e-commerce site stores session data and a product leaderboard in a database that is struggling with read traffic. The team wants sub-millisecond reads, data structures such as sorted sets for rankings, and replication for high availability. Which service should they use?

- ✅ Amazon ElastiCache for Redis (or Valkey) with cluster mode and replicas
- ◻ Amazon ElastiCache for Memcached
- ◻ Amazon DynamoDB Accelerator (DAX)
- ◻ An additional RDS read replica

> Redis offers rich data structures including sorted sets, persistence, replication with automatic failover and Multi-AZ, all with sub-millisecond latency.

**Q39.** A DynamoDB-backed application needs microsecond read latency for frequently read items. The team wants to add caching with minimal changes to the application code. What should the architect recommend?

- ✅ Deploy a DynamoDB Accelerator (DAX) cluster and point the application's DynamoDB client at the DAX endpoint
- ◻ Deploy Amazon ElastiCache for Redis and add cache lookup logic to every read path
- ◻ Enable DynamoDB global tables in the same Region
- ◻ Increase the table's provisioned read capacity units

> DAX is an in-memory, write-through cache that is API-compatible with DynamoDB, so the application changes only its endpoint and gets microsecond reads for cache hits.

**Q40.** A Lambda function performs CPU-intensive image resizing and regularly takes close to its timeout. The team wants it to run faster. Which configuration change is most likely to help?

- ✅ Increase the function's memory allocation, which proportionally increases the CPU available to it
- ◻ Increase the function's timeout to the maximum of 15 minutes
- ◻ Enable provisioned concurrency for the function
- ◻ Set reserved concurrency to a higher value

> Lambda allocates CPU power in proportion to configured memory; at 1,769 MB a function gets the equivalent of one full vCPU, so more memory means more compute for CPU-bound code.

**Q41.** A company has deployed its application in two Regions, one in Europe and one in Asia. Users should be sent to whichever deployment gives them the fastest response, regardless of where they live. Which Route 53 routing policy should be used?

- ✅ Latency-based routing with a record for each Region
- ◻ Geolocation routing with records for Europe and Asia
- ◻ Weighted routing with 50 percent to each Region
- ◻ Simple routing with both IP addresses in one record

> Latency-based routing answers each query with the Region that has the lowest measured network latency from the user's resolver, which is the stated goal.

**Q42.** A multiplayer game uses UDP and runs in several Regions. Players need two static IP addresses that never change, routing to the nearest healthy Region, and failover within seconds when a Region becomes unhealthy. Which service should the architect use?

- ✅ AWS Global Accelerator with endpoint groups in each Region
- ◻ Amazon CloudFront with an origin in each Region
- ◻ Amazon Route 53 latency-based routing with health checks
- ◻ A Network Load Balancer with Elastic IP addresses in a single Region

> Global Accelerator provides two static anycast IPs, routes traffic over the AWS backbone to the nearest healthy Regional endpoint, supports TCP and UDP, and fails over in seconds without DNS changes.

**Q43.** A company serves a website's images and video from an S3 bucket to users worldwide. Latency is high for distant users, and the security team insists the bucket remain private. What should the architect do?

- ✅ Create a CloudFront distribution with the bucket as origin and use origin access control so only CloudFront can read the bucket
- ◻ Enable S3 Transfer Acceleration on the bucket and share the accelerated endpoint
- ◻ Put AWS Global Accelerator in front of the bucket's website endpoint
- ◻ Replicate the bucket to every Region with Cross-Region Replication and give users Regional URLs

> CloudFront caches content at hundreds of edge locations for low latency, and origin access control (OAC) lets the distribution sign requests so the bucket policy can block all other access.

**Q44.** A company has grown to 40 VPCs across several AWS accounts in one Region. All VPCs must communicate with each other and with the on-premises data center over AWS Direct Connect. Which design is the most scalable?

- ✅ Deploy AWS Transit Gateway, attach every VPC and the Direct Connect gateway to it, and share it across accounts with AWS Resource Access Manager
- ◻ Create VPC peering connections between every pair of VPCs and from each VPC to on premises
- ◻ Create a Site-to-Site VPN from each VPC to the data center and peer the VPCs in a chain
- ◻ Use AWS PrivateLink interface endpoints between all VPCs

> Transit Gateway is a Regional hub that routes between thousands of VPC and on-premises attachments with centrally managed route tables, avoiding a mesh of peering connections.

**Q45.** A software vendor hosts an API in its own VPC and wants to let hundreds of customers' VPCs call it privately, without exposing it to the internet and without worrying about overlapping IP address ranges. Which solution should the vendor implement?

- ✅ Create a VPC endpoint service backed by a Network Load Balancer (AWS PrivateLink) and let customers create interface endpoints to it
- ◻ Peer the vendor VPC with each customer VPC
- ◻ Attach the vendor and customer VPCs to a shared Transit Gateway
- ◻ Publish the API on the internet and whitelist each customer's public IP addresses

> PrivateLink exposes a service as an elastic network interface in each consumer VPC; traffic stays on the AWS network, only the provider is reachable, and overlapping CIDRs do not matter.

**Q46.** A website generates clickstream events that must land in Amazon S3 in near real time, converted to Apache Parquet and partitioned, with no custom consumer code to maintain. Which service should the architect use?

- ✅ Amazon Data Firehose (Kinesis Data Firehose) with record format conversion to Parquet and S3 as the destination
- ◻ Amazon Kinesis Data Streams with a Lambda consumer that writes Parquet files
- ◻ Amazon SQS with a scheduled job that batches messages into S3
- ◻ AWS DataSync tasks copying event files to S3 every hour

> Firehose is a fully managed delivery stream that buffers, optionally transforms and converts records to Parquet or ORC using a Glue schema, then writes them to S3, Redshift, OpenSearch or third-party destinations.

**Q47.** An IoT platform receives millions of sensor readings per second. Three independent applications must each process every reading in real time with low latency, and the team must be able to reprocess the last seven days of data after a bug fix. Which service meets these needs?

- ✅ Amazon Kinesis Data Streams with extended retention and enhanced fan-out consumers
- ◻ Amazon SQS standard queue with three consumer groups
- ◻ Amazon Data Firehose delivering to each application
- ◻ Amazon SNS with three subscriptions

> Kinesis Data Streams retains records for a configurable period (up to 365 days), lets multiple consumers read the same data, and enhanced fan-out gives each consumer its own 2 MB/s per shard with about 70 ms latency.

**Q48.** An on-premises application writes files to a local NFS share. The company wants those files stored durably in Amazon S3 while the application keeps low-latency local access to recently used files, without changing the application. Which service should the architect recommend?

- ✅ AWS Storage Gateway configured as an Amazon S3 File Gateway
- ◻ AWS DataSync with a daily task to the S3 bucket
- ◻ AWS Storage Gateway configured as a Volume Gateway in stored mode
- ◻ AWS Snowball Edge Storage Optimized devices rotated monthly

> S3 File Gateway presents an NFS or SMB share backed by S3 objects, caching frequently used data locally, so the application keeps writing files while they land in S3 as objects.

### Design Cost-Optimized Architectures (20%, 12 questions)

**Q49.** A video-rendering job runs nightly, takes about four hours, checkpoints its progress to S3 every few minutes, and can be restarted at any time without harm. Which EC2 purchasing option minimizes cost?

- ✅ Spot Instances in an Auto Scaling group with several instance types, restarting from the last checkpoint if interrupted
- ◻ On-Demand Instances launched by a scheduled action each night
- ◻ A three-year Standard Reserved Instance for the largest instance type
- ◻ Dedicated Hosts billed hourly

> Spot Instances use spare EC2 capacity at discounts of up to 90 percent and are ideal for fault-tolerant, interruptible, flexible work; checkpoints make the two-minute interruption notice harmless.

**Q50.** A company keeps application logs in S3. Logs are queried often for 30 days, rarely for the next 90 days, and must be kept for seven years for audit, with retrieval within 12 hours acceptable after that. Which lifecycle configuration is the most cost-effective?

- ✅ Transition to S3 Standard-IA after 30 days, to S3 Glacier Deep Archive after 120 days, and expire after seven years
- ◻ Transition to S3 One Zone-IA after 30 days and delete after 120 days
- ◻ Keep the logs in S3 Standard and enable S3 Intelligent-Tiering after seven years
- ◻ Transition to S3 Glacier Instant Retrieval after 30 days and keep it there for seven years

> Standard-IA is cheap for data read occasionally, Glacier Deep Archive is the lowest-cost class with 12-hour standard retrieval, and an expiration rule removes the audit copy when it is no longer needed.

**Q51.** A media archive contains millions of objects whose access pattern is unpredictable: some files become popular months after upload while others are never opened again. The company wants to minimize storage cost without retrieval fees or performance impact. Which storage class should be used?

- ✅ S3 Intelligent-Tiering
- ◻ S3 Standard-IA
- ◻ S3 Glacier Flexible Retrieval
- ◻ S3 One Zone-IA

> Intelligent-Tiering automatically moves objects between frequent, infrequent and archive instant access tiers based on access, with a small monitoring fee and no retrieval charges.

**Q52.** A research institute publishes a 200 TB data set in S3 for partner organizations to download. The institute wants to pay only for storage, not for the partners' requests and data transfer. What should the architect configure?

- ✅ Enable Requester Pays on the bucket so authenticated requesters are billed for requests and data transfer
- ◻ Serve the data set through Amazon CloudFront with a cache policy
- ◻ Enable S3 Transfer Acceleration on the bucket
- ◻ Generate presigned URLs for each partner

> With Requester Pays, the requester's AWS account pays the request and transfer charges, while the bucket owner pays only for storage; requesters must authenticate and include the request-payer header.

**Q53.** An application needs an EBS volume of 500 GB that can sustain 6,000 IOPS. Which volume type delivers this at the lowest cost?

- ✅ gp3 with 6,000 IOPS provisioned
- ◻ gp2 sized at 500 GB
- ◻ io1 with 6,000 IOPS provisioned
- ◻ st1 sized at 2 TB

> gp3 includes 3,000 IOPS at its base price and lets you add IOPS up to 16,000 independently of volume size, which is far cheaper than Provisioned IOPS volumes.

**Q54.** A company has steady, predictable compute usage running 24 hours a day and is willing to commit for three years. It expects to move some workloads from EC2 to Fargate and to change instance families and Regions over that period. Which purchasing option gives the greatest savings while keeping that flexibility?

- ✅ A Compute Savings Plan
- ◻ Standard Reserved Instances for the current instance types
- ◻ An EC2 Instance Savings Plan
- ◻ Spot Instances with a capacity-optimized allocation strategy

> Compute Savings Plans apply to any EC2 instance family, size, OS, tenancy or Region, as well as Fargate and Lambda usage, for a commitment to a dollar amount per hour.

**Q55.** A VPC has private subnets in three Availability Zones but only one NAT gateway, in Availability Zone A. The monthly bill shows large cross-AZ data transfer charges from the NAT gateway, and instances in the other zones lose internet access when Zone A has problems. What should the architect do?

- ✅ Deploy a NAT gateway in each Availability Zone and give each zone's private subnet a route table that points to its local NAT gateway
- ◻ Replace the NAT gateway with a NAT instance on a larger EC2 instance type
- ◻ Move all private subnets into Availability Zone A
- ◻ Add an internet gateway route to the private subnets

> A NAT gateway per zone with zone-local routing removes the cross-AZ transfer charge and makes each zone's outbound path independent of the others.

**Q56.** A company transfers about 20 TB per day from its data center to AWS and expects this to continue for at least three years. Transfers must be consistent and the company wants the lowest data transfer cost. Which connectivity option should the architect recommend?

- ✅ AWS Direct Connect with a dedicated connection
- ◻ AWS Site-to-Site VPN over the internet
- ◻ AWS Snowball Edge devices shipped daily
- ◻ S3 Transfer Acceleration over the public internet

> Direct Connect provides a private, consistent-bandwidth link and its data transfer out rates are significantly lower than internet rates, which pays off for sustained high volumes.

**Q57.** A company with 30 AWS accounts in AWS Organizations wants to see monthly spend broken down by team across all accounts and to be notified when a team's spend is forecast to exceed 80 percent of its monthly limit. Which combination should the architect recommend?

- ✅ Activate cost allocation tags for a Team tag, analyze spend by tag in AWS Cost Explorer, and create AWS Budgets with forecast-based alerts
- ◻ Enable the AWS Cost and Usage Report and read the files manually each month
- ◻ Use AWS Trusted Advisor cost optimization checks in each account
- ◻ Create a CloudWatch billing alarm on the EstimatedCharges metric in each account

> Cost allocation tags let consolidated billing group costs by team across accounts, Cost Explorer visualizes them, and Budgets can alert on actual or forecasted spend against a threshold.

**Q58.** A company must migrate a 2 TB on-premises Oracle database to Amazon Aurora PostgreSQL with minimal downtime, and the schema must be converted to the new engine. Which combination of services should the architect use?

- ✅ AWS Schema Conversion Tool to convert the schema, then AWS Database Migration Service with ongoing replication (change data capture) for the data
- ◻ AWS DataSync to copy the database files to Aurora
- ◻ AWS Snowball Edge to ship the database and import it into Aurora
- ◻ Native Oracle Data Pump export imported into Aurora PostgreSQL

> A heterogeneous migration needs SCT to translate schema and code, while DMS does the full load and then applies ongoing changes so the cutover downtime is minutes.

**Q59.** A company must move 500 TB of archived video from a facility with a 100 Mbps internet connection to Amazon S3 within three weeks. Which option is the most cost-effective and practical?

- ✅ Order several AWS Snowball Edge Storage Optimized devices, load them on site, and ship them to AWS
- ◻ Use AWS DataSync over the existing internet connection
- ◻ Order an AWS Direct Connect 10 Gbps connection for the transfer
- ◻ Enable S3 Transfer Acceleration and upload with multipart uploads

> At 100 Mbps, 500 TB would take more than a year to upload; Snowball Edge devices move tens of terabytes each by courier in days, in parallel, at a flat per-job cost.

**Q60.** A startup is launching a new mobile game backed by DynamoDB. Traffic is impossible to predict: it may be almost nothing for days and then spike a thousandfold after a social media mention. Which capacity mode minimizes cost and operational effort?

- ✅ On-demand capacity mode
- ◻ Provisioned capacity with auto scaling set to a high maximum
- ◻ Provisioned capacity with reserved capacity purchased for three years
- ◻ Provisioned capacity with DAX to absorb the spikes

> On-demand charges per request with no capacity planning and instantly accommodates sudden spikes (up to double the previous peak), which fits an unknown, bursty workload.
