// Dark Mode Toggle
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
htmlElement.setAttribute('data-theme', currentTheme);

// Function to toggle theme
function toggleTheme() {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
}

// Add event listener to theme toggle button
if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
}

// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.querySelector('.nav-menu');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            navMenu.classList.remove('active');
        }
    });
});

// Contact Button Click Handler
const contactBtn = document.getElementById('contactBtn');
if (contactBtn) {
    contactBtn.addEventListener('click', () => {
        document.getElementById('contact').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
}

// Resume Button Click Handler
const resumeBtn = document.getElementById('resumeBtn');
if (resumeBtn) {
    resumeBtn.addEventListener('click', () => {
        alert('Resume download functionality can be added here. For now, please contact via email.');
        // In a real implementation, you would link to a PDF:
        // window.open('resume.pdf', '_blank');
    });
}

// Contact Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const formData = new FormData(contactForm);
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const message = contactForm.querySelector('textarea').value;
        
        // Simulate form submission
        alert(`Thank you ${name}! Your message has been received. I'll get back to you at ${email} soon.`);
        
        // Reset form
        contactForm.reset();
        
        // In a real implementation, you would send this data to a server:
        // fetch('/api/contact', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify({ name, email, message })
        // });
    });
}

// Project Details Modal
const projectModal = document.getElementById('projectModal');
const closeModal = document.getElementById('closeModal');
const modalBody = document.getElementById('modalBody');

const projectDetails = {
    'rag-chatbot': {
        title: 'RAG Chatbot System',
        description: `
            <h2>RAG Chatbot System</h2>
            <p><strong>Technology Stack:</strong> Python, LangChain, OpenAI, ChromaDB, Streamlit</p>
            <h3>Overview</h3>
            <p>A sophisticated Retrieval-Augmented Generation (RAG) chatbot that revolutionizes document interaction. 
            This system processes various document formats including PDF, TXT, and Markdown files, creating intelligent 
            vector embeddings for semantic search.</p>
            <h3>Key Features</h3>
            <ul>
                <li><strong>Document Processing:</strong> Supports multiple formats with intelligent text splitting</li>
                <li><strong>Vector Search:</strong> ChromaDB integration for efficient similarity search</li>
                <li><strong>Dual Interface:</strong> Both CLI and web-based Streamlit interface</li>
                <li><strong>Conversation Memory:</strong> Maintains context across multiple interactions</li>
                <li><strong>Source Attribution:</strong> Shows which documents were used to generate answers</li>
                <li><strong>Persistent Storage:</strong> Vector database persists between sessions</li>
            </ul>
            <h3>Technical Highlights</h3>
            <ul>
                <li>Modular architecture with separate components for document loading, vector storage, and RAG chains</li>
                <li>OpenAI embeddings for semantic understanding</li>
                <li>Configurable chunk sizes and overlap for optimal retrieval</li>
                <li>DevSecOps integration ready</li>
            </ul>
        `
    },
    'modernization': {
        title: 'Legacy Platform Modernization',
        description: `
            <h2>Legacy Platform Modernization</h2>
            <p><strong>Technology Stack:</strong> Java, Spring Boot, Microservices, Kafka, MongoDB, Docker, Kubernetes</p>
            <h3>Overview</h3>
            <p>Led a comprehensive modernization initiative at Citibank, transforming legacy Pro*C/JSP Payables platform 
            into a modern, scalable microservices architecture. This project achieved a remarkable 140% improvement in 
            release speed while maintaining the highest standards of availability and compliance.</p>
            <h3>Key Achievements</h3>
            <ul>
                <li><strong>140% Release Speed Improvement:</strong> Dramatically reduced time-to-market for new features</li>
                <li><strong>Event-Driven Architecture:</strong> Implemented Kafka for seamless integration and real-time processing</li>
                <li><strong>Microservices Migration:</strong> Successfully decomposed monolithic application into independent services</li>
                <li><strong>High Availability:</strong> Maintained 99.9% uptime during migration</li>
                <li><strong>DevSecOps Integration:</strong> Embedded security scanning and compliance checks in CI/CD pipeline</li>
            </ul>
            <h3>Technical Implementation</h3>
            <ul>
                <li>Spring Boot microservices with RESTful APIs</li>
                <li>Kafka event streaming for asynchronous communication</li>
                <li>MongoDB for flexible document storage</li>
                <li>Docker and Kubernetes for containerization and orchestration</li>
                <li>Strangulation pattern for zero-downtime migration</li>
            </ul>
            <h3>Business Impact</h3>
            <p>This modernization enabled faster feature delivery, improved system reliability, and reduced operational costs 
            while ensuring full compliance with financial regulations.</p>
        `
    },
    'chatbot': {
        title: 'AI/ML Workflow Orchestration Chatbot',
        description: `
            <h2>AI/ML Workflow Orchestration Chatbot</h2>
            <p><strong>Technology Stack:</strong> AI/ML, Chatbot, Workflow Orchestration, STP Solutions</p>
            <h3>Overview</h3>
            <p>An award-winning chatbot solution that won the APAC Hackathon 2018. This innovative system provides 
            intelligent workflow orchestration and Straight-Through Processing (STP) solutions, automating complex 
            business processes and significantly improving operational efficiency.</p>
            <h3>Key Features</h3>
            <ul>
                <li><strong>Intelligent Workflow Orchestration:</strong> Automates complex multi-step business processes</li>
                <li><strong>Straight-Through Processing:</strong> Eliminates manual intervention in routine operations</li>
                <li><strong>Natural Language Interface:</strong> Conversational AI for intuitive user interaction</li>
                <li><strong>Process Automation:</strong> Reduces processing time and human error</li>
                <li><strong>Integration Capabilities:</strong> Seamlessly integrates with existing systems</li>
            </ul>
            <h3>Achievements</h3>
            <ul>
                <li><strong>Winner - APAC Hackathon 2018:</strong> Recognized for innovation in AI/ML category</li>
                <li><strong>Operational Efficiency:</strong> Reduced processing time by up to 70%</li>
                <li><strong>Error Reduction:</strong> Minimized manual errors through automation</li>
                <li><strong>User Adoption:</strong> High user satisfaction and adoption rates</li>
            </ul>
            <h3>Technical Innovation</h3>
            <ul>
                <li>Advanced NLP for understanding complex business queries</li>
                <li>Machine learning models for intelligent decision making</li>
                <li>Workflow engine for process orchestration</li>
                <li>API integration for seamless system connectivity</li>
            </ul>
            <h3>Business Impact</h3>
            <p>This solution transformed how teams interact with complex workflows, enabling faster decision-making, 
            reducing operational costs, and improving overall business agility.</p>
        `
    }
};

