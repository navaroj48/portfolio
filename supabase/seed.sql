-- The website content, including the project overviews, as it was on 26 December 2026.
-- Run once, after setup.sql.

begin;

insert into public.profile (cgpa, about, email, tagline, hero_text, github_url, graduation, resume_url, linkedin_url, tagline_more, projects_intro)
select cgpa, about, email, tagline, hero_text, github_url, graduation, resume_url, linkedin_url, tagline_more, projects_intro from jsonb_populate_recordset(null::public.profile, $content$[
 {
  "cgpa": "8.86",
  "about": [
   "I’m a B.Tech student in Computer Science Engineering (AIML) at MLR Institute of Technology, Hyderabad. Most of what I know came from building: image-processing tools in Python and OpenCV, then full web apps in React, Flask, MySQL and Java.",
   "The part I like best is the join between the two. A model only matters once someone can reach it through a clean interface."
  ],
  "email": "navarojreddy48@gmail.com",
  "tagline": "I teach models to see.",
  "hero_text": "I build machine learning models, full-stack web apps and agentic AI systems. Computer science student at MLR Institute of Technology, working across machine learning, agentic AI and full-stack web. From a cotton leaf health check to a five-role hostel platform, I like projects that end in something people can open and use.",
  "github_url": "https://github.com/navarojreddy48",
  "graduation": "2027",
  "resume_url": "",
  "linkedin_url": "https://www.linkedin.com/in/navarojreddy48",
  "tagline_more": "I build the apps around them.",
  "projects_intro": "A multimodal Alzheimer’s classifier, a leaf health checker, a hostel platform with monitoring agents, freelance billing software, a fleet dashboard, a price tracker and two private Android apps. Filter by the side of the stack you care about."
 }
]$content$);

