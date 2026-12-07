## Using the data

The questions below show how to answer common questions with the site or the downloaded files, along with the caution each answer carries.

### How many institutions have a formal policy naming AI?

On the Institutions tab, the fifth count reports institutions with at least one verified document of type 3, Formal policy or regulation. In the CSV files, filter the inventory to Status = Verified and Document type = 3 Formal policy or regulation, then count distinct UNITIDs.

Caution: some institutions are governed only by a system-office policy (a state system regulation with no campus instrument). The institution log names these cases, and published figures report them separately from campus policies.

### How do R1 institutions compare with master's institutions?

Filter by stratum on the Institutions tab, or group the inventory by the Stratum field.

Caution: R1 institutions are a census, while the other strata are random draws. Figures for the drawn strata describe the sample and carry sampling error. Compare proportions, never raw counts, since strata differ in size.

### Which documents did a provost issue?

Choose Provost or Academic Affairs in the issuing-office filter. The census reads the issuing office from the document itself, never from the domain hosting it, so a teaching center page on a provost's website is recorded under the teaching center.

### Which documents did a school, college, or department issue?

On the Institutions tab, choose a unit level or a discipline from the two filters beside the issuing-office filter. The discipline list gives each family with its series indented beneath it. In the downloaded inventory, filter on Unit level (System, Institution-wide, School or college, Department or program, Writing center, Unclear) and, for a discipline, on the CIP family (two-digit, such as 14 Engineering or 52 Business) or the CIP series (four-digit, such as 22.01 Law, 51.38 Registered Nursing, or 23.13 Rhetoric and Composition/Writing Studies), following the 2020 Classification of Instructional Programs. Writing centers carry their own unit level and the writing studies code. A college spanning several families, such as a college of arts and sciences, carries a unit level and no code. In version 0.11, 275 rows come from a school, college, department, program, or writing center, and 221 of them carry a code, at 109 institutions. Health professions lead (54 rows at 40 institutions), followed by English and writing studies (31 at 28, 28 of them in writing programs and writing centers), business (23 at 19), engineering (21 at 14), and law (17 at 15).

Caution: the census searches each institution from its central offices outward, so a unit document enters the record only where the search reached it. The field shows where disciplinary rules surfaced and supports no comparison of rates between disciplines. For that, use the supplementary layers, which search every unit of a named kind at 31 institutions.

### Where do an institution's own documents disagree?

Open the Contradictions tab, or filter the inventory to rows where Contradiction with another document is not N. Each entry names the other document.

Caution: a contradiction is recorded on the document stating it, so one conflict between two documents appears once or twice depending on how each document reads. From the doctoral stratum forward, a contradiction means two texts stating opposed rules for the same people and tools. Differences of emphasis, delegation, or scope appear in Notes as a tension and are not counted (codebook, section 7).

### Has an institution's AI language changed over time?

Use Date issued, Date last revised, and Wave. Wave 1 covers documents issued spring to fall 2023, and Wave 2 covers documents issued or revised from 2024 onward.

Caution: many documents carry no date. The Date basis field states whether a date is stated, read from a file path or page metadata, inferred, or absent, and undated documents are coded Undetermined.

### How do I cite a single document rather than the dataset?

Cite the institution's document directly, using its title, issuing office, and URL from the inventory, and cite the census version through its DOI as the source of the record.

Caution: the quoted passage in Key Framing Language is a short excerpt. A quotation marked Fetch (verify) in Quote source has not yet been checked against the original and should be confirmed before it is quoted elsewhere.

### What does a missing institution mean?

Every drawn institution appears in the institution log, including those with no qualifying document. An institution with the result "No AI governance document located" was searched under the full protocol, and its log entry lists the documents checked. Absence in the census is a recorded result of a search.

### Is there a department-level layer?

Two supplementary files record searches of named academic units at the same 31 institutions, land-grant institutions first and then NC State's official peer institutions, all of them in the census at campus level. Both download from the Cite and download tab, and section 8 of the codebook describes them together, so a reader who finds one finds both.

Natural resources layer (searched 4 November 2026): forestry, environmental science, conservation biology, and natural resources units. It holds 15 document rows from 12 institutions (10 verified, 2 flagged, 3 not reachable) and a search record for each of the 31 institutions. Most of the documents come from Cooperative Extension and agricultural research services. Unit-level rules appear in graduate handbooks at Colorado State University, New Mexico State University, the University of Minnesota, and Rutgers University.

Department layer (searched 19 to 23 November 2026): English, Science and Technology Studies, and Psychology. It holds 64 document rows and 93 search records, one per institution and unit. English units at 17 institutions published 31 documents, among them first-year writing program policies, writing center statements, graduate handbook clauses, and model syllabus language, with two documents located behind a sign-in or announced without a public text. Psychology units at 15 institutions published 31 documents, nearly all of them graduate handbook clauses on comprehensive exams, theses, and clinical training, with the remaining institutions' handbooks read and silent. Science and Technology Studies, searched as the department where one exists and otherwise as the program carrying the field inside another department, produced 2 documents, both issued by a host unit, with 8 institutions' handbooks read and silent and 21 with no unit-level document located. Where a unit page names AI and refers to campus or society guidance without a provision of its own, the row is recorded with Boundary case "Yes: referral" and the referral named in Policy stance.

Both supplementary inventories use the fields of the main inventory, and both logs use the fields of the institution log, with the Batch field naming the unit searched. The department layer also supplies the baseline for the CWSP unit reports on AI governance in English, Science and Technology Studies, and Psychology prepared for the CHASS Curriculum Accelerator at NC State.

Caution: both layers follow a narrower search than the census protocol, limited to the named units, and their rows are excluded from every count on this site. Campus-level documents found during either search that the census already holds were not recorded a second time. Silence is logged only for pages and handbooks read, each named in the search record with its date.

