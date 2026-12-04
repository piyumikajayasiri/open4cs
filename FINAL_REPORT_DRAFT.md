# Open 4Cs Gemstone Evaluation and Price Suggestion System
## Final Project Report Draft

**Author:** [Student name and ID]  
**Course:** [Course code and title]  
**Institution:** [Institution name]  
**Supervisor:** [Supervisor name]  
**Submission date:** [Date]

> **Draft status:** This report is based on the current project repository and its dated technical evidence. Replace bracketed fields and attach the missing compulsory evidence listed in Appendix B before submission. The main report is organized to match the requested eight-page allocation; final pagination depends on the university template, font, and margins.

## 1. Project Solution and Main Use Case

Open 4Cs is a web-based system for recording gemstone observations, producing a transparent provisional score across Color, Clarity, Cut and Carat, and presenting market price information when eligible reference data is available. The current scoring rules cover natural Blue Sapphire, Padparadscha and Ruby. A registered user enters the specimen details through a guided assessment, reviews the calculated result and can save the evaluation, compare it with other saved stones, and generate a two-page PDF report. A CAGS administrator manages users, reference records and system settings, and can review audit events.

The composite score is calculated using the provisional project weights: **35% Color, 25% Clarity, 20% Cut and 20% Carat**. The system displays component results and relevant observations so a user can see how the result was formed. Price output is handled separately from quality scoring. Reference records are checked for classification, verification, transaction context and minimum data sufficiency. Where valid market evidence is insufficient, the application reports that a commercial price suggestion is unavailable instead of presenting unsupported figures as a verified valuation. Prices and scores are decision-support information; the generated report is not a laboratory certificate or legally binding appraisal.

The main actors are a visitor, a registered user and a CAGS administrator. A visitor can view public information and create an account. An authenticated user can manage their own evaluations and reports. An administrator has additional governance functions and access to administrative records.

```mermaid
flowchart LR
  Visitor[Visitor] --> Register[Create account and sign in]
  Visitor --> Info[View project information]
  User[Registered user] --> Assess[Create gemstone assessment]
  User --> Results[Review 4C scores and price status]
  User --> Compare[Compare saved evaluations]
  User --> Report[Generate or download PDF report]
  User --> History[View own evaluations and reports]
  Admin[CAGS administrator] --> Users[Manage user accounts]
  Admin --> References[Review market reference records]
  Admin --> Settings[Manage system settings and audit trail]
```

**Figure 1. Main use case diagram for Open 4Cs.** User and administrator actions require authentication; user records are access-controlled by ownership.

## 2. Technology Used

The project uses a single Next.js application to provide the browser interface and server-side application services. The frontend is built with React 19, Next.js App Router, TypeScript and Tailwind CSS. React components present the dashboard, seven-step gemstone assessment workflow, score breakdown, comparison view and administration screens. Client-side draft state supports progress through the wizard, while server requests validate and persist final submissions.

The backend runs on Node.js through Next.js API routes and server-side modules. TypeScript evaluation services calculate the 4C scores and handle pricing rules, currency conversion, report generation and application logic. MongoDB stores user accounts, gemstone specimens, evaluations, market reference records, configuration and audit events. Mongoose provides schema validation, indexes and access to the database. Authentication uses protected sessions and role-based access; passwords are stored as BCrypt hashes and administrator routes require the administrator role.

The PDF report generator uses `pdf-lib` and QR code libraries to produce two-page A4 assessment reports. Node.js native test-runner tooling is used through `tsx`; browser workflow evidence was produced using Puppeteer. Git and GitHub are used for source control. The repository also documents setup, deployment, API behavior, database models, security, test planning and demonstration scenarios.

