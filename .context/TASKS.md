# Task Backlog

```yaml
id: TASK-001
status: done
purpose: Establish the portfolio evidence baseline and project governance.
batch_scope:
  - Inspect the existing site architecture and content.
  - Review updated_portfolio.json, the current DOCX resume, and the LinkedIn profile PDF.
  - Resolve material conflicts with the user.
  - Review public GitHub repositories and choose an evidence-rich shortlist.
  - Create AGENTS.md and the complete .context documentation set.
dependencies: []
references:
  - PRD: Data and Evidence Requirements; Security and Privacy Requirements
  - SPECS: Business Logic Rules; Documentation Requirements
  - ROADMAP: M1
verification:
  - All required context files exist.
  - User confirmations are reflected consistently.
  - Active implementation scope has no blocking open question.
```

```yaml
id: TASK-002
status: done
purpose: Deliver and publish the evidence-led responsive portfolio refresh.
batch_scope:
  - Add a centralized static content model using approved facts and public repository evidence.
  - Refactor the global layout, header, navigation, transition behavior, and CSS for scrolling and responsive use.
  - Refresh home, about, capabilities, work, credentials, and contact routes.
  - Remove placeholder copy, fake testimonials, generic social links, unsupported counters, and the simulated contact form from reachable navigation.
  - Add semantic structure, keyboard focus, active navigation, safe external links, and reduced-motion handling.
  - Add site-specific metadata and a validated social preview when available.
  - Run lint, production build and static export, and bounded source checks.
  - Reconcile .context records, commit the verified state, and push it to GitHub.
dependencies:
  - TASK-001
references:
  - PRD: Goals; Core Features; Acceptance Criteria
  - SPECS: Frontend Specifications; Testing Strategy; Deployment Instructions
  - ROADMAP: M2; M3
verification:
  - npm run lint
  - npm run build
  - No reachable placeholder or fake content remains.
  - No prohibited phone, street, private repository, or secret content is introduced.
  - Selected project URLs match public GitHub repositories.
  - Static export output is generated.
  - The verified commit is pushed to the intended remote branch.
```

```yaml
id: TASK-003
status: todo
purpose: Remaining optional enhancements. The dependency migration moved to TASK-004.
batch_scope:
  - Add stable live demos.
  - Decide on privacy-conscious analytics.
  - Remove the historical duplicate New folder tree after approval.
dependencies:
  - TASK-002
references:
  - PRD: Future Enhancements
  - SPECS: Compatibility and Migration
  - ROADMAP: M4
verification:
  - To be defined when selected.
```

```yaml
id: TASK-004
status: done
purpose: Add recent public projects as case studies, redesign the pages, and update the framework.
batch_scope:
  - One statically generated case study per project at /work/<slug>, from data/projects.js.
  - Rewrite FoodVisionAI for its 2026 Android app and add Bioinformatics Semantic Search.
  - State team roles, and correct project claims against the repositories.
  - Correct facts that were out of date after the MSc and the Beiersdorf role ended.
  - Labelled navigation on phones and desktops, and a new home page drawing.
  - Upgrade to Next.js 16 and React 19, and remove unused packages and template images.
  - A real screenshot with a caption and a longer description for every public project.
dependencies:
  - TASK-002
verification:
  - npm run lint, npm run build, npm audit
  - Build with the GitHub Pages prefix, crawl every link, and check for overflow and accessibility problems
```

```yaml
id: TASK-005
status: done
purpose: Add Health tracker, AI Governance Scoring and Daybook, whose source is private.
batch_scope:
  - Case studies with screenshots of made-up data only. The owner approved showing them on 2026-12-25.
  - No repository link, and no private source or internal detail.
dependencies:
  - TASK-004
verification:
  - npm run lint, npm run build
  - Build with the GitHub Pages prefix, crawl every link, and check for overflow and accessibility problems
```

```yaml
id: TASK-006
status: done
purpose: Add provenbugs with its results page, and show Daybook on the home page.
batch_scope:
  - Case study for the open source benchmark, with numbers taken from results/REPORT.md in its repository.
  - The generated results page at /provenbugs/index.html, and a `demo` button on the case study.
  - Daybook becomes a featured project. Its page is unchanged, and its source stays private.
dependencies:
  - TASK-005
verification:
  - npm run lint, npm run build
  - Build with the GitHub Pages prefix, crawl every link, and check for overflow and accessibility problems
  - Compare every number with results/REPORT.md
```
