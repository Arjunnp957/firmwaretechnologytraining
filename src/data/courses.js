/**
 * COURSES
 * ---------------------------------------------------------------
 * Every course page on the website (/courses/your-slug) is built
 * automatically from the entries in this file.
 *
 * !! PLACEHOLDER CONTENT !!
 * The courses below are SAMPLES so the site can be built and tested.
 * Durations, descriptions, syllabus modules and projects are NOT the
 * institute's real details. Replace them with the real courses.
 *
 * HOW TO ADD A COURSE
 *   1. Copy any course block below and paste it at the end of the list.
 *   2. Give it a new unique id and a unique slug.
 *   3. Save the course thumbnail in public/images/courses/ and set
 *      thumbnail: '/images/courses/your-image.jpg'
 *   4. Save the file. The course appears automatically.
 *
 * FIELDS
 * - id: unique number
 * - title: course name
 * - slug: web address part, lowercase with hyphens, must be unique
 *         (becomes /courses/your-slug). Do not change it later
 *         without updating links.
 * - category: must match a slug from categories.js
 * - shortDescription: one or two lines shown on the course card
 * - description: fuller description shown on the course page
 * - thumbnail: image path starting with /images/courses/
 * - duration: text, e.g. '3 months'
 * - level: 'beginner', 'intermediate' or 'advanced'
 * - technologies: list of tools or languages taught
 * - careerOpportunities: list of job roles this course prepares for
 * - projects: list of practical projects learners build
 * - featured: true to show on the Home page
 * - isActive: true to show, false to hide the course
 * - displayOrder: lower numbers appear first
 * - syllabus: list of modules, each with moduleTitle and
 *             moduleDescription (no nested topics)
 */

