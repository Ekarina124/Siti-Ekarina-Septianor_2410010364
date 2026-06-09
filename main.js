 // ==================== DATA DYNAMIC ====================
        const portfolioData = {
            profile: {
                name: "Siti Ekarina Septianor",
                title: "Web & Mobile Developer | UI Learner | Database Enthusiast",
                description: "Mahasiswa yang aktif mengembangkan proyek aplikasi menggunakan Flutter dan sistem database. Tertarik pada pengembangan web, mobile, dan UI/UX design untuk menciptakan pengalaman digital yang menarik.",
                about: [
                    "Saya adalah seorang mahasiswa yang bersemangat dalam pengembangan teknologi digital dengan fokus pada Web & Mobile Development. Saya memiliki ketertarikan yang kuat dalam UI/UX Design dan sistem database untuk menciptakan aplikasi yang fungsional dan menarik.",
                    "Pengalaman saya termasuk mengembangkan aplikasi mobile menggunakan Flutter, merancang antarmuka pengguna yang intuitif, dan mengimplementasikan sistem database yang efisien. Saya terus belajar dan mengikuti perkembangan teknologi terbaru untuk meningkatkan kemampuan dan kontribusi saya di dunia teknologi."
                ],
                roles: [
                    { name: "Web & Mobile Developer", icon: "fas fa-laptop-code" },
                    { name: "UI Learner", icon: "fas fa-paint-brush" },
                    { name: "Database Enthusiast", icon: "fas fa-database" },
                    { name: "Flutter Developer", icon: "fab fa-flutter" }
                ]
            },
            
            skills: [
                { name: "Flutter Development", level: 50, category: "development", icon: "fab fa-flutter" },
                { name: "Database Systems", level: 80, category: "development", icon: "fas fa-database" },
                { name: "JavaScript", level: 75, category: "development", icon: "fab fa-js" },
                { name: "HTML/CSS", level: 90, category: "development", icon: "fab fa-html5" },
                { name: "UI/UX Design", level: 70, category: "design", icon: "fas fa-paint-brush" },
                { name: "Figma", level: 75, category: "design", icon: "fas fa-pen-fancy" },
                { name: "Git Version Control", level: 50, category: "tools", icon: "fab fa-git-alt" },
                { name: "Firebase", level: 70, category: "tools", icon: "fas fa-fire" },
                { name: "MySQL", level: 80, category: "development", icon: "fas fa-database" },
                { name: "React Basics", level: 15, category: "development", icon: "fab fa-react" },
                { name: "Python", level: 70, category: "development", icon: "fab fa-python" },
                { name: "Adobe XD", level: 60, category: "design", icon: "fas fa-pen-nib" }
            ],
            
            projects: [
               {
                    id: 1,
                    title: "LitSkincare Mobile App",
                    description: "Aplikasi mobile berbasis Flutter yang dikembangkan secara mandiri untuk simulasi e-commerce skincare, dilengkapi autentikasi pengguna, manajemen produk, dan fitur konsultasi.",
                    tags: ["Flutter", "Firebase", "Mobile App"],
                    category: "flutter",
                    technologies: ["Flutter", "Firebase", "Dart"],
                    year: "2025",
                    details: {
                        overview: "LitSkincare adalah aplikasi mobile yang saya kembangkan sebagai proyek utama untuk menerapkan konsep pengembangan aplikasi Flutter dengan backend Firebase.",
                        features: [
                            "Autentikasi pengguna",
                            "Manajemen produk skincare",
                            "Keranjang belanja",
                            "Fitur chat konsultasi",
                            "Upload dan pengelolaan gambar"
                        ],
                        challenges: "Mengelola struktur aplikasi Flutter yang cukup kompleks serta integrasi data real-time menggunakan Firebase.",
                        solution: "Menerapkan struktur folder yang lebih terorganisir, menggunakan Firebase Auth dan Firestore, serta mengoptimalkan pengambilan data agar aplikasi tetap stabil."
                    }
                },

                {
                    id: 2,
                    title: "Data Visualization Dashboard",
                    description: "Dashboard web yang dikembangkan sebagai bagian dari pembelajaran visualisasi data dan pengolahan database.",
                    tags: ["Web", "Dashboard"],
                    category: "web",
                    technologies: ["JavaScript", "MySQL", "PHP"],
                    year: "2025",
                    details: {
                        overview: "Proyek dashboard berbasis web untuk memahami cara menampilkan data dari database dalam bentuk grafik dan tabel.",
                        features: [
                            "Tampilan grafik data",
                            "Filter data sederhana",
                            "Tabel laporan",
                            "Antarmuka web responsif"
                        ],
                        challenges: "Menampilkan data dari database ke dalam grafik secara dinamis.",
                        solution: "Menggunakan query database yang terstruktur dan pengolahan data di sisi frontend."
                    }
                },
                {
                    id: 3,
                    title: "Mobile UI Design Exploration",
                    description: "Eksplorasi desain antarmuka aplikasi mobile menggunakan Figma sebagai latihan UI/UX.",
                    tags: ["UI/UX", "Design"],
                    category: "design",
                    technologies: ["Figma", "UI Design"],
                    year: "2025",
                    details: {
                        overview: "Proyek eksplorasi desain UI untuk melatih konsistensi layout dan kenyamanan pengguna.",
                        features: [
                            "Desain halaman login",
                            "Desain dashboard",
                            "Komponen UI dasar",
                            "Prototype sederhana"
                        ],
                        challenges: "Menjaga konsistensi desain antar halaman.",
                        solution: "Menggunakan grid system dan komponen berulang pada desain."
                    }
                },
                {
                    id: 4,
                    title: "Inventory Management System",
                    description: "Sistem inventaris berbasis web yang dikembangkan sebagai tugas akademik untuk mempelajari pengelolaan database.",
                    tags: ["Database", "Web"],
                    category: "database",
                    technologies: ["MySQL", "PHP"],
                    year: "2024",
                    details: {
                        overview: "Proyek akademik untuk memahami konsep database, relasi tabel, dan pengelolaan data inventaris.",
                        features: [
                            "Input data barang",
                            "Pencatatan stok",
                            "Laporan sederhana"
                        ],
                        challenges: "Menjaga konsistensi data saat proses input.",
                        solution: "Menerapkan struktur tabel yang jelas dan validasi data dasar."
                    }
                },
                {
                    id: 5,
                    title: "Flutter Feature Exploration",
                    description: "Kumpulan eksplorasi fitur Flutter sebagai latihan pengembangan aplikasi mobile.",
                    tags: ["Flutter", "Mobile"],
                    category: "flutter",
                    technologies: ["Flutter", "Firebase"],
                    year: "2023",
                    details: {
                        overview: "Eksplorasi fitur-fitur Flutter untuk memahami navigasi, form input, dan integrasi Firebase.",
                        features: [
                            "Form input",
                            "Navigasi antar halaman",
                            "Upload gambar",
                            "Integrasi Firebase dasar"
                        ],
                        challenges: "Memahami alur state dan struktur widget Flutter.",
                        solution: "Membagi fitur menjadi modul kecil dan mempelajari implementasi secara bertahap."
                    }
                },
                {
                    id: 6,
                    title: "Personal Portfolio Website",
                    description: "Website portofolio pribadi untuk menampilkan profil, skill, dan proyek selama masa perkuliahan.",
                    tags: ["Web", "Frontend"],
                    category: "web",
                    technologies: ["HTML5", "CSS3", "JavaScript"],
                    year: "2023",
                    details: {
                        overview: "Website portofolio yang saya buat sebagai media dokumentasi dan presentasi proyek.",
                        features: [
                            "Halaman profil",
                            "Daftar proyek",
                            "Desain responsif",
                            "Interaksi dasar JavaScript"
                        ],
                        challenges: "Menjaga tampilan tetap rapi dan mudah dipahami.",
                        solution: "Menggunakan struktur layout CSS yang sederhana dan konsisten."
                    }
                }

            ],
            
            contact: {
                message: "Siap berkolaborasi dalam proyek pengembangan web, mobile, atau desain UI/UX? Mari berbicara tentang ide Anda!",
                details: [
                    { type: "email", value: "sitiekarinaseptianor@gmail.com", icon: "fas fa-envelope" },
                    { type: "phone", value: "+62 812 3456 7890", icon: "fas fa-phone" },
                    { type: "location", value: "Indonesia", icon: "fas fa-map-marker-alt" }
                ],
                social: [
                    { name: "GitHub", icon: "fab fa-github", url: "https://github.com/Ekarina" },
                    { name: "LinkedIn", icon: "fab fa-linkedin-in", url: "https://www.linkedin.com/in/siti-ekarina-septianor-b36722293?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" },
                    { name: "Instagram", icon: "fab fa-instagram", url: "https://www.instagram.com/st_ekrns?igsh=MWgzZmoxdXJwZmdjZA==" },
                    { name: "Twitter", icon: "fab fa-twitter", url: "#" },
                    { name: "WhatsApp", icon: "fab fa-whatsapp", url: "#" }
                ]
            }
        };

        /*// ==================== FUNGSI UTAMA ====================
        // Inisialisasi saat halaman dimuat
        document.addEventListener('DOMContentLoaded', function() {
            // Tampilkan loading screen
            showLoading();
            
            // Inisialisasi komponen
            initializeStars();
            renderProfile();
            renderSkills();
            renderProjects();
            renderContact();
            setupEventListeners();
            
            // Sembunyikan loading setelah delay
            setTimeout(() => {
                hideLoading();
                animateOnScroll();
            }, 1500);
        });
        
        // Fungsi untuk menampilkan loading
        function showLoading() {
            document.getElementById('loading').style.display = 'flex';
        }
        
        // Fungsi untuk menyembunyikan loading
        function hideLoading() {
            document.getElementById('loading').style.display = 'none';
        }
        
        // Fungsi untuk membuat bintang
        function initializeStars() {
            const starfield = document.getElementById('starfield');
            const starCount = 150;
            
            for (let i = 0; i < starCount; i++) {
                const star = document.createElement('div');
                star.classList.add('star');
                
                // Random position
                const x = Math.random() * 100;
                const y = Math.random() * 100;
                const size = Math.random() * 3 + 1;
                const duration = Math.random() * 3 + 2;
            }
        };/*/

        // ==================== FUNGSI UTAMA ====================
        // Inisialisasi saat halaman dimuat
        document.addEventListener('DOMContentLoaded', function() {
            // Tampilkan loading screen
            showLoading();
            
            // Inisialisasi komponen
            initializeStars();
            renderProfile();
            renderSkills();
            renderProjects();
            renderContact();
            setupEventListeners();
            
            // Sembunyikan loading setelah delay
            setTimeout(() => {
                hideLoading();
                animateOnScroll();
            }, 1500);
        });
        
        // Fungsi untuk menampilkan loading
        function showLoading() {
            document.getElementById('loading').style.display = 'flex';
        }
        
        // Fungsi untuk menyembunyikan loading
        function hideLoading() {
            document.getElementById('loading').style.display = 'none';
        }
        
        // Fungsi untuk membuat bintang
        function initializeStars() {
            const starfield = document.getElementById('starfield');
            const starCount = 150;
            
            for (let i = 0; i < starCount; i++) {
                const star = document.createElement('div');
                star.classList.add('star');
                
                // Random position
                const x = Math.random() * 100;
                const y = Math.random() * 100;
                const size = Math.random() * 3 + 1;
                const duration = Math.random() * 3 + 2;
                
                star.style.left = `${x}%`;
                star.style.top = `${y}%`;
                star.style.width = `${size}px`;
                star.style.height = `${size}px`;
                star.style.animationDuration = `${duration}s`;
                star.style.animationDelay = `${Math.random() * 5}s`;
                
                starfield.appendChild(star);
            }
            
            // Create shooting stars occasionally
            function createShootingStar() {
                const shootingStar = document.createElement('div');
                shootingStar.classList.add('shooting-star');
                
                const startX = Math.random() * 20;
                const startY = Math.random() * 20;
                
                shootingStar.style.left = `${startX}%`;
                shootingStar.style.top = `${startY}%`;
                shootingStar.style.animation = `shoot ${Math.random() * 3 + 4}s linear`;
                
                starfield.appendChild(shootingStar);
                
                // Remove after animation
                setTimeout(() => {
                    shootingStar.remove();
                }, 5000);
            }
            
            // Create shooting stars at intervals
            setInterval(createShootingStar, 3000);
            
            // Create initial shooting stars
            for (let i = 0; i < 3; i++) {
                setTimeout(createShootingStar, i * 1000);
            }
        }
        
        // Fungsi untuk merender profile
        function renderProfile() {
            // Render dynamic subtitle
            const subtitleEl = document.getElementById('dynamic-subtitle');
            subtitleEl.textContent = portfolioData.profile.title;
            
            // Render roles
            const rolesContainer = document.getElementById('role-tags-container');
            rolesContainer.innerHTML = '';
            
            portfolioData.profile.roles.forEach(role => {
                const roleTag = document.createElement('div');
                roleTag.className = 'role-tag';
                roleTag.innerHTML = `<i class="${role.icon}"></i> ${role.name}`;
                rolesContainer.appendChild(roleTag);
            });
            
            // Render about text
            const aboutText1 = document.getElementById('about-text-content');
            const aboutText2 = document.getElementById('about-text-content-2');
            
            if (aboutText1 && aboutText2 && portfolioData.profile.about.length >= 2) {
                aboutText1.textContent = portfolioData.profile.about[0];
                aboutText2.textContent = portfolioData.profile.about[1];
            }
            
            // Dynamic typing effect for subtitle
            let subtitleIndex = 0;
            const subtitles = [
                "Web & Mobile Developer | UI Learner | Database Enthusiast",
                "Flutter Developer | UI/UX Designer | Tech Enthusiast",
                "Creating Digital Experiences | Learning & Growing"
            ];
            
            function typeSubtitle() {
                subtitleEl.textContent = "";
                let i = 0;
                const currentSubtitle = subtitles[subtitleIndex];
                
                function typeChar() {
                    if (i < currentSubtitle.length) {
                        subtitleEl.textContent += currentSubtitle.charAt(i);
                        i++;
                        setTimeout(typeChar, 50);
                    } else {
                        setTimeout(eraseSubtitle, 2000);
                    }
                }
                
                function eraseSubtitle() {
                    if (i > 0) {
                        subtitleEl.textContent = currentSubtitle.substring(0, i - 1);
                        i--;
                        setTimeout(eraseSubtitle, 30);
                    } else {
                        subtitleIndex = (subtitleIndex + 1) % subtitles.length;
                        setTimeout(typeSubtitle, 500);
                    }
                }
                
                typeChar();
            }
            
            // Start typing effect after delay
            setTimeout(typeSubtitle, 1000);
        }
        
        // Fungsi untuk merender skills dengan filter
        function renderSkills(filter = 'all') {
            const skillsContainer = document.getElementById('skills-container');
            skillsContainer.innerHTML = '';
            
            // Filter skills
            const filteredSkills = filter === 'all' 
                ? portfolioData.skills 
                : portfolioData.skills.filter(skill => skill.category === filter);
            
            // Render skills
            filteredSkills.forEach((skill, index) => {
                const skillEl = document.createElement('div');
                skillEl.className = 'skill';
                skillEl.dataset.category = skill.category;
                
                // Delay untuk animasi berurutan
                skillEl.style.animationDelay = `${index * 0.1}s`;
                
                skillEl.innerHTML = `
                    <i class="${skill.icon}"></i> ${skill.name}
                    <div class="skill-level">
                        <div class="skill-bar" style="width: ${skill.level}%"></div>
                    </div>
                `;
                
                skillsContainer.appendChild(skillEl);
            });
            
            // Trigger animasi setelah elements ditambahkan
            setTimeout(() => {
                document.querySelectorAll('.skill').forEach(skill => {
                    skill.classList.add('animate');
                });
            }, 100);
        }
        
        // Fungsi untuk merender projects dengan filter
        function renderProjects(filter = 'all') {
            const projectsContainer = document.getElementById('projects-container');
            projectsContainer.innerHTML = '';
            
            // Filter projects
            const filteredProjects = filter === 'all' 
                ? portfolioData.projects 
                : portfolioData.projects.filter(project => project.category === filter);
            
            // Render projects
            filteredProjects.forEach((project, index) => {
                const projectCard = document.createElement('div');
                projectCard.className = 'project-card';
                projectCard.dataset.category = project.category;
                projectCard.dataset.id = project.id;
                
                // Delay untuk animasi berurutan
                projectCard.style.animationDelay = `${index * 0.1}s`;
                
                // Icon berdasarkan kategori
                let icon = 'fas fa-code';
                if (project.category === 'flutter') icon = 'fab fa-flutter';
                if (project.category === 'design') icon = 'fas fa-paint-brush';
                if (project.category === 'database') icon = 'fas fa-database';
                
                projectCard.innerHTML = `
                    <div class="project-img">
                        <div class="project-tag">${project.tags[0]}</div>
                    </div>
                    <div class="project-content">
                        <h3 class="project-title"><i class="${icon}"></i> ${project.title}</h3>
                        <p class="project-description">${project.description}</p>
                        <div class="project-tech">
                            ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                        </div>
                    </div>
                `;
                
                projectsContainer.appendChild(projectCard);
            });
            
            // Trigger animasi setelah elements ditambahkan
            setTimeout(() => {
                document.querySelectorAll('.project-card').forEach(card => {
                    card.classList.add('animate');
                });
            }, 100);
        }
        
        // Fungsi untuk merender contact info
        function renderContact() {
            // Render contact message
            const contactMessage = document.getElementById('contact-message');
            if (contactMessage) {
                contactMessage.textContent = portfolioData.contact.message;
            }
            
            // Render contact details
            const contactInfo = document.getElementById('contact-info');
            if (contactInfo) {
                contactInfo.innerHTML = '';
                
                portfolioData.contact.details.forEach(detail => {
                    const contactCard = document.createElement('div');
                    contactCard.className = 'contact-card';
                    contactCard.innerHTML = `
                        <div class="contact-icon">
                            <i class="${detail.icon}"></i>
                        </div>
                        <div class="contact-details">
                            <h3>${detail.type.charAt(0).toUpperCase() + detail.type.slice(1)}</h3>
                            <p>${detail.value}</p>
                        </div>
                    `;
                    contactInfo.appendChild(contactCard);
                });
            }
            
            // Render social links
            const socialLinks = document.getElementById('social-links');
            if (socialLinks) {
                socialLinks.innerHTML = '';
                
                portfolioData.contact.social.forEach(social => {
                    const socialIcon = document.createElement('a');
                    socialIcon.className = 'social-icon';
                    socialIcon.href = social.url;
                    socialIcon.target = '_blank';
                    socialIcon.innerHTML = `<i class="${social.icon}"></i>`;
                    socialLinks.appendChild(socialIcon);
                });
            }
            
            // Update copyright year
            const copyright = document.getElementById('copyright');
            if (copyright) {
                const currentYear = new Date().getFullYear();
                copyright.textContent = `© ${currentYear} ${portfolioData.profile.name}. Semua hak dilindungi.`;
            }
        }
        
        // Fungsi untuk setup event listeners
        function setupEventListeners() {
            // Menu Toggle untuk Mobile
            const menuToggle = document.getElementById('menu-toggle');
            const navMenu = document.getElementById('nav-menu');
            
            menuToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                menuToggle.innerHTML = navMenu.classList.contains('active') 
                    ? '<i class="fas fa-times"></i>' 
                    : '<i class="fas fa-bars"></i>';
            });
            
            // Theme Toggle
            const themeToggle = document.getElementById('theme-toggle');
            themeToggle.addEventListener('click', () => {
                document.body.classList.toggle('dark-mode');
                const icon = themeToggle.querySelector('i');
                
                if (document.body.classList.contains('dark-mode')) {
                    icon.className = 'fas fa-sun';
                    localStorage.setItem('theme', 'dark');
                } else {
                    icon.className = 'fas fa-moon';
                    localStorage.setItem('theme', 'light');
                }
            });
            
            // Load saved theme
            const savedTheme = localStorage.getItem('theme');
            if (savedTheme === 'dark') {
                document.body.classList.add('dark-mode');
                themeToggle.querySelector('i').className = 'fas fa-sun';
            }
            
            // Skills Filter
            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    // Remove active class from all buttons
                    document.querySelectorAll('.filter-btn').forEach(b => {
                        b.classList.remove('active');
                    });
                    
                    // Add active class to clicked button
                    this.classList.add('active');
                    
                    // Filter skills
                    const filter = this.dataset.filter;
                    renderSkills(filter);
                });
            });
            
            // Projects Filter
            document.querySelectorAll('.project-filter-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    // Remove active class from all buttons
                    document.querySelectorAll('.project-filter-btn').forEach(b => {
                        b.classList.remove('active');
                    });
                    
                    // Add active class to clicked button
                    this.classList.add('active');
                    
                    // Filter projects
                    const filter = this.dataset.filter;
                    renderProjects(filter);
                });
            });
            
            // Project Card Click (untuk modal)
            document.addEventListener('click', function(e) {
                const projectCard = e.target.closest('.project-card');
                if (projectCard) {
                    const projectId = parseInt(projectCard.dataset.id);
                    const project = portfolioData.projects.find(p => p.id === projectId);
                    if (project) {
                        openProjectModal(project);
                    }
                }
            });
            
            // Modal Close
            const modalClose = document.getElementById('modal-close');
            const projectModal = document.getElementById('project-modal');
            
            modalClose.addEventListener('click', () => {
                projectModal.style.display = 'none';
            });
            
            projectModal.addEventListener('click', (e) => {
                if (e.target === projectModal) {
                    projectModal.style.display = 'none';
                }
            });
            
            // Profile Image Click (random effect)
            const profileImage = document.getElementById('profile-image');
            if (profileImage) {
                profileImage.addEventListener('click', () => {
                    // Random color effect
                    const colors = ['#00f3ff', '#ff00c8', '#7b00ff', '#00ff88', '#ff9900'];
                    const randomColor = colors[Math.floor(Math.random() * colors.length)];
                    
                    profileImage.style.boxShadow = `0 0 60px ${randomColor}, inset 0 0 50px ${randomColor}40`;
                    profileImage.style.borderColor = randomColor;
                    
                    // Reset after 2 seconds
                    setTimeout(() => {
                        profileImage.style.boxShadow = '';
                        profileImage.style.borderColor = '';
                    }, 2000);
                });
            }
            
            // Smooth Scrolling untuk navigasi
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;
                    
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        // Tutup menu mobile jika terbuka
                        navMenu.classList.remove('active');
                        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
                        
                        window.scrollTo({
                            top: targetElement.offsetTop - 80,
                            behavior: 'smooth'
                        });
                    }
                });
            });
            
            // Form submission handler
            const contactForm = document.getElementById('contact-form');
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Ambil data form
                const name = document.getElementById('name').value;
                const email = document.getElementById('email').value;
                const subject = document.getElementById('subject').value;
                const message = document.getElementById('message').value;
                
                // Simulasi pengiriman (dalam implementasi nyata, kirim ke server)
                alert(`Terima kasih ${name}! Pesan Anda "${subject}" telah dikirim. Saya akan menghubungi Anda di ${email} segera.`);
                
                // Reset form
                contactForm.reset();
            });
            
            // Scroll effect untuk header
            window.addEventListener('scroll', function() {
                const header = document.querySelector('header');
                if (window.scrollY > 100) {
                    header.style.backgroundColor = 'rgba(5, 5, 16, 0.98)';
                    header.style.boxShadow = '0 5px 30px rgba(0, 0, 0, 0.7)';
                } else {
                    header.style.backgroundColor = 'rgba(5, 5, 16, 0.95)';
                    header.style.boxShadow = '0 5px 30px rgba(0, 0, 0, 0.5)';
                }
                
                // Back to top button visibility
                const backToTop = document.getElementById('back-to-top');
                if (window.scrollY > 500) {
                    backToTop.classList.add('visible');
                } else {
                    backToTop.classList.remove('visible');
                }
            });
            
            // Randomize shooting stars
            setInterval(() => {
                const starfield = document.getElementById('starfield');
                const stars = starfield.querySelectorAll('.star');
                
                stars.forEach(star => {
                    if (Math.random() > 0.7) {
                        star.style.animationDuration = `${Math.random() * 2 + 1}s`;
                    }
                });
            }, 5000);
        }
        
        // Fungsi untuk membuka modal project
        function openProjectModal(project) {
            const modalContent = document.getElementById('modal-content');
            const modal = document.getElementById('project-modal');
            
            // Icon berdasarkan kategori
            let icon = 'fas fa-code';
            if (project.category === 'flutter') icon = 'fab fa-flutter';
            if (project.category === 'design') icon = 'fas fa-paint-brush';
            if (project.category === 'database') icon = 'fas fa-database';
            
            modalContent.innerHTML = `
                <div class="modal-close" id="modal-close">
                    <i class="fas fa-times"></i>
                </div>
                <div style="height: 250px; background: linear-gradient(45deg, var(--secondary-color), var(--accent-color)); position: relative;">
                    <div style="position: absolute; top: 20px; right: 20px; background-color: rgba(0, 0, 0, 0.7); color: var(--primary-color); padding: 8px 15px; border-radius: 20px; font-size: 0.9rem; font-weight: 600; border: 1px solid var(--primary-color);">
                        ${project.tags.join(', ')}
                    </div>
                </div>
                <div style="padding: 40px;">
                    <h2 style="font-size: 2.5rem; margin-bottom: 20px; color: var(--primary-color); display: flex; align-items: center;">
                        <i class="${icon}" style="margin-right: 15px;"></i> ${project.title}
                    </h2>
                    <p style="font-size: 1.2rem; margin-bottom: 30px; color: rgba(240, 240, 255, 0.9);">
                        ${project.description}
                    </p>
                    
                    <div style="margin-bottom: 30px;">
                        <h3 style="color: var(--primary-color); margin-bottom: 15px; font-size: 1.3rem;">Teknologi yang Digunakan</h3>
                        <div style="display: flex; flex-wrap: wrap; gap: 10px;">
                            ${project.technologies.map(tech => `
                                <span style="background-color: rgba(0, 243, 255, 0.1); color: var(--primary-color); padding: 8px 15px; border-radius: 20px; font-size: 0.9rem; border: 1px solid rgba(0, 243, 255, 0.3);">
                                    ${tech}
                                </span>
                            `).join('')}
                        </div>
                    </div>
                    
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 30px; margin-bottom: 30px;">
                        <div>
                            <h3 style="color: var(--primary-color); margin-bottom: 15px; font-size: 1.3rem;">Tahun</h3>
                            <p style="font-size: 1.1rem;">${project.year}</p>
                        </div>
                        <div>
                            <h3 style="color: var(--primary-color); margin-bottom: 15px; font-size: 1.3rem;">Kategori</h3>
                            <p style="font-size: 1.1rem; text-transform: capitalize;">${project.category}</p>
                        </div>
                    </div>
                    
                    <div style="margin-top: 40px;">
                        <h3 style="color: var(--primary-color); margin-bottom: 20px; font-size: 1.5rem;">Detail Proyek</h3>
                        
                        <div style="margin-bottom: 25px;">
                            <h4 style="color: var(--accent-color); margin-bottom: 10px;">Overview</h4>
                            <p>${project.details.overview}</p>
                        </div>
                        
                        <div style="margin-bottom: 25px;">
                            <h4 style="color: var(--accent-color); margin-bottom: 10px;">Fitur Utama</h4>
                            <ul style="padding-left: 20px;">
                                ${project.details.features.map(feature => `<li style="margin-bottom: 8px;">${feature}</li>`).join('')}
                            </ul>
                        </div>
                        
                        <div style="margin-bottom: 25px;">
                            <h4 style="color: var(--accent-color); margin-bottom: 10px;">Tantangan</h4>
                            <p>${project.details.challenges}</p>
                        </div>
                        
                        <div>
                            <h4 style="color: var(--accent-color); margin-bottom: 10px;">Solusi</h4>
                            <p>${project.details.solution}</p>
                        </div>
                    </div>
                </div>
            `;
            
            // Tampilkan modal
            modal.style.display = 'block';
            
            // Re-attach close event
            document.getElementById('modal-close').addEventListener('click', () => {
                modal.style.display = 'none';
            });
        }
        
        // Fungsi untuk animasi on scroll
        function animateOnScroll() {
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };
            
            const observer = new IntersectionObserver(function(entries) {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate');
                    }
                });
            }, observerOptions);
            
            // Observasi elemen untuk animasi
            document.querySelectorAll('.project-card, .skill, .contact-card').forEach(el => {
                observer.observe(el);
            });
        }
        
        // Random quote generator untuk console
        console.log(`%c✨ Selamat datang di Portofolio ${portfolioData.profile.name}! ✨`, 
            'color: #00f3ff; font-size: 18px; font-weight: bold; text-shadow: 0 0 10px #00f3ff;');
        console.log(`%c"Kreativitas adalah kecerdasan yang bersenang-senang." - Albert Einstein`, 
            'color: #7b00ff; font-style: italic;');