insert into public.projects (meta, slug, stack, title, details, gallery, live_url, logo_url, overview, page_url, position, subtitle, workflow, cover_url, published, categories, github_url, card_text, card_tech, cover_alt, facts, architecture_intro, architecture)
select meta, slug, stack, title, details, gallery, live_url, logo_url, overview, page_url, position, subtitle, workflow, cover_url, published, categories, github_url, card_text, card_tech, cover_alt, facts, architecture_intro, architecture from jsonb_populate_recordset(null::public.projects, $content$[
 {
  "meta": "AI & full-stack · Nov 2026",
  "slug": "neuroinsight",
  "stack": [
   "Frontend: React, TypeScript, Vite, Tailwind CSS",
   "Backend: Python, FastAPI, SQLAlchemy, Alembic",
   "Database: PostgreSQL",
   "AI and imaging: PyTorch, TensorFlow, scikit-learn, SynthSeg, SynthStrip, SimpleITK, NumPy",
   "Explainability: Grad-CAM, SHAP"
  ],
  "title": "NeuroInsight",
  "details": [
   "Tested on held-out people: The models were fixed before their tests. The network was trained on 461 people from the ADNI study and tested on 203 others, some of whom had been used in earlier project tests.",
   "What the scans add: Clinical data matters most. A separate model using only clinical data scored 87.7% on the same 203 people, so the scans add little to the three-group result.",
   "No guessed answers: If a scan fails its checks or a model can’t run, the analysis stops and nothing is predicted.",
   "Safe retries: Sending the same request twice returns the same job instead of running it again."
  ],
  "gallery": [
   "src/assets/project-shots/neuroinsight-architecture.webp | The full path from scans and clinical data to a result, as shown on the site.",
   "src/assets/project-shots/neuroinsight-results.webp | Held-out results: 173 of 203 people placed in the right group of three, and 74 of 82 in the two-group test.",
   "src/assets/project-shots/neuroinsight-importance.webp | Average effect of brain regions and inputs across held-out participants."
  ],
  "live_url": "",
  "logo_url": "src/assets/project-logos/neuroinsight.svg",
  "overview": [
   "NeuroInsight is a research portal that estimates where a person sits on the path to Alzheimer’s disease: cognitively normal (CN), mild cognitive impairment (MCI) or Alzheimer’s disease (AD). It reads three kinds of evidence together: a 3D T1 MRI, an amyloid PET scan (18F-AV45) and clinical data.",
   "A probability alone is hard to trust in medical research, so each prediction comes with an explanation. Brain maps show which regions mattered, and SHAP values show how much each input pushed the result.",
   "On people held out from training, the network placed **173 of 203 in the right group out of three (85.2%)**. A separate model that uses no cognitive tests told **CN from AD in 74 of 82 people (90.2%)**. It is research software, not a diagnostic tool."
  ],
  "page_url": "projects/neuroinsight.html",
  "position": 1,
  "subtitle": "Explainable Multimodal AI System for Alzheimer’s Detection",
  "workflow": [
   "Submit a case: The researcher uploads an MRI and a PET scan of the same person and fills in the clinical form. APOE4 and education are optional.",
   "Check the scans: The API checks file type, size and geometry before the job continues.",
   "Prepare the scans: SynthStrip extracts the brain, SynthSeg outlines its structures, and the PET is aligned to the MRI, smoothed and scaled to a reference region.",
   "Predict: Scan networks, region measurements and clinical data are fused into a probability for CN, MCI and AD.",
   "Explain: Grad-CAM maps, region maps and SHAP values are made for that case.",
   "Review: The result page shows the probabilities, a scan viewer and the explanations, with a report to keep."
  ],
  "cover_url": "src/assets/project-covers/neuroinsight.webp",
  "published": true,
  "categories": [
   "ai",
   "fullstack"
  ],
  "github_url": "https://github.com/navarojreddy48/NeuroInsight",
  "card_text": "Explainable multimodal AI that classifies normal cognition, MCI and Alzheimer’s from 3D MRI, amyloid PET and clinical data.",
  "card_tech": "PyTorch · TensorFlow · FastAPI · React · Grad-CAM · SHAP",
  "cover_alt": "NeuroInsight home page introducing its brain imaging AI platform",
  "facts": [
   "Date: Nov 2026, updated Dec 2026",
   "Team: Five authors, MLR Institute of Technology",
   "Inputs: 3D MRI, amyloid PET, clinical data",
   "Output: CN, MCI or AD, with explanations"
  ],
  "architecture_intro": "Each scan is read in two ways: by small 3D neural networks, and as measurements of 17 brain regions. A fusion network then decides how much weight to give MRI, PET and clinical data for each person.",
  "architecture": [
   "Inputs: 3D T1 MRI = Brain structure | Amyloid PET = 18F-AV45, amyloid uptake | Clinical data = Age, sex, education, APOE4, MMSE, ADAS-Cog 13, CDR",
   "Feature extraction: 3D scan networks = Six small residual CNNs, three for MRI and three for PET | Region measurements = SynthSeg outlines the brain, giving 18 values per scan",
   "Fusion: Gated fusion = Five networks, averaged, weigh each kind of data per person",
   "Prediction: CN = Cognitively normal | MCI = Mild cognitive impairment | AD = Alzheimer’s disease",
   "Explanation: 3D Grad-CAM = What supported the MRI and PET networks | SHAP = Exact effect of each input | Region maps = Drawn on the person’s own MRI",
   "# How the portal runs a case",
   "Browser: React and TypeScript = Upload, job status and results",
   "API: FastAPI = Checks every request and queues the job",
   "Processing: Background worker = Prepares scans and runs the models | PostgreSQL = Stores job status and results"
  ]
 },
 {
  "meta": "AI & full-stack · Apr 2026",
  "slug": "hostel-connect",
  "stack": [
   "Frontend: React, React Router, Axios, Vite",
   "Backend: Python, Flask",
   "Database: MySQL",
   "Monitoring: Rule-based Python agents on background threads",
   "Messaging: Email over SMTP"
  ],
  "title": "Hostel Connect",
  "details": [
   "Complaints that can’t be forgotten: Complaints are given a priority automatically, flagged if nobody is assigned in 2 hours, and escalated to the warden after 48.",
   "Leave patterns: The leave agent flags requests that have waited over 6 hours and students with 5 or more requests in 30 days.",
   "Safer sign-in: Logins use signed tokens that expire. Passwords are stored hashed, and repeated failed logins lock the account for a few minutes.",
   "Audit log: Sensitive actions are recorded so they can be reviewed later."
  ],
  "gallery": [
   "src/assets/project-shots/hostel-features.webp | The main modules and the three steps for a new student.",
   "src/assets/project-shots/hostel-login.webp | Sign-in, with separate paths for students and staff.",
   "src/assets/project-shots/hostel-reg.webp | Student registration, split into four steps."
  ],
  "live_url": "https://hostelconnect.site/",
  "logo_url": "src/assets/project-logos/hostelconnect.svg",
  "overview": [
   "Hostel Connect moves the daily work of a student hostel into one place: outpasses, leave, complaints, room allocation, mess menus, parcels, visitors and registrations.",
   "Each of the five roles gets its own dashboard. A student raises a request, a warden decides on it, a technician or security guard acts on it, and an admin sees the whole picture.",
   "What sets it apart is the monitoring layer. Four background agents check outpasses, leave, complaints and security records every minute, and raise an alert when something is late or unusual. They follow clear rules, so staff can always see why an alert appeared."
  ],
  "page_url": "projects/hostel-connect.html",
  "position": 2,
  "subtitle": "Automated Hostel Operations Monitoring using Agentic AI",
  "workflow": [
   "Student requests an outpass: They enter the reason, the destination and the expected return time.",
   "Parent confirms: When confirmation is needed, a one-time code goes to the parent’s email.",
   "Warden decides: The request appears in the warden’s queue to approve or reject.",
   "Security records the exit: The guard logs the student leaving and returning at the gate.",
   "Agent watches the clock: The outpass agent compares the return time with the current time, allowing a grace period.",
   "Alerts go out: If the student is overdue, the student and parent are emailed and the case is marked with a risk level."
  ],
  "cover_url": "src/assets/project-covers/hostel-connect.webp",
  "published": true,
  "categories": [
   "ai",
   "fullstack"
  ],
  "github_url": "https://github.com/navarojreddy48/HostelConnect",
  "card_text": "Outpasses, leave, complaints, rooms and visitors for five roles, watched over by monitoring agents.",
  "card_tech": "React · Python · Flask · MySQL",
  "cover_alt": "Hostel Connect home page with a live activity panel",
  "facts": [
   "Date: Apr 2026",
   "Type: Full-stack platform with monitoring agents",
   "Users: 5 roles",
   "Status: Live"
  ],
  "architecture_intro": "A React app talks to a Flask API backed by MySQL. The monitoring agents run beside the API and write their alerts to the same database.",
  "architecture": [
   "Users: Student | Warden | Admin | Technician | Security",
   "Frontend: React and Vite = Separate routes and layout for each role",
   "Backend: Flask REST API = Requests, approvals, role checks and audit log",
   "Monitoring agents: Outpass = Late returns | Leave = Long waits and frequent leave | Complaint = Priority and delays | Security = Risk scores and incidents",
   "Data and messages: MySQL = 30 tables | Email = Parent OTP and overdue notices"
  ]
 },
 {
  "meta": "Computer vision · May 2025",
  "slug": "cotton-leaf",
  "stack": [
   "Backend: Python, Flask, Gunicorn",
   "Computer vision: OpenCV, NumPy",
   "Frontend: HTML, CSS, JavaScript",
   "Hosting: Render"
  ],
  "title": "Cotton Leaf Disease Prediction with OpenCV",
  "details": [
   "Reasons, not just a label: Every check that fails is listed with its measurement.",
   "Color-coded outlines: Green for the leaf edge, red for damage and blue for possible insect holes.",
   "Clear photo guidance: The page explains how to take a photo that can be measured well.",
   "Helpful errors: If no leaf is found, the app says so and asks for a clearer photo."
  ],
  "gallery": [
   "# Before and after",
    "src/assets/hero/leaf.webp | The original leaf photo.",
   "src/assets/hero/leaf-marked.webp | The same leaf after analysis, with the damage outlined."
  ],
  "live_url": "https://cotton-leaf-disease-prediction-with.onrender.com/",
  "logo_url": "src/assets/project-logos/cotton-ai.svg",
  "overview": [
   "Leaf damage is easier to deal with when it is spotted early. This app takes one photo of a cotton leaf and answers three questions: does it look healthy, how much of it is damaged, and where is the damage?",
   "It works with classic image processing, not a trained neural network. OpenCV separates the leaf from the background, then measures its colors and shapes. Every result can be traced back to a number, such as the share of the leaf that has turned yellow.",
   "The app marks the leaf as healthy or showing signs of disease. It does not name a specific disease, so it is a first check and not a confirmed diagnosis."
  ],
  "page_url": "projects/cotton-leaf.html",
  "position": 3,
  "subtitle": "A first health check for a cotton leaf, from one photo",
  "workflow": [
   "Upload: The user picks a clear photo of a single leaf.",
   "Find the leaf: The photo is converted to HSV, green areas are masked, and the largest shape is kept as the leaf.",
   "Measure healthy area: Healthy green pixels are counted as a share of the leaf.",
   "Look for damage: Yellowing, brown spots, possible insect holes and other damaged patches are measured. Specks below 0.2% of the leaf are ignored as noise.",
   "Decide: If any measurement passes its limit, the leaf is marked as showing signs of disease, with the reasons listed.",
   "Show the result: The original and marked photos appear side by side with the numbers."
  ],
  "cover_url": "src/assets/project-covers/cotton-leaf.webp",
  "published": true,
  "categories": [
   "ai"
  ],
  "github_url": "https://github.com/navarojreddy48/CottoVision",
  "card_text": "A first health check for a cotton leaf, from one photo.",
  "card_tech": "Python · Flask · OpenCV · NumPy",
  "cover_alt": "Cotton leaf app results: signs of disease found, with damaged areas outlined on the leaf photo",
  "facts": [
   "Date: May 2025",
   "Type: Computer vision web app",
   "Input: One leaf photo",
   "Status: Live"
  ],
  "architecture_intro": "A small Flask app with one job. The photo passes through a chain of OpenCV steps and comes back with measurements and a marked copy.",
  "architecture": [
   "Browser: Upload page = Choose or drop a leaf photo",
   "Server: Flask = Saves the photo and starts the analysis",
   "Leaf isolation: HSV color space = Separates color from brightness | Green mask = Finds and cleans the leaf area | Largest contour = Picks out the leaf outline",
   "Damage checks: Yellowing = Over 5% of the leaf | Brown spots = Over 2% of the leaf | Possible holes = Dark centres inside the leaf | Damaged area = Over 3% of the leaf",
   "Result: Measurements = Healthy %, damaged % and spot count | Marked photo = Damage outlined in color"
  ]
 },
 {
  "meta": "Team project · Full-stack · Apr 2026",
  "slug": "neurofleetx",
  "stack": [
   "Frontend: React, TypeScript, Vite, Tailwind CSS, Framer Motion",
   "Maps and charts: Leaflet, Recharts",
   "Backend: Java 17, Spring Boot, Spring Security, Spring Data JPA",
   "Database: MySQL",
   "Authentication: JWT",
   "Build: Maven"
  ],
  "title": "NeuroFleetX",
  "details": [
   "Four workspaces: Every role sees only the pages it needs.",
   "Map-based views: Route and traffic pages are built on interactive maps of India.",
   "Realistic simulation: Vehicles speed up, brake and turn within limits, and stop when they run out of charge or fuel.",
   "Structured data model: Trips, bookings, payments, telemetry and maintenance each have their own tables."
  ],
  "gallery": [
   "src/assets/project-shots/neurofleetx-route.webp | Route optimization page with the national fleet map.",
   "src/assets/project-shots/neurofleetx-traffic.webp | Traffic analytics with zone counts and congestion alerts. Sample data.",
   "src/assets/project-shots/neurofleetx-alerts.webp | Fleet alerts sorted by severity. Sample data."
  ],
  "live_url": "",
  "logo_url": "src/assets/project-logos/neurofleetx.svg",
  "overview": [
   "NeuroFleetX is a fleet management platform for city transport. It brings vehicles, drivers, trips, traffic and earnings into one system, with a separate workspace for admins, fleet managers, drivers and customers.",
   "This was a team project. **I worked on the frontend and database management.**",
   "There was no real fleet to connect to, so the backend includes a simulator. Every two seconds it moves each vehicle, changes its speed and updates its battery or fuel level, which lets the live screens be built and tested. The dashboards pictured here show sample data."
  ],
  "page_url": "projects/neurofleetx.html",
  "position": 4,
  "subtitle": "AI-Driven Fleet Management for Urban Transportation",
  "workflow": [
   "Sign in: The user signs in and receives a JWT that carries their identity.",
   "Open the right workspace: The app sends each role to its own dashboard and blocks the others.",
   "Generate vehicle readings: The simulator updates position, speed, and battery or fuel for every vehicle not in maintenance.",
   "Save the reading: The backend stores the reading as history and updates the vehicle’s latest state.",
   "Refresh the screen: The fleet page asks for new data every two seconds, so vehicle cards stay current.",
   "Plan and respond: Managers use the route map, traffic view and alerts to decide what to do next."
  ],
  "cover_url": "src/assets/project-covers/neurofleetx.webp",
  "published": true,
  "categories": [
   "ai",
   "fullstack"
  ],
  "github_url": "https://github.com/navarojreddy48/NeuroFleetX",
  "card_text": "Fleet management with a national map, route planning, traffic analytics and alerts.",
  "card_tech": "React · TypeScript · Java · Spring Boot · MySQL",
  "cover_alt": "NeuroFleetX fleet manager dashboard showing sample fleet data",
  "facts": [
   "Date: Apr 2026",
   "Type: Team project, full-stack",
   "My role: Frontend and database management",
   "Users: 4 roles"
  ],
  "architecture_intro": "A React frontend calls a Spring Boot API secured with JWT. The simulator feeds vehicle readings through the same service the API uses.",
  "architecture": [
   "Users: Admin = Users, reports and settings | Fleet manager = Vehicles, routes and alerts | Driver = Trips and earnings | Customer = Trip planning and bookings",
   "Frontend: React and Tailwind CSS = Role-based routes and dashboards | Leaflet = Maps and heatmaps | Recharts = Trip and usage charts",
   "Security: Spring Security and JWT = Checks the token and role on each request",
   "Backend: Spring Boot REST API = Vehicles, drivers, trips and traffic | Telemetry simulator = New readings every 2 seconds",
   "Data: MySQL = 16 tables, accessed through Spring Data JPA"
  ]
 },
 {
  "meta": "Full-stack · Feb 2026",
  "slug": "price-watcher",
  "stack": [
   "Frontend: React, Vite, Tailwind CSS, Recharts, Axios",
   "Backend: Python, Flask, APScheduler",
   "Scraping: BeautifulSoup, Requests",
   "Database: MySQL",
   "Authentication: JWT"
  ],
  "title": "Restaurant Competitor Price Watcher",
  "details": [
   "Price suggestions: The three dishes furthest from the competitor price are listed, with the reason for each.",
   "Trend charts: A 7-day view shows how your price and the competitor price have moved.",
   "Separate restaurants: Each restaurant sees only its own dishes, competitors and alerts.",
   "Admin and staff roles: Only admins can change competitors or manage staff."
  ],
  "gallery": [
   "src/assets/project-shots/price-dashboard.webp | Admin dashboard with the price comparison and 7-day trend.",
   "src/assets/project-shots/price-competitors.webp | Competitor list, where an admin can pause tracking or scrape on demand.",
   "src/assets/project-shots/price-staff.webp | The staff view of the same dashboard."
  ],
  "live_url": "",
  "logo_url": "src/assets/project-logos/pricewatcher.svg",
  "overview": [
   "Restaurants often set prices without knowing what the place next door charges. Price Watcher collects competitor menu prices on a schedule, compares them with your own, and points out the dishes worth a second look.",
   "An admin sets up the restaurant, adds dishes and competitors, and creates staff accounts. Staff can follow prices and trends without changing the setup.",
   "For development, the scheduled scraper reads six mock competitor menus that ship with the project. That made it possible to test price changes and alerts safely, without scraping real businesses."
  ],
  "page_url": "projects/price-watcher.html",
  "position": 5,
  "subtitle": "Competitor menu prices, tracked and compared",
  "workflow": [
   "Set up: The admin adds their dishes, their prices and the competitors to follow.",
   "Collect: Every 5 minutes the scheduler scrapes each competitor menu. An admin can also start a scrape by hand.",
   "Match: Scraped dishes are matched by name with the restaurant’s own menu.",
   "Record: New competitor prices are saved, and each one is added to the price history.",
   "Alert: If a competitor price has dropped, an alert shows the old and new price.",
   "Suggest: The dashboard compares prices and suggests a change when the gap is more than 2%."
  ],
  "cover_url": "src/assets/project-covers/price-watcher.webp",
  "published": true,
  "categories": [
   "fullstack"
  ],
  "github_url": "https://github.com/navarojreddy48/PriceWatcher_AI",
  "card_text": "Competitor menu prices, tracked and compared, with a seven-day trend.",
  "card_tech": "React · Python · Flask · BeautifulSoup · MySQL",
  "cover_alt": "Price Watcher analytics page with price trend and dish comparison charts",
  "facts": [
   "Date: Feb 2026",
   "Type: Full-stack web app",
   "Users: Admin and staff",
   "Data: Six mock competitor sites"
  ],
  "architecture_intro": "A scheduler drives the data side while a React dashboard reads the results through a secured Flask API.",
  "architecture": [
   "Sources: Competitor menus = Six mock HTML pages",
   "Collection: APScheduler = Runs every 5 minutes | BeautifulSoup scraper = Reads dish names and prices",
   "Storage: MySQL = Dishes, competitors, price history, alerts and users",
   "Backend: Flask REST API = JWT sign-in with admin and staff roles",
   "Frontend: React dashboard = Price table, trends, alerts and suggestions"
  ]
 },
 {
  "meta": "Freelance · Desktop app · Dec 2026",
  "slug": "shopdesk",
  "stack": [
   "Desktop: Electron, Windows installer",
   "Frontend: React, TypeScript, Tailwind CSS",
   "Database: SQLite",
   "Validation and security: Zod, Argon2id, AES-256-GCM",
   "Documents: ExcelJS, PDF",
   "Testing: Node.js test runner, Testing Library, Playwright"
  ],
  "title": "ShopDesk",
  "details": [
   "Money is never rounded by accident: Amounts are calculated as whole paise, so CGST, SGST and discounts always add up to the bill total.",
   "No double bills: Each sale carries its own request number. Pressing save twice still creates one bill.",
   "Built for the keyboard: Function keys cover products, customers, payment, review and printing. Unfinished bills are saved as drafts.",
   "Backups that can be trusted: Encrypted copies are made every hour while the app is open. One can be kept on a USB drive, and a bad update can be undone.",
   "Books that stay correct: Past months can be locked. Wrong entries are reversed with a linked entry and a reason, not deleted.",
   "Tested: More than 160 automated tests cover tax, stock, payments, backups and year opening."
  ],
  "gallery": [
   "src/assets/project-shots/shopdesk-bill.webp | Reviewing a bill before it is saved, with GST split and the customer’s previous balance.",
   "src/assets/project-shots/shopdesk-invoice.webp | A half-page tax invoice, ready to print or save as PDF.",
   "src/assets/project-shots/shopdesk-stock.webp | Stock by product and batch, with expiry alerts and reorder suggestions.",
   "src/assets/project-shots/shopdesk-gst.webp | GST sales register for the financial year. The shop, customers and figures shown are all samples."
  ],
  "live_url": "",
  "logo_url": "src/assets/project-logos/shopdesk.svg",
  "overview": [
   "ShopDesk is billing software for shops that sell fertilizer, seed and pesticide. It handles the whole counter: GST bills, purchases, stock by batch, customer dues, the cash book and reports for each financial year.",
   "These shops have needs that general billing apps often miss. Products expire, farmers buy on credit and pay later, and dues are followed up village by village. The owner also needs to work when the internet is down, so every record stays on the shop’s own computer.",
   "It installs like any Windows program. The owner starts official billing after an accountant has approved the bills, and from then on a GST bill can’t be saved with a missing HSN code or tax rate."
  ],
  "page_url": "projects/shopdesk.html",
  "position": 6,
  "subtitle": "Billing, stock and accounts for a farm supplies shop",
  "workflow": [
   "Receive stock: A supplier bill adds products by batch, with manufacturing and expiry dates.",
   "Start a bill: The owner finds the customer by phone, name or village, and sees any previous balance.",
   "Add products: Rates and GST fill in automatically. The oldest usable batch is picked first, or one can be chosen by hand.",
   "Take payment: Cash, UPI, card and credit can be combined on one bill.",
   "Review and confirm: The bill, stock and customer balance are saved together, or not at all.",
   "Print and follow up: The invoice prints in English or Telugu, and unpaid amounts move to the customer’s ledger."
  ],
  "cover_url": "src/assets/project-covers/shopdesk.webp",
  "published": true,
  "categories": [
   "fullstack"
  ],
  "github_url": "https://github.com/navarojreddy48/ShopDesk",
  "card_text": "Billing, stock and accounts for a farm supplies shop, working fully offline.",
  "card_tech": "Electron · React · TypeScript · SQLite",
  "cover_alt": "ShopDesk dashboard with daily sales, monthly performance and recent bills, using sample data",
  "facts": [
   "Date: Dec 2026",
   "Type: Freelance Windows desktop app",
   "Users: One owner, one PC",
   "Status: In use at a shop"
  ],
  "architecture_intro": "There is no server. The screens run in a locked-down window and can only ask the desktop process to do things. That process checks each request and writes to a local database.",
  "architecture": [
   "Screens: React and TypeScript = Billing, purchases, stock, accounts and reports",
   "Secure bridge: Electron preload = A fixed list of commands, with no direct file or database access",
   "Desktop process: Validation = Zod schemas and sign-in checks | Business rules = GST, stock, dues and year opening",
   "Storage: SQLite = Bills, stock movements and ledgers | Encrypted backups = AES-256-GCM snapshots",
   "Output: Invoices = Half-page, A4, A5 and 80 mm thermal | Exports = PDF and Excel"
  ]
 },
 {
  "meta": "Android app · Dec 2026",
  "slug": "samvahi",
  "stack": [
   "App: Flutter, Dart, Riverpod, GoRouter",
   "Local data: Drift, SQLite, SQLCipher",
   "Server: Supabase, PostgreSQL, Edge Functions",
   "Sign-in and notifications: Google sign-in, Firebase Cloud Messaging",
   "Testing: Flutter tests, Database tests, GitHub Actions"
  ],
  "title": "Samvahi",
  "details": [
   "Exact amounts: Money is stored as whole paise, never as decimals, and balances are always worked out from the records.",
   "Safe to retry: Each write carries its own ID, so sending it again after a lost connection doesn’t record it twice.",
   "One set of balance tests: The app and the database run the same test cases, so both calculate balances the same way.",
   "No silent fallback: If the encrypted database can’t be opened, the app stops. It never replaces your records with an empty file."
  ],
  "gallery": [
   "src/assets/project-shots/samvahi-screens.webp | Settings in the dark theme, and the home screen in the light theme. The amounts are samples."
  ],
  "live_url": "https://github.com/navarojreddy48/samvahi/releases/download/v0.4.0/samvahi-0.4.0.apk",
  "logo_url": "src/assets/project-logos/samvahi.svg",
  "overview": [
   "Money between friends and family usually lives in chat messages and memory. Samvahi keeps it in one place and answers five questions: what is mine, what I’m holding for others, what others hold for me, what I owe and what I’m owed.",
   "Private records work with no account and no connection. If money is lent both ways with one person, it cancels out and only the difference is shown. Two people can also link with a 6-digit code or a QR code, so new loans between them are approved by both, and shared groups split bills.",
   "With Google sign-in, records are also saved online. That copy is protected by the sign-in, not by a passphrase, so whoever runs the server can read it. A guest’s records stay on the phone.",
   "The app never moves, holds or lends money. It is a small free release that has not had an independent security or legal review."
  ],
  "page_url": "projects/samvahi.html",
  "position": 7,
  "subtitle": "Private records of money between you and people you know",
  "workflow": [
   "Add a private record: Note money lent or borrowed, with a due date and a reminder. No account is needed.",
   "Invite someone: Sign in with Google and link a person with a 6-digit code or a QR code. One group code lets several people ask to join, and the admin approves each one.",
   "Add a shared entry: It is saved on the phone first and sent when there is a connection.",
   "The other person decides: An entry counts only after they approve it, so both people see the same balance.",
   "Settle up: The receiver confirms a payment. Mistakes are handled with disputes and corrections.",
   "Back up: Signed-in records are saved online and come back on a new phone. A passphrase-protected backup file works without an account."
  ],
  "cover_url": "src/assets/project-covers/samvahi.webp",
  "published": true,
  "categories": [
   "fullstack"
  ],
  "github_url": "https://github.com/navarojreddy48/samvahi",
  "card_text": "Private, offline-first records of money between you and people you know.",
  "card_tech": "Flutter · Dart · SQLCipher · Supabase · PostgreSQL",
  "cover_alt": "Samvahi home screen in dark and light themes, showing money lent, borrowed and shared in groups, using sample data",
  "facts": [
   "Date: Dec 2026",
   "Type: Android app",
   "Runs on: Android 8 or later, for adults",
   "Status: Version 0.4.0, free release"
  ],
  "architecture_intro": "A guest’s records stay on the phone, and a signed-in person’s are also saved online. Shared money lives on a server that checks every change, and the app can only read those tables.",
  "architecture": [
   "App: Flutter and Riverpod = Home, People, Groups and Activity",
   "On the phone: Drift over SQLCipher = Encrypted private records | Android Keystore = Protects the database keys | Outbox = Shared entries waiting to be sent",
   "Server: Database functions = Check permission and version for each change | Google sign-in = Needed for online backup, shared accounts and groups",
   "Data: Supabase PostgreSQL = Row-level security on shared records",
   "Notifications: Edge Function and Firebase = No amounts or notes in the message"
  ]
 },
 {
  "meta": "Android app · Dec 2026",
  "slug": "aegisvault",
  "stack": [
   "App: Kotlin, Jetpack Compose",
   "Encryption: Google Tink, Bouncy Castle, Argon2id, XChaCha20-Poly1305, AES-GCM",
   "Android security: Android Keystore, Biometric unlock",
   "Testing: JUnit, Robolectric"
  ],
  "title": "AegisVault",
  "details": [
   "No internet permission: The app can’t send files anywhere by itself. They leave only when the owner exports, shares, prints or backs them up.",
   "A new key each time: Every imported file and every note save gets a fresh random key.",
   "Tampering is detected: Files that were changed or damaged are refused instead of being shown.",
   "Tested: More than 240 automated tests cover the app, and its encryption comes from Google Tink and Bouncy Castle."
  ],
  "gallery": [
   "src/assets/project-shots/aegisvault-setup.webp | The welcome screen, and choosing how a new vault is protected.",
   "src/assets/project-shots/aegisvault-inside.webp | Documents in the Blackbox vault, and its settings. The files are samples."
  ],
  "live_url": "https://github.com/navarojreddy48/AegisVault/releases/latest/download/AegisVault.apk",
  "logo_url": "src/assets/project-logos/aegisvault.webp",
  "overview": [
   "AegisVault is a private place on a phone for ID documents, financial papers, personal photos, videos and notes. Everything is encrypted before it is saved, and opens only when the vault is unlocked.",
   "It works fully offline. There is no account, no cloud, no ads and no tracking, and the app doesn’t ask for internet access.",
   "It has two vaults. Blackbox is for everyday files and opens with a passphrase or fingerprint. Fortress also needs a key held in the phone’s security hardware, so copying its files to another device isn’t enough to open them.",
   "It also keeps saved logins and the 6-digit codes many websites ask for, which work offline and can be added by scanning a QR code.",
   "The app has not been independently audited. Its known limits are written down in the repository."
  ],
  "page_url": "projects/aegisvault.html",
  "position": 8,
  "subtitle": "An offline, encrypted vault for notes, photos, documents and videos",
  "workflow": [
   "Create a vault: Choose Blackbox, Fortress or both, and set a passphrase for each.",
   "Write down the recovery code: It opens the vault without the passphrase, and nobody can reset a vault. It can be split into three parts, and any two make the code.",
   "Add files: Import or share files into the vault, write a note, save a login, or scan a page with the camera.",
   "Open them inside the app: Images, PDFs, text and videos are checked and shown without saving an unencrypted copy.",
   "Lock: The vault locks itself, screenshots are blocked, and wrong passphrases bring a growing delay.",
   "Back up: An encrypted backup and the recovery code restore the files on a new phone."
  ],
  "cover_url": "src/assets/project-covers/aegisvault.webp",
  "published": true,
  "categories": [],
  "github_url": "https://github.com/navarojreddy48/AegisVault",
  "card_text": "An offline, encrypted vault for notes, photos, documents and videos.",
  "card_tech": "Kotlin · Jetpack Compose · Google Tink · Argon2id",
  "cover_alt": "AegisVault unlock screen, and the Blackbox vault home with notes, images, documents and videos",
  "facts": [
   "Date: Dec 2026",
   "Type: Android app",
   "Runs on: Android 11 or later",
   "Status: Version 1.4.1, free release"
  ],
  "architecture_intro": "Nothing leaves the phone, so the design is about keys. The passphrase unlocks one key, which unlocks a separate key for every file.",
  "architecture": [
   "App: Kotlin and Jetpack Compose = Notes, logins, viewers, camera scan, folders and Trash",
   "Unlocking: Argon2id = Turns the passphrase into a key | Android Keystore = Hardware key for Fortress and fingerprint",
   "Encryption: XChaCha20-Poly1305 = Keys and the file list | AES-GCM streaming = Files and notes, each with its own key",
   "Storage: Blackbox = Everyday private files | Fortress = Most sensitive files",
   "Recovery: Encrypted backup = Opens only with the recovery code"
  ]
 }
]$content$);

