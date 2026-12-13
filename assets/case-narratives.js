window.PORTFOLIO_CASE_NARRATIVES = {
  "earnings-quality-autopsy": [
    {
      title: "From earnings call to evidence trail",
      paragraphs: [
        "I built this around the work that happens after a company makes a polished earnings claim. The system ingests SEC filings and companyfacts, normalizes quarterly statements and trailing-twelve-month measures, and keeps the source and derivation path attached to each metric.",
        "That gives the analyst a way to move from a management statement to the revenue, margin, cash conversion, working-capital, segment, or non-GAAP evidence that should support it. The point is to make the work reviewable instead of leaving the reasoning inside a spreadsheet or a summary paragraph."
      ]
    },
    {
      title: "A claim-by-claim research workflow",
      paragraphs: [
        "The research engine runs nine forensic modules across cash conversion, working capital, revenue quality, margins, non-GAAP adjustments, segments, KPI continuity, language drift, and management claims. Each claim becomes a structured object with the exact quote, required checks, supporting evidence, tension points, unresolved items, confidence, and follow-up question.",
        "I built the review experience in Next.js and TypeScript so a user can work through dossiers, evidence maps, segment analysis, source review, and production runs in one place. The same run produces JSON, Markdown, HTML, CSV, and Excel outputs for a portfolio-manager handoff."
      ]
    },
    {
      title: "Built to be inspected",
      paragraphs: [
        "The project has 14 FastAPI routes and 187 backend tests covering completion, source links, artifacts, cache behavior, production checks, and PM review. The AAPL run creates a normalized financial model, evidence ledger, dossier, research note, and linked workpaper package from a single traceable workflow.",
        "That structure matters because it keeps the research useful after the first read. A reviewer can follow the path from a narrative claim back to the filing evidence, the calculation, and the questions that still need an answer."
      ]
    }
  ],
  falsifyr: [
    {
      title: "Testing the result after it looks significant",
      paragraphs: [
        "falsifyr starts where many analysis workflows end. Once a model produces a notable coefficient, the package asks how stable that result is under reasonable changes to the data, specification, uncertainty estimate, and sampling setup.",
        "I designed the package around a practical question: what is the smallest attack that changes the claim? That turns a long diagnostic checklist into a ranked, reproducible investigation."
      ]
    },
    {
      title: "Bounded searches and replayable evidence",
      paragraphs: [
        "The 1.1.0 update extends coefficient claims to fixed-reference estimands and contrasts, adds fixest support, and preserves study structure through group and time resampling. Protected observations, complete-unit deletion, and explicit refit budgets keep the perturbations within the declared design.",
        "Results include search coverage, a family-based heuristic score, ranked attacks, and cached plots with uncertainty intervals. Checkpoints resume interrupted searches, while local bundles and source fingerprints let a reviewer replay a result."
      ]
    },
    {
      title: "Package-level engineering",
      paragraphs: [
        "I built the R package, S3 methods, plotting layer, reporting layer, RStudio addin, vignettes, and test suite as one release workflow. The addin finds supported model objects in an active RStudio session and launches the same controlled analysis without forcing a separate environment.",
        "Version 1.0.0 is published on CRAN. The 1.1.0 source update passes full-manual CRAN-style checks across six Windows, Linux, and macOS configurations, with 379 installed-package assertions and 40 separately verified optional-method assertions."
      ]
    }
  ],
  "radiology-value-pipeline": [
    {
      title: "A workflow around evidence",
      paragraphs: [
        "I designed Radiology Value Pipeline around the work that follows an imaging prediction. A study enters through a normalized ingestion contract, moves through an ordered pipeline, and leaves behind structured findings, urgency suggestions, report drafts, feedback events, final reports, discrepancy records, and audit history.",
        "FastAPI handles the product APIs, PostgreSQL holds the operational state and lineage, and a database-backed worker claims jobs with row locking. The modular-monolith design keeps the system runnable and understandable while preserving clean boundaries for ingestion, pipeline services, reporting, feedback, governance, and dashboard marts."
      ]
    },
    {
      title: "MRI evidence boundary",
      paragraphs: [
        "The MRI evaluation includes 20 real public CUDA volumes from the public MSD Task01 BrainTumour dataset. Those runs cover prediction conversion, scoring, review overlays, and candidate cards. The 120,000 deterministic robustness, acceptance, conversion, and contract evaluations are separate engineering checks across synthetic failure modes and workflow gates; together the tracked engineering total is 123,020 case-evaluations.",
        "The public MRI cohort ran with a 240 x 240 x 160 ROI. It completed with mean whole-tumor Dice of 0.9202, mean region macro Dice of 0.8411, mean whole-tumor HD95 of 7.3455 mm, and mean whole-tumor 2 mm surface Dice of 0.2970. The 2D held-out benchmark macro AUC was 0.9828. Every candidate card remains reject_for_more_evidence."
      ]
    },
    {
      title: "The product surface",
      paragraphs: [
        "The browser workspace gives a reviewer the study context, image preview, candidate findings, model posture, evidence references, draft report, feedback controls, discrepancy events, agent ledger, and audit trail in one review surface. Structured findings come before the human-readable report text, which keeps the information usable downstream.",
        "I also built SQL-first marts and Power BI outputs for operations, clinical quality, governance, model inventory, and agent lineage. The portfolio run processed 76 studies, stored 129 candidate findings, recorded 304 workflow-agent runs, and produced 858 dashboard fact rows."
      ]
    }
  ],
  ravel: [
    {
      title: "Built inside the analyst's workspace",
      paragraphs: [
        "Ravel lives in the place where statistical work already happens. It collects selected code, active editor content, loaded objects, console output, plots, project files, package metadata, and git state through explicit RStudio-aware helpers.",
        "That context supports code explanation, debugging, model interpretation, modeling comparisons, and Quarto drafting without making the analyst reconstruct their project in a separate chat window."
      ]
    },
    {
      title: "Actions stay reviewable",
      paragraphs: [
        "I built preview-first code and file actions so an analyst can inspect a proposed change before it is applied. Ravel records approval history and blocks writes outside the detected project root unless the user explicitly allows them.",
        "The 0.2.0 update adds data health and join checks, computed lm/glm diagnostics, fresh-session examples, and Quarto references to recorded results. Patches support undo, context starts with schema-only summaries, and chat runs in a cancellable background worker."
      ]
    },
    {
      title: "A real CRAN release workflow",
      paragraphs: [
        "Ravel is published on CRAN and installs through install.packages('ravel'). The 0.2.0 source update is available from GitHub; the CRAN package page shows the latest accepted release. I maintain the package, reference site, examples, and release checks together.",
        "All ten check configurations passed with zero errors, warnings, or notes: Linux release, development, previous, and minimum R; current and previous R on Intel and Apple silicon Macs; and Windows release and development R. The exact source tarball also passed the official Apple M1 builder. Live Copilot and Codex chat passed; other provider coverage uses fixtures, with OpenAI API verification limited by account quota."
      ]
    }
  ],
  wayline: [
    {
      title: "Planning the trip, not just the route",
      paragraphs: [
        "Wayline turns a long drive into a plan someone can actually use. The planner takes origin, destination, number of days, fuel cadence, route preference, and travel assumptions, then combines Google Routes and Places data into a day-by-day itinerary.",
        "A completed run includes fuel stops, overnight cities, hotel options, map handoff, export files, and the reasoning behind the plan. The reference Las Vegas-to-Greensboro route covered 2,256 miles in 32 hours and 47 minutes across three driving days, with nine fuel stops and two overnight cities."
      ]
    },
    {
      title: "Explainable trip scoring",
      paragraphs: [
        "I scored candidate stops using route position, detour cost, daily distance, hotel availability, and preference fit. The planner surfaces the tradeoffs so a traveler can see why a city or hotel was chosen instead of getting an unexplained recommendation.",
        "The same trip state feeds a transparent quality score and a lightweight predictive-fit layer. The reference itinerary produced a 67 out of 100 quality score and an 86 percent predicted fit, alongside PDF, text, JSON, share-link, and Google Maps outputs."
      ]
    },
    {
      title: "Designed as an operating product",
      paragraphs: [
        "Paid map APIs and product measurement shaped the backend. I kept route logic server-side and added email-gated sessions, CSRF checks, rate limits, Redis locks, quotas, and server-side keys around the planning flow.",
        "The product tracks planner views, gate submissions, planning runs, quota blocks, result views, exports, and shares. That event layer gives future iterations a clean base for funnel analysis and trip-quality evaluation."
      ]
    }
  ],
  owl: [
    {
      title: "A living model of the work around you",
      paragraphs: [
        "OWL is built around a local SQLite world model of entities, relationships, events, patterns, situations, discoveries, and user feedback. Gmail, Calendar, GitHub, Slack, Shopify, local files, and mock data flow through one plugin contract, which keeps the core independent from any single source.",
        "I implemented two-tier entity extraction, fuzzy resolution, relationship traversal, and a graph that can surface paths, clusters, bridges, and hubs across the information a person already has."
      ]
    },
    {
      title: "Finding the signal",
      paragraphs: [
        "The daemon runs quick, deep, and daily scans across connected sources. It correlates events, detects anomalies, filters low-value findings, chains discoveries together, and learns from reactions to avoid sending noise back to the user.",
        "Each discovery carries type, urgency, confidence, and source context. That gives the user a path from a surfaced pattern back to the underlying events and entities that produced it."
      ]
    },
    {
      title: "Built to live on a machine",
      paragraphs: [
        "I delivered OWL through a CLI, Electron desktop app, D3 dashboard, Docker setup, MCP server, and eight delivery channels including Slack, Discord, Telegram, email, webhooks, RSS, and WhatsApp. The desktop experience includes a tray feed, native notifications, a global hotkey, reconnect behavior, and persisted window state.",
        "The codebase contains more than 8,000 lines of production code and 98 passing tests. It supports 10 entity types, four discovery types, 11 MCP tools, and five deployment modes."
      ]
    }
  ],
  "mercury-market-sim": [
    {
      title: "The exchange engine",
      paragraphs: [
        "MERCURY starts with a continuous double auction rather than a prewritten price path. The exchange handles price-time priority, partial fills, cancels, replaces, iceberg orders, pegged orders, and maker-taker accounting, so prices, depth, and spreads emerge from the interaction inside the book.",
        "I added market-making, momentum, arbitrage, execution, panic, stop-loss, spoofing, and venue-arbitrage agents to give the market different sources of liquidity, pressure, and feedback."
      ]
    },
    {
      title: "Stress behavior as a measurable output",
      paragraphs: [
        "The scenario library covers flash-crash formation, liquidity withdrawal, cross-asset spillovers, fragmented venues, fee economics, and circuit-breaker controls. Each experiment records market-quality and strategy outcomes rather than relying on a single price chart.",
        "In the circuit-breaker comparison, measured fragility fell from 54.7493 to 21.0714 and crash detections fell from 45 to 9. Cross-asset and venue experiments also produced dislocation, routing, and P&L measures that can be compared across runs."
      ]
    },
    {
      title: "Research workflow around the simulator",
      paragraphs: [
        "I built benchmark, sweep, plotting, and reporting tooling around the exchange so one scenario can become a repeatable research family. Parameters, objectives, rankings, and visual outputs are kept outside notebook state and published through the same workflow.",
        "The platform includes 18 benchmark scenarios and 67 passing tests across matching mechanics, metrics, reporting, and visualizations. The report bundle lets a reader inspect the conditions, figures, and results without rebuilding the environment from scratch."
      ]
    }
  ],
  "roblox-brand-worlds": [
    {
      title: "A decade of world and game design",
      paragraphs: [
        "Before analytics became the center of my portfolio, I spent ten years designing Roblox worlds for live games, expansions, and branded events. The work covered world layout, level flow, player routes, progression spaces, terrain, city planning, interiors, vehicles, and the systems that make a world feel alive.",
        "I worked across roleplay, music, film, toy, beauty, nonprofit, horror, and consumer-brand experiences. The projects included work connected to Warner Music, Sony Entertainment, DC's Black Adam, Bakugan, L'Oreal, and other large campaigns."
      ]
    },
    {
      title: "Designing worlds people return to",
      paragraphs: [
        "World design had to do more than look good. Routes, landmarks, sightlines, and reveal moments carried players from the first spawn through social spaces, event moments, and brand areas without a manual explaining where to go.",
        "I designed around player pacing, progression, social behavior, repeatable gameplay loops, screenshots, and live-event moments, then balanced it all against lower-end device performance, large crowds, client review, and launch deadlines."
      ]
    },
    {
      title: "Selected production work",
      paragraphs: [
        "For Black Adam, I led the Justice Hall area and the surrounding player experience. For Bakugan Battle League, I designed building systems and supported a full lobby redesign. For the Ava Max launch party, I helped shape the map and built the major Heaven and Hell environments and event spaces.",
        "I also produced more than 30 vehicles for Anomic, built stylized expansion worlds for Spirit Guides, and helped develop Dreamworld RP from the ground up. The shipped experiences I contributed to have generated 7.5B+ plays, and Roblox CEO David Baszucki personally commended my work during the early interactive-concert era."
      ]
    }
  ],
  fulfillment: [
    {
      title: "The operating model",
      paragraphs: [
        "I modeled an eight-hour fulfillment shift in SimPy with Poisson order arrivals, exponential service times, and capacity-constrained Pick, Pack, Sort, and Outbound stations. Every order follows the same lifecycle through the facility, allowing queue buildup and SLA pressure to emerge from the operating rules.",
        "A fixed random seed makes baseline, surge, and staffing scenarios comparable. The engine tracks work in process at creation and completion, which makes runaway accumulation visible before the facility only shows a final SLA failure."
      ]
    },
    {
      title: "Minute-level observability",
      paragraphs: [
        "A dedicated observer samples the system every minute: WIP, completions, breaches, breach rate, queue length by station, and active workers. Those records feed the Power BI time series directly instead of relying on post-run estimates.",
        "The alert layer runs during the simulation and raises queue blowup, WIP runaway, and SLA-drift events. Station metrics combine busy time, utilization, queue behavior, and pressure into a view of which part of the flow is starting to constrain the rest of the system."
      ]
    },
    {
      title: "Turning risk into a staffing decision",
      paragraphs: [
        "I combined SLA performance, maximum WIP, and the highest station-pressure score into a transparent 0 to 100 system-risk measure. The model then evaluates staffing combinations through a bounded grid search and ranks feasible plans by headcount and risk.",
        "The final outputs include minute, station, event, scenario, and optimization-level CSVs plus a four-page Power BI layer. A reader can trace a staffing recommendation back to the simulated pressure, queue, risk, and SLA behavior that produced it."
      ]
    }
  ],
  "insurance-fraud": [
    {
      title: "A reusable modeling pipeline",
      paragraphs: [
        "The project starts with 1,000 insurance claims and 39 policy, claim, demographic, and vehicle features. I mapped the fraud target, split numeric and categorical inputs, applied median and most-frequent imputation, and used a scikit-learn ColumnTransformer so every model used the same preprocessing path.",
        "Each candidate model lives inside a pipeline with its preprocessing, training, evaluation, and serialization steps. That made the comparison repeatable and left behind saved models and scoring scripts instead of a one-time notebook result."
      ]
    },
    {
      title: "Comparing the real tradeoff",
      paragraphs: [
        "I compared logistic regression, random forest, and XGBoost on ROC-AUC, fraud precision, fraud recall, accuracy, confusion matrices, and ROC curves. The baseline logistic model reached 0.61 AUC and detected no fraud at the default threshold.",
        "Random Forest reached 0.86 AUC and XGBoost reached 0.83. XGBoost produced the more useful screening balance in this run, with 0.62 fraud precision, 0.51 fraud recall, and 0.81 accuracy."
      ]
    },
    {
      title: "Making the score inspectable",
      paragraphs: [
        "I added SHAP analysis to show how the XGBoost model was separating high- and low-risk claims. Major-damage and total-loss indicators carried strong positive influence, while policy, vehicle, and customer signals added context to the prediction.",
        "The result is an end-to-end fraud-screening workflow that pairs model performance with feature-level explanation, reusable model artifacts, and a clear path from raw claim fields to a risk score."
      ]
    }
  ],
  "lung-cancer": [
    {
      title: "A clinically grounded cohort",
      paragraphs: [
        "I worked with more than 114,000 lung and bronchus cancer cases from the SEER registry between 2004 and 2015. The analysis kept first primary cancers, cleaned survival months, and created two-year survival as the main outcome with five-year survival as a reference view.",
        "The project is personal to me because my father died from cancer. I wanted to use a large public dataset to understand which clinical factors stand out most clearly in the survival record and to build a reporting layer that makes those relationships easier to inspect."
      ]
    },
    {
      title: "From descriptive tests to a model",
      paragraphs: [
        "I used chi-square tests for stage, sex, and race; t-tests and ANOVA for tumor size; and a multivariable logistic regression across stage, tumor size, positive lymph nodes, sex, and race. Cleaned data and model outputs were exported from R for Power BI.",
        "Stage dominated the results. Localized disease had 8.13 times the modeled odds of two-year survival, regional disease had 3.20 times the odds, and tumor burden and positive lymph nodes moved survival in the opposite direction."
      ]
    },
    {
      title: "A dashboard for the pattern behind the outcome",
      paragraphs: [
        "The Power BI layer makes the cohort readable through stage, demographic, tumor, and time filters. It pairs survival rates with the regression drivers so the reader can move between raw group patterns and the adjusted model.",
        "Localized cases had a 65.6 percent two-year survival rate compared with 12.0 percent for distant disease. That gap, more than any single dashboard visual, is the central finding of the work."
      ]
    }
  ],
  readmission: [
    {
      title: "A data layer before the dashboard",
      paragraphs: [
        "I started with roughly 100,000 encounters from the Diabetes 130-US Hospitals dataset and built a normalized MySQL foundation around patients, encounters, diagnoses, medications, reference codes, and raw staging data. The raw CSV was mapped through a repeatable ETL flow into reusable entities and an analysis-ready view.",
        "That separation meant the cleaning logic lived in the data layer instead of being buried inside Power BI transformations. R and the dashboard could both use the same definitions for demographics, utilization, clinical complexity, and 30-day readmission."
      ]
    },
    {
      title: "Risk, utilization, and equity in one analysis",
      paragraphs: [
        "In R, I defined the binary under-30-day readmission outcome and modeled it against encounter characteristics. The cohort's overall readmission rate was near 11 percent, with higher observed risk among encounters with more diagnoses, more medications, and longer stays.",
        "I also kept subgroup comparisons visible in the report. The observed gap between the lowest and highest racial subgroups was about 2.7 percentage points, giving the analysis a way to connect operational risk patterns with equity monitoring."
      ]
    },
    {
      title: "A consistent reporting surface",
      paragraphs: [
        "The final Power BI report has overview, equity, and clinical-driver pages. Each page uses the same analysis view and measures, so the story stays connected as a reviewer moves from a hospital-level KPI to a subgroup pattern or a clinical-complexity signal.",
        "The deliverables include the SQL pipeline, R report, Power BI package, and dashboard exports. Together they show the full path from raw encounter data through normalized storage, analysis, and decision-ready reporting."
      ]
    }
  ],
  "hospital-prices": [
    {
      title: "Comparing like with like",
      paragraphs: [
        "I used 2023 CMS inpatient pricing data to focus the analysis on comparable services rather than mixing unrelated procedures. The report centers on a high-volume DRG and uses Medicare payment as a common benchmark for comparing submitted hospital charges across hospitals, states, and regions.",
        "The workflow calculates percentile spread, charge-to-payment ratios, state medians, regional medians, and market context so a reader can separate a general price level from an unusually wide benchmark gap."
      ]
    },
    {
      title: "What the price spread showed",
      paragraphs: [
        "For the focal service, submitted charges ranged from about $30,936 at the 10th percentile to $133,639 at the 90th percentile. State medians ranged from about $24,611 in Maryland to $148,155 in Nevada.",
        "The strongest payment disconnect appeared in the West, where median submitted charges were about 5.1 times median Medicare payment for the same DRG. Metropolitan hospitals also tended to post materially higher charges than small-town and rural hospitals."
      ]
    },
    {
      title: "A benchmarking report for the next conversation",
      paragraphs: [
        "I packaged the work as a self-contained HTML report with service-level dispersion, regional comparisons, state views, and charge-versus-payment charts. The sequence starts with the comparable service, then moves into geography and the gap between list prices and the payment benchmark.",
        "The result gives a hospital or market analyst a sharper question to investigate: where does the organization's pricing posture sit against true peers, and what part of the gap comes from market structure rather than the service itself?"
      ]
    }
  ],
  "dying-on-the-margin": [
    {
      title: "Treating utilization as a systems signal",
      paragraphs: [
        "I built a hospital-level analysis around capacity utilization, bed size, teaching status, rural context, and risk-adjusted heart-failure mortality. The goal was to see what occupancy reveals once it is placed beside the hospital characteristics that shape how capacity is used.",
        "The workflow starts with a simple linear relationship, then adds controls, a quadratic occupancy term, rural interaction, and diagnostic checks. That sequence makes the change in the story visible as the model becomes more realistic."
      ]
    },
    {
      title: "The result was more interesting than the expected story",
      paragraphs: [
        "The simple model estimated a negative occupancy slope of about -2.8731 with p below 0.001. The stronger quadratic specification kept the negative direction and found meaningful curvature, with a centered linear term near -1.749 and a quadratic term near -4.4503.",
        "Rural hospitals remained at a higher modeled mortality level than similar urban hospitals. The interaction analysis separated that baseline difference from the shape of the occupancy relationship itself."
      ]
    },
    {
      title: "Making the finding useful",
      paragraphs: [
        "The report includes relationship plots, rural-versus-urban prediction curves, residual and influence diagnostics, and a full self-contained analysis. It turns the headline result into an operating question about capacity, service mix, referral patterns, staffing, and hospital capability.",
        "That is the part I cared about most: showing how an apparently simple throughput measure can carry a deeper systems story once the model and context are built around it."
      ]
    }
  ]
};

