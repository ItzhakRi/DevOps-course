// Portfolio Business Logic

// Portfolio data
const portfolioData = {
    projects: [
        {
            id: 1,
            title: 'Portfolio Website',
            description: 'A modern portfolio showcasing projects with matrix-themed design',
            technologies: ['HTML', 'CSS', 'JavaScript'],
            link: '#'
        },
        {
            id: 2,
            title: 'Web Application',
            description: 'Interactive web application with real-time updates',
            technologies: ['React', 'Node.js', 'MongoDB'],
            link: '#'
        },
        {
            id: 3,
            title: 'Mobile App',
            description: 'Cross-platform mobile application',
            technologies: ['React Native', 'Firebase'],
            link: '#'
        }
    ],
    skills: ['JavaScript', 'React', 'Node.js', 'Python', 'CSS', 'HTML', 'MongoDB', 'Git'],
    experience: [
        {
            role: 'Full Stack Developer',
            company: 'Tech Company',
            duration: '2022-Present',
            description: 'Developing web applications and maintaining existing systems'
        },
        {
            role: 'Junior Developer',
            company: 'Startup Inc',
            duration: '2020-2022',
            description: 'Building features and fixing bugs in production systems'
        }
    ]
};

// Navigation handler
const setupNavigation = () => {
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', handleNavigation);
    });
};

const handleNavigation = (e) => {
    e.preventDefault();
    const page = e.target.getAttribute('data-page');
    loadPage(page);
};

// Load page content
const loadPage = (page) => {
    console.log(`Loading page: ${page}`);
    const mainContent = document.querySelector('main') || document.querySelector('.content');
    
    switch(page) {
        case 'projects':
            displayProjects();
            break;
        case 'about':
            displayAbout();
            break;
        case 'contact':
            displayContact();
            break;
        default:
            displayHome();
    }
};

// Display projects
const displayProjects = () => {
    console.log('Displaying projects');
    // Implementation for displaying projects
};

// Display about
const displayAbout = () => {
    console.log('Displaying about section');
    // Implementation for displaying about content
};

// Display contact form
const displayContact = () => {
    console.log('Displaying contact form');
    setupContactForm();
};

// Display home
const displayHome = () => {
    console.log('Displaying home page');
};

// Contact form handler
const setupContactForm = () => {
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', handleContactSubmit);
    }
};

const handleContactSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    // Validation
    if (validateContactForm(data)) {
        submitContactForm(data);
        e.target.reset();
    }
};

// Form validation
const validateContactForm = (data) => {
    if (!data.name || data.name.trim() === '') {
        alert('Please enter your name');
        return false;
    }
    if (!data.email || !isValidEmail(data.email)) {
        alert('Please enter a valid email');
        return false;
    }
    if (!data.message || data.message.trim() === '') {
        alert('Please enter a message');
        return false;
    }
    return true;
};

// Email validation
const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

// Submit contact form
const submitContactForm = (data) => {
    console.log('Submitting contact form:', data);
    // Add your API endpoint here
    alert('Thank you for your message! I will get back to you soon.');
};

// Smooth scroll behavior
const setupSmoothScroll = () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
};

// Dark/Light theme toggle
const setupThemeToggle = () => {
    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
};

const toggleTheme = () => {
    const body = document.body;
    body.classList.toggle('dark-theme');
    body.classList.toggle('light-theme');
    localStorage.setItem('theme', body.classList.contains('dark-theme') ? 'dark' : 'light');
};

// Load saved theme preference
const loadTheme = () => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    const body = document.body;
    body.classList.add(savedTheme + '-theme');
};

// Get portfolio data
const getPortfolioData = () => {
    return portfolioData;
};

// Filter projects by technology
const filterProjectsByTech = (tech) => {
    return portfolioData.projects.filter(project => 
        project.technologies.includes(tech)
    );
};

// Initialize all
const initializePortfolio = () => {
    loadTheme();
    setupNavigation();
    setupSmoothScroll();
    setupThemeToggle();
    console.log('Portfolio initialized successfully');
};

// Run on page load
window.addEventListener('DOMContentLoaded', initializePortfolio);