insert into public.skill_groups (items, title, position, published)
select items, title, position, published from jsonb_populate_recordset(null::public.skill_groups, $content$[
 {
  "items": [
   "Python",
   "Java",
   "JavaScript",
   "TypeScript",
   "SQL"
  ],
  "title": "Languages",
  "position": 1,
  "published": true
 },
 {
  "items": [
   "PyTorch",
   "TensorFlow",
   "Keras",
   "scikit-learn",
   "OpenCV",
   "Grad-CAM",
   "SHAP",
   "Agentic AI",
   "CNNs",
   "NumPy",
   "Pandas",
   "Feature Engineering",
   "Model Training & Evaluation"
  ],
  "title": "AI & Machine Learning",
  "position": 2,
  "published": true
 },
 {
  "items": [
   "Data Structures & Algorithms",
   "Object-Oriented Programming"
  ],
  "title": "Core Concepts",
  "position": 3,
  "published": true
 },
 {
  "items": [
   "MySQL",
   "PostgreSQL",
   "Git",
   "GitHub",
   "Jupyter Notebook",
   "Visual Studio Code",
   "Google Colab",
   "AWS (basics)"
  ],
  "title": "Databases & Tools",
  "position": 4,
  "published": true
 },
 {
  "items": [
   "HTML",
   "CSS",
   "React.js",
   "Flask",
   "FastAPI",
   "Spring Boot",
   "REST APIs",
   "JWT Authentication"
  ],
  "title": "Web Development",
  "position": 5,
  "published": true
 }
]$content$);

