// ALL documentation content lives here. Edit text freely; the UI renders it automatically.
// Block types: p, ul, note, h (collapsible heading), cards (s:true => editable status), steps, table (m:true => A/P/N/S badges), code, mermaid, links, ph (screenshot placeholder), hero
export const ST = ["Not Started", "In Progress", "Implemented", "Tested"];
export const META = { title: "AI-Powered SOC Triage and Automated Response System", subtitle: "Integrating Security Monitoring, Intelligent Triage, and Controlled Automated Response.", version: "v0.1 (draft)", repo: "https://github.com/mahmoud980147/soc-docs" };
const mm = (a: string[]) => a.join("\n");
const ARCH = mm(["flowchart TB",
"subgraph L1[1 · Endpoint Layer]"," U[Ubuntu 24.04]"," W[Windows 10]","end",
"subgraph L2[2 · Monitoring Layer]"," AG[Wazuh Agents] --> MG[Wazuh Manager] --> IX[Wazuh Indexer] --> DB[Wazuh Dashboard]","end",
"subgraph L3[3 · Data Layer]"," D1[Events and Alerts] --> D2[JSON / JSONL] --> D3[Dataset Preparation]","end",
"subgraph L4[4 · AI/ML Layer]"," A1[Preprocessing] --> A2[Feature Extraction] --> A3[Classification] --> A4[Risk Prioritization]","end",
"subgraph L5[5 · SOC Decision Layer]"," S1[Investigation] --> S2[Contextual Analysis] --> S3[Recommended Action] --> S4[Analyst Review]","end",
"subgraph L6[6 · Response Layer]"," R1[Playbooks] --> R2[Controlled Execution] --> R3[Response Logging] --> R4[Verification]","end",
"U --> AG","W --> AG","MG --> D1","D3 --> A1","A4 --> S1","S4 --> R1","R4 -.feedback.-> D1"]);
const FLOW = mm(["flowchart LR","A[Wazuh Alert] --> B[Data Extraction] --> C[Preprocessing] --> D[AI/ML Analysis] --> E[Classification] --> F[Risk Prioritization] --> G[SOC Decision] --> H[Controlled Response] --> I[Verification]"]);
const TEAM = mm(["flowchart LR","S[SOC Team] -->|Labeled structured datasets + data dictionary| A[AI Team]","A -->|Model outputs: class, risk score, confidence| S","S -->|Feedback: false positives, new scenarios| A"]);
const PIPE = mm(["flowchart LR","I[Input: alerts JSONL] --> P[Preprocessing] --> F[Feature Extraction] --> M[Model Inference] --> C[Classification / Prioritization] --> O[Structured Output]"]);
const T = (id: string, name: string, cat: string, purpose: string) => [name, cat + " — " + purpose];

