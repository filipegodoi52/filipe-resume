// Modern Interactive Resume - Main Script
document.addEventListener('DOMContentLoaded', function() {
    console.log('Resume script loaded successfully');

    // Project data with detailed information
    const projectsData = {
        'wordtris': {
            title: 'Wordtris - Jogo de Palavras',
            description: 'Um jogo inovador que combina elementos de quebra-cabeças com formação de palavras, criado com tecnologias web modernas.',
            fullDescription: 'Wordtris é um jogo web interativo que desafia os jogadores a formar palavras usando blocos que caem, similar ao Tetris. O projeto demonstra habilidades avançadas em desenvolvimento front-end e integração com APIs.',
            technologies: ['JavaScript ES6+', 'HTML5 Canvas', 'CSS3 Animations', 'Web Audio API', 'Local Storage API', 'Responsive Design'],
            features: [
                'Sistema de pontuação dinâmico',
                'Múltiplos níveis de dificuldade',
                'Efeitos sonoros e visuais',
                'Sistema de salvamento local',
                'Interface responsiva',
                'Animações fluidas'
            ],
            challenges: [
                'Implementação de física de queda dos blocos',
                'Algoritmo de verificação de palavras válidas',
                'Otimização de performance para animações',
                'Sistema de detecção de colisões'
            ],
            images: [
                'https://i.imgur.com/Vx8kQzM.png',
                'https://i.imgur.com/R9mNpYx.png'
            ],
            liveUrl: 'https://wordtris-7b5c8.web.app/',
            githubUrl: 'https://github.com/filipealvesr2019/wordtris'
        },
        'pets-pedreira': {
            title: 'Pets Pedreira - Marketplace de Pets',
            description: 'Plataforma completa para adoção e venda de pets, com sistema de geolocalização e chat em tempo real.',
            fullDescription: 'Um marketplace abrangente para pets que conecta adotantes, vendedores e prestadores de serviços. Inclui sistema de autenticação completo, geolocalização, chat em tempo real e integração com múltiplas APIs.',
            technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Firebase', 'Google Maps API', 'Socket.io', 'JWT Authentication', 'Cloudinary', 'Material-UI'],
            features: [
                'Sistema de autenticação completo',
                'Chat em tempo real entre usuários',
                'Geolocalização com Google Maps',
                'Upload de imagens com Cloudinary',
                'Sistema de avaliações e comentários',
                'Filtros avançados de busca',
                'Painel administrativo',
                'Notificações push'
            ],
            challenges: [
                'Implementação de chat em tempo real',
                'Integração com múltiplas APIs',
                'Sistema de geolocalização preciso',
                'Otimização de uploads de imagem',
                'Arquitetura escalável do backend'
            ],
            images: [
                'https://i.imgur.com/0xMp9Ky.png',
                'https://i.imgur.com/3jKqB5H.png',
                'https://i.imgur.com/8zN5fLZ.png'
            ],
            liveUrl: 'https://medeirosvet.com.br/',
            githubUrl: 'https://github.com/filipealvesr2019/front-end-pet-pedreira'
        }
    };

    // Certificate data
    const certificatesData = {
        'lse-mba': {
            title: 'MBA Essentials',
            institution: 'London School of Economics (LSE)',
            issuer: 'GetSmarter (2U)',
            period: 'Outubro 2024',
            description: 'Programa intensivo cobrindo fundamentos de gestão empresarial, estratégia, finanças e liderança.',
            badgeUrl: 'https://api.accredible.com/v1/credential/generate_baked_badge?credential_id=132728865&_gl=1*na233*_gcl_au*MjA2ODc4Mzg4MS4xNzU5MzU2OTYw*_ga*MTg5NDUyNDY3Ni4xNzU5MzU2OTYw*_ga_FSDJZHHBH0*czE3NTkzNTY5NjAkbzEkZzEkdDE3NTkzNTgwODQkajUwJGwwJGgxMTM4NzU1NjU2',
            certificateUrl: 'https://pdf.credential.net/stxntnbr_1745584119695.pdf',
            verifyUrl: 'https://www.credential.net/6dd0a461-6c22-69d6-7985-8b0c6b59d16e',
            skills: [
                'Strategic Management',
                'Financial Analysis',
                'Leadership',
                'Business Strategy',
                'Decision Making',
                'Team Management',
                'Market Analysis',
                'Innovation Management'
            ]
        }
    };

    // Initialize tooltips for project cards
    function initializeTooltips() {
        const projectCards = document.querySelectorAll('.project-card');
        
        projectCards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                const projectId = this.dataset.project;
                const project = projectsData[projectId];
                
                if (project) {
                    // Add hover effects
                    this.style.transform = 'translateY(-10px) scale(1.02)';
                    this.style.boxShadow = '0 15px 35px rgba(52, 152, 219, 0.3)';
                }
            });

            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
                this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
            });

            card.addEventListener('click', function() {
                const projectId = this.dataset.project;
                openProjectModal(projectId);
            });
        });
    }

    // Open project modal
    function openProjectModal(projectId) {
        const project = projectsData[projectId];
        if (!project) return;

        const modal = createProjectModal(project);
        document.body.appendChild(modal);
        
        // Show modal with animation
        setTimeout(() => {
            modal.style.display = 'flex';
            modal.style.opacity = '1';
        }, 10);

        // Close modal functionality
        modal.addEventListener('click', function(e) {
            if (e.target === modal || e.target.classList.contains('close-modal')) {
                closeModal(modal);
            }
        });
    }

    // Create project modal HTML
    function createProjectModal(project) {
        const modal = document.createElement('div');
        modal.className = 'modal project-modal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: none;
            justify-content: center;
            align-items: center;
            z-index: 1000;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;

        modal.innerHTML = `
            <div class="modal-content" style="background: white; border-radius: 15px; max-width: 90%; max-height: 90%; overflow-y: auto; position: relative;">
                <button class="close-modal" style="position: absolute; top: 15px; right: 20px; background: none; border: none; font-size: 2rem; cursor: pointer; color: #666; z-index: 1001;">&times;</button>
                
                <div class="modal-header" style="background: linear-gradient(135deg, #3498db, #2980b9); color: white; padding: 2rem; text-align: center; border-radius: 15px 15px 0 0;">
                    <h2 style="margin: 0; font-size: 2rem; font-weight: bold;">${project.title}</h2>
                    <p style="margin: 0.5rem 0 0 0; font-size: 1.1rem; opacity: 0.9;">${project.description}</p>
                </div>

                <div class="modal-body" style="padding: 2rem;">
                    <!-- Project Images -->
                    <div class="project-gallery" style="margin-bottom: 2rem;">
                        <h3 style="color: #2c3e50; margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                            🖼️ Galeria do Projeto
                        </h3>
                        <div class="image-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1rem;">
                            ${project.images.map(img => `
                                <img src="${img}" alt="${project.title}" style="width: 100%; height: 200px; object-fit: cover; border-radius: 10px; box-shadow: 0 5px 15px rgba(0,0,0,0.1); transition: transform 0.3s ease;" 
                                onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
                            `).join('')}
                        </div>
                    </div>

                    <!-- Full Description -->
                    <div class="project-description" style="margin-bottom: 2rem;">
                        <h3 style="color: #2c3e50; margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                            📋 Descrição Completa
                        </h3>
                        <p style="line-height: 1.6; color: #555; font-size: 1rem;">${project.fullDescription}</p>
                    </div>

                    <!-- Technologies -->
                    <div class="technologies" style="margin-bottom: 2rem;">
                        <h3 style="color: #2c3e50; margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                            🛠️ Tecnologias Utilizadas
                        </h3>
                        <div class="tech-badges" style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
                            ${project.technologies.map(tech => `
                                <span style="background: linear-gradient(135deg, #3498db, #2980b9); color: white; padding: 0.5rem 1rem; border-radius: 25px; font-size: 0.9rem; font-weight: 500;">${tech}</span>
                            `).join('')}
                        </div>
                    </div>

                    <!-- Features -->
                    <div class="features" style="margin-bottom: 2rem;">
                        <h3 style="color: #2c3e50; margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                            ⭐ Principais Funcionalidades
                        </h3>
                        <ul style="list-style: none; padding: 0;">
                            ${project.features.map(feature => `
                                <li style="padding: 0.5rem 0; display: flex; align-items: center; gap: 0.5rem; border-bottom: 1px solid #ecf0f1;">
                                    <span style="color: #27ae60; font-weight: bold;">✓</span>
                                    ${feature}
                                </li>
                            `).join('')}
                        </ul>
                    </div>

                    <!-- Challenges -->
                    <div class="challenges" style="margin-bottom: 2rem;">
                        <h3 style="color: #2c3e50; margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                            🎯 Desafios Técnicos
                        </h3>
                        <ul style="list-style: none; padding: 0;">
                            ${project.challenges.map(challenge => `
                                <li style="padding: 0.5rem 0; display: flex; align-items: center; gap: 0.5rem; border-bottom: 1px solid #ecf0f1;">
                                    <span style="color: #e74c3c; font-weight: bold;">⚡</span>
                                    ${challenge}
                                </li>
                            `).join('')}
                        </ul>
                    </div>

                    <!-- Action Buttons -->
                    <div class="action-buttons" style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                        <a href="${project.liveUrl}" target="_blank" style="background: linear-gradient(135deg, #27ae60, #2ecc71); color: white; padding: 1rem 2rem; border-radius: 25px; text-decoration: none; font-weight: bold; display: flex; align-items: center; gap: 0.5rem; transition: transform 0.3s ease;" 
                        onmouseover="this.style.transform='translateY(-3px)'" onmouseout="this.style.transform='translateY(0)'">
                            🌐 Ver Projeto Online
                        </a>
                        <a href="${project.githubUrl}" target="_blank" style="background: linear-gradient(135deg, #34495e, #2c3e50); color: white; padding: 1rem 2rem; border-radius: 25px; text-decoration: none; font-weight: bold; display: flex; align-items: center; gap: 0.5rem; transition: transform 0.3s ease;"
                        onmouseover="this.style.transform='translateY(-3px)'" onmouseout="this.style.transform='translateY(0)'">
                            📁 Ver Código no GitHub
                        </a>
                    </div>
                </div>
            </div>
        `;

        return modal;
    }

    // Initialize certificate interactions
    function initializeCertificates() {
        const certificateElements = document.querySelectorAll('.interactive-education');
        console.log('Found certificate elements:', certificateElements.length);
        
        certificateElements.forEach(element => {
            console.log('Setting up certificate element:', element.dataset.certificate);
            element.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                console.log('Certificate clicked:', this.dataset.certificate);
                const certificateId = this.dataset.certificate;
                if (certificateId && certificatesData[certificateId]) {
                    console.log('Opening certificate modal for:', certificateId);
                    openCertificateModal(certificateId);
                } else {
                    console.log('Certificate not found or no data:', certificateId);
                }
            });
        });
    }

    // Open certificate modal
    function openCertificateModal(certificateId) {
        console.log('openCertificateModal called with:', certificateId);
        const certificate = certificatesData[certificateId];
        console.log('Certificate data found:', certificate);
        if (!certificate) {
            console.error('Certificate not found for ID:', certificateId);
            return;
        }

        console.log('Creating certificate modal...');
        const modal = createCertificateModal(certificate);
        document.body.appendChild(modal);
        console.log('Modal added to DOM');
        
        // Show modal with animation
        setTimeout(() => {
            modal.style.display = 'flex';
            modal.style.opacity = '1';
            console.log('Modal should now be visible');
        }, 10);

        // Close modal functionality
        modal.addEventListener('click', function(e) {
            if (e.target === modal || e.target.classList.contains('close-modal')) {
                closeModal(modal);
            }
        });

        // Tab switching functionality
        const tabBtns = modal.querySelectorAll('.tab-btn');
        const views = modal.querySelectorAll('.certificate-view');
        
        tabBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const target = this.dataset.tab;
                
                // Remove active class from all tabs and views
                tabBtns.forEach(b => b.classList.remove('active'));
                views.forEach(v => v.classList.remove('active'));
                
                // Add active class to clicked tab and corresponding view
                this.classList.add('active');
                modal.querySelector(`[data-view="${target}"]`).classList.add('active');
            });
        });
    }

    // Create certificate modal HTML
    function createCertificateModal(certificate) {
        console.log('Creating modal for certificate:', certificate.title);
        const modal = document.createElement('div');
        modal.className = 'modal certificate-modal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 9999;
            opacity: 1;
        `;
        console.log('Modal element created with styles');

        modal.innerHTML = `
            <div class="modal-content" style="background: white; border-radius: 15px; max-width: 800px; max-height: 90%; overflow-y: auto; position: relative; padding: 2rem;">
                <button class="close-modal" style="position: absolute; top: 15px; right: 20px; background: none; border: none; font-size: 2rem; cursor: pointer; color: #666; z-index: 1001;">&times;</button>
                
                <div class="certificate-header" style="text-align: center; margin-bottom: 2rem;">
                    <h2 style="margin: 0 0 1rem 0; font-size: 2rem; font-weight: bold; color: #2c3e50;">${certificate.title}</h2>
                    <p style="margin: 0; font-size: 1.2rem; color: #666;">${certificate.institution}</p>
                    <p style="margin: 0.5rem 0 0 0; font-size: 1rem; color: #888;">Concluído em ${certificate.period}</p>
                </div>
                
                <div class="certificate-images" style="text-align: center; margin-bottom: 2rem;">
                    <div style="margin-bottom: 1rem;">
                        <h3 style="color: #2c3e50; margin-bottom: 1rem;">🏅 Badge Digital</h3>
                        <img src="${certificate.badgeUrl}" alt="Badge ${certificate.title}" style="max-width: 300px; height: auto; border-radius: 12px; box-shadow: 0 5px 15px rgba(0,0,0,0.2);">
                    </div>
                    <div>
                        <h3 style="color: #2c3e50; margin-bottom: 1rem;">📜 Certificado</h3>
                        <img src="${certificate.certificateUrl}" alt="Certificado ${certificate.title}" style="max-width: 100%; height: auto; border-radius: 12px; box-shadow: 0 5px 15px rgba(0,0,0,0.2);">
                    </div>
                </div>
                
                <div style="text-align: center;">
                    <a href="${certificate.verifyUrl}" target="_blank" style="background: linear-gradient(135deg, #27ae60, #2ecc71); color: white; padding: 1rem 2rem; border-radius: 25px; text-decoration: none; font-weight: bold; display: inline-flex; align-items: center; gap: 0.5rem;">
                        🔍 Verificar Autenticidade
                    </a>
                </div>
            </div>
        `;
        `;

        return modal;
    }

    // Close modal function
    function closeModal(modal) {
        modal.style.opacity = '0';
        setTimeout(() => {
            if (modal.parentNode) {
                modal.parentNode.removeChild(modal);
            }
        }, 300);
    }

    // Initialize scroll animations
    function initializeScrollAnimations() {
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

        // Observe all sections
        const sections = document.querySelectorAll('section, .project-card, .skill-item');
        sections.forEach(section => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(30px)';
            section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(section);
        });
    }

    // Initialize all features
    initializeTooltips();
    initializeCertificates();
    initializeScrollAnimations();

    console.log('All interactive features initialized successfully');
});
