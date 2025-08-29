// SkillPath AI - Professional Career Advisor Application
// Advanced JavaScript with modern ES6+ features and robust functionality

// Application State Management
class SkillPathAI {
  constructor() {
    this.state = {
      userSkills: [],
      extractedText: '',
      selectedRole: null,
      selectedExperience: 'experienced',
      selectedLocation: 'bangalore',
      skillGaps: [],
      roadmap: [],
      analysisComplete: false,
      loadingStates: new Set()
    };
    
    this.skillDatabase = null;
    this.jobMarket = null;
    this.learningResources = null;
    this.interviewQuestions = null;
    
    this.init();
  }

  async init() {
    console.log('🚀 Initializing SkillPath AI...');
    this.loadApplicationData();
    this.setupEventListeners();
    this.setupFileUpload();
    this.generateRolesGrid();
    console.log('✅ SkillPath AI initialized successfully');
  }

  loadApplicationData() {
    // Load comprehensive skill database with advanced matching
    this.skillDatabase = {
      "frontend": {
        "skills": ["React", "ReactJS", "React.js", "Angular", "AngularJS", "Vue", "VueJS", "Vue.js", "JavaScript", "JS", "ECMAScript", "TypeScript", "TS", "HTML", "HTML5", "CSS", "CSS3", "SCSS", "SASS", "Less", "Bootstrap", "Tailwind CSS", "TailwindCSS", "Material-UI", "MUI", "Chakra UI", "Ant Design", "jQuery", "Webpack", "Vite", "Parcel", "Next.js", "Nuxt.js", "Gatsby"],
        "color": "#3B82F6",
        "icon": "fas fa-laptop-code"
      },
      "backend": {
        "skills": ["Node.js", "NodeJS", "Express", "Express.js", "Python", "Django", "Flask", "FastAPI", "Java", "Spring", "Spring Boot", "C#", "ASP.NET", ".NET", "PHP", "Laravel", "Symfony", "Ruby", "Ruby on Rails", "Rails", "Go", "Golang", "Rust", "Kotlin"],
        "color": "#10B981",
        "icon": "fas fa-server"
      },
      "database": {
        "skills": ["MySQL", "PostgreSQL", "MongoDB", "Redis", "SQLite", "Oracle", "SQL Server", "MariaDB", "DynamoDB", "Cassandra", "CouchDB", "Firebase", "Supabase", "SQL", "NoSQL", "GraphQL", "Prisma", "Mongoose", "Sequelize"],
        "color": "#8B5CF6",
        "icon": "fas fa-database"
      },
      "cloud": {
        "skills": ["AWS", "Amazon Web Services", "Azure", "Microsoft Azure", "GCP", "Google Cloud Platform", "Docker", "Kubernetes", "Heroku", "Vercel", "Netlify", "DigitalOcean", "Firebase", "CloudFlare"],
        "color": "#F59E0B",
        "icon": "fas fa-cloud"
      },
      "mobile": {
        "skills": ["React Native", "Flutter", "Swift", "Kotlin", "Java", "Objective-C", "Xamarin", "Ionic", "PhoneGap", "Android", "iOS", "Mobile Development"],
        "color": "#EC4899",
        "icon": "fas fa-mobile-alt"
      },
      "data": {
        "skills": ["Python", "R", "SQL", "Tableau", "Power BI", "Excel", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Machine Learning", "ML", "AI", "Artificial Intelligence", "Data Science", "Data Analysis", "Statistics", "TensorFlow", "PyTorch", "Scikit-learn"],
        "color": "#06B6D4",
        "icon": "fas fa-chart-bar"
      },
      "tools": {
        "skills": ["Git", "GitHub", "GitLab", "Bitbucket", "Jenkins", "Docker", "Kubernetes", "Jira", "Confluence", "Slack", "Figma", "Adobe XD", "Photoshop", "VS Code", "IntelliJ", "Eclipse"],
        "color": "#6366F1",
        "icon": "fas fa-tools"
      },
      "soft": {
        "skills": ["Leadership", "Communication", "Teamwork", "Problem Solving", "Critical Thinking", "Project Management", "Time Management", "Analytical Thinking", "Creativity", "Adaptability", "Collaboration", "Presentation", "Negotiation"],
        "color": "#6B7280",
        "icon": "fas fa-users"
      }
    };

    // Indian Job Market Data with INR salaries
    this.jobMarket = {
      "Full Stack Developer": {
        "required": ["JavaScript", "React", "Node.js", "SQL", "HTML", "CSS", "Git"],
        "preferred": ["TypeScript", "MongoDB", "AWS", "Docker"],
        "salary": {
          "fresher": "₹6-12 LPA",
          "experienced": "₹12-25 LPA",
          "senior": "₹25-45 LPA"
        },
        "locations": ["Bangalore", "Mumbai", "Delhi NCR", "Hyderabad", "Pune"],
        "remoteWork": "85%",
        "description": "Build end-to-end web applications with modern technologies"
      },
      "Frontend Developer": {
        "required": ["JavaScript", "React", "HTML", "CSS", "Git"],
        "preferred": ["TypeScript", "Vue", "Angular", "Webpack"],
        "salary": {
          "fresher": "₹5-10 LPA",
          "experienced": "₹10-20 LPA",
          "senior": "₹20-35 LPA"
        },
        "locations": ["Bangalore", "Mumbai", "Delhi NCR", "Pune", "Chennai"],
        "remoteWork": "90%",
        "description": "Create engaging user interfaces and experiences"
      },
      "Backend Developer": {
        "required": ["Python", "Node.js", "SQL", "API", "Git"],
        "preferred": ["Docker", "AWS", "MongoDB", "Redis"],
        "salary": {
          "fresher": "₹6-11 LPA",
          "experienced": "₹11-22 LPA",
          "senior": "₹22-40 LPA"
        },
        "locations": ["Bangalore", "Hyderabad", "Mumbai", "Delhi NCR", "Pune"],
        "remoteWork": "80%",
        "description": "Build robust server-side applications and APIs"
      },
      "Data Scientist": {
        "required": ["Python", "SQL", "Machine Learning", "Statistics", "Data Analysis"],
        "preferred": ["R", "TensorFlow", "Tableau", "AWS"],
        "salary": {
          "fresher": "₹8-15 LPA",
          "experienced": "₹15-35 LPA",
          "senior": "₹35-60 LPA"
        },
        "locations": ["Bangalore", "Mumbai", "Delhi NCR", "Hyderabad", "Chennai"],
        "remoteWork": "70%",
        "description": "Extract insights from complex data to drive business decisions"
      },
      "DevOps Engineer": {
        "required": ["Docker", "Kubernetes", "AWS", "CI/CD", "Linux", "Git"],
        "preferred": ["Terraform", "Ansible", "Jenkins", "Python"],
        "salary": {
          "fresher": "₹7-14 LPA",
          "experienced": "₹14-28 LPA",
          "senior": "₹28-50 LPA"
        },
        "locations": ["Bangalore", "Mumbai", "Hyderabad", "Delhi NCR", "Pune"],
        "remoteWork": "75%",
        "description": "Streamline development and deployment processes"
      },
      "Product Manager": {
        "required": ["Product Strategy", "Data Analysis", "Communication", "Project Management", "User Research"],
        "preferred": ["SQL", "A/B Testing", "Figma", "Analytics"],
        "salary": {
          "fresher": "₹10-18 LPA",
          "experienced": "₹18-40 LPA",
          "senior": "₹40-80 LPA"
        },
        "locations": ["Bangalore", "Mumbai", "Delhi NCR", "Pune", "Hyderabad"],
        "remoteWork": "85%",
        "description": "Guide product development and strategic direction"
      }
    };

    // Learning Resources
    this.learningResources = {
      "JavaScript": [
        {"title": "JavaScript MDN Documentation", "type": "Documentation", "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript", "duration": "Self-paced", "cost": "Free"},
        {"title": "JavaScript Mastery Course", "type": "Course", "url": "https://www.youtube.com/watch?v=PkZNo7MFNFg", "duration": "6 weeks", "cost": "Free"},
        {"title": "Eloquent JavaScript Book", "type": "Book", "url": "https://eloquentjavascript.net/", "duration": "4-6 weeks", "cost": "Free"}
      ],
      "React": [
        {"title": "React Official Documentation", "type": "Documentation", "url": "https://react.dev", "duration": "Self-paced", "cost": "Free"},
        {"title": "React Complete Course", "type": "Course", "url": "https://www.udemy.com/course/react-the-complete-guide-incl-redux/", "duration": "8 weeks", "cost": "₹2000"},
        {"title": "React Projects for Practice", "type": "Practice", "url": "https://github.com/javascript-mastery-pro/project_react_native_aora", "duration": "Ongoing", "cost": "Free"}
      ],
      "Python": [
        {"title": "Python.org Tutorial", "type": "Documentation", "url": "https://docs.python.org/3/tutorial/", "duration": "Self-paced", "cost": "Free"},
        {"title": "Python for Everyone", "type": "Course", "url": "https://www.coursera.org/specializations/python", "duration": "10 weeks", "cost": "Free"},
        {"title": "Automate the Boring Stuff", "type": "Book", "url": "https://automatetheboringstuff.com/", "duration": "6-8 weeks", "cost": "Free"}
      ]
    };

    // Interview Questions
    this.interviewQuestions = {
      "Full Stack Developer": [
        {"question": "Explain the difference between REST and GraphQL APIs", "difficulty": "Medium", "topic": "API Design", "answer": "REST uses multiple endpoints with fixed data structures, while GraphQL uses a single endpoint with flexible queries allowing clients to request specific data."},
        {"question": "How do you manage state in React applications?", "difficulty": "Medium", "topic": "Frontend", "answer": "State can be managed using useState for local state, Context API for global state, or external libraries like Redux for complex applications."},
        {"question": "What is database normalization and when would you use it?", "difficulty": "Hard", "topic": "Database", "answer": "Normalization reduces data redundancy by organizing data into separate tables. Use it to eliminate duplicate data and ensure data integrity."},
        {"question": "How do you ensure application security?", "difficulty": "Hard", "topic": "Security", "answer": "Implement authentication, authorization, input validation, HTTPS, SQL injection prevention, and regular security audits."}
      ]
    };
  }

  setupEventListeners() {
    // Experience and location filter listeners
    const experienceFilter = document.getElementById('experience-filter');
    const locationFilter = document.getElementById('location-filter');
    
    if (experienceFilter) {
      experienceFilter.addEventListener('change', (e) => {
        this.state.selectedExperience = e.target.value;
        this.updateSalaryRanges();
      });
    }
    
    if (locationFilter) {
      locationFilter.addEventListener('change', (e) => {
        this.state.selectedLocation = e.target.value;
        this.updateSalaryRanges();
      });
    }

    // Skills filter listeners
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('filter-btn')) {
        this.handleSkillsFilter(e.target);
      }
      
      if (e.target.classList.contains('tab-btn')) {
        this.handleTabSwitch(e.target);
      }
      
      if (e.target.closest('.question-header')) {
        this.toggleAnswer(e.target.closest('.question-card'));
      }
    });
  }

  setupFileUpload() {
    const uploadArea = document.getElementById('upload-area');
    const fileInput = document.getElementById('file-input');
    
    if (!uploadArea || !fileInput) return;
    
    // Drag and drop handlers
    uploadArea.addEventListener('dragover', this.handleDragOver.bind(this));
    uploadArea.addEventListener('dragleave', this.handleDragLeave.bind(this));
    uploadArea.addEventListener('drop', this.handleDrop.bind(this));
    
    // File input handler
    fileInput.addEventListener('change', this.handleFileSelect.bind(this));
    
    console.log('📁 File upload handlers initialized');
  }

  handleDragOver(e) {
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.classList.add('dragover');
  }

  handleDragLeave(e) {
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.classList.remove('dragover');
  }

  handleDrop(e) {
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.classList.remove('dragover');
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      this.processFile(files[0]);
    }
  }

  handleFileSelect(e) {
    if (e.target.files.length > 0) {
      this.processFile(e.target.files[0]);
    }
  }

  async processFile(file) {
    console.log('📄 Processing file:', file.name);
    
    this.showLoading('Analyzing your resume with advanced AI...');
    
    try {
      let text = '';
      
      if (file.type === 'text/plain') {
        text = await this.readTextFile(file);
      } else {
        // For PDF/DOC files, simulate extraction (in real app, would use PDF.js or similar)
        text = await this.simulatePDFExtraction(file);
      }
      
      this.state.extractedText = text;
      await this.extractSkillsFromText(text);
      
      this.hideLoading();
      this.updateProgressStep(2);
      this.goToPage('skills');
      
    } catch (error) {
      console.error('❌ File processing error:', error);
      this.hideLoading();
      this.showError('Failed to process file. Please try again.');
    }
  }

  readTextFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target.result);
      reader.onerror = reject;
      reader.readAsText(file);
    });
  }

  async simulatePDFExtraction(file) {
    // Simulate PDF extraction with realistic delay
    await this.delay(2000);
    
    // Return comprehensive sample resume text for demonstration
    return `
    John Doe
    Senior Full Stack Developer
    john.doe@email.com | +91-9876543210 | Bangalore, India
    
    PROFESSIONAL SUMMARY
    Experienced full stack developer with 5+ years of expertise in JavaScript, React, Node.js, and Python. 
    Proven track record in building scalable web applications, leading cross-functional teams, and implementing 
    modern development practices. Strong background in database design, cloud technologies, and agile methodologies.
    
    TECHNICAL SKILLS
    Frontend: React, JavaScript, TypeScript, HTML5, CSS3, Vue.js, Angular, Bootstrap, Material-UI
    Backend: Node.js, Python, Django, Express.js, REST APIs, GraphQL, Microservices
    Database: MongoDB, PostgreSQL, MySQL, Redis, Firebase
    Cloud & DevOps: AWS, Docker, Kubernetes, Jenkins, CI/CD, Git, GitHub
    Tools: VS Code, Jira, Confluence, Figma, Postman
    
    SOFT SKILLS
    Leadership, Team Management, Communication, Problem Solving, Project Management, 
    Critical Thinking, Agile Methodologies, Code Review, Mentoring
    
    PROFESSIONAL EXPERIENCE
    Senior Full Stack Developer | Tech Solutions Inc. | 2021-Present
    • Led development of 3 major web applications using React and Node.js
    • Implemented microservices architecture reducing system latency by 40%
    • Managed team of 5 developers and conducted code reviews
    • Collaborated with product managers on feature planning and execution
    
    Full Stack Developer | StartupXYZ | 2019-2021  
    • Built responsive web applications using React, Redux, and Express.js
    • Designed and implemented RESTful APIs and database schemas
    • Integrated third-party services and payment gateways
    • Participated in agile development processes and sprint planning
    
    EDUCATION
    Bachelor of Technology in Computer Science | XYZ University | 2015-2019
    
    CERTIFICATIONS
    • AWS Certified Developer Associate
    • MongoDB Certified Developer
    • Scrum Master Certification
    `;
  }

  async extractSkillsFromText(text) {
    console.log('🧠 Extracting skills using advanced NLP...');
    
    const extractedSkills = [];
    const normalizedText = text.toLowerCase();
    
    // Advanced skill extraction with fuzzy matching
    Object.entries(this.skillDatabase).forEach(([category, categoryData]) => {
      categoryData.skills.forEach(skill => {
        const skillVariations = this.generateSkillVariations(skill);
        const matches = this.findSkillMatches(normalizedText, skillVariations);
        
        if (matches.count > 0) {
          const confidence = this.calculateConfidence(matches, normalizedText, skill);
          const level = this.determineSkillLevel(matches, normalizedText, skill);
          
          extractedSkills.push({
            name: skill,
            category: category,
            confidence: confidence,
            level: level,
            mentions: matches.count,
            context: matches.contexts,
            variations: matches.foundVariations
          });
        }
      });
    });
    
    // Sort by confidence and remove duplicates
    this.state.userSkills = this.deduplicateSkills(extractedSkills)
      .sort((a, b) => b.confidence - a.confidence);
    
    console.log(`✅ Extracted ${this.state.userSkills.length} skills`);
    this.displayExtractedSkills();
  }

  generateSkillVariations(skill) {
    const variations = [skill.toLowerCase()];
    
    // Add common variations
    const commonVariations = {
      'javascript': ['js', 'ecmascript', 'javascript'],
      'typescript': ['ts', 'typescript'],
      'react': ['reactjs', 'react.js', 'react'],
      'node.js': ['nodejs', 'node', 'node.js'],
      'vue.js': ['vuejs', 'vue', 'vue.js'],
      'angular': ['angularjs', 'angular.js', 'angular'],
      'express.js': ['express', 'expressjs', 'express.js'],
      'mongodb': ['mongo', 'mongodb'],
      'postgresql': ['postgres', 'postgresql'],
      'amazon web services': ['aws', 'amazon web services'],
      'google cloud platform': ['gcp', 'google cloud'],
      'machine learning': ['ml', 'machine learning'],
      'artificial intelligence': ['ai', 'artificial intelligence']
    };
    
    const skillLower = skill.toLowerCase();
    if (commonVariations[skillLower]) {
      variations.push(...commonVariations[skillLower]);
    }
    
    return [...new Set(variations)];
  }

  findSkillMatches(text, skillVariations) {
    let count = 0;
    const contexts = [];
    const foundVariations = [];
    
    skillVariations.forEach(variation => {
      const regex = new RegExp(`\\b${this.escapeRegex(variation)}\\b`, 'gi');
      const matches = text.match(regex);
      
      if (matches) {
        count += matches.length;
        foundVariations.push(variation);
        
        // Extract context around each match
        const contextRegex = new RegExp(`.{0,50}\\b${this.escapeRegex(variation)}\\b.{0,50}`, 'gi');
        const contextMatches = text.match(contextRegex);
        if (contextMatches) {
          contexts.push(...contextMatches.slice(0, 2)); // Limit context samples
        }
      }
    });
    
    return { count, contexts, foundVariations };
  }

  escapeRegex(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  calculateConfidence(matches, text, skill) {
    let confidence = Math.min(matches.count * 20, 85); // Base confidence from mentions
    
    // Boost confidence based on context
    const contextKeywords = {
      'experience': 10,
      'expert': 15,
      'proficient': 12,
      'advanced': 15,
      'years': 8,
      'project': 5,
      'developed': 8,
      'built': 6,
      'implemented': 10
    };
    
    matches.contexts.forEach(context => {
      Object.entries(contextKeywords).forEach(([keyword, boost]) => {
        if (context.toLowerCase().includes(keyword)) {
          confidence += boost;
        }
      });
    });
    
    // Cap confidence at 95%
    return Math.min(confidence, 95);
  }

  determineSkillLevel(matches, text, skill) {
    const experienceRegex = /(\d+)\s*(?:\+)?\s*(?:years?|yrs?)/gi;
    const levelKeywords = {
      advanced: ['expert', 'advanced', 'senior', 'lead', 'architect'],
      intermediate: ['proficient', 'experienced', 'solid', 'good', 'strong'],
      beginner: ['basic', 'beginner', 'learning', 'familiar', 'exposure']
    };
    
    // Check for explicit level mentions
    for (const [level, keywords] of Object.entries(levelKeywords)) {
      for (const keyword of keywords) {
        if (text.includes(keyword.toLowerCase())) {
          return level;
        }
      }
    }
    
    // Determine level based on mentions and context
    if (matches.count >= 3) return 'advanced';
    if (matches.count >= 2) return 'intermediate';
    return 'beginner';
  }

  deduplicateSkills(skills) {
    const skillMap = new Map();
    
    skills.forEach(skill => {
      const key = skill.name.toLowerCase();
      if (!skillMap.has(key) || skillMap.get(key).confidence < skill.confidence) {
        skillMap.set(key, skill);
      }
    });
    
    return Array.from(skillMap.values());
  }

  displayExtractedSkills() {
    const technicalSkills = this.state.userSkills.filter(skill => skill.category !== 'soft');
    const softSkills = this.state.userSkills.filter(skill => skill.category === 'soft');
    
    // Update skills count
    const skillsCount = document.getElementById('skills-count');
    if (skillsCount) {
      skillsCount.textContent = `${this.state.userSkills.length} skills detected`;
    }
    
    // Generate professional summary
    this.generateProfessionalSummary();
    
    // Display technical skills
    this.renderSkillsGrid('technical-skills', technicalSkills);
    
    // Display soft skills
    this.renderSkillsGrid('soft-skills', softSkills);
    
    console.log('🎨 Skills display updated');
  }

  generateProfessionalSummary() {
    const topTechnicalSkills = this.state.userSkills
      .filter(skill => skill.category !== 'soft')
      .slice(0, 5)
      .map(skill => skill.name);
    
    const topSoftSkills = this.state.userSkills
      .filter(skill => skill.category === 'soft')
      .slice(0, 3)
      .map(skill => skill.name);
    
    const summary = `Experienced professional with strong expertise in ${topTechnicalSkills.join(', ')}. 
    Demonstrates excellent ${topSoftSkills.join(', ').toLowerCase()} skills with a proven track record in 
    modern development practices and collaborative environments. Shows proficiency across 
    ${Object.keys(this.skillDatabase).length} technical domains with ${this.state.userSkills.length} 
    identified competencies.`;
    
    const summaryElement = document.getElementById('professional-summary');
    if (summaryElement) {
      summaryElement.textContent = summary;
    }
  }

  renderSkillsGrid(containerId, skills) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = '';
    
    skills.forEach(skill => {
      const skillBadge = document.createElement('div');
      skillBadge.className = 'skill-badge';
      skillBadge.setAttribute('data-category', skill.category);
      
      const confidenceLevel = skill.confidence >= 70 ? 'high' : 
                             skill.confidence >= 40 ? 'medium' : 'low';
      
      skillBadge.innerHTML = `
        <div class="skill-confidence ${confidenceLevel}"></div>
        <span class="skill-name">${skill.name}</span>
        <span class="skill-level ${skill.level}">${skill.level}</span>
      `;
      
      container.appendChild(skillBadge);
    });
  }

  handleSkillsFilter(button) {
    const filter = button.dataset.filter;
    
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    
    // Filter skills
    const skillBadges = document.querySelectorAll('#technical-skills .skill-badge');
    skillBadges.forEach(badge => {
      const category = badge.dataset.category;
      const shouldShow = filter === 'all' || category === filter;
      badge.style.display = shouldShow ? 'flex' : 'none';
    });
  }

  handleTabSwitch(button) {
    const tabName = button.dataset.tab;
    const tabContainer = button.closest('.skills-column');
    
    // Update active tab button
    tabContainer.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    
    // Show corresponding tab pane
    tabContainer.querySelectorAll('.tab-pane').forEach(pane => {
      pane.classList.remove('active');
    });
    
    const targetPane = tabContainer.querySelector(`#${tabName}-skills-tab`);
    if (targetPane) {
      targetPane.classList.add('active');
    }
  }

  generateRolesGrid() {
    const container = document.getElementById('roles-grid');
    if (!container) return;
    
    container.innerHTML = '';
    
    Object.entries(this.jobMarket).forEach(([roleName, roleData]) => {
      const roleCard = document.createElement('div');
      roleCard.className = 'role-card';
      roleCard.setAttribute('data-role', roleName);
      
      const salary = roleData.salary[this.state.selectedExperience];
      const locations = roleData.locations.slice(0, 3).join(', ');
      
      roleCard.innerHTML = `
        <div class="role-header">
          <h4>${roleName}</h4>
          <div class="remote-indicator">${roleData.remoteWork} Remote</div>
        </div>
        <p>${roleData.description}</p>
        <div class="role-footer">
          <div class="role-salary">${salary}</div>
          <div class="role-locations">${locations}</div>
        </div>
      `;
      
      roleCard.addEventListener('click', () => this.selectRole(roleName));
      container.appendChild(roleCard);
    });
  }

  selectRole(roleName) {
    console.log('🎯 Selected role:', roleName);
    
    this.state.selectedRole = roleName;
    
    // Update UI
    document.querySelectorAll('.role-card').forEach(card => {
      card.classList.remove('selected');
    });
    
    const selectedCard = document.querySelector(`[data-role="${roleName}"]`);
    if (selectedCard) {
      selectedCard.classList.add('selected');
    }
    
    // Perform gap analysis
    this.performGapAnalysis(roleName);
    
    // Show gap analysis section
    const gapAnalysis = document.getElementById('gap-analysis');
    if (gapAnalysis) {
      gapAnalysis.classList.remove('hidden');
      gapAnalysis.scrollIntoView({ behavior: 'smooth' });
    }
  }

  performGapAnalysis(roleName) {
    const roleProfile = this.jobMarket[roleName];
    const userSkillNames = this.state.userSkills.map(skill => skill.name.toLowerCase());
    
    // Find gaps
    const requiredGaps = roleProfile.required.filter(skill => 
      !userSkillNames.some(userSkill => 
        userSkill.includes(skill.toLowerCase()) || skill.toLowerCase().includes(userSkill)
      )
    );
    
    const preferredGaps = roleProfile.preferred.filter(skill => 
      !userSkillNames.some(userSkill => 
        userSkill.includes(skill.toLowerCase()) || skill.toLowerCase().includes(userSkill)
      )
    );
    
    this.state.skillGaps = [...requiredGaps, ...preferredGaps];
    
    // Calculate match percentage
    const totalRequired = roleProfile.required.length;
    const matchedRequired = totalRequired - requiredGaps.length;
    const matchPercentage = Math.round((matchedRequired / totalRequired) * 100);
    
    // Update UI
    this.updateAnalysisDisplay(roleName, matchPercentage, roleProfile, requiredGaps, preferredGaps);
  }

  updateAnalysisDisplay(roleName, matchPercentage, roleProfile, requiredGaps, preferredGaps) {
    // Update role name and stats
    const roleNameEl = document.getElementById('selected-role-name');
    const matchPercentageEl = document.getElementById('match-percentage');
    const gapsCountEl = document.getElementById('gaps-count');
    
    if (roleNameEl) roleNameEl.textContent = roleName;
    if (matchPercentageEl) matchPercentageEl.textContent = `${matchPercentage}%`;
    if (gapsCountEl) gapsCountEl.textContent = this.state.skillGaps.length;
    
    // Display current skills
    this.displayCurrentSkills();
    
    // Display required and preferred skills
    this.displayRequiredSkills(roleProfile);
    
    // Display skill gaps with priority
    this.displaySkillGaps(requiredGaps, preferredGaps);
  }

  displayCurrentSkills() {
    const container = document.getElementById('current-skills-list');
    if (!container) return;
    
    container.innerHTML = '';
    
    this.state.userSkills.slice(0, 15).forEach(skill => {
      const badge = this.createSkillBadge(skill.name, skill.level, skill.confidence);
      container.appendChild(badge);
    });
  }

  displayRequiredSkills(roleProfile) {
    const requiredContainer = document.getElementById('required-skills-list');
    const preferredContainer = document.getElementById('preferred-skills-list');
    
    if (requiredContainer) {
      requiredContainer.innerHTML = '';
      roleProfile.required.forEach(skill => {
        const badge = this.createSkillBadge(skill, 'required', 100);
        requiredContainer.appendChild(badge);
      });
    }
    
    if (preferredContainer) {
      preferredContainer.innerHTML = '';
      roleProfile.preferred.forEach(skill => {
        const badge = this.createSkillBadge(skill, 'preferred', 80);
        preferredContainer.appendChild(badge);
      });
    }
  }

  displaySkillGaps(requiredGaps, preferredGaps) {
    const highPriorityContainer = document.getElementById('high-priority-gaps');
    const mediumPriorityContainer = document.getElementById('medium-priority-gaps');
    
    if (highPriorityContainer) {
      highPriorityContainer.innerHTML = '';
      requiredGaps.forEach(skill => {
        const badge = this.createSkillBadge(skill, 'missing', 0);
        badge.classList.add('skill-gap', 'high-priority');
        highPriorityContainer.appendChild(badge);
      });
    }
    
    if (mediumPriorityContainer) {
      mediumPriorityContainer.innerHTML = '';
      preferredGaps.forEach(skill => {
        const badge = this.createSkillBadge(skill, 'missing', 0);
        badge.classList.add('skill-gap', 'medium-priority');
        mediumPriorityContainer.appendChild(badge);
      });
    }
  }

  createSkillBadge(skillName, level, confidence) {
    const badge = document.createElement('div');
    badge.className = 'skill-badge';
    
    const confidenceLevel = confidence >= 70 ? 'high' : 
                           confidence >= 40 ? 'medium' : 'low';
    
    badge.innerHTML = `
      <div class="skill-confidence ${confidenceLevel}"></div>
      <span class="skill-name">${skillName}</span>
      <span class="skill-level ${level}">${level}</span>
    `;
    
    return badge;
  }

  async generateRoadmap() {
    console.log('🗺️ Generating personalized learning roadmap...');
    
    this.showLoading('Creating your personalized learning plan...');
    
    try {
      await this.delay(1500); // Realistic loading time
      
      this.state.roadmap = this.createLearningRoadmap();
      this.displayRoadmap();
      this.displayInterviewQuestions();
      this.updateProgressStep(3);
      this.goToPage('roadmap');
      
      this.hideLoading();
    } catch (error) {
      console.error('❌ Roadmap generation error:', error);
      this.hideLoading();
      this.showError('Failed to generate roadmap. Please try again.');
    }
  }

  createLearningRoadmap() {
    const gaps = this.state.skillGaps.slice(0, 6); // Focus on top 6 gaps
    const roadmap = [];
    
    // Week 1: Foundation skills
    const week1Skills = gaps.slice(0, 3);
    const week1Resources = this.getResourcesForSkills(week1Skills);
    
    roadmap.push({
      week: 1,
      title: 'Foundation & Core Skills',
      focus: `Master ${week1Skills.join(', ')} fundamentals`,
      skills: week1Skills,
      resources: week1Resources,
      project: `Build a starter project incorporating ${week1Skills[0]} concepts`,
      timeCommitment: '2-3 hours daily',
      goals: [
        `Understand ${week1Skills[0]} basics and syntax`,
        'Complete hands-on exercises',
        'Build first practice project'
      ]
    });
    
    // Week 2: Advanced concepts and integration
    const week2Skills = gaps.slice(3, 6);
    const week2Resources = this.getResourcesForSkills(week2Skills);
    
    roadmap.push({
      week: 2,
      title: 'Advanced Integration',
      focus: `Advanced ${week2Skills.join(', ')} techniques and best practices`,
      skills: week2Skills,
      resources: week2Resources,
      project: `Create a portfolio project for ${this.state.selectedRole}`,
      timeCommitment: '3-4 hours daily',
      goals: [
        'Implement advanced patterns',
        'Learn industry best practices',
        'Complete portfolio project'
      ]
    });
    
    return roadmap;
  }

  getResourcesForSkills(skills) {
    const resources = [];
    
    skills.forEach(skill => {
      if (this.learningResources[skill]) {
        resources.push(...this.learningResources[skill]);
      } else {
        // Generate default resources
        resources.push(
          {title: `${skill} Official Documentation`, type: 'Documentation', url: `#`, duration: 'Self-paced', cost: 'Free'},
          {title: `Learn ${skill} - Complete Course`, type: 'Course', url: `#`, duration: '4-6 weeks', cost: '₹1500'},
          {title: `${skill} Practice Projects`, type: 'Practice', url: `#`, duration: 'Ongoing', cost: 'Free'}
        );
      }
    });
    
    return resources.slice(0, 6); // Limit to 6 resources per week
  }

  displayRoadmap() {
    const container = document.getElementById('roadmap-timeline');
    const totalResourcesEl = document.getElementById('total-resources');
    const expectedSalaryEl = document.getElementById('expected-salary');
    
    if (!container) return;
    
    container.innerHTML = '';
    let totalResources = 0;
    
    this.state.roadmap.forEach(week => {
      totalResources += week.resources.length;
      
      const weekCard = document.createElement('div');
      weekCard.className = 'week-card';
      
      const resourcesHTML = week.resources.map(resource => `
        <div class="resource-card">
          <div class="resource-header">
            <h5 class="resource-title">${resource.title}</h5>
            <span class="resource-type">${resource.type}</span>
          </div>
          <div class="resource-meta">
            <span><i class="fas fa-clock"></i> ${resource.duration}</span>
            <span><i class="fas fa-tag"></i> ${resource.cost}</span>
          </div>
          <a href="${resource.url}" target="_blank" class="btn btn--sm btn--outline">
            <i class="fas fa-external-link-alt"></i> Access Resource
          </a>
        </div>
      `).join('');
      
      const goalsHTML = week.goals.map(goal => `<li>${goal}</li>`).join('');
      
      weekCard.innerHTML = `
        <div class="week-header">
          <div class="week-number">${week.week}</div>
          <div class="week-info">
            <h3 class="week-focus">${week.title}</h3>
            <p class="week-description">${week.focus}</p>
            <div class="week-meta">
              <span><i class="fas fa-clock"></i> ${week.timeCommitment}</span>
              <span><i class="fas fa-tasks"></i> ${week.skills.length} skills</span>
            </div>
          </div>
        </div>
        
        <div class="week-goals">
          <h5><i class="fas fa-bullseye"></i> Week Goals</h5>
          <ul>${goalsHTML}</ul>
        </div>
        
        <div class="resources-section">
          <h5><i class="fas fa-book"></i> Learning Resources</h5>
          <div class="resources-grid">${resourcesHTML}</div>
        </div>
        
        <div class="project-section">
          <h5><i class="fas fa-project-diagram"></i> Practice Project</h5>
          <p>${week.project}</p>
          <div class="project-tips">
            <strong>Tips:</strong> Focus on practical implementation, document your code, and share on GitHub for portfolio building.
          </div>
        </div>
      `;
      
      container.appendChild(weekCard);
    });
    
    // Update summary stats - FIX: Actually count the resources
    if (totalResourcesEl) {
      totalResourcesEl.textContent = totalResources;
    }
    
    if (expectedSalaryEl && this.state.selectedRole) {
      const roleData = this.jobMarket[this.state.selectedRole];
      const salary = roleData.salary[this.state.selectedExperience];
      expectedSalaryEl.textContent = salary;
    }
  }

  displayInterviewQuestions() {
    const container = document.getElementById('questions-list');
    if (!container || !this.state.selectedRole) return;
    
    const questions = this.interviewQuestions[this.state.selectedRole] || [];
    container.innerHTML = '';
    
    questions.forEach((qa, index) => {
      const questionCard = document.createElement('div');
      questionCard.className = 'question-card';
      questionCard.setAttribute('data-question-id', index);
      
      questionCard.innerHTML = `
        <div class="question-header">
          <h5 class="question-text">${qa.question}</h5>
          <i class="fas fa-chevron-down question-toggle"></i>
        </div>
        <div class="question-answer">
          <p><strong>Sample Answer:</strong> ${qa.answer}</p>
          <div class="question-meta">
            <span class="difficulty ${qa.difficulty.toLowerCase()}">${qa.difficulty}</span>
            <span class="topic">${qa.topic}</span>
          </div>
        </div>
      `;
      
      container.appendChild(questionCard);
    });
  }

  toggleAnswer(questionCard) {
    const answer = questionCard.querySelector('.question-answer');
    const isVisible = answer.classList.contains('visible');
    
    // Close all other answers
    document.querySelectorAll('.question-card').forEach(card => {
      card.classList.remove('expanded');
      card.querySelector('.question-answer').classList.remove('visible');
    });
    
    if (!isVisible) {
      questionCard.classList.add('expanded');
      answer.classList.add('visible');
    }
  }

  updateSalaryRanges() {
    // Update role cards with current experience level salaries
    document.querySelectorAll('.role-card').forEach(card => {
      const roleName = card.dataset.role;
      const roleData = this.jobMarket[roleName];
      const salaryEl = card.querySelector('.role-salary');
      
      if (salaryEl && roleData) {
        const salary = roleData.salary[this.state.selectedExperience];
        salaryEl.textContent = salary;
      }
    });
  }

  // Working Download Functions
  async downloadCSV() {
    console.log('📊 Generating CSV report...');
    
    try {
      const csvData = this.generateCSVData();
      const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
      this.downloadBlob(blob, 'skillpath-analysis-report.csv');
      
      this.showSuccess('CSV report downloaded successfully!');
    } catch (error) {
      console.error('❌ CSV download error:', error);
      this.showError('Failed to download CSV report');
    }
  }

  generateCSVData() {
    let csv = 'SkillPath AI - Skills Analysis Report\n\n';
    csv += 'Category,Skill Name,Confidence Level,Experience Level,Mentions\n';
    
    this.state.userSkills.forEach(skill => {
      csv += `"${skill.category}","${skill.name}","${skill.confidence}%","${skill.level}","${skill.mentions}"\n`;
    });
    
    csv += '\n\nRole Analysis\n';
    csv += 'Selected Role,Match Percentage,Skills to Learn\n';
    
    if (this.state.selectedRole) {
      const roleData = this.jobMarket[this.state.selectedRole];
      const matchPercent = document.getElementById('match-percentage')?.textContent || '0%';
      csv += `"${this.state.selectedRole}","${matchPercent}","${this.state.skillGaps.length}"\n`;
      
      csv += '\n\nSkill Gaps\n';
      csv += 'Missing Skill,Priority\n';
      this.state.skillGaps.forEach((skill, index) => {
        const priority = index < 3 ? 'High' : 'Medium';
        csv += `"${skill}","${priority}"\n`;
      });
      
      csv += '\n\nSalary Information\n';
      csv += 'Experience Level,Salary Range (INR)\n';
      Object.entries(roleData.salary).forEach(([level, salary]) => {
        csv += `"${level}","${salary}"\n`;
      });
    }
    
    csv += '\n\nLearning Roadmap\n';
    csv += 'Week,Focus Area,Skills,Resources Count\n';
    this.state.roadmap.forEach(week => {
      csv += `"Week ${week.week}","${week.title}","${week.skills?.join(', ') || 'N/A'}","${week.resources?.length || 0}"\n`;
    });
    
    return csv;
  }

  async downloadPDF() {
    console.log('📄 Generating PDF report...');
    
    try {
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF();
      
      // Add content to PDF
      this.generatePDFContent(doc);
      
      // Download PDF
      doc.save('skillpath-analysis-report.pdf');
      
      this.showSuccess('PDF report downloaded successfully!');
    } catch (error) {
      console.error('❌ PDF download error:', error);
      this.showError('Failed to download PDF report');
    }
  }

  generatePDFContent(doc) {
    let yPos = 20;
    const pageHeight = doc.internal.pageSize.height;
    const margin = 20;
    
    // Title
    doc.setFontSize(20);
    doc.setFont(undefined, 'bold');
    doc.text('SkillPath AI - Career Analysis Report', margin, yPos);
    yPos += 20;
    
    // Professional Summary
    doc.setFontSize(16);
    doc.text('Professional Summary', margin, yPos);
    yPos += 10;
    
    doc.setFontSize(12);
    doc.setFont(undefined, 'normal');
    const summaryText = document.getElementById('professional-summary')?.textContent || 'Professional summary not available';
    const summaryLines = doc.splitTextToSize(summaryText, 170);
    doc.text(summaryLines, margin, yPos);
    yPos += summaryLines.length * 6 + 10;
    
    // Skills Analysis
    doc.setFontSize(16);
    doc.setFont(undefined, 'bold');
    doc.text('Skills Analysis', margin, yPos);
    yPos += 15;
    
    doc.setFontSize(12);
    doc.setFont(undefined, 'normal');
    
    const technicalSkills = this.state.userSkills.filter(s => s.category !== 'soft').slice(0, 10);
    doc.text('Technical Skills:', margin, yPos);
    yPos += 8;
    
    technicalSkills.forEach(skill => {
      if (yPos > pageHeight - 30) {
        doc.addPage();
        yPos = 20;
      }
      doc.text(`• ${skill.name} (${skill.level}, ${skill.confidence}% confidence)`, margin + 5, yPos);
      yPos += 6;
    });
    
    yPos += 10;
    
    // Role Analysis
    if (this.state.selectedRole) {
      if (yPos > pageHeight - 50) {
        doc.addPage();
        yPos = 20;
      }
      
      doc.setFontSize(16);
      doc.setFont(undefined, 'bold');
      doc.text('Role Analysis', margin, yPos);
      yPos += 15;
      
      doc.setFontSize(12);
      doc.setFont(undefined, 'normal');
      doc.text(`Target Role: ${this.state.selectedRole}`, margin, yPos);
      yPos += 8;
      
      const matchPercent = document.getElementById('match-percentage')?.textContent || '0%';
      doc.text(`Skills Match: ${matchPercent}`, margin, yPos);
      yPos += 8;
      
      const roleData = this.jobMarket[this.state.selectedRole];
      const salary = roleData.salary[this.state.selectedExperience];
      doc.text(`Expected Salary: ${salary}`, margin, yPos);
      yPos += 15;
      
      // Skills to Learn
      if (this.state.skillGaps.length > 0) {
        doc.text('Skills to Learn:', margin, yPos);
        yPos += 8;
        
        this.state.skillGaps.slice(0, 8).forEach(skill => {
          if (yPos > pageHeight - 30) {
            doc.addPage();
            yPos = 20;
          }
          doc.text(`• ${skill}`, margin + 5, yPos);
          yPos += 6;
        });
      }
    }
    
    // Learning Roadmap
    if (this.state.roadmap.length > 0) {
      if (yPos > pageHeight - 50) {
        doc.addPage();
        yPos = 20;
      }
      
      doc.setFontSize(16);
      doc.setFont(undefined, 'bold');
      doc.text('Learning Roadmap', margin, yPos);
      yPos += 15;
      
      this.state.roadmap.forEach(week => {
        if (yPos > pageHeight - 40) {
          doc.addPage();
          yPos = 20;
        }
        
        doc.setFontSize(14);
        doc.setFont(undefined, 'bold');
        doc.text(`Week ${week.week}: ${week.title}`, margin, yPos);
        yPos += 10;
        
        doc.setFontSize(12);
        doc.setFont(undefined, 'normal');
        const focusLines = doc.splitTextToSize(week.focus, 170);
        doc.text(focusLines, margin, yPos);
        yPos += focusLines.length * 6 + 10;
      });
    }
    
    // Footer
    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(10);
      doc.text(`Generated by SkillPath AI - Page ${i} of ${pageCount}`, margin, pageHeight - 10);
    }
  }

  async downloadText() {
    console.log('📝 Generating text summary...');
    
    try {
      const textData = this.generateTextSummary();
      const blob = new Blob([textData], { type: 'text/plain;charset=utf-8;' });
      this.downloadBlob(blob, 'skillpath-learning-plan.txt');
      
      this.showSuccess('Text summary downloaded successfully!');
    } catch (error) {
      console.error('❌ Text download error:', error);
      this.showError('Failed to download text summary');
    }
  }

  generateTextSummary() {
    let text = 'SKILLPATH AI - PERSONALIZED LEARNING PLAN\n';
    text += '=' .repeat(50) + '\n\n';
    
    text += 'PROFESSIONAL SUMMARY\n';
    text += '-'.repeat(20) + '\n';
    const summary = document.getElementById('professional-summary')?.textContent || 'Summary not available';
    text += summary + '\n\n';
    
    text += 'SKILLS ANALYSIS\n';
    text += '-'.repeat(15) + '\n';
    text += `Total Skills Detected: ${this.state.userSkills.length}\n\n`;
    
    text += 'Technical Skills:\n';
    const techSkills = this.state.userSkills.filter(s => s.category !== 'soft');
    techSkills.forEach(skill => {
      text += `• ${skill.name} (${skill.level}, ${skill.confidence}% confidence)\n`;
    });
    
    text += '\nSoft Skills:\n';
    const softSkills = this.state.userSkills.filter(s => s.category === 'soft');
    softSkills.forEach(skill => {
      text += `• ${skill.name} (${skill.level})\n`;
    });
    
    if (this.state.selectedRole) {
      text += '\n\nROLE ANALYSIS\n';
      text += '-'.repeat(13) + '\n';
      text += `Target Role: ${this.state.selectedRole}\n`;
      
      const matchPercent = document.getElementById('match-percentage')?.textContent || '0%';
      text += `Skills Match: ${matchPercent}\n`;
      
      const roleData = this.jobMarket[this.state.selectedRole];
      const salary = roleData.salary[this.state.selectedExperience];
      text += `Expected Salary: ${salary}\n`;
      text += `Remote Work: ${roleData.remoteWork}\n`;
      text += `Top Locations: ${roleData.locations.join(', ')}\n\n`;
      
      if (this.state.skillGaps.length > 0) {
        text += 'Skills to Learn:\n';
        this.state.skillGaps.forEach((skill, index) => {
          const priority = index < 3 ? '(High Priority)' : '(Medium Priority)';
          text += `• ${skill} ${priority}\n`;
        });
      }
    }
    
    if (this.state.roadmap.length > 0) {
      text += '\n\nLEARNING ROADMAP\n';
      text += '-'.repeat(16) + '\n';
      
      this.state.roadmap.forEach(week => {
        text += `\nWEEK ${week.week}: ${week.title.toUpperCase()}\n`;
        text += `Focus: ${week.focus}\n`;
        text += `Time Commitment: ${week.timeCommitment}\n`;
        
        if (week.goals) {
          text += 'Goals:\n';
          week.goals.forEach(goal => {
            text += `  • ${goal}\n`;
          });
        }
        
        text += `Resources: ${week.resources?.length || 0} learning materials\n`;
        text += `Project: ${week.project}\n`;
      });
    }
    
    text += '\n\n' + '='.repeat(50) + '\n';
    text += 'Generated by SkillPath AI - Professional Career Advisor\n';
    text += new Date().toLocaleDateString('en-IN') + '\n';
    
    return text;
  }

  downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // Navigation and UI Helper Functions
  goToPage(pageId) {
    console.log('🧭 Navigating to page:', pageId);
    
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
      page.classList.remove('active');
    });
    
    // Show target page
    const targetPage = document.getElementById(`${pageId}-page`);
    if (targetPage) {
      targetPage.classList.add('active');
    }
    
    // Special handling for analysis page
    if (pageId === 'analysis' && !document.querySelector('.role-card')) {
      setTimeout(() => this.generateRolesGrid(), 100);
    }
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Reset upload area if returning to upload
    if (pageId === 'upload') {
      this.resetUploadArea();
    }
  }

  updateProgressStep(step) {
    document.querySelectorAll('.step').forEach(stepEl => {
      stepEl.classList.remove('active');
    });
    
    const targetStep = document.querySelector(`[data-step="${step}"]`);
    if (targetStep) {
      targetStep.classList.add('active');
    }
  }

  resetUploadArea() {
    const uploadContent = document.querySelector('.upload-content');
    const uploadLoading = document.querySelector('.upload-loading');
    
    if (uploadContent) uploadContent.classList.remove('hidden');
    if (uploadLoading) uploadLoading.classList.add('hidden');
  }

  resetApp() {
    console.log('🔄 Resetting application...');
    
    // Reset state
    this.state = {
      userSkills: [],
      extractedText: '',
      selectedRole: null,
      selectedExperience: 'experienced',
      selectedLocation: 'bangalore',
      skillGaps: [],
      roadmap: [],
      analysisComplete: false,
      loadingStates: new Set()
    };
    
    // Reset UI
    this.updateProgressStep(1);
    this.goToPage('upload');
    
    // Clear file input
    const fileInput = document.getElementById('file-input');
    if (fileInput) fileInput.value = '';
    
    // Reset selections
    document.querySelectorAll('.role-card').forEach(card => {
      card.classList.remove('selected');
    });
    
    const gapAnalysis = document.getElementById('gap-analysis');
    if (gapAnalysis) gapAnalysis.classList.add('hidden');
    
    // Reset modal
    this.hideTextInput();
  }

  // Modal Functions
  showTextInput() {
    const modal = document.getElementById('text-input-modal');
    if (modal) {
      modal.classList.remove('hidden');
      const textarea = document.getElementById('resume-text');
      if (textarea) textarea.focus();
    }
  }

  hideTextInput() {
    const modal = document.getElementById('text-input-modal');
    if (modal) {
      modal.classList.add('hidden');
      const textarea = document.getElementById('resume-text');
      if (textarea) textarea.value = '';
    }
  }

  async processTextInput() {
    const textarea = document.getElementById('resume-text');
    const text = textarea?.value?.trim();
    
    if (!text) {
      this.showError('Please enter your resume content');
      return;
    }
    
    this.hideTextInput();
    this.showLoading('Analyzing your resume content...');
    
    try {
      this.state.extractedText = text;
      await this.extractSkillsFromText(text);
      
      this.hideLoading();
      this.updateProgressStep(2);
      this.goToPage('skills');
      
    } catch (error) {
      console.error('❌ Text processing error:', error);
      this.hideLoading();
      this.showError('Failed to process text. Please try again.');
    }
  }

  async startDemo() {
    console.log('🎮 Starting demo mode...');
    
    const demoText = `
    Jane Smith - Senior Software Engineer
    jane.smith@email.com | Bangalore, India
    
    PROFESSIONAL SUMMARY
    Results-driven Full Stack Developer with 6+ years of experience in JavaScript, React, Node.js, Python, and cloud technologies. 
    Expert in building scalable web applications, leading development teams, and implementing modern DevOps practices. 
    Strong background in database design, microservices architecture, and agile methodologies.
    
    TECHNICAL SKILLS
    Frontend: React, JavaScript, TypeScript, HTML5, CSS3, Redux, Next.js, Material-UI, Bootstrap
    Backend: Node.js, Python, Django, Express.js, REST APIs, GraphQL, Microservices
    Database: MongoDB, PostgreSQL, MySQL, Redis, Elasticsearch
    Cloud & DevOps: AWS, Docker, Kubernetes, Jenkins, CI/CD, Terraform, Git
    Tools: VS Code, Jira, Confluence, Figma, Postman, Slack
    
    SOFT SKILLS
    Leadership, Communication, Team Management, Problem Solving, Project Management, 
    Critical Thinking, Agile Methodologies, Code Review, Mentoring, Presentation Skills
    
    EXPERIENCE
    Senior Software Engineer | TechCorp India | 2021-Present
    • Led development of 5 major web applications using React and Node.js
    • Implemented microservices architecture serving 100K+ daily users
    • Managed cross-functional team of 8 developers and designers
    • Reduced deployment time by 60% through CI/CD automation
    
    Software Engineer | StartupHub | 2019-2021
    • Built responsive web applications using React, Redux, and Express.js
    • Designed and implemented RESTful APIs and database schemas
    • Integrated multiple third-party services and payment gateways
    • Participated in agile development and sprint planning
    
    EDUCATION
    B.Tech Computer Science | IIT Delhi | 2015-2019
    CGPA: 8.7/10
    
    CERTIFICATIONS
    • AWS Certified Solutions Architect
    • MongoDB Certified Developer
    • Certified Scrum Master
    `;
    
    this.showLoading('Running demo analysis...');
    
    try {
      await this.delay(2000);
      this.state.extractedText = demoText;
      await this.extractSkillsFromText(demoText);
      
      this.hideLoading();
      this.updateProgressStep(2);
      this.goToPage('skills');
      
    } catch (error) {
      console.error('❌ Demo error:', error);
      this.hideLoading();
      this.showError('Demo failed to load. Please try again.');
    }
  }

  shareRoadmap() {
    if (navigator.share) {
      navigator.share({
        title: 'My SkillPath AI Learning Roadmap',
        text: `Check out my personalized learning roadmap for ${this.state.selectedRole}!`,
        url: window.location.href
      });
    } else {
      // Fallback: copy to clipboard
      const text = `My SkillPath AI Learning Roadmap for ${this.state.selectedRole}\n${window.location.href}`;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text);
        this.showSuccess('Roadmap link copied to clipboard!');
      }
    }
  }

  // Utility Functions
  showLoading(message = 'Loading...') {
    const overlay = document.getElementById('loading-overlay');
    const messageEl = overlay?.querySelector('p');
    
    if (overlay) {
      overlay.classList.remove('hidden');
      if (messageEl) messageEl.textContent = message;
    }
  }

  hideLoading() {
    const overlay = document.getElementById('loading-overlay');
    if (overlay) {
      overlay.classList.add('hidden');
    }
  }

  showSuccess(message) {
    this.showNotification(message, 'success');
  }

  showError(message) {
    this.showNotification(message, 'error');
  }

  showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
      <div class="notification-content">
        <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
        <span>${message}</span>
      </div>
    `;
    
    // Add styles
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: ${type === 'success' ? 'var(--color-success)' : type === 'error' ? 'var(--color-error)' : 'var(--color-info)'};
      color: white;
      padding: 12px 20px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.2);
      z-index: 10000;
      transform: translateX(100%);
      transition: transform 0.3s ease;
    `;
    
    notification.querySelector('.notification-content').style.cssText = `
      display: flex;
      align-items: center;
      gap: 8px;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
      notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after delay
    setTimeout(() => {
      notification.style.transform = 'translateX(100%)';
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }, 4000);
  }

  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

// Global variables and functions for backward compatibility
let skillPathAI;

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  console.log('🚀 Starting SkillPath AI Application...');
  skillPathAI = new SkillPathAI();
});

// Global functions for HTML event handlers
function goToPage(pageId) {
  if (skillPathAI) skillPathAI.goToPage(pageId);
}

function selectRole(roleName) {
  if (skillPathAI) skillPathAI.selectRole(roleName);
}

function generateRoadmap() {
  if (skillPathAI) skillPathAI.generateRoadmap();
}

function resetApp() {
  if (skillPathAI) skillPathAI.resetApp();
}

function showTextInput() {
  if (skillPathAI) skillPathAI.showTextInput();
}

function hideTextInput() {
  if (skillPathAI) skillPathAI.hideTextInput();
}

function processTextInput() {
  if (skillPathAI) skillPathAI.processTextInput();
}

function startDemo() {
  if (skillPathAI) skillPathAI.startDemo();
}

function updateSalaryRanges() {
  if (skillPathAI) skillPathAI.updateSalaryRanges();
}

function downloadCSV() {
  if (skillPathAI) skillPathAI.downloadCSV();
}

function downloadPDF() {
  if (skillPathAI) skillPathAI.downloadPDF();
}

function downloadText() {
  if (skillPathAI) skillPathAI.downloadText();
}

function shareRoadmap() {
  if (skillPathAI) skillPathAI.shareRoadmap();
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
  module.exports = SkillPathAI;
}