insert into public.experiences (title, period, points, link_url, position, published, link_label, organization)
select title, period, points, link_url, position, published, link_label, organization from jsonb_populate_recordset(null::public.experiences, $content$[
 {
  "title": "Freelance Software Developer - ShopDesk",
  "period": "Dec 2026",
  "points": [
   "Developed a Windows billing app covering GST invoices, purchases, stock by batch and expiry, customer dues, the cash book and yearly reports.",
   "Built it to work fully offline, with encrypted backups and invoices in English and Telugu.",
   "Worked with Electron, React, TypeScript and SQLite."
  ],
  "link_url": "projects/shopdesk.html",
  "position": 1,
  "published": true,
  "link_label": "View project overview",
  "organization": "Billing software for a farm supplies shop"
 },
 {
  "title": "Virtual Intern - Infosys Springboard",
  "period": "Feb - Apr 2026",
  "points": [
   "Developed a full-stack fleet management platform with six modules: vehicles, drivers, trips, live tracking, traffic analytics and earnings.",
   "Connected the React frontend to a Spring Boot backend and MySQL database through REST APIs, with JWT sign-in and role-based access.",
   "Worked with React, Vite, Tailwind CSS, Java, Spring Boot and MySQL."
  ],
  "link_url": "src/assets/certificates/infosys-springboard.webp",
  "position": 2,
  "published": true,
  "link_label": "View certificate",
  "organization": ""
 }
]$content$);