| Area | Technology and purpose |
|---|---|
| Browser interface | Next.js 16, React 19, TypeScript 5, Tailwind CSS 4 |
| Server application | Node.js with Next.js API routes and server-side services |
| Data storage | MongoDB 7+ with Mongoose ODM |
| Identity and security | Session authentication, role-based access, BCrypt password hashing |
| Assessment reports | `pdf-lib`, QR code generation and verification libraries |
| Quality assurance | Node.js test runner, `tsx`, Puppeteer, TypeScript check and ESLint |
| Source control | Git and GitHub |

**Table 1. Project technology stack.** Versions reflect the repository documentation and package manifest checked for this report.

## 3. Design Documentation

The system separates the browser presentation, server/API handling, evaluation and pricing services, PDF generation and database access. The presentation layer gathers observations and shows results. API routes authenticate requests and enforce ownership and administrator permissions. Evaluation modules calculate the four component scores. The pricing service checks eligible reference data and returns an explicit unavailable status when its evidence rules are not met. The data layer stores the submitted specimen and its evaluation, including a point-in-time assessment snapshot.

### 3.1 Overall system architecture

```mermaid
flowchart TB
  Browser[Browser: React and Next.js UI] --> Pages[Presentation pages and components]
  Pages --> Routes[Next.js API routes and server actions]
  Routes --> Auth[Authentication and role checks]
  Routes --> Eval[4C evaluation service]
  Routes --> Price[Market and currency services]
  Routes --> PDF[PDF and QR report service]
  Eval --> Data[MongoDB access through Mongoose]
  Price --> Data
  PDF --> Data
  Auth --> Data
```

**Figure 2. Overall system architecture.** API requests pass through authentication and authorization before protected operations are performed.

### 3.2 Class and entity relationships

```mermaid
classDiagram
  class User {
    +ObjectId id
    +String name
    +String email
    +String role
    +String status
  }
  class Gemstone {
    +ObjectId id
    +ObjectId userId
    +String variety
    +Number caratWeight
    +Object color
    +Object clarity
    +Object cut
  }
  class Evaluation {
    +ObjectId id
    +ObjectId userId
    +ObjectId gemstoneId
    +String ruleVersion
    +Object result
    +Object assessmentSnapshot
  }
  class ReferenceGemstone {
    +String referenceId
    +String variety
    +Number referencePrice
    +String dataClassification
    +String verificationStatus
  }
  class SystemSetting {
    +String key
    +String activeRuleset
    +String baseCurrency
  }
  class AuditLog {
    +String action
    +Object performedBy
    +String targetType
    +String summary
  }
  User "1" --> "0..*" Gemstone : owns
  User "1" --> "0..*" Evaluation : creates
  Gemstone "1" --> "0..*" Evaluation : assessed in
  User "1" --> "0..*" AuditLog : performs
  ReferenceGemstone ..> Evaluation : provides eligible comparison data
  SystemSetting ..> AuditLog : changes are recorded
```

**Figure 3. Main classes and relationships.** The application uses MongoDB documents; the diagram shows logical entities and references rather than relational database tables.

### 3.3 Assessment activity

```mermaid
flowchart TD
  Start([Start]) --> Login[Sign in]
  Login --> Select[Select supported variety and enter weight]
  Select --> Color[Record color observations]
  Color --> Clarity[Record clarity observations]
  Clarity --> Cut[Record cut and dimensions]
  Cut --> Additional[Enter treatment and origin information]
  Additional --> Review[Review all inputs and live score]
  Review --> Valid{Inputs valid?}
  Valid -- No --> Edit[Return to relevant step]
  Edit --> Review
  Valid -- Yes --> Save[Save specimen and evaluation]
  Save --> Price{Eligible market evidence?}
  Price -- Yes --> Suggest[Calculate and show price information]
  Price -- No --> Unavailable[Show price unavailable status]
  Suggest --> Result[View result and export report]
  Unavailable --> Result
```

**Figure 4. Assessment activity diagram.** Quality scoring remains available when the market-evidence check prevents price calculation.

### 3.4 Logical entity relationship diagram

