document.addEventListener('DOMContentLoaded', function() {
    // Initialize interactive features
    initializeTooltips();
    initializeProjectPreviews();
    initializeSkillsAnimation();
    initializePDFGeneration();
    initializeScrollEffects();
    initializeShareButton();
    initializeCursorFollower();
    initializeTypingAnimation();
    initializeCertificates();
    
    // PDF Generation functionality
    function initializePDFGeneration() {
        const downloadBtn = document.getElementById('downloadPdf');
        
        downloadBtn.addEventListener('click', function() {
            // Show loading state
            const originalText = downloadBtn.innerHTML;
            downloadBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating PDF...';
            downloadBtn.disabled = true;
            
            // Generate PDF using the serv            }, 3000);
        }, 3000);
    }
    
    // Initialize certificate interactions
    function initializeCertificates() {
        const certificateLinks = document.querySelectorAll('.certificate-link');
        
        certificateLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const certificateUrl = this.getAttribute('href');
                showCertificateModal(certificateUrl);
            });
        });
        
        // Add hover effects to badge images
        const badgeImages = document.querySelectorAll('.badge-image');
        badgeImages.forEach(badge => {
            badge.addEventListener('click', function() {
                const certificateLink = this.parentElement.querySelector('.certificate-link');
                if (certificateLink) {
                    const certificateUrl = certificateLink.getAttribute('href');
                    showCertificateModal(certificateUrl);
                }
            });
            
            // Make badge clickable cursor
            badge.style.cursor = 'pointer';
            badge.title = 'Click to view certificate';
        });
    }
    
    // Show certificate modal
    function showCertificateModal(certificateUrl) {
        const modal = document.createElement('div');
        modal.className = 'project-modal certificate-modal';
        
        modal.innerHTML = `
            <div class="modal-overlay">
                <div class="modal-content certificate-modal-content">
                    <div class="modal-header">
                        <h3><i class="fas fa-certificate"></i> MBA Essentials Certificate</h3>
                        <button class="modal-close">&times;</button>
                    </div>
                    <div class="modal-body">
                        <div class="certificate-container">
                            <img src="${certificateUrl}" alt="MBA Essentials Certificate" class="certificate-image" loading="lazy">
                        </div>
                        <div class="certificate-details">
                            <div class="certificate-info">
                                <h4>London School of Economics (LSE)</h4>
                                <p><strong>Program:</strong> MBA Essentials</p>
                                <p><strong>Scholarship:</strong> Santander Universities</p>
                                <p><strong>Completion:</strong> December 2024</p>
                                <p><strong>Institution:</strong> London School of Economics and Political Science</p>
                            </div>
                            <div class="certificate-skills">
                                <h5>Key Learning Areas:</h5>
                                <div class="skill-tags">
                                    <span class="skill-tag">Strategic Management</span>
                                    <span class="skill-tag">Financial Analysis</span>
                                    <span class="skill-tag">Marketing Strategy</span>
                                    <span class="skill-tag">Operations Management</span>
                                    <span class="skill-tag">Leadership</span>
                                    <span class="skill-tag">Business Analytics</span>
                                </div>
                            </div>
                            <a href="${certificateUrl}" target="_blank" class="certificate-external-link">
                                <i class="fas fa-external-link-alt"></i> View Original Certificate
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Close modal events
        modal.querySelector('.modal-close').addEventListener('click', () => {
            modal.remove();
        });
        
        modal.querySelector('.modal-overlay').addEventListener('click', (e) => {
            if (e.target === modal.querySelector('.modal-overlay')) {
                modal.remove();
            }
        });
        
        // Animate modal in
        setTimeout(() => {
            modal.classList.add('active');
        }, 10);
    }
});ndpoint
            fetch('/generate-pdf', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    html: document.documentElement.outerHTML
                })
            })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Failed to generate PDF');
                }
                return response.blob();
            })
            .then(blob => {
                // Create download link
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.style.display = 'none';
                a.href = url;
                a.download = 'Filipe_Godoi_Resume.pdf';
                document.body.appendChild(a);
                a.click();
                window.URL.revokeObjectURL(url);
                document.body.removeChild(a);
                
                // Reset button
                downloadBtn.innerHTML = originalText;
                downloadBtn.disabled = false;
            })
            .catch(error => {
                console.error('Error generating PDF:', error);
                alert('Error generating PDF. Please try again.');
                
                // Reset button
                downloadBtn.innerHTML = originalText;
                downloadBtn.disabled = false;
            });
        });
    
    // Interactive tooltips for projects
    function initializeTooltips() {
        const projectData = {
            'Wordtris (Edtech) - AI-Powered Study Platform': {
                website: 'https://sew.wordtris.com.br/',
                description: 'Modern fullstack educational platform with AI-powered features, comprehensive user management, and real-time functionality',
                tech: ['React 19', 'Firebase 11.7.3', 'Vite 6.0.5', 'Tailwind CSS', 'Material-UI', 'JWT', 'OpenAI', 'Context API'],
                fullTechStack: {
                    frontend: [
                        'React 19.0.0 - Main JavaScript Framework',
                        'Vite 6.0.5 - Modern build tool & bundler',
                        'React Router DOM 7.1.5 - Application routing',
                        'Tailwind CSS 3.4.3 - Utility-first CSS framework',
                        'Material-UI (MUI) 7.2.0 - UI component library',
                        'PostCSS 8.5.6 - CSS processor',
                        'Autoprefixer 10.4.21 - CSS compatibility'
                    ],
                    styling: [
                        'Emotion - CSS-in-JS for styled components',
                        'FontAwesome 6.7.2 - Icon library',
                        'Lucide React 0.525.0 - Modern icons',
                        'React Icons 5.5.0 - Icon collection'
                    ],
                    backend: [
                        'Firebase 11.7.3 - Backend as a Service (BaaS)',
                        'Firebase Authentication - User authentication',
                        'Realtime Database - Real-time data sync',
                        'Firebase Hosting - Application hosting'
                    ],
                    features: [
                        'JSON Web Token (JWT) 9.0.2 - Auth & authorization',
                        'Papa Parse 5.5.3 - CSV file parsing',
                        'XLSX 0.18.5 - Excel spreadsheet manipulation',
                        'File Saver 2.0.5 - File download functionality'
                    ],
                    architecture: [
                        'Context API - Global state management (AuthContext)',
                        'Custom Hooks - Like useDraggable.js',
                        'Component Architecture - Organized structure',
                        'SPA (Single Page Application) - Client-side routing',
                        'ES Modules - Modern module system'
                    ]
                },
                screenshot: 'https://blogger.googleusercontent.com/img/a/AVvXsEhEfroyXFdL__5u2rM2SlElX2wULkK8gfeyIvMZ1N2XsSKHGzw9ql7ORccXdCUZn8S9phDPQrOgQNUCcEnWjSi0I5zxn1L3eG-nNQH_zm-ry259RPF2lG-jJcbCkmTZPGo-w0BiKACoFykTy0SH7FYfqK1pWFDQfEYYEm8kzmeoxEGNzvBBt7OqR1nS6YVt',
                additionalImages: [
                    {
                        title: 'Teacher Area',
                        url: 'https://blogger.googleusercontent.com/img/a/AVvXsEhEfroyXFdL__5u2rM2SlElX2wULkK8gfeyIvMZ1N2XsSKHGzw9ql7ORccXdCUZn8S9phDPQrOgQNUCcEnWjSi0I5zxn1L3eG-nNQH_zm-ry259RPF2lG-jJcbCkmTZPGo-w0BiKACoFykTy0SH7FYfqK1pWFDQfEYYEm8kzmeoxEGNzvBBt7OqR1nS6YVt',
                        description: 'Comprehensive teacher dashboard with AI-powered teaching support'
                    },
                    {
                        title: 'Student Area',
                        url: 'https://blogger.googleusercontent.com/img/a/AVvXsEjYttBcHr8NXL6EI0JCV1euuZ4EA3QDwFNmR7VE1PCXkte5ymXwzD3IwIoCZHw9nbbbOe_SLapkEHSHu7EQSr4DijHTowciYjOHChlgQJJbkAfT7EZVFQQYVBbBvuM51i-ho98MQ5VTfYDuHQvOEYHGzNg5_bkpyWcQTPqybqxz5xL6RJ-HHHUAerOC9pXh',
                        description: 'Interactive student learning environment with personalized AI assistance'
                    },
                    {
                        title: 'Admin Area',
                        url: 'https://blogger.googleusercontent.com/img/a/AVvXsEj_oD5EuEmTOTM-MgM_M7T_cf6bJjGO5FUv43lcw2J8t-cYBuG-lGLtuPu86IVajlmkxHx6sCInOFhube6flsB_fngeqXOtmvyV9ESolktoIksTEk6WAyOSjsnBwYELogGPI1RBrJ3y55SLGIiWCpJjvjKkjZZHM-3SVYWzBRhUfBOwpTLBKMcI4Q670rMF',
                        description: 'Administrative control panel for platform management and analytics'
                    }
                ]
            },
            'Pets Pedreira - Chatbot and Management System': {
                website: 'https://petssystem.web.app/',
                description: 'Complete Pet Shop Management System - Modern and responsive web application to manage all pet shop operations in an integrated way',
                tech: ['React 18', 'TypeScript', 'Tailwind CSS', 'N8N', 'AI Chatbot', 'Context API', 'PWA Ready'],
                screenshot: 'https://blogger.googleusercontent.com/img/a/AVvXsEiN39H7KIMtxjKeX3sCSfguZiffmbf9c7u4tov305G7BDovolLJarHvXLkgM6t84Pmo0RDLFFGp52zyVsobNqH-RaOWkZJYtCbWeEL7Pdgoy2X84zmqTEtF7cF8e_j4H0B2P_Zz04VsvV7qHDwfzi5-oxdEZ_ufVWgWpXvMoQJdKlpDS3-cmet6dQ7AYklR',
                fullTechStack: {
                    frontend: [
                        'React 18 with TypeScript - Main framework for interface',
                        'Vite - Build tool and development server',
                        'Tailwind CSS - Utility-first CSS framework for responsive design',
                        'PostCSS - CSS processing',
                        'Lucide React - Modern SVG icon library'
                    ],
                    architecture: [
                        'Context API - Native React state management',
                        'LocalStorage - Browser data persistence',
                        'TypeScript - Static typing for enhanced security',
                        'ESLint - Code linting and standardization',
                        'Component-based Architecture - Modular structure'
                    ],
                    features: [
                        'Dark Mode - Dark/light theme toggle',
                        'Responsive Design - Adaptable to all devices',
                        'Authentication System - Login with different user profiles',
                        'Role-based Access - Access control by user type (admin, attendant, veterinarian)',
                        'PWA Ready - Prepared to be a Progressive Web App',
                        'Mobile First - Responsive design focused on mobile devices'
                    ],
                    modules: [
                        'Dashboard - Overview with metrics and indicators',
                        'Client Management - Registration and control of pet owners',
                        'Pet Management - Complete pet registry with medical history',
                        'Product Management - Inventory control with out-of-stock alerts',
                        'Service Management - Registration of offered services (bath, grooming, consultations)',
                        'Supplier Management - Commercial partner control',
                        'Appointment System - Schedule control (in development)',
                        'Sales & Cash Register - Financial management (in development)',
                        'Reports - Business analytics (in development)'
                    ],
                    automation: [
                        'N8N Workflow Automation - Complete business process automation',
                        'AI-Powered Chatbot - Intelligent customer service integration',
                        'WhatsApp Integration - Automated customer communication',
                        'Appointment Notifications - Automated reminders',
                        'Inventory Alerts - Stock level monitoring'
                    ]
                },
                additionalImages: [
                    {
                        title: 'CRM Dashboard',
                        url: 'https://blogger.googleusercontent.com/img/a/AVvXsEiN39H7KIMtxjKeX3sCSfguZiffmbf9c7u4tov305G7BDovolLJarHvXLkgM6t84Pmo0RDLFFGp52zyVsobNqH-RaOWkZJYtCbWeEL7Pdgoy2X84zmqTEtF7cF8e_j4H0B2P_Zz04VsvV7qHDwfzi5-oxdEZ_ufVWgWpXvMoQJdKlpDS3-cmet6dQ7AYklR',
                        description: 'Complete management dashboard for pet shop operations with real-time metrics'
                    },
                    {
                        title: 'AI Chatbot N8N',
                        url: 'https://blogger.googleusercontent.com/img/a/AVvXsEj4UjPGiiYYSUXI2-TcywJDNGPXqOiigYBL02EKRrhoQgRJ2gXd3IoeVVwToHyjwP6qj6tLL-mhorB2zZjkE41ehtK-PEJYuRbL86_q9P8CsxKhuEYjU5cZ21KhOjPnwcfV_9DIvIpRLXOo8MwhXA6JX1UpnuhBZHps5AHcanhsTDy-SrvTecxRKrh6UaBx',
                        description: 'AI-powered chatbot automation workflow built with N8N for customer service'
                    }
                ]
            },
            'Personal Projects in AI and Automation': {
                website: '#',
                description: 'Suite of innovative personal projects showcasing full-stack development skills, AI integration, and SaaS product creation',
                tech: ['React 18', 'TypeScript', 'Firebase', 'Google AI', 'Google Maps API', 'SaaS Architecture'],
                isMultiProject: true,
                projects: [
                    {
                        name: 'Lead Extractor',
                        website: 'https://leadsmapsextractor.web.app/',
                        description: 'Google Maps lead extraction system for digital marketing professionals with multi-user authentication and Google Sheets integration',
                        screenshot: 'https://blogger.googleusercontent.com/img/a/AVvXsEiGkstcEp-Z7hHd9R5tO2lzCzkJ_KwEc3qYXsNrFEvYIm_OKm65E5c72cuaM2KUDU63pRAMV50xJFriAgE6FtAal5druC161qpYzw5B1c2TVz8FZ78-GQiNBx5PWlAHc9k65L3iBNDySDLXS71tOZcEIHOCDaYgC10IZormpymxAFff2SrrPTxQWZSGOe9H',
                        tech: ['JavaScript ES6+', 'Firebase Auth', 'Google Maps API', 'Google Apps Script', 'Firestore'],
                        features: [
                            'Google Maps Places API integration (old & new versions)',
                            'Multi-user system with Firebase Authentication',
                            'Direct export to Google Sheets via Apps Script',
                            'WhatsApp format conversion for phone numbers',
                            'Admin panel for client management',
                            'CSV export and clipboard functionality',
                            'Toast notification system',
                            'Pagination for large result sets'
                        ]
                    },
                    {
                        name: 'Statement Analysis',
                        website: 'https://gerenciamentofilipeekeli.web.app/',
                        description: 'Personal financial management system with intelligent CSV parsing and collaborative analysis for family budget control',
                        screenshot: 'https://blogger.googleusercontent.com/img/a/AVvXsEiDq3fEluY4N2uWTqejDPVK3CCv8sGbqq4JLJYOhIV3WX9t0JFxO7_VT0SU0IGfJICDaQK6SWPnDeE391U2uIEslW2oV5OJ-rGDDsneiGPlBmPeKH8odrt_0fjlVLMm-nbCCl81ZOYZX5mAV0bXMFVrphGL5tf6-eq6IVMLv2rGJiTc9AJT45ewr0Wch0o2',
                        tech: ['React 18', 'TypeScript', 'Vite', 'shadcn/ui', 'Tailwind CSS', 'Firebase'],
                        features: [
                            'Intelligent CSV parser for Brazilian bank formats',
                            'Transfer detection algorithm (entry/exit pairs)',
                            'Multi-account analysis (Personal vs Business)',
                            'Advanced filtering system removing financial noise',
                            'Personalized interface for each user',
                            'Real-time dashboard with analytics',
                            'Dark/light theme system',
                            'LocalStorage data persistence'
                        ]
                    },
                    {
                        name: 'Page Creator',
                        website: 'https://pagescreatorqwerty.web.app/',
                        description: 'SaaS platform for automated website creation using Google Gemini AI with professional templates and visual editor',
                        screenshot: 'https://blogger.googleusercontent.com/img/a/AVvXsEhJdtTyEEQ7s0jqIfkHq7NdJHmnNUNcOe5udzz526APeNZaUnBEWiymGQ6RxG08jxB-tPzyQucHcW6FnT84vefZM2mnvHweF7hpi25fcs_yQm1WHhKeJUoTJJsvbggU9MSZg6vyO2X6QEYpsKgfyfOWh8kaFiNuFNKKM8AXsKJ4ZkSFtrlTqNhOkCwFB_2a',
                        additionalImages: [
                            {
                                title: 'User Dashboard',
                                url: 'https://blogger.googleusercontent.com/img/a/AVvXsEhhxZluQnaGBuH2eWCqZqNlMqM1UCYMooGv_28LMzGY7pIWAlzoyjNGlSuyXwTuvz2UG5b-e79qoecJyGR6F4OpPeP9O_IUMT4zmHK-KAoxGmrqAd_s-z50Jv5TibffdTjXPUn7wu7VSLswIeXYP1_9862Oj82-hsmo_J6RtcQ9q93h6QtHnDho0uDWlxUf',
                                description: 'User dashboard with page management and analytics'
                            },
                            {
                                title: 'Admin Panel',
                                url: 'https://blogger.googleusercontent.com/img/a/AVvXsEj7nYaUotq2ne5nxwUp0vojVaa0d-d2M1cnAtMuCxJDg_bcUirk4Mzu3Px1h4wJOhSXDHKU7JWp6XkuHuXdgT37gRn3LYwdttkoPle1jkYZp8B9FKAJVMRf1o012k4qxnv6yfNiIBtlbBeZNbPZ4NIBWnKqO_qKBAZGldksXTCGaAqhRhzXENJVGcTR0KBO',
                                description: 'Administrative panel for platform management'
                            }
                        ],
                        tech: ['React 18', 'TypeScript', 'Vite', 'Google Gemini AI', 'Firebase', 'Tailwind CSS'],
                        features: [
                            '15+ professional templates ready to use',
                            'AI-powered page generation with Google Gemini',
                            '3-step wizard: Business type → Customization → Contact',
                            'Visual drag-and-drop editor',
                            'Real-time responsive preview',
                            'Automatic subdomain deployment',
                            'Custom domain support with DNS configuration',
                            'User dashboard with analytics',
                            'Admin panel for platform management',
                            'shadcn/ui component system'
                        ]
                    }
                ]
            }
        };
        
        // Wait for DOM to be fully loaded
        setTimeout(() => {
            const experienceItems = document.querySelectorAll('.experience-item');
            
            experienceItems.forEach(item => {
                const positionElement = item.querySelector('.position');
                if (!positionElement) return;
                
                const projectTitle = positionElement.textContent.trim();
                const projectInfo = projectData[projectTitle];
            
            if (projectInfo) {
                item.classList.add('interactive-project');
                item.setAttribute('data-project', projectTitle);
                
                // Create tooltip
                const tooltip = createTooltip(projectInfo);
                item.appendChild(tooltip);
                
                // Add hover events
                item.addEventListener('mouseenter', function(e) {
                    this.style.transform = 'translateY(-5px) scale(1.02)';
                    this.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.15)';
                    
                    const tooltip = this.querySelector('.project-tooltip');
                    if (tooltip) {
                        tooltip.style.opacity = '1';
                        tooltip.style.visibility = 'visible';
                        tooltip.style.transform = 'translateY(0)';
                    }
                });
                
                item.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0) scale(1)';
                    this.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.1)';
                    
                    const tooltip = this.querySelector('.project-tooltip');
                    if (tooltip) {
                        tooltip.style.opacity = '0';
                        tooltip.style.visibility = 'hidden';
                        tooltip.style.transform = 'translateY(10px)';
                    }
                });
                
                // Add click event for modal
                item.addEventListener('click', function() {
                    showProjectModal(projectInfo, projectTitle);
                });
            }
        });
        }, 100); // Close setTimeout
    }
    
    // Create tooltip element
    function createTooltip(projectInfo) {
        const tooltip = document.createElement('div');
        tooltip.className = 'project-tooltip';
        tooltip.innerHTML = `
            <div class="tooltip-header">
                <h4>Project Preview</h4>
                <span class="tooltip-close">×</span>
            </div>
            <div class="tooltip-content">
                <img src="${projectInfo.screenshot}" alt="Project Preview" class="tooltip-image" loading="lazy">
                <p class="tooltip-description">${projectInfo.description}</p>
                <div class="tooltip-tech">
                    ${projectInfo.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                    ${projectInfo.fullTechStack ? (projectInfo.fullTechStack.modules ? '<span class="tech-tag-more">+25 features & modules</span>' : '<span class="tech-tag-more">+20 more technologies</span>') : ''}
                    ${projectInfo.isMultiProject ? '<span class="tech-tag-more">3 Complete Projects</span>' : ''}
                </div>
                ${projectInfo.website !== '#' ? `<a href="${projectInfo.website}" target="_blank" class="tooltip-link">
                    <i class="fas fa-external-link-alt"></i> Visit Project
                </a>` : ''}
                <div class="tooltip-action">
                    <small>Click for more details</small>
                </div>
            </div>
        `;
        return tooltip;
    }
    
    // Show project modal
    function showProjectModal(projectInfo, title) {
        const modal = document.createElement('div');
        modal.className = 'project-modal';
        
        // Handle multi-project case
        if (projectInfo.isMultiProject) {
            showMultiProjectModal(projectInfo, title);
            return;
        }
        
        // Create image gallery if additional images exist
        let imageGallery = '';
        if (projectInfo.additionalImages && projectInfo.additionalImages.length > 0) {
            imageGallery = `
                <div class="image-gallery">
                    <div class="gallery-main">
                        <img src="${projectInfo.screenshot}" alt="Main Screenshot" class="gallery-main-image" id="mainImage">
                        <div class="image-title" id="imageTitle">Teacher Area</div>
                    </div>
                    <div class="gallery-thumbnails">
                        ${projectInfo.additionalImages.map((img, index) => `
                            <div class="thumbnail ${index === 0 ? 'active' : ''}" data-src="${img.url}" data-title="${img.title}" data-desc="${img.description}">
                                <img src="${img.url}" alt="${img.title}">
                                <span class="thumbnail-label">${img.title}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        } else {
            imageGallery = `<img src="${projectInfo.screenshot}" alt="Project Screenshot" class="modal-image">`;
        }
        
        modal.innerHTML = `
            <div class="modal-overlay">
                <div class="modal-content">
                    <div class="modal-header">
                        <h3>${title}</h3>
                        <button class="modal-close">&times;</button>
                    </div>
                    <div class="modal-body">
                        ${imageGallery}
                        <div class="modal-details">
                            <p>${projectInfo.description}</p>
                            <div class="modal-tech">
                                <h4>Core Technologies:</h4>
                                <div class="tech-grid">
                                    ${projectInfo.tech.map(tech => `<span class="tech-badge">${tech}</span>`).join('')}
                                </div>
                            </div>
                            ${projectInfo.fullTechStack ? `
                                <div class="full-tech-stack">
                                    <h4>Complete Technology Stack:</h4>
                                    <div class="tech-sections">
                                        ${projectInfo.fullTechStack.frontend ? `
                                        <div class="tech-section">
                                            <h5><i class="fas fa-layer-group"></i> Frontend & Build</h5>
                                            <ul class="tech-list">
                                                ${projectInfo.fullTechStack.frontend.map(tech => `<li>${tech}</li>`).join('')}
                                            </ul>
                                        </div>
                                        ` : ''}
                                        ${projectInfo.fullTechStack.styling ? `
                                        <div class="tech-section">
                                            <h5><i class="fas fa-palette"></i> Styling & UI</h5>
                                            <ul class="tech-list">
                                                ${projectInfo.fullTechStack.styling.map(tech => `<li>${tech}</li>`).join('')}
                                            </ul>
                                        </div>
                                        ` : ''}
                                        ${projectInfo.fullTechStack.backend ? `
                                        <div class="tech-section">
                                            <h5><i class="fas fa-server"></i> Backend & Database</h5>
                                            <ul class="tech-list">
                                                ${projectInfo.fullTechStack.backend.map(tech => `<li>${tech}</li>`).join('')}
                                            </ul>
                                        </div>
                                        ` : ''}
                                        ${projectInfo.fullTechStack.features ? `
                                        <div class="tech-section">
                                            <h5><i class="fas fa-cogs"></i> Core Features</h5>
                                            <ul class="tech-list">
                                                ${projectInfo.fullTechStack.features.map(tech => `<li>${tech}</li>`).join('')}
                                            </ul>
                                        </div>
                                        ` : ''}
                                        ${projectInfo.fullTechStack.architecture ? `
                                        <div class="tech-section">
                                            <h5><i class="fas fa-sitemap"></i> Architecture & Patterns</h5>
                                            <ul class="tech-list">
                                                ${projectInfo.fullTechStack.architecture.map(tech => `<li>${tech}</li>`).join('')}
                                            </ul>
                                        </div>
                                        ` : ''}
                                        ${projectInfo.fullTechStack.modules ? `
                                        <div class="tech-section">
                                            <h5><i class="fas fa-th-large"></i> System Modules</h5>
                                            <ul class="tech-list">
                                                ${projectInfo.fullTechStack.modules.map(tech => `<li>${tech}</li>`).join('')}
                                            </ul>
                                        </div>
                                        ` : ''}
                                        ${projectInfo.fullTechStack.automation ? `
                                        <div class="tech-section">
                                            <h5><i class="fas fa-robot"></i> AI & Automation</h5>
                                            <ul class="tech-list">
                                                ${projectInfo.fullTechStack.automation.map(tech => `<li>${tech}</li>`).join('')}
                                            </ul>
                                        </div>
                                        ` : ''}
                                    </div>
                                </div>
                            ` : ''}
                            ${projectInfo.website !== '#' ? `
                                <a href="${projectInfo.website}" target="_blank" class="modal-link">
                                    <i class="fas fa-external-link-alt"></i> Visit Project Website
                                </a>
                            ` : ''}
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Initialize gallery functionality if it exists
        const thumbnails = modal.querySelectorAll('.thumbnail');
        const mainImage = modal.querySelector('#mainImage');
        const imageTitle = modal.querySelector('#imageTitle');
        
        if (thumbnails.length > 0 && mainImage) {
            thumbnails.forEach(thumbnail => {
                thumbnail.addEventListener('click', function() {
                    // Remove active class from all thumbnails
                    thumbnails.forEach(t => t.classList.remove('active'));
                    
                    // Add active class to clicked thumbnail
                    this.classList.add('active');
                    
                    // Update main image
                    const newSrc = this.getAttribute('data-src');
                    const newTitle = this.getAttribute('data-title');
                    const newDesc = this.getAttribute('data-desc');
                    
                    // Fade out current image
                    mainImage.style.opacity = '0';
                    
                    setTimeout(() => {
                        mainImage.src = newSrc;
                        mainImage.alt = newTitle;
                        imageTitle.textContent = newTitle;
                        
                        // Fade in new image
                        mainImage.style.opacity = '1';
                    }, 200);
                });
            });
        }
        
        // Close modal events
        modal.querySelector('.modal-close').addEventListener('click', () => {
            modal.remove();
        });
        
        modal.querySelector('.modal-overlay').addEventListener('click', (e) => {
            if (e.target === modal.querySelector('.modal-overlay')) {
                modal.remove();
            }
        });
        
        // Animate modal in
        setTimeout(() => {
            modal.classList.add('active');
        }, 10);
    }
    
    // Show multi-project modal for Personal Projects
    function showMultiProjectModal(projectInfo, title) {
        const modal = document.createElement('div');
        modal.className = 'project-modal multi-project-modal';
        
        modal.innerHTML = `
            <div class="modal-overlay">
                <div class="modal-content multi-project-content">
                    <div class="modal-header">
                        <h3>${title}</h3>
                        <button class="modal-close">&times;</button>
                    </div>
                    <div class="modal-body">
                        <div class="multi-project-intro">
                            <p>${projectInfo.description}</p>
                            <div class="modal-tech">
                                <h4>Core Technologies:</h4>
                                <div class="tech-grid">
                                    ${projectInfo.tech.map(tech => `<span class="tech-badge">${tech}</span>`).join('')}
                                </div>
                            </div>
                        </div>
                        
                        <div class="projects-grid">
                            ${projectInfo.projects.map((project, index) => `
                                <div class="project-card" data-project="${index}">
                                    <div class="project-card-header">
                                        <img src="${project.screenshot}" alt="${project.name}" class="project-card-image" loading="lazy">
                                        <div class="project-card-overlay">
                                            <h4>${project.name}</h4>
                                            <p>${project.description}</p>
                                            ${project.website !== '#' ? `
                                                <a href="${project.website}" target="_blank" class="project-card-link">
                                                    <i class="fas fa-external-link-alt"></i> Visit Project
                                                </a>
                                            ` : ''}
                                        </div>
                                    </div>
                                    <div class="project-card-body">
                                        <div class="project-tech-stack">
                                            <h5>Technologies:</h5>
                                            <div class="tech-tags">
                                                ${project.tech.map(tech => `<span class="tech-tag-small">${tech}</span>`).join('')}
                                            </div>
                                        </div>
                                        <div class="project-features">
                                            <h5>Key Features:</h5>
                                            <ul class="features-list">
                                                ${project.features.slice(0, 4).map(feature => `<li>${feature}</li>`).join('')}
                                                ${project.features.length > 4 ? `<li class="more-features">+${project.features.length - 4} more features...</li>` : ''}
                                            </ul>
                                        </div>
                                        <button class="view-details-btn" data-project="${index}">
                                            <i class="fas fa-info-circle"></i> View Full Details
                                        </button>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Add click events for individual project details
        modal.querySelectorAll('.view-details-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const projectIndex = this.getAttribute('data-project');
                const project = projectInfo.projects[projectIndex];
                showIndividualProjectModal(project);
            });
        });
        
        // Close modal events
        modal.querySelector('.modal-close').addEventListener('click', () => {
            modal.remove();
        });
        
        modal.querySelector('.modal-overlay').addEventListener('click', (e) => {
            if (e.target === modal.querySelector('.modal-overlay')) {
                modal.remove();
            }
        });
        
        // Animate modal in
        setTimeout(() => {
            modal.classList.add('active');
        }, 10);
    }
    
    // Show individual project details modal
    function showIndividualProjectModal(project) {
        const modal = document.createElement('div');
        modal.className = 'project-modal individual-project-modal';
        
        // Create image gallery if additional images exist
        let imageGallery = '';
        if (project.additionalImages && project.additionalImages.length > 0) {
            imageGallery = `
                <div class="image-gallery">
                    <div class="gallery-main">
                        <img src="${project.screenshot}" alt="Main Screenshot" class="gallery-main-image" id="mainImage">
                        <div class="image-title" id="imageTitle">${project.name} - Main View</div>
                    </div>
                    <div class="gallery-thumbnails">
                        <div class="thumbnail active" data-src="${project.screenshot}" data-title="${project.name} - Main View">
                            <img src="${project.screenshot}" alt="Main View">
                            <span class="thumbnail-label">Main View</span>
                        </div>
                        ${project.additionalImages.map((img, index) => `
                            <div class="thumbnail" data-src="${img.url}" data-title="${img.title}" data-desc="${img.description}">
                                <img src="${img.url}" alt="${img.title}">
                                <span class="thumbnail-label">${img.title}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        } else {
            imageGallery = `<img src="${project.screenshot}" alt="Project Screenshot" class="modal-image">`;
        }
        
        modal.innerHTML = `
            <div class="modal-overlay">
                <div class="modal-content">
                    <div class="modal-header">
                        <h3>${project.name}</h3>
                        <button class="modal-close">&times;</button>
                    </div>
                    <div class="modal-body">
                        ${imageGallery}
                        <div class="modal-details">
                            <p>${project.description}</p>
                            <div class="modal-tech">
                                <h4>Technologies Used:</h4>
                                <div class="tech-grid">
                                    ${project.tech.map(tech => `<span class="tech-badge">${tech}</span>`).join('')}
                                </div>
                            </div>
                            <div class="project-features-detailed">
                                <h4>Complete Feature Set:</h4>
                                <ul class="detailed-features-list">
                                    ${project.features.map(feature => `<li>${feature}</li>`).join('')}
                                </ul>
                            </div>
                            ${project.website !== '#' ? `
                                <a href="${project.website}" target="_blank" class="modal-link">
                                    <i class="fas fa-external-link-alt"></i> Visit ${project.name}
                                </a>
                            ` : ''}
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Initialize gallery functionality if it exists
        const thumbnails = modal.querySelectorAll('.thumbnail');
        const mainImage = modal.querySelector('#mainImage');
        const imageTitle = modal.querySelector('#imageTitle');
        
        if (thumbnails.length > 0 && mainImage) {
            thumbnails.forEach(thumbnail => {
                thumbnail.addEventListener('click', function() {
                    thumbnails.forEach(t => t.classList.remove('active'));
                    this.classList.add('active');
                    
                    const newSrc = this.getAttribute('data-src');
                    const newTitle = this.getAttribute('data-title');
                    
                    mainImage.style.opacity = '0';
                    setTimeout(() => {
                        mainImage.src = newSrc;
                        mainImage.alt = newTitle;
                        imageTitle.textContent = newTitle;
                        mainImage.style.opacity = '1';
                    }, 200);
                });
            });
        }
        
        // Close modal events
        modal.querySelector('.modal-close').addEventListener('click', () => {
            modal.remove();
        });
        
        modal.querySelector('.modal-overlay').addEventListener('click', (e) => {
            if (e.target === modal.querySelector('.modal-overlay')) {
                modal.remove();
            }
        });
        
        // Animate modal in
        setTimeout(() => {
            modal.classList.add('active');
        }, 10);
    }
    
    // Animate skills on scroll
    function initializeSkillsAnimation() {
        const skillItems = document.querySelectorAll('.skills-list li, .language-item');
        
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('animate-in');
                    }, index * 100);
                }
            });
        }, observerOptions);
        
        skillItems.forEach(item => observer.observe(item));
    }
    
    // Project preview on hover
    function initializeProjectPreviews() {
        const contactItems = document.querySelectorAll('.contact-item');
        
        contactItems.forEach(item => {
            item.addEventListener('mouseenter', function() {
                this.style.transform = 'translateX(5px)';
                this.querySelector('i').style.transform = 'scale(1.2)';
                this.querySelector('i').style.color = '#2980b9';
            });
            
            item.addEventListener('mouseleave', function() {
                this.style.transform = 'translateX(0)';
                this.querySelector('i').style.transform = 'scale(1)';
                this.querySelector('i').style.color = '#3498db';
            });
        });
    }
    
    // Scroll effects
    function initializeScrollEffects() {
        let lastScrollTop = 0;
        const header = document.querySelector('.header');
        
        window.addEventListener('scroll', function() {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > lastScrollTop) {
                // Scrolling down
                header.style.transform = 'translateY(-10px)';
                header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
            } else {
                // Scrolling up
                header.style.transform = 'translateY(0)';
                header.style.boxShadow = 'none';
            }
            
            lastScrollTop = scrollTop;
        });
        
        // Parallax effect for header
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            header.style.backgroundPosition = `center ${rate}px`;
        });
    }
    
    // Share button functionality
    function initializeShareButton() {
        const shareBtn = document.getElementById('shareResume');
        
        shareBtn.addEventListener('click', function() {
            if (navigator.share) {
                navigator.share({
                    title: 'Filipe Godoi - Resume',
                    text: 'Check out my professional resume',
                    url: window.location.href
                });
            } else {
                // Fallback - copy to clipboard
                navigator.clipboard.writeText(window.location.href).then(() => {
                    showNotification('Resume link copied to clipboard!');
                });
            }
        });
    }
    
    // Custom cursor follower
    function initializeCursorFollower() {
        const cursor = document.getElementById('cursor-follower');
        
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });
        
        // Add special effects for interactive elements
        const interactiveElements = document.querySelectorAll('.interactive-project, .btn-download, .btn-share');
        
        interactiveElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                cursor.classList.add('cursor-large');
            });
            
            element.addEventListener('mouseleave', () => {
                cursor.classList.remove('cursor-large');
            });
        });
    }
    
    // Typing animation for the subtitle
    function initializeTypingAnimation() {
        const subtitle = document.querySelector('.subtitle');
        const originalText = subtitle.textContent;
        
        // Clear the text first
        subtitle.textContent = '';
        
        let i = 0;
        function typeWriter() {
            if (i < originalText.length) {
                subtitle.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                // Add blinking cursor
                subtitle.innerHTML += '<span class="typing-cursor">|</span>';
            }
        }
        
        // Start typing after a small delay
        setTimeout(typeWriter, 1000);
    }
    
    // Show notification
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }
    
    // Initialize certificate interactions
    function initializeCertificates() {
        const certificateLinks = document.querySelectorAll('.certificate-link');
        
        certificateLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const certificateUrl = this.getAttribute('href');
                showCertificateModal(certificateUrl);
            });
        });
        
        // Add hover effects to badge images
        const badgeImages = document.querySelectorAll('.badge-image');
        badgeImages.forEach(badge => {
            badge.addEventListener('click', function() {
                const certificateLink = this.parentElement.querySelector('.certificate-link');
                if (certificateLink) {
                    const certificateUrl = certificateLink.getAttribute('href');
                    showCertificateModal(certificateUrl);
                }
            });
            
            // Make badge clickable cursor
            badge.style.cursor = 'pointer';
            badge.title = 'Click to view certificate';
        });
    }
    
    // Show certificate modal
    function showCertificateModal(certificateUrl) {
        const modal = document.createElement('div');
        modal.className = 'project-modal certificate-modal';
        
        modal.innerHTML = `
            <div class="modal-overlay">
                <div class="modal-content certificate-modal-content">
                    <div class="modal-header">
                        <h3><i class="fas fa-certificate"></i> MBA Essentials Certificate</h3>
                        <button class="modal-close">&times;</button>
                    </div>
                    <div class="modal-body">
                        <div class="certificate-container">
                            <img src="${certificateUrl}" alt="MBA Essentials Certificate" class="certificate-image" loading="lazy">
                        </div>
                        <div class="certificate-details">
                            <div class="certificate-info">
                                <h4>London School of Economics (LSE)</h4>
                                <p><strong>Program:</strong> MBA Essentials</p>
                                <p><strong>Scholarship:</strong> Santander Universities</p>
                                <p><strong>Completion:</strong> December 2024</p>
                                <p><strong>Institution:</strong> London School of Economics and Political Science</p>
                            </div>
                            <div class="certificate-skills">
                                <h5>Key Learning Areas:</h5>
                                <div class="skill-tags">
                                    <span class="skill-tag">Strategic Management</span>
                                    <span class="skill-tag">Financial Analysis</span>
                                    <span class="skill-tag">Marketing Strategy</span>
                                    <span class="skill-tag">Operations Management</span>
                                    <span class="skill-tag">Leadership</span>
                                    <span class="skill-tag">Business Analytics</span>
                                </div>
                            </div>
                            <a href="${certificateUrl}" target="_blank" class="certificate-external-link">
                                <i class="fas fa-external-link-alt"></i> View Original Certificate
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Close modal events
        modal.querySelector('.modal-close').addEventListener('click', () => {
            modal.remove();
        });
        
        modal.querySelector('.modal-overlay').addEventListener('click', (e) => {
            if (e.target === modal.querySelector('.modal-overlay')) {
                modal.remove();
            }
        });
        
        // Animate modal in
        setTimeout(() => {
            modal.classList.add('active');
        }, 10);
    }
});