insert into public.education (score, title, course, period, position, published, score_label)
select score, title, course, period, position, published, score_label from jsonb_populate_recordset(null::public.education, $content$[
 {
  "score": "8.86",
  "title": "MLR Institute of Technology, Dundigal, Hyderabad",
  "course": "B.Tech in Computer Science Engineering (AIML)",
  "period": "2023 - 2027",
  "position": 1,
  "published": true,
  "score_label": "CGPA (ongoing)"
 },
 {
  "score": "97.7",
  "title": "Narayana Junior College, Saroor Nagar, Hyderabad",
  "course": "MPC, Telangana State Board of Intermediate Education",
  "period": "2021 - 2023",
  "position": 2,
  "published": true,
  "score_label": "Percentage"
 },
 {
  "score": "10.0",
  "title": "Narayana Concept School, Meerpet, Hyderabad",
  "course": "SSC",
  "period": "2020 - 2021",
  "position": 3,
  "published": true,
  "score_label": "CGPA"
 }
]$content$);

insert into public.certificates (meta, title, position, badge_url, image_url, published, description, second_image_url)
select meta, title, position, badge_url, image_url, published, description, second_image_url from jsonb_populate_recordset(null::public.certificates, $content$[
 {
  "meta": "14 Nov 2026 · Pearson MePro",
  "title": "Pearson MePro Level 10 Completion Certificate",
  "position": 1,
  "badge_url": "src/assets/certificates/pearson-mepro-level-10.svg",
  "image_url": "src/assets/certificates/pearson-mepro-level-10.webp",
  "published": true,
  "description": "Successfully completed MePro Level 10.",
  "second_image_url": ""
 },
 {
  "meta": "Certificate",
  "title": "DSA SCALER",
  "position": 2,
  "badge_url": "",
  "image_url": "src/assets/certificates/dsa-scaler.webp",
  "published": true,
  "description": "Certificate covering data structures and algorithms practice through structured problem solving.",
  "second_image_url": ""
 },
 {
  "meta": "Feb - Apr 2026",
  "title": "Infosys Springboard Virtual Intern",
  "position": 3,
  "badge_url": "",
  "image_url": "src/assets/certificates/infosys-springboard.webp",
  "published": true,
  "description": "Certificate for full-stack web application development, frontend-backend integration, database connectivity, debugging, testing, and deployment practices.",
  "second_image_url": ""
 },
 {
  "meta": "Jan 2026",
  "title": "Oracle Java Foundations (LinkedIn Learning)",
  "position": 4,
  "badge_url": "",
  "image_url": "src/assets/certificates/oracle-java-foundations.webp",
  "published": true,
  "description": "Covered core Java concepts including control flow, data types, and object-oriented principles with practical coding and debugging experience.",
  "second_image_url": ""
 },
 {
  "meta": "Oct 2025",
  "title": "Agentic AI: AI Agents",
  "position": 5,
  "badge_url": "",
  "image_url": "src/assets/certificates/agentic-ai.webp",
  "published": true,
  "description": "Built foundation in autonomous decision-making, task planning, and goal-driven execution with hands-on intelligent agent workflows in Python.",
  "second_image_url": ""
 },
 {
  "meta": "Mar 2025",
  "title": "Python Programming (Cisco Networking Academy)",
  "position": 6,
  "badge_url": "",
  "image_url": "src/assets/certificates/cisco-python.webp",
  "published": true,
  "description": "Strengthened Python fundamentals including functions, control flow, and data structures through practical implementation exercises.",
  "second_image_url": "src/assets/certificates/cisco-python-2.webp"
 }
]$content$);