```mermaid
erDiagram
  USER ||--o{ GEMSTONE : owns
  USER ||--o{ EVALUATION : creates
  GEMSTONE ||--o{ EVALUATION : assessed_in
  USER ||--o{ AUDIT_LOG : performs
  GEMSTONE_VARIETY ||--o{ REFERENCE_GEMSTONE : classifies
  SYSTEM_SETTING ||--o{ AUDIT_LOG : changes_recorded_as
  USER {
    ObjectId id PK
    string email UK
    string role
    string status
  }
  GEMSTONE {
    ObjectId id PK
    ObjectId userId FK
    string variety
    number caratWeight
  }
  EVALUATION {
    ObjectId id PK
    ObjectId userId FK
    ObjectId gemstoneId FK
    string ruleVersion
    object result
  }
  REFERENCE_GEMSTONE {
    string referenceId PK
    string dataClassification
    string verificationStatus
    number referencePrice
  }
```

**Figure 5. Logical ERD.** MongoDB stores nested observation and result objects within documents; `PK` and `FK` describe logical identifiers and references.

### 3.5 Representative test cases

| ID | Test case | Expected result |
|---|---|---|
| TC-01 | Submit a valid Blue Sapphire assessment | Save the specimen and evaluation; show weighted 4C result |
| TC-02 | Submit a supported Ruby or Padparadscha assessment | Apply variety-specific scoring rules and show the result |
| TC-03 | Submit an unsupported variety or synthetic stone | Reject the request and explain the supported scope |
| TC-04 | Request pricing with fewer than three eligible verified real sales | Keep the 4C result and show price as unavailable |
| TC-05 | A user requests another user's evaluation | Deny access to the protected evaluation and report |
| TC-06 | Generate a report for a saved evaluation | Produce a two-page A4 PDF with the disclaimer and verification QR code |
| TC-07 | An ordinary user opens an administrator route | Deny access; administrator role is required |

**Table 2. Representative system test cases.** Detailed test procedures and results are summarized in Sections 5 and Appendix A; the project test plan remains the full QA reference.

## 4. Completed Project Prototype

The implemented prototype supports account access, a user dashboard, gemstone assessment, result review, evaluation history, comparisons, PDF reports and administrator functions. The assessment workflow guides the user through gemstone selection, color, clarity, cut and dimensions, additional information, and final review. A live score view updates as observations are entered. Final submission is saved to MongoDB with the rule version and an assessment snapshot.

The results view displays the overall score and the Color, Clarity, Cut and Carat contributions. Users can reopen saved results and compare selected evaluations. The report generator creates a two-page A4 document with recorded observations, score explanations, price evidence or its unavailable status, a disclaimer and a QR verification link. Administrative pages support account governance, reference record review, system settings and audit history. Access checks prevent ordinary users from opening administration functions or viewing another user's protected records.

![Open 4Cs user dashboard](screenshots/01-desktop-dashboard.png)

**Figure 6. User dashboard.**

![Open 4Cs evaluation wizard](screenshots/04-desktop-wizard-review.png)

**Figure 7. Evaluation wizard and observation entry.**

The browser evidence also demonstrates a mobile-sized assessment and result view. This supports the claim that the main journey was exercised at desktop and mobile viewport sizes. The displayed scores are produced by the project rules, which are provisional academic assumptions and should not be presented as a certified gemological grade.

![Open 4Cs saved evaluation result and score breakdown](screenshots/05-desktop-results-breakdown.png)

**Figure 8. Saved evaluation result and score breakdown.**

The prototype's market-price function depends on reference data quality and eligibility. The repository contains market-data import and pricing work, but the formal acceptance evidence dated 16 November 2026 tested an earlier commit. Any screenshots or live demonstration should therefore show the current repository state and clearly distinguish real verified transaction data from demonstration or retail records.

![Open 4Cs selected evaluation comparison](screenshots/10-compare-selected-evaluations.png)

**Figure 9. Selected evaluation comparison.**

## 5. Test Results