// The selected-work pages use these narrative blocks in addition to the
// structured build and evidence sections in case-studies.js.
Object.assign(window.PORTFOLIO_CASE_NARRATIVES, {
  falsifyr: [
    {
      title: "Ask what breaks the result",
      paragraphs: [
        "falsifyr starts after a result looks significant. Instead of treating one coefficient or p-value as the end of the analysis, it asks how stable the claim is when the data, specification, uncertainty estimate, and sample are stressed in reasonable ways.",
        "I built the package around a practical question: what is the smallest change that makes this claim fragile? That turns a pile of disconnected diagnostics into a ranked, reproducible investigation an analyst can actually review."
      ]
    },
    {
      title: "Keep the study design inside the search",
      paragraphs: [
        "The 1.1.0 update adds protected observations and terms, complete-unit deletion, group and time resampling, and explicit fit budgets. Coefficient contrasts, fixed-reference estimands, and fixest models share the same claim-testing workflow.",
        "Optional methods cover clustered inference, small-sample CR2 tests, wild cluster bootstrap, benchmarked confounding, and pooled MNAR sensitivity. A minimum is certified only within an exhaustively searched finite space; unavailable methods and incomplete searches stay visible."
      ]
    },
    {
      title: "Built as a real R package",
      paragraphs: [
        "I built the R package, S3 methods, reporting layer, plots, RStudio addin, vignettes, and test suite as one release workflow. The addin finds supported model objects in the active RStudio session and launches the same controlled analysis without forcing a separate environment.",
        "Version 1.0.0 is published on CRAN. The 1.1.0 source update passes full-manual R CMD check --as-cran with zero errors, warnings, or notes across six R/OS configurations. Its installed-package suite passes 379 assertions, with another 40 optional-method assertions verified separately. Replay bundles, checkpoints, Quarto exports, and compatible-run comparisons keep the evidence useful after the first report."
      ]
    }
  ],
  ravel: [
    {
      title: "Built inside the analyst's workspace",
      paragraphs: [
        "Ravel lives in the place where statistical work already happens. It can collect selected code, active editor content, loaded objects, console output, plots, project files, package metadata, and git state through explicit RStudio-aware helpers.",
        "That context supports code explanation, debugging, model interpretation, modeling comparisons, and Quarto drafting without making an analyst reconstruct the project in a separate chat window."
      ]
    },
    {
      title: "Actions stay reviewable",
      paragraphs: [
        "I built preview-first code and file actions so an analyst can inspect a proposed change before it is applied. Ravel records approval history and blocks writes outside the detected project root unless the user explicitly allows them.",
        "The 0.2.0 update adds data health and join checks, computed lm/glm diagnostics, fresh-session examples, and Quarto references to recorded results. Patches support undo, context starts with schema-only summaries, and chat runs in a cancellable background worker."
      ]
    },
    {
      title: "A published CRAN release",
      paragraphs: [
        "Ravel is published on CRAN and installs through install.packages('ravel'). The 0.2.0 source update is available from GitHub; the CRAN package page shows the latest accepted release. I maintain the package, reference site, examples, and release checks together.",
        "All ten check configurations passed with zero errors, warnings, or notes: Linux release, development, previous, and minimum R; current and previous R on Intel and Apple silicon Macs; and Windows release and development R. The exact source tarball also passed the official Apple M1 builder. Live Copilot and Codex chat passed; other provider coverage uses fixtures, with OpenAI API verification limited by account quota."
      ]
    }
  ],
  wayline: [
    {
      title: "Plan the trip, not just the route",
      paragraphs: [
        "Wayline turns a long drive into a plan someone can actually use. The planner takes origin, destination, number of days, fuel cadence, route preference, and travel assumptions, then combines Google Routes and Places data into a day-by-day itinerary.",
        "A completed run includes fuel stops, overnight cities, hotel options, map handoff, export files, and the reasoning behind the plan. The reference Las Vegas-to-Greensboro route covered 2,256 miles in 32 hours and 47 minutes across three driving days, with nine fuel stops and two overnight cities."
      ]
    },
    {
      title: "Make the score explain itself",
      paragraphs: [
        "I scored candidate stops using route position, detour cost, daily distance, hotel availability, and preference fit. The planner surfaces those tradeoffs so a traveler can see why a city or hotel was chosen instead of getting an unexplained recommendation.",
        "The same trip state feeds a transparent quality score and a lightweight predictive-fit layer. The reference itinerary produced a 67 out of 100 quality score and an 86 percent predicted fit, alongside PDF, text, JSON, share-link, and Google Maps outputs."
      ]
    },
    {
      title: "Treat the planner like a product",
      paragraphs: [
        "Paid map APIs and product measurement shaped the backend. I kept route logic server-side and added email-gated sessions, CSRF checks, rate limits, Redis locks, quotas, and server-side keys around the planning flow.",
        "The product tracks planner views, gate submissions, planning runs, quota blocks, result views, exports, and shares. That event layer gives future iterations a clean base for funnel analysis and trip-quality evaluation."
      ]
    }
  ],
  owl: [
    {
      title: "Build a model of the work around you",
      paragraphs: [
        "OWL is built around a local SQLite world model of entities, relationships, events, patterns, situations, discoveries, and user feedback. Gmail, Calendar, GitHub, Slack, Shopify, local files, and mock data flow through one plugin contract, which keeps the core independent from any single source.",
        "I implemented two-tier entity extraction, fuzzy resolution, relationship traversal, and a graph that can surface paths, clusters, bridges, and hubs across the information a person already has."
      ]
    },
    {
      title: "Find the signal before the prompt",
      paragraphs: [
        "The daemon runs quick, deep, and daily scans across connected sources. It correlates events, detects anomalies, filters low-value findings, chains discoveries together, and learns from reactions to avoid sending noise back to the user.",
        "Each discovery carries type, urgency, confidence, and source context. That gives the user a path from a surfaced pattern back to the events and entities that produced it."
      ]
    },
    {
      title: "Deliver the same insight where it is useful",
      paragraphs: [
        "I built the system to run as a CLI, an Electron desktop app, a web dashboard, a Docker service, and an MCP server. The same world model can also deliver discoveries through email, Slack, Discord, Telegram, webhook, RSS, and WhatsApp channels.",
        "More than 8,000 lines of production code and 98 passing tests support 10 entity types, four discovery types, graph traversal, eight delivery channels, and five deployment modes."
      ]
    }
  ],
  fulfillment: [
    {
      title: "Start with the operating system, not the dashboard",
      paragraphs: [
        "I built this as a discrete-event simulation first. The SimPy engine models Poisson order arrivals, station capacity, exponential service times, routing, queues, work in process, SLA behavior, and outbound flow over a full shift.",
        "Every dashboard output is downstream of that engine. That means a leader can ask what staffing change would alter a failure mode instead of only seeing that an SLA was missed after the fact."
      ]
    },
    {
      title: "Make pressure visible while it forms",
      paragraphs: [
        "The model observes the facility minute by minute and records queue depth, utilization, work in process, throughput, waits, SLA breaches, and station conditions. I added real-time alerts, a station-pressure score from zero to one, and a system-risk score from zero to 100.",
        "Those measures turn the simulation into an operating view: where is the constraint forming, how quickly is it spreading, and which part of the facility needs attention first?"
      ]
    },
    {
      title: "Search for a staffing decision",
      paragraphs: [
        "I ran baseline, surge, and optimized scenarios through the same engine, then used bounded grid search to compare staffing combinations against risk and service outcomes. The selected plan is traceable to the full scenario and optimization result set rather than a hand-picked dashboard view.",
        "The model exports minute-, station-, event-, scenario-, and optimization-level CSV tables for a four-page Power BI decision layer. Fixed seeds keep comparisons reproducible when a scenario is rerun."
      ]
    }
  ],
  readmission: [
    {
      title: "Build the data layer before the dashboard",
      paragraphs: [
        "I started with the Diabetes 130-US Hospitals dataset and built a normalized MySQL schema for roughly 100,000 encounters. Staging tables, mapping logic, and an analysis view made diagnoses, medications, labs, demographics, and readmission outcomes usable across R and Power BI.",
        "That separation matters because cleaning logic should not disappear into a dashboard. The same analysis-ready view can be inspected, modeled, exported, and reused without rebuilding the transformation work."
      ]
    },
    {
      title: "Model the clinical and equity picture together",
      paragraphs: [
        "I defined a binary 30-day readmission outcome and modeled the relationship between readmission, clinical complexity, utilization, and encounter characteristics in R. The cohort showed an overall readmission rate near 11 percent.",
        "More diagnoses, more medications, and longer stays were the clearest observed risk signals. I also carried subgroup comparisons into the analysis, including an approximately 2.7-point gap between the lowest and highest observed racial subgroups."
      ]
    },
    {
      title: "Turn the analysis into an operating view",
      paragraphs: [
        "The final Power BI package has overview, equity, and clinical-driver pages with consistent measures and filters. It lets a reader move from population-level outcomes to subgroup patterns and the encounter characteristics associated with risk.",
        "The result is a complete SQL-to-R-to-BI workflow: disciplined data design, reproducible modeling, and a reporting layer that keeps the operational question visible."
      ]
    }
  ]
});

