
const employees = [
  {
    id: "EMP001",
    name: "Amit Sharma",
    email: "a@a.com",
    pass: "123",
    taskSummary: {
      active: 2,
      completed: 1,
      failed: 0,
      newTask: 3
    },
    tasks: [
      {
        title: "Prepare Monthly Report",
        description: "Prepare and submit monthly performance report",
        date: "2025-12-05",
        category: "Reporting",
        priority: "High",
        active: true,
        completed: false,
        failed: false
      },
      {
        title: "Update Dashboard",
        description: "Update admin dashboard with new analytics features",
        date: "2025-12-08",
        category: "Development",
        priority: "High",
        active: true,
        completed: false,
        failed: false
        
      },
      {
        title: "Client Meeting",
        description: "Attend meeting with enterprise client",
        date: "2025-12-03",
        category: "Meeting",
        priority: "Medium",
        active: false,
        completed: true,
        failed: false
      },
      {
        title: "Setup New Server",
        description: "Configure and deploy new production server",
        date: "2025-12-10",
        category: "Infrastructure",
        priority: "High",
        active: false,
        completed: false,
        failed: false
      },
      {
        title: "Code Review",
        description: "Review pull requests from team members",
        date: "2025-12-12",
        category: "Development",
        priority: "Medium",
        active: false,
        completed: false,
        failed: false
      },
      {
        title: "Security Audit",
        description: "Perform security audit on authentication system",
        date: "2025-12-15",
        category: "Security",
        priority: "Critical",
        active: false,
        completed: false,
        failed: false
      }
    ]
  },

  {
    id: "EMP002",
    name: "Priya Patel",
    email: "priya@employee.com",
    pass: "123",
    taskSummary: {
      active: 1,
      completed: 2,
      failed: 1,
      newTask: 2
    },
    tasks: [
      {
        title: "UI Bug Fix",
        description: "Fix alignment issue in dashboard",
        date: "2025-12-06",
        category: "Development",
        priority: "High",
        active: true,
        completed: false,
        failed: false
      },
      {
        title: "Design Review",
        description: "Review new UI wireframes",
        date: "2025-12-04",
        category: "Design",
        priority: "Medium",
        active: false,
        completed: true,
        failed: false
      },
      {
        title: "User Testing",
        description: "Conduct user testing sessions",
        date: "2025-12-02",
        category: "Testing",
        priority: "High",
        active: false,
        completed: true,
        failed: false
      },
      {
        title: "API Integration",
        description: "Integrate payment gateway API",
        date: "2025-12-01",
        category: "Development",
        priority: "Critical",
        active: false,
        completed: false,
        failed: true
      },
      {
        title: "Documentation Update",
        description: "Update technical documentation",
        date: "2025-12-11",
        category: "Documentation",
        priority: "Low",
        active: false,
        completed: false,
        failed: false
      },
      {
        title: "Performance Testing",
        description: "Test application performance",
        date: "2025-12-13",
        category: "Testing",
        priority: "Medium",
        active: false,
        completed: false,
        failed: false
      }
    ]
  },

  {
    id: "EMP003",
    name: "Rahul Kumar",
    email: "rahul@employee.com",
    pass: "123",
    taskSummary: {
      active: 3,
      completed: 1,
      failed: 0,
      newTask: 1
    },
    tasks: [
      {
        title: "Database Optimization",
        description: "Optimize database queries for better performance",
        date: "2025-12-07",
        category: "Database",
        priority: "High",
        active: true,
        completed: false,
        failed: false
      },
      {
        title: "API Development",
        description: "Develop REST API endpoints",
        date: "2025-12-08",
        category: "Backend",
        priority: "High",
        active: true,
        completed: false,
        failed: false
      },
      {
        title: "Server Migration",
        description: "Migrate servers to new cloud provider",
        date: "2025-12-09",
        category: "Infrastructure",
        priority: "Critical",
        active: true,
        completed: false,
        failed: false
      },
      {
        title: "Bug Fixes",
        description: "Fix critical bugs in production",
        date: "2025-12-03",
        category: "Development",
        priority: "High",
        active: false,
        completed: true,
        failed: false
      },
      {
        title: "Load Testing",
        description: "Perform load testing on servers",
        date: "2025-12-14",
        category: "Testing",
        priority: "Medium",
        active: false,
        completed: false,
        failed: false
      }
    ]
  },

  {
    id: "EMP004",
    name: "Sneha Reddy",
    email: "sneha@employee.com",
    pass: "123",
    taskSummary: {
      active: 1,
      completed: 3,
      failed: 0,
      newTask: 2
    },
    tasks: [
      {
        title: "Content Creation",
        description: "Create content for marketing campaign",
        date: "2025-12-05",
        category: "Marketing",
        priority: "Medium",
        active: true,
        completed: false,
        failed: false
      },
      {
        title: "Social Media Strategy",
        description: "Develop social media marketing strategy",
        date: "2025-12-02",
        category: "Marketing",
        priority: "High",
        active: false,
        completed: true,
        failed: false
      },
      {
        title: "Email Campaign",
        description: "Launch email marketing campaign",
        date: "2025-12-03",
        category: "Marketing",
        priority: "Medium",
        active: false,
        completed: true,
        failed: false
      },
      {
        title: "Analytics Report",
        description: "Prepare monthly analytics report",
        date: "2025-12-04",
        category: "Analytics",
        priority: "Medium",
        active: false,
        completed: true,
        failed: false
      },
      {
        title: "Brand Guidelines",
        description: "Update brand guidelines document",
        date: "2025-12-12",
        category: "Design",
        priority: "Low",
        active: false,
        completed: false,
        failed: false
      },
      {
        title: "Competitor Analysis",
        description: "Analyze competitor marketing strategies",
        date: "2025-12-16",
        category: "Research",
        priority: "Medium",
        active: false,
        completed: false,
        failed: false
      }
    ]
  },

  {
    id: "EMP005",
    name: "Vikram Singh",
    email: "vikram@employee.com",
    pass: "123",
    taskSummary: {
      active: 2,
      completed: 0,
      failed: 2,
      newTask: 3
    },
    tasks: [
      {
        title: "Mobile App Development",
        description: "Develop mobile application frontend",
        date: "2025-12-06",
        category: "Mobile",
        priority: "High",
        active: true,
        completed: false,
        failed: false
      },
      {
        title: "Push Notification Setup",
        description: "Setup push notification service",
        date: "2025-12-07",
        category: "Mobile",
        priority: "High",
        active: true,
        completed: false,
        failed: false
      },
      {
        title: "App Store Submission",
        description: "Submit app to app stores",
        date: "2025-12-01",
        category: "Mobile",
        priority: "Critical",
        active: false,
        completed: false,
        failed: true
      },
      {
        title: "Beta Testing",
        description: "Conduct beta testing with users",
        date: "2025-12-02",
        category: "Testing",
        priority: "High",
        active: false,
        completed: false,
        failed: true
      },
      {
        title: "App Icon Design",
        description: "Design app icon and splash screen",
        date: "2025-12-13",
        category: "Design",
        priority: "Medium",
        active: false,
        completed: false,
        failed: false
      },
      {
        title: "User Onboarding",
        description: "Create user onboarding flow",
        date: "2025-12-14",
        category: "UX",
        priority: "Medium",
        active: false,
        completed: false,
        failed: false
      },
      {
        title: "Analytics Integration",
        description: "Integrate analytics SDK",
        date: "2025-12-15",
        category: "Development",
        priority: "Low",
        active: false,
        completed: false,
        failed: false
      }
    ]
  },

  {
    id: "EMP006",
    name: "Neha Gupta",
    email: "neha@employee.com",
    pass: "123",
    taskSummary: {
      active: 1,
      completed: 2,
      failed: 1,
      newTask: 4
    },
    tasks: [
      {
        title: "Customer Support",
        description: "Handle customer support tickets",
        date: "2025-12-05",
        category: "Support",
        priority: "High",
        active: true,
        completed: false,
        failed: false
      },
      {
        title: "FAQ Documentation",
        description: "Create FAQ documentation",
        date: "2025-12-03",
        category: "Documentation",
        priority: "Medium",
        active: false,
        completed: true,
        failed: false
      },
      {
        title: "Training Session",
        description: "Conduct team training session",
        date: "2025-12-04",
        category: "Training",
        priority: "Medium",
        active: false,
        completed: true,
        failed: false
      },
      {
        title: "Feedback Analysis",
        description: "Analyze customer feedback",
        date: "2025-12-01",
        category: "Analysis",
        priority: "Low",
        active: false,
        completed: false,
        failed: true
      },
      {
        title: "Help Center Update",
        description: "Update help center articles",
        date: "2025-12-10",
        category: "Documentation",
        priority: "Low",
        active: false,
        completed: false,
        failed: false
      },
      {
        title: "Support Chatbot",
        description: "Setup automated support chatbot",
        date: "2025-12-12",
        category: "Automation",
        priority: "Medium",
        active: false,
        completed: false,
        failed: false
      },
      {
        title: "Customer Survey",
        description: "Create and send customer satisfaction survey",
        date: "2025-12-15",
        category: "Research",
        priority: "Medium",
        active: false,
        completed: false,
        failed: false
      },
      {
        title: "Support Metrics",
        description: "Prepare support metrics report",
        date: "2025-12-17",
        category: "Reporting",
        priority: "Low",
        active: false,
        completed: false,
        failed: false
      }
    ]
  },

  {
    id: "EMP007",
    name: "Arjun Mehta",
    email: "arjun@employee.com",
    pass: "123",
    taskSummary: {
      active: 2,
      completed: 1,
      failed: 0,
      newTask: 2
    },
    tasks: [
      {
        title: "DevOps Setup",
        description: "Setup CI/CD pipeline",
        date: "2025-12-06",
        category: "DevOps",
        priority: "High",
        active: true,
        completed: false,
        failed: false
      },
      {
        title: "Docker Configuration",
        description: "Configure Docker containers",
        date: "2025-12-07",
        category: "DevOps",
        priority: "High",
        active: true,
        completed: false,
        failed: false
      },
      {
        title: "Monitoring Setup",
        description: "Setup server monitoring tools",
        date: "2025-12-04",
        category: "Infrastructure",
        priority: "Medium",
        active: false,
        completed: true,
        failed: false
      },
      {
        title: "Backup Strategy",
        description: "Implement automated backup strategy",
        date: "2025-12-11",
        category: "Infrastructure",
        priority: "High",
        active: false,
        completed: false,
        failed: false
      },
      {
        title: "Kubernetes Migration",
        description: "Migrate to Kubernetes cluster",
        date: "2025-12-14",
        category: "DevOps",
        priority: "Critical",
        active: false,
        completed: false,
        failed: false
      }
    ]
  },

  {
    id: "EMP008",
    name: "Kavya Iyer",
    email: "kavya@employee.com",
    pass: "123",
    taskSummary: {
      active: 1,
      completed: 3,
      failed: 1,
      newTask: 1
    },
    tasks: [
      {
        title: "UI Design System",
        description: "Create comprehensive UI design system",
        date: "2025-12-08",
        category: "Design",
        priority: "High",
        active: true,
        completed: false,
        failed: false
      },
      {
        title: "Wireframe Creation",
        description: "Create wireframes for new features",
        date: "2025-12-03",
        category: "Design",
        priority: "Medium",
        active: false,
        completed: true,
        failed: false
      },
      {
        title: "Prototype Testing",
        description: "Test interactive prototypes",
        date: "2025-12-04",
        category: "UX",
        priority: "Medium",
        active: false,
        completed: true,
        failed: false
      },
      {
        title: "User Research",
        description: "Conduct user research sessions",
        date: "2025-12-05",
        category: "Research",
        priority: "High",
        active: false,
        completed: true,
        failed: false
      },
      {
        title: "Accessibility Review",
        description: "Review accessibility compliance",
        date: "2025-12-02",
        category: "Accessibility",
        priority: "Medium",
        active: false,
        completed: false,
        failed: true
      },
      {
        title: "Design Tokens",
        description: "Setup design token system",
        date: "2025-12-13",
        category: "Design",
        priority: "Low",
        active: false,
        completed: false,
        failed: false
      }
    ]
  },

  {
    id: "EMP009",
    name: "Rohan Das",
    email: "rohan@employee.com",
    pass: "123",
    taskSummary: {
      active: 3,
      completed: 0,
      failed: 1,
      newTask: 2
    },
    tasks: [
      {
        title: "Feature Development",
        description: "Develop new payment feature",
        date: "2025-12-07",
        category: "Development",
        priority: "Critical",
        active: true,
        completed: false,
        failed: false
      },
      {
        title: "Unit Testing",
        description: "Write unit tests for modules",
        date: "2025-12-08",
        category: "Testing",
        priority: "High",
        active: true,
        completed: false,
        failed: false
      },
      {
        title: "Code Refactoring",
        description: "Refactor legacy codebase",
        date: "2025-12-09",
        category: "Development",
        priority: "Medium",
        active: true,
        completed: false,
        failed: false
      },
      {
        title: "Integration Testing",
        description: "Perform integration testing",
        date: "2025-12-01",
        category: "Testing",
        priority: "High",
        active: false,
        completed: false,
        failed: true
      },
      {
        title: "Technical Documentation",
        description: "Write technical documentation",
        date: "2025-12-12",
        category: "Documentation",
        priority: "Low",
        active: false,
        completed: false,
        failed: false
      },
      {
        title: "Performance Optimization",
        description: "Optimize application performance",
        date: "2025-12-15",
        category: "Optimization",
        priority: "Medium",
        active: false,
        completed: false,
        failed: false
      }
    ]
  },

  {
    id: "EMP010",
    name: "Divya Nair",
    email: "divya@employee.com",
    pass: "123",
    taskSummary: {
      active: 1,
      completed: 2,
      failed: 0,
      newTask: 5
    },
    tasks: [
      {
        title: "Project Planning",
        description: "Plan Q1 project roadmap",
        date: "2025-12-06",
        category: "Management",
        priority: "High",
        active: true,
        completed: false,
        failed: false
      },
      {
        title: "Sprint Planning",
        description: "Conduct sprint planning meeting",
        date: "2025-12-03",
        category: "Management",
        priority: "Medium",
        active: false,
        completed: true,
        failed: false
      },
      {
        title: "Stakeholder Meeting",
        description: "Present project updates to stakeholders",
        date: "2025-12-04",
        category: "Meeting",
        priority: "High",
        active: false,
        completed: true,
        failed: false
      },
      {
        title: "Resource Allocation",
        description: "Allocate resources for new projects",
        date: "2025-12-10",
        category: "Management",
        priority: "Medium",
        active: false,
        completed: false,
        failed: false
      },
      {
        title: "Budget Review",
        description: "Review and approve project budgets",
        date: "2025-12-11",
        category: "Finance",
        priority: "High",
        active: false,
        completed: false,
        failed: false
      },
      {
        title: "Team Performance Review",
        description: "Conduct team performance reviews",
        date: "2025-12-13",
        category: "HR",
        priority: "Medium",
        active: false,
        completed: false,
        failed: false
      },
      {
        title: "Risk Assessment",
        description: "Perform project risk assessment",
        date: "2025-12-14",
        category: "Management",
        priority: "High",
        active: false,
        completed: false,
        failed: false
      },
      {
        title: "Vendor Evaluation",
        description: "Evaluate new vendor proposals",
        date: "2025-12-16",
        category: "Procurement",
        priority: "Low",
        active: false,
        completed: false,
        failed: false
      }
    ]
  }
];

const admin = [
    {   
        "id": "ADM001",
        "name": "Admin One",
        "email": "admin1@company.com",
        "pass": "123"
    },
    {
        "id": "ADM002",
        "name": "Admin Two",
        "email": "admin2@company.com",
        "pass": "123"
    },
    {
        "id": "ADM003",
        "name": "Admin Three",
        "email": "admin3@company.com",
        "pass": "123"
    }
    ]
    
    export const setLocalStorage = () => {
        localStorage.setItem('employees', JSON.stringify(employees));
        localStorage.setItem('admin', JSON.stringify(admin));
    }

    export const getLocalStorage = () => {
        const employees = JSON.parse(localStorage.getItem('employees'));
        const admin = JSON.parse(localStorage.getItem('admin'));

        return { employees, admin };

    }
