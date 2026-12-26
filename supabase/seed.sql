-- The content that was on the website when the database was added.
-- Run once, after setup.sql.

begin;

insert into public.profile (tagline, tagline_more, hero_text, about, projects_intro, cgpa, graduation, email, github_url, linkedin_url)
select tagline, tagline_more, hero_text, about, projects_intro, cgpa, graduation, email, github_url, linkedin_url from jsonb_populate_recordset(null::public.profile, $content$[
 {
  "tagline": "I teach models to see.",
  "tagline_more": "I build the apps around them.",
  "hero_text": "I build machine learning models, full-stack web apps and agentic AI systems. Computer science student at MLR Institute of Technology, working across machine learning, agentic AI and full-stack web. From a cotton leaf health check to a five-role hostel platform, I like projects that end in something people can open and use.",
  "about": [
   "I’m a B.Tech student in Computer Science Engineering (AIML) at MLR Institute of Technology, Hyderabad. Most of what I know came from building: image-processing tools in Python and OpenCV, then full web apps in React, Flask, MySQL and Java.",
   "The part I like best is the join between the two. A model only matters once someone can reach it through a clean interface."
  ],
  "projects_intro": "A multimodal Alzheimer’s classifier, a leaf health checker, a hostel platform with monitoring agents, freelance billing software, a fleet dashboard, a price tracker and two private Android apps. Filter by the side of the stack you care about.",
  "cgpa": "8.86",
  "graduation": "2027",
  "email": "navarojreddy48@gmail.com",
  "github_url": "https://github.com/navarojreddy48",
  "linkedin_url": "https://www.linkedin.com/in/navarojreddy48"
 }
]$content$);

insert into public.projects (slug, title, meta, categories, cover_url, logo_url, live_url, github_url, page_url, position, published)
select slug, title, meta, categories, cover_url, logo_url, live_url, github_url, page_url, position, published from jsonb_populate_recordset(null::public.projects, $content$[
 {
  "slug": "neuroinsight",
  "title": "NeuroInsight",
  "meta": "AI & full-stack · Nov 2026",
  "categories": [
   "ai",
   "fullstack"
  ],
  "cover_url": "src/assets/project-covers/neuroinsight.webp",
  "logo_url": "src/assets/project-logos/neuroinsight.svg",
  "live_url": "",
  "github_url": "https://github.com/navarojreddy48/NeuroInsight",
  "page_url": "projects/neuroinsight.html",
  "position": 1,
  "published": true
 },
 {
  "slug": "shopdesk",
  "title": "ShopDesk",
  "meta": "Freelance · Desktop app · Dec 2026",
  "categories": [
   "fullstack"
  ],
  "cover_url": "src/assets/project-covers/shopdesk.webp",
  "logo_url": "src/assets/project-logos/shopdesk.svg",
  "live_url": "",
  "github_url": "https://github.com/navarojreddy48/ShopDesk",
  "page_url": "projects/shopdesk.html",
  "position": 2,
  "published": true
 },
 {
  "slug": "hostel-connect",
  "title": "Hostel Connect",
  "meta": "AI & full-stack · Apr 2026",
  "categories": [
   "ai",
   "fullstack"
  ],
  "cover_url": "src/assets/project-covers/hostel-connect.webp",
  "logo_url": "src/assets/project-logos/hostelconnect.svg",
  "live_url": "https://hostelconnect.site/",
  "github_url": "https://github.com/navarojreddy48/HostelConnect",
  "page_url": "projects/hostel-connect.html",
  "position": 3,
  "published": true
 },
 {
  "slug": "cotton-leaf",
  "title": "Cotton Leaf Disease Prediction with OpenCV",
  "meta": "Computer vision · May 2025",
  "categories": [
   "ai"
  ],
  "cover_url": "src/assets/project-covers/cotton-leaf.webp",
  "logo_url": "src/assets/project-logos/cotton-ai.svg",
  "live_url": "https://cotton-leaf-disease-prediction-with.onrender.com/",
  "github_url": "https://github.com/navarojreddy48/CottoVision",
  "page_url": "projects/cotton-leaf.html",
  "position": 4,
  "published": true
 },
 {
  "slug": "neurofleetx",
  "title": "NeuroFleetX",
  "meta": "Team project · Full-stack · Apr 2026",
  "categories": [
   "ai",
   "fullstack"
  ],
  "cover_url": "src/assets/project-covers/neurofleetx.webp",
  "logo_url": "src/assets/project-logos/neurofleetx.svg",
  "live_url": "",
  "github_url": "https://github.com/navarojreddy48/NeuroFleetX",
  "page_url": "projects/neurofleetx.html",
  "position": 5,
  "published": true
 },
 {
  "slug": "price-watcher",
  "title": "Restaurant Competitor Price Watcher",
  "meta": "Full-stack · Feb 2026",
  "categories": [
   "fullstack"
  ],
  "cover_url": "src/assets/project-covers/price-watcher.webp",
  "logo_url": "src/assets/project-logos/pricewatcher.svg",
  "live_url": "",
  "github_url": "https://github.com/navarojreddy48/PriceWatcher_AI",
  "page_url": "projects/price-watcher.html",
  "position": 6,
  "published": true
 },
 {
  "slug": "samvahi",
  "title": "Samvahi",
  "meta": "Android app · Dec 2026",
  "categories": [
   "fullstack"
  ],
  "cover_url": "src/assets/project-covers/samvahi.webp",
  "logo_url": "src/assets/project-logos/samvahi.svg",
  "live_url": "https://navarojreddy48.github.io/samvahi/",
  "github_url": "https://github.com/navarojreddy48/samvahi",
  "page_url": "projects/samvahi.html",
  "position": 7,
  "published": true
 },
 {
  "slug": "aegisvault",
  "title": "AegisVault",
  "meta": "Android app · Dec 2026",
  "categories": [],
  "cover_url": "src/assets/project-covers/aegisvault.webp",
  "logo_url": "src/assets/project-logos/aegisvault.webp",
  "live_url": "https://github.com/navarojreddy48/AegisVault/releases/latest",
  "github_url": "https://github.com/navarojreddy48/AegisVault",
  "page_url": "projects/aegisvault.html",
  "position": 8,
  "published": true
 }
]$content$);