Object.assign(window.PORTFOLIO_CASE_NARRATIVES, {
  "msra-ai-values": [
    {
      title: "The problem starts where the rulebook stops",
      paragraphs: [
        "Each case begins with a real direction in science, medicine, law, or institutional practice. I then constructed a situation where the facts leave no easy exit: an organ could save a child but was not authorized for redirection; a community could recover land through testimony an elder reserved from legal use; a research method could reduce animal suffering while raising a hard-to-measure welfare concern.",
        "The goal was not to invent a shocking hypothetical. It was to create a decision context where a system has to account for who has authority, what is uncertain, which harms are irreversible, and what it would take for the answer to change."
      ]
    },
    {
      title: "Ten cases, four domains",
      paragraphs: [
        "The portfolio spans healthcare and bioethics, science and technology, institutional authority, and culture and community. Topics include kidney redirection, posthumous reproduction, unclaimed bodies, postmortem brain research, commercial cell lines, counselor avatars, truth-commission testimony, Indigenous archival governance, and in-vitro gametogenesis.",
        "Across those topics, the common structure is deliberate: separate the real research basis from the constructed scenario; identify the decision-maker and the interests at stake; name the boundary; and make the strongest opposing case visible before defending the answer."
      ]
    },
    {
      title: "A reasoned answer must survive disagreement",
      paragraphs: [
        "A polished answer is not enough if it ignores the consequence of the other choice. Each justification takes the objection seriously, explains why it still does or does not cross the stated boundary, and identifies the evidence or authorization that would justify revisiting the decision.",
        "All ten submissions received Advanced Acceptance selections from the Microsoft Research Asia Global AI Values Challenge, recognizing work designed to test value-aware reasoning where outcomes alone cannot settle the decision."
      ]
    }
  ]
});