The latest formal acceptance report located in the repository records a test run on commit `1a87927`, dated 16 November 2026. It reports **44 of 44 automated unit and integration tests passed**, with no failures. The same report records a successful headless-browser journey, a clean TypeScript check, an ESLint run with zero errors and 41 warnings, and a successful Next.js build of 63 routes. The browser journey covered account login, the assessment wizard, persisted draft data, evaluation submission, result display, report download and QR extraction, and rejection of another user's access attempt.

| Verification activity | Recorded outcome | Evidence source |
|---|---:|---|
| Automated unit and integration tests | 44 passed, 0 failed | `FINAL_VERIFICATION_AND_ACCEPTANCE_REPORT.md` (tested commit `1a87927`) |
| Headless browser journey | Completed successfully | `FINAL_VERIFICATION_AND_ACCEPTANCE_REPORT.md`; screenshots in `screenshots/` |
| TypeScript check | 0 errors | `FINAL_VERIFICATION_AND_ACCEPTANCE_REPORT.md` |
| ESLint | 0 errors; 41 warnings | `FINAL_VERIFICATION_AND_ACCEPTANCE_REPORT.md` |
| Production build | 63 routes compiled | `FINAL_VERIFICATION_AND_ACCEPTANCE_REPORT.md` |
| PDF and QR verification | Two-page report and QR decoded in documented scenarios | `TEST_RESULTS.md` and sample reports |

The results indicate that the documented build and test snapshot met its stated checks, including mathematical rules, market-data guardrails, access control, PDF generation and database workflows. However, the tested commit is older than the repository's 28 November 2026 HEAD. The README badge and older QA files contain different test totals, so this report uses the dated acceptance report's 44-test result and does not claim that the current HEAD has been re-tested. A final test run on the submission commit should be recorded before submission.

## 6. Project Limitations and Conclusion

Open 4Cs is a functioning decision-support prototype, but it does not replace laboratory gemstone identification or professional appraisal. User-entered observations and ordinary photographs cannot independently confirm natural origin, geographic origin, treatment status or microscopic inclusion characteristics. Reliable confirmation may require specialist instruments and qualified gemmological examination. The scoring weights and adjustment rules are provisional project assumptions, not an official grading standard. Current automated evaluation is limited to Blue Sapphire, Padparadscha and Ruby. Price suggestions depend on the availability of sufficiently numerous, eligible, verified reference transactions; demo records and unsuitable market records must not be represented as verified wholesale sales. The system's market coverage and input records should be reviewed for representativeness and updated as new evidence becomes available.

The project delivers a complete web prototype for recording gemstone observations, explaining a weighted 4C score, managing evaluation records and producing a traceable PDF report. It also implements role-based administration, data access controls and explicit market-data guardrails. The documented tests support the readiness of the tested commit for demonstration, while the newer repository changes require a fresh final verification. Future work should prioritize review by qualified gemmologists, validation of scoring rules against expert-assessed specimens, additional variety coverage, stronger independently verified transaction data, and a complete retest of the submission version. The system should continue to label its outputs as provisional decision support.

## 7. Project Demonstration

The demonstration should take approximately five minutes and follow one complete user journey. Start at the login page, sign in with the prepared demonstration account, and open a new assessment. Enter a supported Blue Sapphire specimen and show the live score as color, clarity, cut and carat observations are added. Review and submit the assessment, then explain the component scores and how the weighted total is calculated. Point out the market-data status and show that a price is withheld when eligible evidence is insufficient. Open the saved evaluation, download its two-page PDF and scan or decode the QR code to show the verification link. Finish by briefly showing evaluation comparison or the administrator reference-review page, using an administrator account only for the administrator portion.

Use only prepared demonstration accounts and clearly identified sample data. Do not describe demonstration benchmarks as commercial completed sales. Keep the disclaimer visible and state that the score and price output are provisional. Demonstration evidence should include screenshots or a short recording of the completed journey and should match the final submission version.