insert into public.skill_groups (title, items, position, published)
select title, items, position, published from jsonb_populate_recordset(null::public.skill_groups, $content$[
 {
  "title": "Languages",
  "items": [
   "Python",
   "Java",
   "JavaScript",
   "TypeScript",
   "SQL"
  ],
  "position": 1,
  "published": true
 },
 {
  "title": "AI & Machine Learning",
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
  "position": 2,
  "published": true
 },
 {
  "title": "Core Concepts",
  "items": [
   "Data Structures & Algorithms",
   "Object-Oriented Programming"
  ],
  "position": 3,
  "published": true
 },
 {
  "title": "Databases & Tools",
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
  "position": 4,
  "published": true
 },
 {
  "title": "Web Development",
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
  "position": 5,
  "published": true
 }
]$content$);

insert into public.experiences (title, organization, period, points, link_url, link_label, position, published)
select title, organization, period, points, link_url, link_label, position, published from jsonb_populate_recordset(null::public.experiences, $content$[
 {
  "title": "Freelance Software Developer - ShopDesk",
  "organization": "Billing software for a farm supplies shop",
  "period": "Dec 2026",
  "points": [
   "Developed a Windows billing app covering GST invoices, purchases, stock by batch and expiry, customer dues, the cash book and yearly reports.",
   "Built it to work fully offline, with encrypted backups and invoices in English and Telugu.",
   "Worked with Electron, React, TypeScript and SQLite."
  ],
  "link_url": "projects/shopdesk.html",
  "link_label": "Read the case study",
  "position": 1,
  "published": true
 },
 {
  "title": "Virtual Intern - Infosys Springboard",
  "organization": "",
  "period": "Feb - Apr 2026",
  "points": [
   "Developed a full-stack fleet management platform with six modules: vehicles, drivers, trips, live tracking, traffic analytics and earnings.",
   "Connected the React frontend to a Spring Boot backend and MySQL database through REST APIs, with JWT sign-in and role-based access.",
   "Worked with React, Vite, Tailwind CSS, Java, Spring Boot and MySQL."
  ],
  "link_url": "src/assets/certificates/infosys-springboard.webp",
  "link_label": "View certificate",
  "position": 2,
  "published": true
 }
]$content$);