insert into public.events (title, position, image_url, published, description)
select title, position, image_url, published, description from jsonb_populate_recordset(null::public.events, $content$[
 {
  "title": "Fire Flow",
  "position": 1,
  "image_url": "src/assets/certificates/fire-flow.webp",
  "published": true,
  "description": "Technical event by GDGC MLRIT. Solved timed technical challenges."
 },
 {
  "title": "Code Battle 2K25",
  "position": 2,
  "image_url": "src/assets/certificates/code-battle-2k25.webp",
  "published": true,
  "description": "National-level hackathon at KLS VDIT. Built and presented a technical solution against the clock."
 },
 {
  "title": "Hack with AI",
  "position": 3,
  "image_url": "src/assets/certificates/hack-with-ai.webp",
  "published": true,
  "description": "AI-focused hackathon at KLH Hyderabad. Applied AI and ML concepts to a real-world problem."
 },
 {
  "title": "AWS Cloud Trek Workshop",
  "position": 4,
  "image_url": "src/assets/certificates/aws-cloud-trek.webp",
  "published": true,
  "description": "Workshop at MLR Institute of Technology. Hands-on exposure to AWS cloud deployment and scaling."
 },
 {
  "title": "Google Cloud",
  "position": 5,
  "image_url": "src/assets/certificates/google-cloud.webp",
  "published": true,
  "description": "Learned to use Google Cloud's developer tools."
 }
]$content$);

commit;