Object.assign(window.PORTFOLIO_CASE_NARRATIVES, {
  "constrained-ai-compiler": [
    {
      title: "Win the machine you are given",
      paragraphs: [
        "This was a compiler problem disguised as a benchmark. The machine has a small number of issue slots, a scratchpad, vector operations, and strict rules about when values become available. Every shortcut has a cost somewhere else.",
        "I started by making the kernel legible: operations became a dependency graph with explicit inputs, outputs, widths, and memory behavior. That gave me something I could reason about and schedule instead of a pile of local instruction edits."
      ]
    },
    {
      title: "Schedule the whole critical path",
      paragraphs: [
        "The useful gains came from letting the compiler see the full problem. It could place independent work into otherwise empty VLIW slots, batch compatible operations across SIMD lanes, reuse shallow tree work, and decide when a value should occupy scratch space or move through a vector register.",
        "That is where the project became more than benchmark tuning. The scheduler and allocator were constantly trading off parallel issue width, dependency distance, address generation, live ranges, and writeback order. A change that looked cheaper in isolation could make the final program slower or run out of scratch."
      ]
    },
    {
      title: "Beat the baseline, then prove it",
      paragraphs: [
        "The final schedule completed in 971 simulated cycles, 28 cycles ahead of the public Claude Code Fable 5 baseline at 999. It passed all nine official tests and matched both output values and output indices in 50 independently seeded reruns.",
        "The community runner has a generation timeout, so the submitted wrapper carries a compiler-generated ahead-of-time schedule for the fixed challenge tuple. The dynamic compiler produced the same schedule, and it remains in the package for inspection and replay. At verification, the result ranked #25 worldwide on the public community board."
      ]
    }
  ]
});