const courses = [
  {
    id: 1,
    title: 'Full Stack Development',
    slug: 'full-stack-development',
    category: 'web-development-programming',
    shortDescription: 'Master frontend and backend development by learning to build dynamic, responsive, and database-driven web applications using modern technologies.',
    description:
      'The MERN Stack Full Stack Development course provides comprehensive training in modern web application development, covering both frontend and backend technologies. Students will learn to design interactive user interfaces, develop scalable server-side applications, manage databases, and build RESTful APIs using the MERN technology stack.',
    thumbnail: '/images/courses/mern.avif',
    duration: '6 months',
    level: 'intermediate',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Express.js', 'MongoDB'],
    careerOpportunities: ['Full Stack Developer', 'Web Developer', 'Software Engineer', 'Front-End Developer', 'Back-End Developer'],
    projects: ['Personal portfolio website', 'Full stack web application', 'E-commerce platform'],
    featured: false,
    isActive: true,
    displayOrder: 1,
    syllabus: [
      { moduleTitle: 'Web Development Fundamentals', moduleDescription: 'HTML5, CSS3, responsive web design, Flexbox, CSS Grid, Bootstrap and Git fundamentals.' },
      { moduleTitle: 'JavaScript Programming', moduleDescription: 'JavaScript fundamentals, ES6+, functions, arrays, objects, DOM manipulation, events, promises, Async/Await and Fetch API.' },
      { moduleTitle: 'Frontend Development with React.js', moduleDescription: 'React components, JSX, props, state, hooks, React Router, forms, Context API and API integration.' },
      { moduleTitle: 'Backend Development with Node.js & Express.js', moduleDescription: 'Node.js fundamentals, NPM, Express.js, routing, middleware, REST API development, JWT authentication and authorization.' },
      { moduleTitle: 'Database Management with MongoDB', moduleDescription: 'MongoDB fundamentals, collections, documents, CRUD operations, queries, aggregation, MongoDB Atlas and Mongoose ODM.' },
      { moduleTitle: 'Full Stack Integration & Deployment', moduleDescription: 'MERN stack integration, complete CRUD applications, authentication, file uploads, testing, debugging, GitHub, deployment and capstone project.' },
    ],
  },
  {
    id: 2,
    title: 'Front-End Development with React',
    slug: 'front-end-development-react',
    category: 'web-development-programming',
    shortDescription: 'Build fast, interactive user interfaces with modern JavaScript and React.',
    description:
      'The Frontend Development with React.js course is designed to provide practical knowledge of modern frontend web development. Students will learn to create responsive user interfaces, develop interactive web applications, and build reusable components using industry-standard technologies.',
    thumbnail: '/images/courses/react.webp',
    duration: '4 months',
    level: 'beginner',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React'],
    careerOpportunities: ['Front-End Developer', 'UI Developer', 'Web Developer', 'React Developer'],
    projects: ['Interactive dashboard', 'Multi-page React website'],
    featured: false,
    isActive: true,
    displayOrder: 2,
    syllabus: [
      { moduleTitle: 'Web Development Fundamentals', moduleDescription: 'HTML5, CSS3, semantic elements, forms, responsive web design, Flexbox, CSS Grid and Bootstrap.' },
      { moduleTitle: 'JavaScript Programming', moduleDescription: 'JavaScript fundamentals, variables, data types, functions, arrays, objects, DOM manipulation, events, ES6+, promises, Async/Await and Fetch API.' },
      { moduleTitle: 'React.js Fundamentals', moduleDescription: 'React introduction, environment setup, JSX, components, props, state management, event handling, conditional rendering and React Hooks.' },
      { moduleTitle: 'Advanced React & Frontend Projects', moduleDescription: 'React Router, Context API, API integration, forms and validation, reusable components, state management, Git and GitHub, performance optimization and real-world project development.' },
    ],
  },
  {
    id: 3,
    title: 'Python Full Stack Development',
    slug: 'python-full-stack-development',
    category: 'web-development-programming',
    shortDescription: 'Learn to develop dynamic, responsive, and database-driven web applications using Python, Django, HTML, CSS, JavaScript, and modern frontend technologies.',
    description:
      'The Python Full Stack Development course is designed to provide comprehensive training in both frontend and backend web development. Students will learn to build responsive user interfaces, develop powerful backend applications, manage databases, and create RESTful APIs using Python-based technologies.',
    thumbnail: '/images/courses/python.webp',
    duration: '6 months',
    level: 'beginner',
    technologies: ['Python', 'Django', 'HTML', 'CSS', 'JavaScript', 'React', 'RESTful APIs', 'PostgreSQL'],
    careerOpportunities: ['Python Developer', 'Automation Engineer', 'Web Developer', 'Backend Developer', 'Full Stack Developer'],
    projects: ['Command-line utility', 'Simple automation script', 'Full stack web application', 'E-commerce platform'],
    featured: true,
    isActive: true,
    displayOrder: 3,
    syllabus: [
      { moduleTitle: 'Web Development Fundamentals', moduleDescription: 'HTML5, CSS3, semantic elements, forms, responsive web design, Flexbox, CSS Grid and Bootstrap.' },
      { moduleTitle: 'JavaScript Programming', moduleDescription: 'JavaScript fundamentals, variables, data types, functions, arrays, objects, DOM manipulation, events, ES6+, promises, Async/Await and Fetch API.' },
      { moduleTitle: 'Python Programming', moduleDescription: 'Python fundamentals, variables, data types, operators, conditional statements, loops, functions, data structures, OOP, exception handling, modules and file handling.' },
      { moduleTitle: 'Backend Development with Django', moduleDescription: 'Django fundamentals, project structure, apps, URL routing, views, templates, models, ORM, forms, authentication, admin panel and CRUD operations.' },
      { moduleTitle: 'Database Management & REST API Development', moduleDescription: 'PostgreSQL fundamentals, database design, SQL queries, Django REST Framework, serializers, API development, authentication, permissions and API testing with Postman.' },
      { moduleTitle: 'Full Stack Integration & Deployment', moduleDescription: 'Frontend and backend integration, React.js fundamentals, REST API integration, complete CRUD applications, authentication, Git and GitHub, testing, debugging, deployment and final capstone project.' },
    ],
  },
  {
    id: 4,
    title: 'Data Analytics',
    slug: 'data-analytics',
    category: 'data-analytics',
    shortDescription: 'Turn raw data into clear insights using spreadsheets, SQL and visualisation tools.',
    description:
      'The Data Analytics course is designed to develop practical skills in data collection, data processing, statistical analysis, visualization, and interpretation. Students will learn how to work with structured datasets, identify patterns, analyze trends, and transform raw data into meaningful insights for business decision-making.',
    thumbnail: '/images/courses/data.jpg',
    duration: '4 months',
    level: 'intermediate',
    technologies: ['Excel', 'SQL', 'Python', 'Numpy', 'Pandas', 'Matplotlib', 'Seaborn', 'Tableau', 'Power BI'],
    careerOpportunities: ['Data Analyst', 'Business Analyst', 'Power BI Developer', 'Data Visualization Specialist'],
    projects: ['Sales analysis report', 'Interactive data dashboard', 'Student performance analysis', 'Customer segmentation project'],
    featured: false,
    isActive: true,
    displayOrder: 4,
    syllabus: [
      { moduleTitle: 'Data Analytics Fundamentals & Excel', moduleDescription: 'Introduction to data analytics, types of data, data collection, data cleaning, Microsoft Excel, formulas, functions, sorting, filtering, pivot tables, charts and data visualization.' },
      { moduleTitle: 'SQL & Database Management', moduleDescription: 'Database fundamentals, relational databases, SQL queries, SELECT, INSERT, UPDATE, DELETE, filtering, sorting, aggregate functions, joins, subqueries, grouping and data extraction.' },
      { moduleTitle: 'Python for Data Analytics', moduleDescription: 'Python fundamentals, NumPy, Pandas, data manipulation, data cleaning, handling missing values, exploratory data analysis, Matplotlib and Seaborn for data visualization.' },
      { moduleTitle: 'Power BI & Real-World Data Projects', moduleDescription: 'Power BI fundamentals, data import, Power Query, data transformation, data modeling, DAX basics, interactive dashboards, reports, business intelligence and final capstone project.' },
    ],
  },
  {
    id: 5,
    title: 'Java Full Stack Development',
    slug: 'java-full-stack-development',
    category: 'web-development-programming',
    shortDescription: 'Learn to build dynamic, scalable, and database-driven web applications using Java, Spring Boot, frontend technologies, and modern development tools.',
    description:
      'The Java Full Stack Development course is designed to provide comprehensive training in frontend and backend application development using Java-based technologies. Students will learn Java programming, object-oriented concepts, database management, frontend development, and enterprise application development.',
    thumbnail: '/images/courses/Java-Logo.png',
    duration: '5 months',
    level: 'intermediate',
    technologies: ['Java', 'Spring Boot', 'HTML', 'CSS', 'JavaScript', 'React', 'MySQL', 'Git', 'GitHub', 'Maven', 'RESTful APIs'],
    careerOpportunities: ['Java Developer', 'Software Engineer', 'Spring Boot Developer', 'Full Stack Developer'],
    projects: ['Console-based management system', 'Small desktop application', 'Online banking system', 'E-commerce web application'],
    featured: false,
    isActive: true,
    displayOrder: 5,
    syllabus: [
      { moduleTitle: 'Java Programming Fundamentals', moduleDescription: 'Introduction to Java, JDK and JVM, variables, data types, operators, conditional statements, loops, arrays, strings, methods, object-oriented programming, classes, objects, inheritance, polymorphism, abstraction and encapsulation.' },
      { moduleTitle: 'Advanced Java & Database Connectivity', moduleDescription: 'Exception handling, collections framework, generics, multithreading, file handling, Java I/O, JDBC, SQL fundamentals, MySQL database connectivity and CRUD operations.' },
      { moduleTitle: 'Frontend Web Development', moduleDescription: 'HTML5, CSS3, JavaScript, responsive web design, Bootstrap, DOM manipulation, ES6+ features, frontend fundamentals and API integration.' },
      { moduleTitle: 'Backend Development with Spring Boot', moduleDescription: 'Spring Framework fundamentals, dependency injection, Spring Boot, project configuration, Spring MVC, REST API development, Spring Data JPA, Hibernate, entity relationships, validation and exception handling.' },
      { moduleTitle: 'Full Stack Integration & Deployment', moduleDescription: 'React.js fundamentals, frontend and backend integration, REST API consumption, Spring Security, authentication, JWT, MySQL integration, Git and GitHub, application testing, debugging, deployment and final capstone project.' },
    ],
  },
  {
    id: 6,
    title: 'Network Engineering',
    slug: 'network-engineering',
    category: 'networking-cloud',
    shortDescription: 'Learn computer networking fundamentals, network configuration, routing, switching, network security, and troubleshooting to build and manage reliable network infrastructures.',
    description:
      'The Networking & Network Engineering course is designed to provide practical knowledge of computer networks, network infrastructure, communication protocols, and network administration. Students will learn how networks operate, how devices communicate, and how to configure, manage, secure, and troubleshoot network environments.',
    thumbnail: '/images/courses/network.png',
    duration: '6 months',
    level: 'beginner',
    technologies: ['TCP/IP', 'OSI Model', 'Routing & Switching', 'Network Security', 'Network Troubleshooting', 'Cisco Packet Tracer', 'Wireshark', 'Operating Systems', 'Network Protocols', 'LAN/WAN Technologies', 'Subnetting', 'VLANs', 'Firewalls', 'VPNs', 'Wireless Networking'],
    careerOpportunities: ['Network Support Technician', 'IT Support Engineer', 'Network Administrator', 'Junior Network Engineer'],
    projects: ['Small office network setup', 'Network troubleshooting lab', 'IP addressing and subnetting exercises', 'Network security configuration'],
    featured: false,
    isActive: true,
    displayOrder: 6,
    syllabus: [
      { moduleTitle: 'Computer Networking Fundamentals', moduleDescription: 'Introduction to computer networks, LAN, WAN, MAN, network topologies, OSI model, TCP/IP model, network devices, transmission media and communication protocols.' },
      { moduleTitle: 'IP Addressing & Network Configuration', moduleDescription: 'IPv4 and IPv6 addressing, subnetting, CIDR notation, MAC addressing, DHCP, DNS, ARP, IP configuration, network troubleshooting and command-line networking tools.' },
      { moduleTitle: 'Routing & Switching', moduleDescription: 'Switching fundamentals, router configuration, static and dynamic routing, VLANs, trunking, inter-VLAN routing, STP, routing protocols, OSPF and network simulation practicals.' },
      { moduleTitle: 'Network Services & Server Administration', moduleDescription: 'Windows Server fundamentals, Linux networking, Active Directory basics, DNS and DHCP server configuration, file sharing, remote access, network services and administration.' },
      { moduleTitle: 'Network Security & Wireless Networking', moduleDescription: 'Network security fundamentals, firewalls, VPN, wireless networking, Wi-Fi configuration, access control, network monitoring, common network attacks and security best practices.' },
      { moduleTitle: 'Network Management & Practical Implementation', moduleDescription: 'Network design and implementation, network monitoring, troubleshooting methodologies, performance analysis, Cisco Packet Tracer labs, documentation, real-world network projects and final capstone project.' },
    ]
  },
  {
    id: 7,
    title: 'Cloud Computing Essentials',
    slug: 'cloud-computing-essentials',
    category: 'networking-cloud',
    shortDescription: 'Learn cloud computing fundamentals, cloud infrastructure, virtualization, storage, networking, and cloud deployment using leading platforms like AWS and Microsoft Azure.',
    description:
      'The Cloud Computing course is designed to provide practical knowledge of cloud technologies, infrastructure management, and cloud-based application deployment. Students will learn how cloud computing works, explore different cloud service models, manage virtual servers, configure cloud storage, and deploy applications on cloud platforms.',
    thumbnail: '/images/courses/cld.jpg',
    duration: '6 months',
    level: 'beginner',
    technologies: ['Cloud Platforms', 'Linux', 'Virtual Machines', 'Networking', 'Storage Solutions', 'Cloud Security', 'AWS', 'Microsoft Azure', 'Google Cloud Platform'],
    careerOpportunities: ['Cloud Support Associate', 'Cloud Engineer', 'Cloud Administrator', 'Cloud Solutions Architect'],
    projects: ['Host a website in the cloud', 'Set up a virtual server', 'Cloud-Based Database deployment', 'Cloud storage and backup solution'],
    featured: false,
    isActive: true,
    displayOrder: 7,
    syllabus: [
      { moduleTitle: 'Cloud Concepts', moduleDescription: 'Service models, deployment models and benefits.' },
      { moduleTitle: 'Core Cloud Services', moduleDescription: 'Compute, storage and networking services.' },
      { moduleTitle: 'Deployment and Management', moduleDescription: 'Launching, monitoring and securing cloud resources.' },
    ],
  },
  {
    id: 8,
    title: 'Cyber Security Essentials',
    slug: 'cyber-security-essentials',
    category: 'cyber-security',
    shortDescription: 'Learn how to identify threats and protect systems, networks and data.',
    description:
      'The Cyber Security course is designed to provide practical knowledge of security principles and defensive practices. Students will learn how to identify and mitigate threats, secure networks and systems, and respond to security incidents.',
    thumbnail: '/images/courses/cyber.jpg',
    duration: '6 months',
    level: 'intermediate',
    technologies: ['Network Security', 'Linux', 'Security Tools', 'Kali Linux', 'Penetration Testing', 'Vulnerability Assessment', 'Incident Response', 'SIEM Tools', 'Python for Security', 'Cryptography', 'Firewalls', 'IDS/IPS', 'Security Policies'],
    careerOpportunities: ['Security Analyst', 'SOC Analyst (entry level)', 'Junior Penetration Tester', 'Cyber Security Specialist'],
    projects: ['Security assessment of a practice environment', 'Incident response exercise', 'Linux system hardening project', 'Vulnerability scanning and reporting'],
    featured: false,
    isActive: true,
    displayOrder: 8,
    syllabus: [
      { moduleTitle: 'Cybersecurity Fundamentals', moduleDescription: 'Introduction to cybersecurity, information security principles, CIA triad, cyber threats, malware, phishing, social engineering, security policies, risk management and security awareness.' },
      { moduleTitle: 'Networking & Linux Fundamentals', moduleDescription: 'OSI and TCP/IP models, IP addressing, subnetting, DNS, DHCP, ports and protocols, firewalls, Linux commands, file permissions, users and groups, shell scripting basics and system administration.' },
      { moduleTitle: 'Ethical Hacking & Reconnaissance', moduleDescription: 'Ethical hacking fundamentals, reconnaissance, information gathering, footprinting, scanning, enumeration, vulnerability identification, Nmap, Wireshark and controlled security lab exercises.' },
      { moduleTitle: 'Penetration Testing & Web Application Security', moduleDescription: 'Penetration testing methodology, vulnerability assessment, OWASP Top 10, SQL injection concepts, cross-site scripting, authentication vulnerabilities, Burp Suite, Metasploit fundamentals and secure testing practices.' },
      { moduleTitle: 'System Security & Security Operations', moduleDescription: 'Endpoint security, access control, cryptography, encryption, authentication, system hardening, log analysis, security monitoring, incident response, SIEM fundamentals and threat detection.' },
      { moduleTitle: 'Practical Security Labs & Capstone Project', moduleDescription: 'Hands-on security assessments, vulnerability scanning, network security testing, web application security assessment, security documentation, remediation techniques, incident reporting and final capstone project.' },
    ],
  },
  {
    id: 9,
    title: 'UI/UX Design',
    slug: 'ui-ux-design',
    category: 'design',
    shortDescription: 'Learn to design visually appealing, user-friendly, and responsive digital experiences using UI/UX principles, wireframing, prototyping, and modern design tools.',
    description:
      'The UI/UX Design course is designed to develop creative and practical skills in user interface and user experience design. Students will learn how to understand user needs, plan application layouts, create wireframes, design interactive prototypes, and develop visually consistent digital experiences.',
    thumbnail: '/images/courses/ui-ux.jpg',
    duration: '4 months',
    level: 'beginner',
    technologies: ['Figma', 'Wireframing', 'Prototyping', 'Adobe XD', 'Sketch', 'User Research', 'Information Architecture', 'Interaction Design', 'Visual Design Principles'],
    careerOpportunities: ['UI Designer', 'UX Designer', 'Interaction Designer', 'Visual Designer'],
    projects: ['Mobile app design', 'Website redesign case study', 'Travel booking app prototype', 'E-commerce platform UI/UX design'],
    featured: false,
    isActive: true,
    displayOrder: 9,
    syllabus: [
      { moduleTitle: 'UI/UX Design Fundamentals', moduleDescription: 'Introduction to UI and UX design, design thinking, user-centred design, design principles, colour theory, typography, visual hierarchy, spacing, alignment and layout fundamentals.' },
      { moduleTitle: 'User Research & UX Design', moduleDescription: 'User research methods, user personas, user journeys, empathy mapping, information architecture, user flows, competitor analysis, usability principles and UX strategy.' },
      { moduleTitle: 'Wireframing & Interface Design with Figma', moduleDescription: 'Figma introduction, workspace and tools, wireframing, grids, components, auto layout, design systems, responsive layouts, website interface design and mobile app interface design.' },
      { moduleTitle: 'Prototyping, Testing & Portfolio Development', moduleDescription: 'Interactive prototyping, micro-interactions, navigation flows, usability testing, design validation, feedback implementation, developer handoff, real-world UI/UX projects and portfolio development.' },
    ],
  },
  {
    id: 10,
    title: 'Software Testing and QA',
    slug: 'software-testing-qa',
    category: 'web-development-programming',
    shortDescription: 'Learn how to test software thoroughly and report defects effectively.',
    description:
      'The Software Testing and QA course is designed to provide practical knowledge of testing principles and processes. Students will learn how to design and execute test cases, report defects, and ensure software quality.',
    thumbnail: '/images/courses/software-testing1s.jpg',
    duration: '4 months',
    level: 'beginner',
    technologies: ['Manual Testing', 'Test Cases', 'Bug Tracking', 'Python', 'Selenium', 'Postman', 'JIRA', 'Test Documentation'],
    careerOpportunities: ['QA Tester', 'Software Test Engineer', 'Test Analyst', 'Quality Assurance Specialist'],
    projects: ['Test plan for a sample application', 'Defect report portfolio', 'Logical test case design for a web application', 'End-to-end testing of a sample software product'],
    featured: false,
    isActive: true,
    displayOrder: 10,
    syllabus: [
      { moduleTitle: 'Software Testing Fundamentals', moduleDescription: 'Introduction to software testing, quality assurance, SDLC, STLC, software development methodologies, testing principles, testing levels, testing types, test planning and defect life cycle.' },
      { moduleTitle: 'Manual Testing & Test Case Design', moduleDescription: 'Functional and non-functional testing, black-box testing, white-box testing fundamentals, test scenarios, test cases, test data preparation, boundary value analysis, equivalence partitioning, regression testing, smoke testing and exploratory testing.' },
      { moduleTitle: 'API, Database & Bug Tracking', moduleDescription: 'API testing fundamentals, HTTP methods, status codes, REST API testing using Postman, JSON validation, SQL fundamentals, database testing, bug reporting, defect tracking, JIRA and test documentation.' },
      { moduleTitle: 'Automation Testing & Real-World Projects', moduleDescription: 'Python testing fundamentals, Selenium WebDriver, browser automation, locators, XPath, automation frameworks, PyTest basics, test execution, automation reporting, Git and GitHub, CI/CD testing fundamentals and final capstone project.' },
    ],
  },

  {
    id: 11,
    title: 'CCTV & IT Technician',
    slug: 'cctv-it-technician',
    category: 'hardware',
    shortDescription: 'Learn the fundamentals of CCTV systems and IT troubleshooting.',
    description:
      'The CCTV & IT Technician course is designed to provide practical knowledge of CCTV systems and IT troubleshooting. Students will learn how to install, maintain, and troubleshoot CCTV systems and related IT infrastructure.',
    thumbnail: '/images/courses/technician.jpg',
    duration: '4 months',
    level: 'beginner',
    technologies: ['CCTV Systems', 'Networking', 'Troubleshooting', 'Cabling', 'IP Cameras', 'DVR/NVR Configuration', 'IT Support', 'Computer Hardware'],
    careerOpportunities: ['CCTV Technician', 'IT Support Specialist', 'Computer Hardware Technician', 'Network Support Technician'],
    projects: ['CCTV system installation project', 'IT infrastructure maintenance case study'],
    featured: true,
    isActive: true,
    displayOrder: 11,
    syllabus: [
      { moduleTitle: 'Computer Hardware & IT Fundamentals', moduleDescription: 'Introduction to computer hardware, CPU, motherboard, RAM, storage devices, SMPS, peripherals, assembling and disassembling computers, BIOS/UEFI, operating system installation and hardware troubleshooting.' },
      { moduleTitle: 'Networking Fundamentals & Configuration', moduleDescription: 'Networking basics, LAN, WAN, OSI model, TCP/IP, IP addressing, subnetting basics, routers, switches, cabling, RJ45 connectors, crimping, router configuration, Wi-Fi setup and network troubleshooting.' },
      { moduleTitle: 'CCTV Systems & Installation', moduleDescription: 'Introduction to CCTV surveillance, analog and IP cameras, camera types, DVR, NVR, CCTV components, camera positioning, installation techniques, power supply, coaxial cables, Ethernet cables, BNC connectors and system configuration.' },
      { moduleTitle: 'CCTV Configuration, Maintenance & Practical Projects', moduleDescription: 'DVR/NVR configuration, IP camera setup, remote viewing, mobile application configuration, storage and recording management, motion detection, backup, CCTV troubleshooting, preventive maintenance, basic access control and complete CCTV installation project.' },
    ],
  },

  {
    id: 12,
    title: 'DevOps Engineering',
    slug: 'devops-engineering',
    category: 'networking-cloud',
    shortDescription: 'Learn the fundamentals of DevOps practices and tools.',
    description:
      'The DevOps Engineering course is designed to provide practical knowledge of software development operations, infrastructure automation, continuous integration, and continuous deployment. Students will learn how to streamline development workflows, automate application deployment, manage infrastructure, and monitor applications in production environments.',
    thumbnail: '/images/courses/devops.jpg',
    duration: '6 months',
    level: 'intermediate',
    technologies: ['Linux', 'Git', 'Docker', 'Jenkins', 'Kubernetes', 'AWS', 'Azure', 'Google Cloud', 'Terraform', 'Ansible', 'Prometheus', 'Grafana'],
    careerOpportunities: ['DevOps Engineer', 'Site Reliability Engineer', 'Cloud Engineer', 'Automation Engineer', 'Release Manager'],
    projects: ['CI/CD pipeline setup', 'Containerized application deployment', 'Infrastructure as Code project', 'Monitoring and alerting system'],
    featured: false,
    isActive: true,
    displayOrder: 12,
    syllabus: [
      { moduleTitle: 'Linux Administration & Networking', moduleDescription: 'Linux fundamentals, file systems, file permissions, users and groups, package management, process management, shell commands, Bash scripting basics, TCP/IP, DNS, IP addressing, SSH and network troubleshooting.' },
      { moduleTitle: 'Version Control & Scripting', moduleDescription: 'Git fundamentals, GitHub, repositories, branching, merging, pull requests, conflict resolution, Python scripting basics, Bash automation and software development workflows.' },
      { moduleTitle: 'Containerization with Docker', moduleDescription: 'Containerization fundamentals, Docker architecture, images, containers, Dockerfile, Docker Hub, volumes, networks, Docker Compose, container management and application deployment.' },
      { moduleTitle: 'CI/CD & Automation with Jenkins', moduleDescription: 'DevOps lifecycle, continuous integration, continuous delivery, continuous deployment, Jenkins installation, pipelines, build automation, automated testing, GitHub integration, webhooks and deployment workflows.' },
      { moduleTitle: 'Cloud Computing & Kubernetes', moduleDescription: 'AWS fundamentals, EC2, S3, IAM, VPC, cloud deployment, Kubernetes architecture, pods, deployments, services, namespaces, ConfigMaps, Secrets and container orchestration.' },
      { moduleTitle: 'Infrastructure as Code, Monitoring & Capstone', moduleDescription: 'Terraform fundamentals, Ansible basics, infrastructure automation, Prometheus, Grafana, application monitoring, logging, security best practices, troubleshooting, production deployment and final capstone project.' },
    ],
  },

  {
    id: 13,
    title: 'Digital Marketing',
    slug: 'digital-marketing',
    category: 'business-analytics',
    shortDescription: 'Build job-ready skills to plan, launch, and optimize high-converting digital campaigns across search, social media, email, and paid ads.',
    description:
      'The Digital Marketing course is designed to provide practical knowledge of online marketing strategies, digital advertising, brand promotion, and customer engagement. Students will learn how to build an online presence, attract potential customers, improve website visibility, and run effective digital marketing campaigns.',
    thumbnail: '/images/courses/digi.jpg',
    duration: '4 months',
    level: 'beginner',
    technologies: ['SEO', 'Social Media Marketing', 'Content Marketing', 'Email Marketing', 'Google Ads', 'Meta Ads', 'Google Analytics', 'Marketing Automation Tools'],
    careerOpportunities: ['Social Media Manager', 'Digital Marketing Specialist', 'SEO Specialist', 'Content Marketing Manager'],
    projects: ['SEO Website Optimization', 'Social Media Campaign', 'Email Marketing Campaign', 'Digital Marketing Strategy Plan'],
    featured: true,
    isActive: true,
    displayOrder: 13,
    syllabus: [
      { moduleTitle: 'Digital Marketing Fundamentals & SEO', moduleDescription: 'Introduction to digital marketing, digital marketing channels, marketing strategies, buyer personas, keyword research, on-page SEO, off-page SEO, technical SEO, local SEO, link building and Google Search Console.' },
      { moduleTitle: 'Social Media & Content Marketing', moduleDescription: 'Social media marketing fundamentals, Facebook, Instagram, LinkedIn and YouTube marketing, content planning, content creation, social media calendars, audience engagement, branding and influencer marketing.' },
      { moduleTitle: 'Paid Advertising & Email Marketing', moduleDescription: 'Google Ads fundamentals, search campaigns, display advertising, keyword targeting, campaign budgeting, Meta Ads, audience targeting, remarketing, email marketing, campaign creation and lead generation.' },
      { moduleTitle: 'Analytics, Strategy & Practical Projects', moduleDescription: 'Google Analytics 4, Google Tag Manager fundamentals, campaign performance tracking, conversion optimization, marketing reports, digital marketing strategy, budget management, AI tools for marketing and final capstone project.' },
    ],
  },
  {
    id: 14,
    title: 'Artificial Intelligence & Machine Learning',
    slug: 'artificial-intelligence-machine-learning',
    category: 'web-development-programming',
    shortDescription: 'Gain hands-on experience developing, evaluating, and deploying predictive machine learning models and generative AI applications using modern Python frameworks.',
    description:
      'The Artificial Intelligence & Machine Learning course is designed to provide practical knowledge of intelligent systems, predictive modeling, and data-driven technologies. Students will learn how to process data, develop machine learning models, identify patterns, and build AI-powered applications.',
    thumbnail: '/images/courses/ai.webp',
    duration: '6 months',
    level: 'beginner',
    technologies: ['Python', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'OpenCV', 'Natural Language Processing (NLP)', 'Data Preprocessing', 'Model Evaluation', 'Deep Learning', 'Neural Networks'],
    careerOpportunities: ['AI Engineer', 'Machine Learning Engineer', 'Data Scientist', 'NLP Engineer'],
    projects: ['Image classification model', 'Sentiment analysis project', 'Recommendation system', 'AI-powered chatbot'],
    featured: false,
    isActive: true,
    displayOrder: 14,
    syllabus: [
      { moduleTitle: 'Python Programming & Mathematics for AI', moduleDescription: 'Python fundamentals, data structures, functions, OOP, file handling, NumPy, Pandas, linear algebra basics, probability, statistics, calculus fundamentals and mathematics for machine learning.' },
      { moduleTitle: 'Data Analysis & Preprocessing', moduleDescription: 'Data collection, data cleaning, data preprocessing, handling missing values, exploratory data analysis, feature engineering, data visualization using Matplotlib and Seaborn, and dataset preparation.' },
      { moduleTitle: 'Machine Learning Fundamentals', moduleDescription: 'Introduction to machine learning, supervised and unsupervised learning, regression, classification, linear regression, logistic regression, decision trees, random forests, KNN, SVM, clustering and model evaluation.' },
      { moduleTitle: 'Advanced Machine Learning & Model Development', moduleDescription: 'Feature selection, hyperparameter tuning, ensemble learning, cross-validation, model optimization, scikit-learn pipelines, model evaluation metrics and machine learning project development.' },
      { moduleTitle: 'Deep Learning, NLP & Computer Vision', moduleDescription: 'Neural networks, deep learning fundamentals, TensorFlow and Keras, CNN, natural language processing, text preprocessing, sentiment analysis, computer vision fundamentals and OpenCV.' },
      { moduleTitle: 'AI Application Development & Deployment', moduleDescription: 'AI application development, model deployment using Flask or FastAPI, REST API integration, Streamlit applications, model serialization, Git and GitHub, AI application testing, deployment and final capstone project.' },
    ],
  },
  {
    id: 15,
    title: 'Mobile Phone Technician',
    slug: 'mobile-phone-technician',
    category: 'hardware',
    shortDescription: 'Learn the fundamentals of mobile phone repair and maintenance.',
    description:
      'The Mobile Phone Technician course is designed to provide practical knowledge and technical skills in smartphone repair, maintenance, and troubleshooting. Students will learn how mobile phones work, identify hardware and software faults, diagnose common problems, and perform repairs using professional tools and equipment.',
    thumbnail: '/images/courses/mobile.webp',
    duration: '4 months',
    level: 'beginner',
    technologies: ['Operating Systems', 'Mobile Hardware', 'Mobile Software', 'SMD Soldering', 'Hot Air Rework', 'Motherboard Repair', 'Display Replacement', 'Battery Replacement', 'Charging Port Repair', 'Camera Repair', 'Speaker & Microphone Repair'],
    careerOpportunities: ['Mobile Phone Repair Technician', 'IT Support Specialist', 'Electronics Technician', 'Smartphone Hardware Specialist'],
    projects: ['Mobile phone disassembly and assembly', 'Display replacement and touchscreen repair', 'Battery replacement and charging port repair', 'Camera and speaker/microphone repair'],
    featured: false,
    isActive: true,
    displayOrder: 15,
    syllabus: [
      { moduleTitle: 'Mobile Phone Fundamentals & Electronics', moduleDescription: 'Introduction to mobile phones, smartphone architecture, mobile hardware components, basic electronics, voltage, current, resistance, capacitors, resistors, diodes, transistors, ICs, circuit diagrams and multimeter fundamentals.' },
      { moduleTitle: 'Mobile Hardware Repair & Troubleshooting', moduleDescription: 'Mobile phone disassembly and assembly, motherboard identification, display replacement, touchscreen repair, battery replacement, charging port repair, speaker and microphone replacement, camera issues, power problems and hardware fault diagnosis.' },
      { moduleTitle: 'Mobile Software & Operating System Repair', moduleDescription: 'Android operating system fundamentals, software troubleshooting, firmware installation, stock ROM flashing, factory reset, bootloop issues, recovery mode, fastboot mode, software updates, backup and restoration.' },
      { moduleTitle: 'Advanced Repair Techniques & Practical Projects', moduleDescription: 'SMD soldering, hot air rework techniques, motherboard troubleshooting, short circuit detection, charging and power section repair, water damage diagnosis, advanced fault identification, repair tools and final practical repair assessment.' },
    ],
  },
  {
    id: 16,
    title: 'Graphic Design',
    slug: 'graphic-design',
    category: 'design',
    shortDescription: 'Learn the fundamentals of graphic design and branding.',
    description:
      'The Graphic Design course is designed to provide students with a strong foundation in design principles, branding, and visual communication. Students will learn to create compelling designs for various media and develop their creative skills through hands-on projects.',
    thumbnail: '/images/courses/gd.webp',
    duration: '4 months',
    level: 'beginner',
    technologies: ['Image Editing', 'Vector Design', 'Branding', 'Digital & Print Design', 'Adobe Photoshop', 'Adobe Illustrator', 'Canva', 'Image Formats', 'Typography', 'Color Theory', 'Layout Design', 'Visual Communication'],
    careerOpportunities: ['Graphic Designer', 'Visual Designer', 'Branding Specialist', 'Creative Director'],
    projects: ['Logo design project', 'Brand identity development', 'Marketing collateral design', 'Portfolio showcase'],
    featured: false,
    isActive: true,
    displayOrder: 16,
    syllabus: [
      { moduleTitle: 'Graphic Design Fundamentals', moduleDescription: 'Introduction to graphic design, design principles, colour theory, typography, visual hierarchy, composition, alignment, spacing, grids, layout design and visual communication.' },
      { moduleTitle: 'Image Editing with Adobe Photoshop', moduleDescription: 'Photoshop interface, layers, selections, masking, image retouching, photo manipulation, colour correction, filters, background removal, image effects and digital artwork creation.' },
      { moduleTitle: 'Vector Design with Adobe Illustrator', moduleDescription: 'Illustrator fundamentals, vector graphics, drawing tools, shapes, pen tool, paths, typography, logo design, icon creation, branding elements and vector illustration.' },
      { moduleTitle: 'Branding, Digital & Print Design Projects', moduleDescription: 'Brand identity design, business cards, brochures, posters, flyers, banners, social media creatives, advertisement designs, print preparation, export formats, Canva fundamentals and final portfolio development.' },
    ],
  },
  {
    id: 17,
    title: 'Laptop Technician',
    slug: 'laptop-technician',
    category: 'hardware',
    shortDescription: 'Learn the fundamentals of laptop repair and maintenance.',
    description:
      'This course provides comprehensive training in laptop hardware, electronics, operating systems, component replacement, and advanced troubleshooting. Students gain practical skills in diagnosing hardware faults, repairing laptop components, upgrading systems, and resolving common software and performance issues.',
    thumbnail: '/images/courses/laptop.jpeg',
    duration: '4 months',
    level: 'beginner',
    technologies: ['Laptop Repair', 'Hardware Troubleshooting', 'System Maintenance', 'Operating System Installation', 'Motherboard Repair', 'Electronics Fundamentals', 'Soldering Techniques', 'Data Backup & Recovery'],
    careerOpportunities: ['Laptop Technician', 'IT Support Specialist', 'Computer Hardware Technician', 'Electronics Technician'],
    projects: ['Laptop Repair Case Study', 'Hardware Troubleshooting Project', 'System Maintenance Plan', 'Laptop Assembly and Disassembly Exercise'],
    featured: false,
    isActive: true,
    displayOrder: 17,
    syllabus: [
      { moduleTitle: 'Laptop Hardware Fundamentals', moduleDescription: 'Learn laptop architecture, internal components, hardware specifications, and basic electronics.' },
      { moduleTitle: 'Laptop Disassembly & Component Replacement', moduleDescription: 'Practice laptop opening, assembly, RAM and SSD upgrades, display, keyboard, battery, and cooling system replacement.' },
      { moduleTitle: 'Operating System Installation & Troubleshooting', moduleDescription: 'Learn Windows and Linux installation, driver configuration, BIOS/UEFI settings, data backup, and software troubleshooting.' },
      { moduleTitle: 'Motherboard Repair & Advanced Troubleshooting', moduleDescription: 'Understand motherboard circuits, power and charging issues, voltage testing, soldering, and advanced hardware fault diagnosis.' },
    ],
  },
  {
    id: 18,
    title: 'Linux Administration',
    slug: 'linux-administration',
    category: 'web-development-programming',
    shortDescription: 'Learn the fundamentals of Linux system administration.',
    description:
      'This course provides comprehensive training in Linux operating systems, system configuration, user and permission management, server administration, networking, shell scripting, and system security. Students gain hands-on experience managing Linux servers, monitoring system performance, troubleshooting issues, and automating administrative tasks.',
    thumbnail: '/images/courses/linux.webp',
    duration: '4 months',
    level: 'beginner',
    technologies: ['Command Line Interface (CLI)', 'Linux Distributions', 'File Systems', 'User & Group Management', 'Package Management', 'Networking', 'Shell Scripting', 'System Security', 'Server Administration', 'Monitoring & Logging'],
    careerOpportunities: ['Linux Administrator', 'IT Infrastructure Specialist', 'System Engineer', 'Technical Support Engineer', 'DevOps Engineer'],
    projects: ['Linux Server Setup Project', 'System Administration Case Study', 'Network Configuration Exercise', 'Security Implementation Project'],
    featured: false,
    isActive: true,
    displayOrder: 18,
    syllabus: [
      { moduleTitle: 'Linux Fundamentals & Command Line', moduleDescription: 'Understand Linux architecture, distributions, terminal commands, file systems, directory structures, and package management.' },
      { moduleTitle: 'User Management & System Administration', moduleDescription: 'Learn user and group management, file permissions, ownership, process management, storage, and system configuration.' },
      { moduleTitle: 'Linux Networking & Server Management', moduleDescription: 'Configure network interfaces, SSH, DNS, firewall rules, web servers, and essential Linux server services.' },
      { moduleTitle: 'Shell Scripting, Security & Practical Administration', moduleDescription: 'Learn Bash scripting, task automation, system monitoring, log management, backup, security hardening, and troubleshooting.' },
    ],
  },
]

export default courses