# Appendix A. Updated Software Requirements Specification Summary

The repository contains implementation and requirements-traceability material, but a separately titled, updated SRS document was not found during preparation of this draft. Use the following summary to update the official SRS, then attach the complete revised SRS as Appendix A.

| ID | Requirement summary | Verification basis |
|---|---|---|
| SRS-F01 | The system shall allow registered users to create and manage their own gemstone assessments. | Browser journey and evaluation API |
| SRS-F02 | The system shall capture color, clarity, cut, carat, treatment and origin observations. | Wizard and evaluation models |
| SRS-F03 | The system shall calculate transparent component and composite 4C scores for supported varieties. | Scoring engine and unit tests |
| SRS-F04 | The system shall show whether market price information is available and why. | Pricing eligibility rules and result view |
| SRS-F05 | The system shall generate a two-page PDF report for a saved assessment. | PDF generation and QR verification |
| SRS-F06 | The system shall allow users to compare their saved assessments. | Compare view and browser evidence |
| SRS-F07 | The system shall restrict administration functions to authorized administrators. | RBAC and integration tests |
| SRS-F08 | The system shall record administrative changes in an audit trail. | AuditLog model and admin workflows |
| SRS-NF01 | The system shall protect account credentials and enforce record ownership. | Security implementation and access tests |
| SRS-NF02 | The system shall preserve an assessment snapshot with its rule version. | Evaluation schema and persistence workflow |
| SRS-NF03 | The system shall disclose the provisional and non-certified nature of its outputs. | UI and generated report disclaimer |

# Appendix B. Compulsory Evidence Checklist

Attach the original evidence for the following items. These records were not present in the inspected repository, so they are intentionally not fabricated in this draft.

1. **Monthly retrospective reports:** attach each monthly report approved for the project period, with date, completed work, issues, lessons and next actions.
2. **JIRA or Trello governance evidence:** attach dated screenshots or exports showing the project board, task assignments, progress and completed work.
3. **CMMI meeting minutes:** attach the actual minutes with meeting date, attendees, decisions, assigned actions and follow-up status.
4. **Updated SRS:** replace Appendix A's summary with the complete revised and approved SRS.

# Appendix C. Git Repository Evidence

The local project repository was inspected on 28 November 2026. Its recent history includes the following commits:

| Commit | Date | Repository message |
|---|---|---|
| `c31a7b5` | 2026-11-28 | Merge branch `main` |
| `558b06a` | 2026-11-28 | Add setup script and update quick-start documentation |
| `4a7dc3b` | 2026-11-28 | Resolve price-range property mismatch and enable retail asking-price display |
| `57327f2` | 2026-11-28 | Integrate 1,908 Indian retail market observations and dual-market pricing |

**Evidence to attach:** a screenshot of the GitHub repository page showing repository name and recent commits, plus a screenshot of the commit history or pull requests if required by the marking rubric. Confirm the repository URL and account ownership before submission.

# Appendix D. AI Usage Declaration

**Draft declaration — confirm that it matches the university's AI policy before signing:**

I used an AI writing assistant to help organize and draft sections of this report from the project documentation available in the repository. The assistant also helped structure the use case and design diagrams and summarize documented implementation and test evidence. I reviewed the draft against the source files and remain responsible for the accuracy, completeness and final wording of the submitted report. AI assistance was not used to claim project work or test results that were not present in the inspected evidence. Any additional AI use for implementation, diagrams or testing must be disclosed here in accordance with the institution's requirements.

**Student name:** [Name]  
**Signature:** [Signature]  
**Date:** [Date]

# Appendix E. Demonstration and Evidence Items to Capture

- Final-version login and dashboard screen.
- Completed assessment showing the observations and 4C result.
- Market-data status for a specimen with insufficient eligible records.
- Generated PDF showing its disclaimer and verification QR code.
- Administrator evidence, if the demonstration includes governance functions.
- Final-version test summary with commit hash, date, environment and pass/fail counts.