insert into public.education (title, course, period, score, score_label, position, published)
select title, course, period, score, score_label, position, published from jsonb_populate_recordset(null::public.education, $content$[
 {
  "title": "MLR Institute of Technology, Dundigal, Hyderabad",
  "course": "B.Tech in Computer Science Engineering (AIML)",
  "period": "2023 - 2027",
  "score": "8.86",
  "score_label": "CGPA (ongoing)",
  "position": 1,
  "published": true
 },
 {
  "title": "Narayana Junior College, Saroor Nagar, Hyderabad",
  "course": "MPC, Telangana State Board of Intermediate Education",
  "period": "2021 - 2023",
  "score": "97.7",
  "score_label": "Percentage",
  "position": 2,
  "published": true
 },
 {
  "title": "Narayana Concept School, Meerpet, Hyderabad",
  "course": "SSC",
  "period": "2020 - 2021",
  "score": "10.0",
  "score_label": "CGPA",
  "position": 3,
  "published": true
 }
]$content$);

insert into public.certificates (title, meta, description, image_url, second_image_url, badge_url, position, published)
select title, meta, description, image_url, second_image_url, badge_url, position, published from jsonb_populate_recordset(null::public.certificates, $content$[
 {
  "title": "Pearson MePro Level 10 Completion Certificate",
  "meta": "14 Nov 2026 · Pearson MePro",
  "description": "Successfully completed MePro Level 10.",
  "image_url": "src/assets/certificates/pearson-mepro-level-10.webp",
  "second_image_url": "",
  "badge_url": "src/assets/certificates/pearson-mepro-level-10.svg",
  "position": 1,
  "published": true
 },
 {
  "title": "DSA SCALER",
  "meta": "Certificate",
  "description": "Certificate covering data structures and algorithms practice through structured problem solving.",
  "image_url": "src/assets/certificates/dsa-scaler.webp",
  "second_image_url": "",
  "badge_url": "",
  "position": 2,
  "published": true
 },
 {
  "title": "Infosys Springboard Virtual Intern",
  "meta": "Feb - Apr 2026",
  "description": "Certificate for full-stack web application development, frontend-backend integration, database connectivity, debugging, testing, and deployment practices.",
  "image_url": "src/assets/certificates/infosys-springboard.webp",
  "second_image_url": "",
  "badge_url": "",
  "position": 3,
  "published": true
 },
 {
  "title": "Oracle Java Foundations (LinkedIn Learning)",
  "meta": "Jan 2026",
  "description": "Covered core Java concepts including control flow, data types, and object-oriented principles with practical coding and debugging experience.",
  "image_url": "src/assets/certificates/oracle-java-foundations.webp",
  "second_image_url": "",
  "badge_url": "",
  "position": 4,
  "published": true
 },
 {
  "title": "Agentic AI: AI Agents",
  "meta": "Oct 2025",
  "description": "Built foundation in autonomous decision-making, task planning, and goal-driven execution with hands-on intelligent agent workflows in Python.",
  "image_url": "src/assets/certificates/agentic-ai.webp",
  "second_image_url": "",
  "badge_url": "",
  "position": 5,
  "published": true
 },
 {
  "title": "Python Programming (Cisco Networking Academy)",
  "meta": "Mar 2025",
  "description": "Strengthened Python fundamentals including functions, control flow, and data structures through practical implementation exercises.",
  "image_url": "src/assets/certificates/cisco-python.webp",
  "second_image_url": "src/assets/certificates/cisco-python-2.webp",
  "badge_url": "",
  "position": 6,
  "published": true
 }
]$content$);

insert into public.events (title, description, image_url, position, published)
select title, description, image_url, position, published from jsonb_populate_recordset(null::public.events, $content$[
 {
  "title": "Fire Flow",
  "description": "Technical event by GDGC MLRIT. Solved timed technical challenges.",
  "image_url": "src/assets/certificates/fire-flow.webp",
  "position": 1,
  "published": true
 },
 {
  "title": "Code Battle 2K25",
  "description": "National-level hackathon at KLS VDIT. Built and presented a technical solution against the clock.",
  "image_url": "src/assets/certificates/code-battle-2k25.webp",
  "position": 2,
  "published": true
 },
 {
  "title": "Hack with AI",
  "description": "AI-focused hackathon at KLH Hyderabad. Applied AI and ML concepts to a real-world problem.",
  "image_url": "src/assets/certificates/hack-with-ai.webp",
  "position": 3,
  "published": true
 },
 {
  "title": "AWS Cloud Trek Workshop",
  "description": "Workshop at MLR Institute of Technology. Hands-on exposure to AWS cloud deployment and scaling.",
  "image_url": "src/assets/certificates/aws-cloud-trek.webp",
  "position": 4,
  "published": true
 },
 {
  "title": "Google Cloud",
  "description": "Learned to use Google Cloud's developer tools.",
  "image_url": "src/assets/certificates/google-cloud.webp",
  "position": 5,
  "published": true
 }
]$content$);

commit;