function showProjectDetails(projectId) {
    const project = projectDetails[projectId];
    if (project && modalBody) {
        modalBody.innerHTML = project.description;
        projectModal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
}

if (closeModal) {
    closeModal.addEventListener('click', () => {
        projectModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
}

// Close modal when clicking outside
if (projectModal) {
    projectModal.addEventListener('click', (e) => {
        if (e.target === projectModal) {
            projectModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal && projectModal.style.display === 'block') {
        projectModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Scroll Animation for Sections
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections for scroll animation
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Animate Progress Bars on Scroll
function initProgressBars() {
    const progressObserverOptions = {
        threshold: 0.3,
        rootMargin: '0px'
    };

    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressFill = entry.target;
                const targetWidth = progressFill.getAttribute('data-width');
                if (targetWidth) {
                    progressFill.style.width = targetWidth;
                    progressObserver.unobserve(progressFill);
                }
            }
        });
    }, progressObserverOptions);

    // Set initial width to 0 and store target width
    document.querySelectorAll('.progress-fill, .level-fill').forEach(fill => {
        const computedStyle = window.getComputedStyle(fill);
        const targetWidth = fill.style.width || computedStyle.width;
        if (targetWidth && targetWidth !== '0px') {
            fill.setAttribute('data-width', targetWidth);
            fill.style.width = '0%';
            progressObserver.observe(fill);
        }
    });
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProgressBars);
} else {
    initProgressBars();
}

// Add active state to navigation links based on scroll position
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// Add CSS for active nav link
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: var(--primary-color);
        font-weight: 600;
    }
`;
document.head.appendChild(style);

// Skill tags animation on hover
document.querySelectorAll('.skill-tag').forEach(tag => {
    tag.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
    });
    tag.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// Project card click animation
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', function(e) {
        if (!e.target.classList.contains('project-btn')) {
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        }
    });
});

console.log('Portfolio page loaded successfully!');