export const pages: any[] = [
{ id: "overview", title: "Overview", blocks: [{ t: "hero" },
 { t: "cards", x: [["Security Monitoring", "Endpoint log collection and alert generation with Wazuh."], ["Intelligent Triage", "AI/ML-assisted classification and risk prioritization of alerts (research objective)."], ["Automated Response", "Controlled, auditable response actions with human approval for sensitive actions."]] },
 { t: "note", x: "These are conceptual pillars of the proposed design. They are NOT presented as completed features. Use the status badges to track real progress (click a badge to change it)." },
 { t: "h", x: "Project Components & Status" },
 { t: "cards", s: true, x: [["Lab environment", "Ubuntu 24.04, Windows 10, Kali, VMware, Tailscale."], ["Wazuh monitoring stack", "Agents, Manager, Indexer, Dashboard."], ["Dataset pipeline", "Alert extraction, cleaning, labeling."], ["AI/ML triage module", "Classification and prioritization."], ["SOC decision layer", "Analyst review and recommended actions."], ["Controlled response", "Playbooks, execution, verification, audit log."]] },
 { t: "h", x: "Domains" }, { t: "p", x: "Cybersecurity · SOC · SIEM · AI/ML · Alert Triage · Incident Response · Security Automation" }]},
{ id: "problem", title: "Problem Statement", blocks: [
 { t: "p", x: "Security Operations Centers receive very large numbers of alerts from many sources. Analysts must decide which alerts are real, which matter most, and what to do next, usually with limited time and staff." },
 { t: "cards", x: [["High alert volume", "More telemetry sources produce more alerts than analysts can read."], ["Alert fatigue", "Constant low-value alerts reduce attention to important ones."], ["False positives", "Benign activity matching detection rules wastes investigation time."], ["Manual investigation", "Gathering context per alert is slow and repetitive."], ["Hard prioritization", "Rule severity alone does not always reflect real risk."], ["Delayed response", "Slow triage lengthens attacker dwell time."], ["Limited resources", "Skilled analysts are scarce and expensive."]] },
 { t: "h", x: "Why Does This Problem Need Attention?" },
 { t: "p", x: "Delayed or missed triage can turn a contained event into a larger incident, and analyst burnout affects detection quality. Research on AI-assisted triage asks whether data-driven prioritization can reduce this load without hiding real threats." },
 { t: "note", x: "TODO: add peer-reviewed statistics only with verified citations in References. No numbers are given here on purpose." }]},
{ id: "objectives", title: "Project Objectives", blocks: [
 { t: "h", x: "Primary Objectives" }, { t: "ul", x: ["Collect security events from monitored endpoints.", "Centralize security monitoring.", "Analyze generated security alerts.", "Apply AI/ML techniques to assist triage.", "Prioritize alerts according to risk."] },
 { t: "h", x: "Secondary Objectives" }, { t: "ul", x: ["Support analysts with actionable insights.", "Explore controlled automated response.", "Evaluate the effectiveness of the approach with measurable metrics."] }]},
{ id: "solution", title: "Proposed Solution", blocks: [
 { t: "cards", x: [["SIEM / Monitoring", "Collects and correlates logs; generates rule-based alerts (Wazuh)."], ["AI-assisted analysis", "Learns patterns from labeled alerts to classify or score them."], ["SOC triage", "Human process of validating and prioritizing alerts."], ["Automated response", "Pre-approved actions executed under safeguards."]] },
 { t: "p", x: "Integrating these lets structured alerts flow from monitoring into an AI component whose output supports the analyst decision, and approved actions flow into a response mechanism." },
 { t: "h", x: "Traditional vs Proposed Workflow" },
 { t: "table", h: ["Stage", "Traditional", "Proposed"], r: [["Alert", "Rule generates alert", "Rule generates alert"], ["Handling", "Manual review", "Structured extraction + AI classification"], ["Priority", "Analyst judgement / rule level", "AI risk score + analyst judgement"], ["Response", "Manual", "Controlled automation; human approval for sensitive actions"]] },
 { t: "note", x: "No claim is made that this system is better than commercial platforms. See Competitive Analysis." }]},
{ id: "architecture", title: "System Architecture", blocks: [
 { t: "note", x: "Proposed conceptual architecture. Integrations are not implied to be complete." },
 { t: "mermaid", x: ARCH },
 { t: "p", x: "Use the zoom buttons above the diagram to inspect details." }]},
{ id: "workflow", title: "System Workflow", blocks: [
 { t: "steps", x: [
 ["Security events occur", "Activity happens on monitored endpoints. Why: source of all data.", "Who: Endpoints | In: user/system activity | Out: raw logs | Mode: —"],
 ["Agents collect information", "Wazuh agents gather logs/FIM data.", "Who: Wazuh Agent | In: raw logs | Out: forwarded events | Mode: Automated"],
 ["Manager generates alerts", "Rules/decoders produce alerts per configuration.", "Who: Wazuh Manager | In: events | Out: alerts | Mode: Automated"],
 ["Alerts extracted & structured", "Alerts exported as JSON/JSONL.", "Who: SOC team | In: alerts | Out: structured data | Mode: Automated/scripted"],
 ["Investigate, validate, label", "Analysts confirm true/false positives.", "Who: SOC analysts | In: structured alerts | Out: labeled samples | Mode: Analyst"],
 ["Data to AI/ML", "Prepared dataset is handed off.", "Who: SOC → AI team | In: labeled data | Out: model-ready data | Mode: Manual handoff"],
 ["AI/ML analysis", "Classification / prioritization outputs.", "Who: AI module | In: features | Out: class + risk score | Mode: Automated"],
 ["SOC decision", "Evaluate AI output, choose action.", "Who: SOC decision layer | In: AI output + context | Out: recommended action | Mode: Analyst-approved"],
 ["Controlled response", "Approved actions executed by playbook.", "Who: Response layer | In: approved action | Out: executed action | Mode: Automated only for pre-approved low-risk; analyst-approved otherwise"],
 ["Log & verify", "Result recorded and checked.", "Who: Response layer | In: action result | Out: audit log entry | Mode: Automated"]] },
 { t: "mermaid", x: FLOW }]},
{ id: "technologies", title: "Technologies & Tools", blocks: [
 { t: "note", x: "Statuses start as Not Started. Click a badge to update it as the real work progresses." },
 { t: "h", x: "SOC / Blue Team" },
 { t: "cards", s: true, x: [["Wazuh", "Centralized monitoring, endpoint visibility, log analysis, alert generation."], ["Ubuntu 24.04", "Linux environment for monitoring infrastructure and lab."], ["Windows 10", "Monitored endpoint for Windows security events."], ["Kali Linux", "Controlled testing environment where appropriate."], ["VMware Workstation", "Virtualized lab infrastructure."], ["Tailscale", "Secure connectivity between team labs on different networks."]] },
 { t: "h", x: "AI / Data Analysis" },
 { t: "cards", s: true, x: [["Python", "Data processing, analysis, integration."], ["ML libraries", "e.g. scikit-learn; final choice pending AI team."], ["Pandas", "Dataset manipulation and preprocessing."], ["NumPy", "Numerical operations."]] },
 { t: "p", x: "For each tool, EDIT in content.ts: rationale for selection, integration points, and status once confirmed." }]},
{ id: "soc-ops", title: "SOC Operations", blocks: [
 { t: "ul", x: ["Prepare the monitoring environment.", "Deploy and configure Wazuh.", "Install and connect endpoint agents.", "Verify log collection.", "Monitor generated alerts.", "Create controlled attack simulations in isolated labs.", "Investigate alerts and identify false positives.", "Extract, validate, and label data.", "Prepare structured datasets for the AI team.", "Test the proposed response mechanism."] },
 { t: "h", x: "A. Lab Environment" }, { t: "p", x: "Isolated VMware lab with Ubuntu 24.04 and Windows 10 endpoints, a Kali testing host, connected across team members through Tailscale. [Edit: actual topology]" },
 { t: "h", x: "B. Wazuh Deployment" }, { t: "p", x: "Manager, Indexer, Dashboard installation and configuration. [Edit: version, node layout]" }, { t: "ph", x: "Screenshot: Wazuh dashboard" },
 { t: "h", x: "C. Endpoint Monitoring" }, { t: "p", x: "Agent onboarding and log-collection verification per endpoint. [Edit: agents list]" },
 { t: "h", x: "D. Security Event Generation" }, { t: "p", x: "Authorized simulations only inside the isolated lab (see Testing scenarios)." },
 { t: "h", x: "E. Alert Investigation" }, { t: "p", x: "Validate alert, gather context, decide true/false positive, record reasoning." },
 { t: "h", x: "F. Data Extraction" }, { t: "p", x: "Export alerts as JSON/JSONL with a documented schema." },
 { t: "h", x: "G. SOC-to-AI Handoff" }, { t: "p", x: "Deliverables: labeled dataset, data dictionary, labeling guidelines, known limitations." }, { t: "ph", x: "Screenshot: alert detail view" }]},
{ id: "ai-ml", title: "AI/ML Module", blocks: [
 { t: "ul", x: ["Data preprocessing", "Feature engineering", "Alert classification", "Severity / risk prioritization", "Identifying suspicious patterns", "Structured analysis outputs", "Supporting analyst decisions"] },
 { t: "h", x: "Rule-based vs ML vs AI-assisted triage" },
 { t: "table", h: ["Approach", "How it decides", "Note"], r: [["Rule-based detection", "Predefined rules and thresholds", "Transparent; needs manual tuning"], ["ML classification", "Learns patterns from labeled data", "Depends on data quality"], ["AI-assisted triage", "Model output supports human decision", "Analyst remains accountable"]] },
 { t: "h", x: "Conceptual Pipeline" }, { t: "mermaid", x: PIPE },
 { t: "note", x: "Model, algorithms, training strategy, and metrics are intentionally UNDECIDED until confirmed by the AI team. [Edit: final choices]" }]},
{ id: "response", title: "Automated Response", blocks: [
 { t: "p", x: "Possible actions (examples only, not confirmed): block malicious IP, isolate endpoint, disable compromised account, trigger investigation workflow, send notifications." },
 { t: "cards", x: [["Detection vs response", "Detection identifies; response changes system state, so it carries more risk."], ["Decision logic", "Rules mapping class, risk score, and asset context to a recommended action."], ["Approval", "High-impact actions require explicit analyst approval."], ["Playbooks", "Predefined, reviewed procedures."], ["Execution & verification", "Run action, then confirm it had the intended effect."], ["Audit logging", "Every decision and action recorded."]] },
 { t: "note", x: "Why safeguards? AI output may be wrong; a false positive that isolates a critical host or disables an account can cause real outage. Human approval and rollback plans reduce that risk." }]},
{ id: "dataset", title: "Dataset Strategy", blocks: [
 { t: "steps", x: [["Security event generation", "Lab simulations and normal activity.", ""], ["Wazuh alert collection", "Alerts produced by Manager.", ""], ["Alert extraction", "Export from Indexer/alerts files.", ""], ["JSON / JSONL structuring", "One alert per line.", ""], ["Data cleaning", "Fix missing/invalid fields.", ""], ["Duplicate handling", "Remove or aggregate repeats.", ""], ["Labeling", "Validated by SOC analysts.", ""], ["Feature preparation", "Encoding, extraction.", ""], ["Dataset splitting", "Train/validation/test, avoiding leakage.", ""], ["Model consumption", "Used by AI team.", ""]] },
 { t: "table", h: ["Term", "Meaning"], r: [["Raw logs", "Unprocessed records from systems"], ["Security events", "Log records relevant to security"], ["Wazuh alerts", "Events matched by rules and escalated"], ["Labeled samples", "Alerts with validated ground-truth label"]] },
 { t: "h", x: "Illustrative Schema (synthetic, NOT an actual Wazuh export)" },
 { t: "code", x: "{\n  \"timestamp\": \"2026-12-08T10:30:00Z\",\n  \"agent_name\": \"ubuntu-lab\",\n  \"rule_id\": \"5501\",\n  \"rule_description\": \"Illustrative authentication event\",\n  \"source_ip\": \"192.0.2.10\",\n  \"event_type\": \"authentication\",\n  \"severity\": \"medium\",\n  \"label\": \"benign\",\n  \"investigation_status\": \"reviewed\"\n}" },
 { t: "note", x: "Data quality and reliable labels bound model quality: noisy or inconsistent labels cap achievable performance." }]},
{ id: "team", title: "Team & Responsibilities", blocks: [
 { t: "h", x: "SOC / Cybersecurity (3 members)" },
 { t: "cards", x: [["Mahmoud Mubarak Ali", "SOC / Cybersecurity"], ["Basem Ayman Ibrhim", "SOC / Cybersecurity"], ["Omar Mohamed Mostafa", "SOC / Cybersecurity"]] },
 { t: "ul", x: ["Infrastructure and monitoring", "Wazuh configuration", "Endpoint onboarding", "Security event generation", "Alert investigation", "Dataset preparation and validation", "Response integration support"] },
 { t: "h", x: "AI / Data Analysis (3 members)" },
 { t: "cards", x: [["Mahmoud Amr Mohamed", "AI / Data Analysis"], ["Mohamed Rezk Ali", "AI / Data Analysis"], ["Mohamed Ashraf", "AI / Data Analysis"]] },
 { t: "ul", x: ["Dataset exploration", "Data preprocessing", "Feature engineering", "Model selection", "Training and evaluation", "Inference pipeline", "AI integration"] },
 { t: "h", x: "Team Interaction" }, { t: "mermaid", x: TEAM }]},
{ id: "roadmap", title: "Development Roadmap", blocks: [
 { t: "note", x: "Click any badge to update status. Saved in your browser only." },
 { t: "cards", s: true, x: [
 ["1 · Research and Planning", "Deliverables: scope, literature. Depends: —"], ["2 · Lab Environment Preparation", "Deliverables: VMs, network. Depends: 1"], ["3 · Wazuh Deployment", "Deliverables: working stack. Depends: 2"], ["4 · Endpoint Integration", "Deliverables: agents reporting. Depends: 3"], ["5 · Security Event Generation", "Deliverables: scenarios. Depends: 4"], ["6 · Data Collection and Preparation", "Deliverables: labeled dataset. Depends: 5"], ["7 · AI/ML Development", "Deliverables: trained model. Depends: 6"], ["8 · System Integration", "Deliverables: end-to-end pipeline. Depends: 3,7"], ["9 · Automated Response Implementation", "Deliverables: playbooks. Depends: 8"], ["10 · Testing and Evaluation", "Deliverables: results. Depends: 8,9"], ["11 · Final Documentation and Presentation", "Deliverables: report, demo. Depends: 10"]] }]},
{ id: "testing", title: "Testing & Evaluation", blocks: [
 { t: "note", x: "No results are fabricated: every case starts as Not Started with no actual result." },
 { t: "table", m: true, h: ["ID", "Scenario", "Expected alert", "AI expectation", "Response expectation", "Actual result", "Status"], r: [
 ["TC-01", "Authentication failures", "Failed-login alert", "Classified, prioritized", "Notify / optional block", "— not executed", "S"],
 ["TC-02", "Suspicious login behavior", "Unusual login alert", "Higher risk score", "Analyst review", "— not executed", "S"],
 ["TC-03", "Privilege escalation indicators", "Privilege-change alert", "High risk", "Analyst approval", "— not executed", "S"],
 ["TC-04", "File integrity changes", "FIM alert", "Classify benign vs suspicious", "Investigate", "— not executed", "S"],
 ["TC-05", "Suspicious process execution", "Process alert", "Suspicious pattern", "Analyst approval", "— not executed", "S"],
 ["TC-06", "Suspicious network activity", "Network alert", "Prioritized", "Optional IP block (approved)", "— not executed", "S"]] },
 { t: "h", x: "Evaluation Metrics" },
 { t: "table", h: ["Metric", "Why relevant"], r: [["Precision", "Share of flagged alerts that are truly malicious"], ["Recall", "Share of real attacks detected"], ["F1-score", "Balance of precision and recall"], ["Confusion matrix", "Breakdown of error types"], ["False positive rate", "Analyst workload impact"], ["False negative rate", "Missed-threat risk"], ["Triage time", "Needs a measured baseline to compare"], ["Response time", "Applies once response is implemented"]] },
 { t: "p", x: "Which metrics apply will be confirmed once the AI team fixes the task definition." }]},
{ id: "challenges", title: "Challenges & Limitations", blocks: [{ t: "cards", x: [["Dataset quality", "Lab data may not reflect production."], ["Labeling reliability", "Human labels can be inconsistent."], ["Class imbalance", "Attacks are rare compared to benign alerts."], ["False positives", "Remain possible even with AI."], ["Model generalization", "May fail on unseen environments."], ["Integration complexity", "Connecting Wazuh, AI, response."], ["Lab resource limits", "VM capacity and time."], ["Secure automation", "Credentials and permissions for response."], ["Human oversight", "Required for sensitive actions."]] }]},
{ id: "future", title: "Future Improvements", blocks: [{ t: "note", x: "Future possibilities only, not commitments." }, { t: "ul", x: ["More endpoint types", "Larger, more diverse datasets", "Threat intelligence integration", "Advanced anomaly detection", "Better incident correlation", "More sophisticated playbooks", "Additional SIEM integrations", "More comprehensive testing"] }]},
{ id: "competitive", title: "Competitive Analysis", blocks: [
 { t: "note", x: "Research date: 2026-12-08. IMPORTANT: ratings below are an initial draft from general knowledge, NOT yet verified line by line. Verify each against the official links before presenting. 'Not verified' does not mean the feature is absent." },
 { t: "h", x: "A. Existing Solutions" },
 { t: "table", h: ["Platform", "Type", "Overview", "SIEM / AI-ML / Triage / SOAR (to verify)", "Licensing / deployment", "Limitation for our scope", "Docs"], r: [
 ["Splunk Enterprise Security (Cisco/Splunk)", "Commercial", "SIEM built on the Splunk platform", "SIEM: yes. AI/ML & triage: features/edition dependent. SOAR: Splunk SOAR is a related product", "Commercial license; on-prem or cloud", "Closed ecosystem; a research-style custom triage pipeline is not the goal", "https://docs.splunk.com/"],
 ["Microsoft Sentinel (Microsoft)", "Commercial", "Cloud-native SIEM and SOAR", "SIEM: yes. Automation via playbooks/rules. AI features: verify per edition", "Consumption-based, Azure cloud", "Cloud-dependent; opaque models", "https://learn.microsoft.com/azure/sentinel/"],
 ["Google Security Operations (Google Cloud)", "Commercial", "Cloud security operations platform", "SIEM + SOAR capabilities; AI features: verify", "Subscription, cloud", "Cloud-dependent; opaque models", "https://cloud.google.com/chronicle/docs"],
 ["Wazuh (Wazuh Inc., open source)", "Open source — also OUR monitoring layer, not an external competitor", "Open-source XDR/SIEM platform", "Monitoring, alerting, active response; no AI triage verified", "Open-source; self-hosted or vendor cloud", "AI triage must be built separately, which is our project", "https://documentation.wazuh.com/"]] },
 { t: "h", x: "B. Feature Comparison Matrix" },
 { t: "note", x: "Legend: A = Available, P = Partial / depends on configuration or edition, N = Not verified / not applicable. Click statuses are not used here." },
 { t: "table", m: true, h: ["Capability", "Splunk ES", "Sentinel", "Google SecOps", "Wazuh"], r: [
 ["Security monitoring", "A", "A", "A", "A"], ["Log collection", "A", "A", "A", "A"], ["Alert generation", "A", "A", "A", "A"], ["AI-assisted triage", "P", "P", "P", "N"], ["Alert classification", "P", "P", "P", "N"], ["Risk prioritization", "A", "P", "P", "P"], ["Incident investigation", "A", "A", "A", "P"], ["Automated response", "P", "A", "A", "P"], ["Customization", "A", "A", "P", "A"], ["Deployment flexibility", "A", "P", "P", "A"], ["Licensing model", "Commercial", "Consumption", "Subscription", "Open source"]] },
 { t: "links", x: [["Splunk docs", "https://docs.splunk.com/"], ["Microsoft Sentinel docs", "https://learn.microsoft.com/azure/sentinel/"], ["Google SecOps docs", "https://cloud.google.com/chronicle/docs"], ["Wazuh docs", "https://documentation.wazuh.com/"]] },
 { t: "h", x: "Pricing Reference & Cost Justification" },
 { t: "note", x: "Indicative public figures gathered 2026-12-09. NOT quotes: enterprise prices depend on region, volume, edition and negotiation. Figures marked (3rd-party) come from review/reseller sites, not the vendor. Verify on the official pages before presenting." },
 { t: "table", h: ["Platform", "Pricing model", "Indicative public figure", "Source / confidence"], r: [
 ["Microsoft Sentinel", "Per GB ingested (pay-as-you-go) or daily commitment tiers; Azure Monitor/Log Analytics and Logic Apps are billed separately", "Pay-as-you-go about $2.46/GB; 100 GB/day tier $123/day (about $3,700/month, about $45,000/year); 500 GB/day tier $492/day", "G2 listing of Microsoft prices (3rd-party); official calculator: azure.microsoft.com/pricing/details/microsoft-sentinel"],
 ["Splunk Enterprise Security", "Ingest (GB/day), workload (SVC) or activity-based; ES is an add-on to Splunk Enterprise/Cloud; price by sales quote only", "No official list price. Third-party estimates: Splunk Cloud base platform about $80,000/year at 100 GB/day, with ES on top at roughly 1.5-2x the base rate", "Official: contact sales. Estimates (3rd-party): Security Boulevard, Vendr. Low confidence"],
 ["Google Security Operations", "Ingestion-based packages (Standard, Enterprise, Enterprise Plus); official page says contact sales", "A UK G-Cloud reseller listing (Jan 2026) shows $1.95, $2.40 and $4.60 per GB per annum for Standard, Enterprise, Enterprise Plus", "Reseller document (3rd-party); confirm unit and volume terms with Google. Low-medium confidence"],
 ["Wazuh (open source, self-hosted)", "Software is free; you pay for infrastructure and staff time", "$0 license; cost is VMs and team effort. Our lab runs on existing VMware VMs", "Official: wazuh.com"],
 ["Wazuh Cloud (optional)", "Monthly plan by number of active agents", "From $571/month (up to 100 agents), $923/month (250), $1,467/month (500)", "Official: wazuh.com/cloud (as of research date)"]] },
 { t: "p", x: "Arithmetic from the listed figures only: a 100 GB/day Sentinel commitment tier is about $123 x 365 = about $45,000 per year before Azure Monitor and automation charges, while Wazuh Cloud Small is about $571 x 12 = about $6,900 per year, and self-hosted Wazuh has no license fee." },
 { t: "note", x: "How we use this: pricing explains why independent, low-cost experimentation is attractive for a university lab, but it is NOT our main justification (see sections C and D). Real SOC costs also include analyst time, integration and maintenance, which we have not measured." },
 { t: "links", x: [["Microsoft Sentinel pricing (official)", "https://azure.microsoft.com/pricing/details/azure-sentinel"], ["Splunk pricing (official)", "https://www.splunk.com/en_us/products/pricing.html"], ["Google SecOps pricing (official)", "https://cloud.google.com/security/products/security-operations"], ["Wazuh Cloud pricing (official)", "https://wazuh.com/cloud/"]] },
 { t: "h", x: "C. Why Are We Building This Project?" },
 { t: "ul", x: ["Academic research and practical implementation.", "Understanding the complete SOC workflow.", "Building a customizable AI/ML triage pipeline.", "Exploring independent Wazuh + AI/ML integration.", "Evaluating model performance with measurable metrics.", "Investigating AI-assisted decisions vs controlled response automation.", "Studying rule-based monitoring vs AI-assisted prioritization trade-offs.", "Creating an extensible experimental framework."] },
 { t: "note", x: "Our goal is not to outperform mature enterprise platforms; it is to design, implement, test and evaluate a focused system with a defined scope. Justification does not rely on pricing." },
 { t: "h", x: "D. What Makes Our Approach Worth Studying?" },
 { t: "p", x: "Proposed contribution: an experimentally evaluated integration of traditional Wazuh-based monitoring with an independent AI/ML-assisted alert triage pipeline and a controlled automated response mechanism." },
 { t: "mermaid", x: FLOW },
 { t: "p", x: "To validate it we must implement the pipeline end to end, run the test scenarios, and report measured metrics. Originality and superiority are NOT claimed without such evidence." },
 { t: "h", x: "E. Traditional SOC vs Proposed AI-Assisted SOC" },
 { t: "table", h: ["Traditional", "Proposed"], r: [["Alert generation", "Alert generation"], ["Manual review", "Structured data extraction"], ["Investigation", "AI-assisted classification"], ["Prioritization", "Risk prioritization"], ["Manual response", "Analyst review (human oversight)"], ["—", "Controlled response automation (approval for sensitive actions)"]] },
 { t: "h", x: "F. What Our System Does NOT Aim to Replace" },
 { t: "ul", x: ["Experienced SOC analysts.", "Enterprise-grade SIEM platforms in every environment.", "AI output may be incorrect; false positives and negatives remain possible.", "Automated response must be controlled and auditable.", "Effectiveness must be demonstrated through testing."] }]},
{ id: "references", title: "References", blocks: [{ t: "links", x: [["Wazuh documentation", "https://documentation.wazuh.com/"], ["Ubuntu documentation", "https://documentation.ubuntu.com/"], ["Python documentation", "https://docs.python.org/3/"], ["scikit-learn documentation", "https://scikit-learn.org/stable/"], ["Mermaid documentation", "https://mermaid.js.org/"], ["Splunk documentation", "https://docs.splunk.com/"], ["Microsoft Sentinel documentation", "https://learn.microsoft.com/azure/sentinel/"], ["Google SecOps documentation", "https://cloud.google.com/chronicle/docs"]] }]}
];
