// Default Portfolio Data
const defaultProfile = {
    name: "Steven Josh F. Deles",
    title: "Technical & Programmer",
    bio: "I am a fresh graduate who is eager and ready to prove my skills, take on new technical challenges, and build reliable software solutions in a professional environment.",
    avatar: "avatar.jpg",
    email: "stevenjosh67@gmail.com",
    github: "https://github.com",
    linkedin: "",
    twitter: "",
    resume: "#"
};

const defaultAchievements = [
    {
        id: "ach-ceap-champion",
        title: "Champion - 11th CEAP Mindanao Games (Basketball Boys)",
        description: "Won Champion (Gold Medal) competing in the Basketball Boys category at the 11th Catholic Educational Association of the Philippines (CEAP) Mindanao Games.",
        date: "2025",
        category: "Sports"
    },
    {
        id: "ach-dacs-medalist",
        title: "Silver & Bronze Medalist - DACS College Sportsfest (Season 62)",
        description: "Won Silver and Bronze medals in athletic events at the Davao Association of Catholic Schools (DACS) College Sportsfest Season 62.",
        date: "2025",
        category: "Sports"
    },
    {
        id: "ach-prisaa-regional",
        title: "Regional Competitor - SM PRISAA Regional Games '26",
        description: "Competed at the regional level in the Southern Mindanao Private Schools Athletic Association (SM PRISAA) Regional Games.",
        date: "2026",
        category: "Sports"
    },
    {
        id: "ach-ceap-runnerup",
        title: "2nd Runner-up - CEAP Mindanao Games 2023",
        description: "Earned 2nd Runner-up status competing in the Catholic Educational Association of the Philippines (CEAP) Mindanao Games.",
        date: "2023",
        category: "Sports"
    },
    {
        id: "ach-dacs-champion",
        title: "Champion - DACS College Sportsfest (Season 61)",
        description: "Won Champion (Gold Medal) competing in the Davao Association of Catholic Schools (DACS) College Sportsfest Season 61.",
        date: "2025",
        category: "Sports"
    },
    {
        id: "ach-hcdc-inspire",
        title: "L.INSPIRE Awardee - Holy Cross of Davao College",
        description: "Honored with the L.INSPIRE award by the Holy Cross of Davao College (HCDC) in recognition of excellence and leadership.",
        date: "2026",
        category: "Leadership"
    }
];

const defaultCertifications = [
    {
        id: "cert-4",
        name: "Advanced SQL",
        issuer: "Great Learning Academy",
        date: "September 2024",
        credentialId: "",
        credentialUrl: "",
        certImage: "certs/cert-advanced-sql.png"
    },
    {
        id: "cert-5",
        name: "Learn PHP and MySQL for Web Application and Web Development",
        issuer: "Udemy",
        date: "September 24, 2024",
        credentialId: "UC-45a344df-454c-45f1-b8f3-d772f27fd10a",
        credentialUrl: "https://ude.my/UC-45a344df-454c-45f1-b8f3-d772f27fd10a",
        certImage: "certs/cert-php-mysql.png"
    },
    {
        id: "cert-6",
        name: "PostgreSQL : Become an SQL developer",
        issuer: "Simplilearn SkillUp",
        date: "September 23, 2024",
        credentialId: "7396829",
        credentialUrl: "",
        certImage: "certs/cert-postgresql.png"
    },
    {
        id: "cert-7",
        name: "Introduction to SQL",
        issuer: "Simplilearn SkillUp",
        date: "September 19, 2024",
        credentialId: "7387992",
        credentialUrl: "",
        certImage: "certs/cert-intro-sql.png"
    },
    {
        id: "cert-8",
        name: "Introduction to Database and SQL",
        issuer: "Great Learning Academy",
        date: "August 2024",
        credentialId: "SQUJMVHN",
        credentialUrl: "https://www.mygreatlearning.com/certificate/SQUJMVHN",
        certImage: "certs/cert-intro-db-sql.png"
    },
    {
        id: "cert-9",
        name: "On-the-Job Training (486 Hours)",
        issuer: "Holy Cross of Davao College (ICT Office)",
        date: "May 2026",
        credentialId: "",
        credentialUrl: "",
        certImage: "certs/cert-ojt.jpg"
    }
];

// App State
let state = {
    profile: {},
    achievements: [],
    certifications: []
};

// Initialize application data
function initApp() {
    // Check local storage or fallback to defaults
    if (!localStorage.getItem('portfolio_profile')) {
        localStorage.setItem('portfolio_profile', JSON.stringify(defaultProfile));
    } else {
        // Automatically migrate if name/title/bio was the previous placeholder
        const profile = JSON.parse(localStorage.getItem('portfolio_profile'));
        let updated = false;
        if (profile.name === "Alex Rivera") {
            profile.name = defaultProfile.name;
            updated = true;
        }
        if (profile.title === "Full Stack Software Engineer & Cloud Architect" || profile.title === "Technical & Progammer") {
            profile.title = defaultProfile.title;
            updated = true;
        }
        if (profile.bio && (profile.bio.includes("I build high-performance") || profile.bio.includes("Brief professional bio"))) {
            profile.bio = defaultProfile.bio;
            updated = true;
        }
        if (profile.linkedin === "https://linkedin.com") {
            profile.linkedin = "";
            updated = true;
        }
        if (profile.twitter === "https://twitter.com") {
            profile.twitter = "";
            updated = true;
        }
        if (profile.email === "alex.rivera@example.com") {
            profile.email = defaultProfile.email;
            updated = true;
        }
        if (profile.avatar && (profile.avatar.includes("unsplash.com") || profile.avatar === "" || profile.avatar === "avatar.png")) {
            profile.avatar = defaultProfile.avatar;
            updated = true;
        }
        if (updated) {
            localStorage.setItem('portfolio_profile', JSON.stringify(profile));
        }
    }
    if (!localStorage.getItem('portfolio_achievements')) {
        localStorage.setItem('portfolio_achievements', JSON.stringify(defaultAchievements));
    } else {
        // Automatically add the new default achievements if missing & clean placeholders
        let achs = JSON.parse(localStorage.getItem('portfolio_achievements'));
        let updated = false;

        // Clean up legacy template placeholders
        const placeholders = ["ach-1", "ach-2", "ach-3"];
        const originalLength = achs.length;
        achs = achs.filter(a => !placeholders.includes(a.id));
        if (achs.length !== originalLength) {
            updated = true;
        }

        const newAchs = [
            {
                id: "ach-ceap-champion",
                title: "Champion - 11th CEAP Mindanao Games (Basketball Boys)",
                description: "Won Champion (Gold Medal) competing in the Basketball Boys category at the 11th Catholic Educational Association of the Philippines (CEAP) Mindanao Games.",
                date: "2025",
                category: "Sports"
            },
            {
                id: "ach-dacs-medalist",
                title: "Silver & Bronze Medalist - DACS College Sportsfest (Season 62)",
                description: "Won Silver and Bronze medals in athletic events at the Davao Association of Catholic Schools (DACS) College Sportsfest Season 62.",
                date: "2025",
                category: "Sports"
            },
            {
                id: "ach-prisaa-regional",
                title: "Regional Competitor - SM PRISAA Regional Games '26",
                description: "Competed at the regional level in the Southern Mindanao Private Schools Athletic Association (SM PRISAA) Regional Games.",
                date: "2026",
                category: "Sports"
            },
            {
                id: "ach-ceap-runnerup",
                title: "2nd Runner-up - CEAP Mindanao Games 2023",
                description: "Earned 2nd Runner-up status competing in the Catholic Educational Association of the Philippines (CEAP) Mindanao Games.",
                date: "2023",
                category: "Sports"
            },
            {
                id: "ach-dacs-champion",
                title: "Champion - DACS College Sportsfest (Season 61)",
                description: "Won Champion (Gold Medal) competing in the Davao Association of Catholic Schools (DACS) College Sportsfest Season 61.",
                date: "2025",
                category: "Sports"
            },
            {
                id: "ach-hcdc-inspire",
                title: "L.INSPIRE Awardee - Holy Cross of Davao College",
                description: "Honored with the L.INSPIRE award by the Holy Cross of Davao College (HCDC) in recognition of excellence and leadership.",
                date: "2026",
                category: "Leadership"
            }
        ];

        newAchs.forEach(newAch => {
            const exists = achs.some(a => a.id === newAch.id || (a.title === newAch.title && a.date === newAch.date));
            if (!exists) {
                achs.push(newAch);
                updated = true;
            }
        });

        if (updated) {
            localStorage.setItem('portfolio_achievements', JSON.stringify(achs));
        }
    }
    if (!localStorage.getItem('portfolio_certifications')) {
        localStorage.setItem('portfolio_certifications', JSON.stringify(defaultCertifications));
    } else {
        // Automatically add the new default certifications if missing
        let certs = JSON.parse(localStorage.getItem('portfolio_certifications'));
        let updated = false;

        // Clean up placeholder certifications that aren't the user's (AWS, GCP, CKA)
        const placeholders = ["cert-1", "cert-2", "cert-3"];
        const originalLength = certs.length;
        certs = certs.filter(c => !placeholders.includes(c.id));
        if (certs.length !== originalLength) {
            updated = true;
        }
        
        const newCerts = [
            {
                id: "cert-4",
                name: "Advanced SQL",
                issuer: "Great Learning Academy",
                date: "September 2024",
                credentialId: "",
                credentialUrl: "",
                certImage: "certs/cert-advanced-sql.png"
            },
            {
                id: "cert-5",
                name: "Learn PHP and MySQL for Web Application and Web Development",
                issuer: "Udemy",
                date: "September 24, 2024",
                credentialId: "UC-45a344df-454c-45f1-b8f3-d772f27fd10a",
                credentialUrl: "https://ude.my/UC-45a344df-454c-45f1-b8f3-d772f27fd10a",
                certImage: "certs/cert-php-mysql.png"
            },
            {
                id: "cert-6",
                name: "PostgreSQL : Become an SQL developer",
                issuer: "Simplilearn SkillUp",
                date: "September 23, 2024",
                credentialId: "7396829",
                credentialUrl: "",
                certImage: "certs/cert-postgresql.png"
            },
            {
                id: "cert-7",
                name: "Introduction to SQL",
                issuer: "Simplilearn SkillUp",
                date: "September 19, 2024",
                credentialId: "7387992",
                credentialUrl: "",
                certImage: "certs/cert-intro-sql.png"
            },
            {
                id: "cert-8",
                name: "Introduction to Database and SQL",
                issuer: "Great Learning Academy",
                date: "August 2024",
                credentialId: "SQUJMVHN",
                credentialUrl: "https://www.mygreatlearning.com/certificate/SQUJMVHN",
                certImage: "certs/cert-intro-db-sql.png"
            },
            {
                id: "cert-9",
                name: "On-the-Job Training (486 Hours)",
                issuer: "Holy Cross of Davao College (ICT Office)",
                date: "May 2026",
                credentialId: "",
                credentialUrl: "",
                certImage: "certs/cert-ojt.jpg"
            }
        ];

        newCerts.forEach(newCert => {
            const exists = certs.some(c => c.name === newCert.name && c.issuer === newCert.issuer);
            if (!exists) {
                certs.push(newCert);
                updated = true;
            }
        });

        // Migration: ensure certImage is present for all certifications loaded from storage
        certs.forEach(c => {
            const defaultCert = defaultCertifications.find(dc => dc.name === c.name && dc.issuer === c.issuer);
            if (defaultCert && !c.certImage) {
                c.certImage = defaultCert.certImage;
                updated = true;
            }
        });

        if (updated) {
            localStorage.setItem('portfolio_certifications', JSON.stringify(certs));
        }
    }

    // Load into state
    state.profile = JSON.parse(localStorage.getItem('portfolio_profile'));
    state.achievements = JSON.parse(localStorage.getItem('portfolio_achievements'));
    state.certifications = JSON.parse(localStorage.getItem('portfolio_certifications'));

    renderAll();
    setupEventListeners();
    populateProfileForm();
    checkUrlRouting();
}

// Save state to local storage
function saveState() {
    localStorage.setItem('portfolio_profile', JSON.stringify(state.profile));
    localStorage.setItem('portfolio_achievements', JSON.stringify(state.achievements));
    localStorage.setItem('portfolio_certifications', JSON.stringify(state.certifications));
}

// Render dynamic elements
function renderAll() {
    renderProfile();
    renderAchievements();
    renderCertifications();
    renderManageLists();
}

function renderProfile() {
    // Update text content
    document.querySelectorAll('.profile-name').forEach(el => el.textContent = state.profile.name);
    document.querySelectorAll('.profile-title').forEach(el => el.textContent = state.profile.title);

    const bioEl = document.getElementById('hero-bio');
    if (bioEl) bioEl.textContent = state.profile.bio;

    const emailLink = document.getElementById('email-link');
    if (emailLink) {
        emailLink.href = `mailto:${state.profile.email}`;
    }

    const githubLink = document.getElementById('github-link');
    if (githubLink) githubLink.href = state.profile.github;

    const linkedinLink = document.getElementById('linkedin-link');
    if (linkedinLink) {
        if (state.profile.linkedin && state.profile.linkedin.trim() !== "" && state.profile.linkedin.trim() !== "#") {
            linkedinLink.href = state.profile.linkedin;
            linkedinLink.style.display = "inline-flex";
        } else {
            linkedinLink.style.display = "none";
        }
    }

    const twitterLink = document.getElementById('twitter-link');
    if (twitterLink) {
        if (state.profile.twitter && state.profile.twitter.trim() !== "" && state.profile.twitter.trim() !== "#") {
            twitterLink.href = state.profile.twitter;
            twitterLink.style.display = "inline-flex";
        } else {
            twitterLink.style.display = "none";
        }
    }

    const resumeBtn = document.getElementById('resume-btn');
    if (resumeBtn) {
        resumeBtn.href = state.profile.resume || '#';
        if (state.profile.resume && state.profile.resume !== '#') {
            resumeBtn.style.display = 'inline-flex';
        } else {
            resumeBtn.style.display = 'none';
        }
    }

    const avatarImg = document.getElementById('avatar-img');
    if (avatarImg) {
        avatarImg.src = state.profile.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400&h=400';
    }
}

function renderAchievements() {
    const grid = document.getElementById('achievements-grid');
    if (!grid) return;

    if (state.achievements.length === 0) {
        grid.innerHTML = `
            <div class="glass" style="grid-column: 1/-1; padding: 40px; text-align: center; color: var(--text-secondary);">
                <p>No achievements added yet. Click "Manage Portfolio" above to add some!</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = state.achievements.map(ach => `
        <div class="achievement-card glass">
            <div class="achievement-header">
                <span class="achievement-badge">${escapeHTML(ach.category)}</span>
                <span class="achievement-date">${escapeHTML(ach.date)}</span>
            </div>
            <h3 class="achievement-title">${escapeHTML(ach.title)}</h3>
            <p class="achievement-desc">${escapeHTML(ach.description)}</p>
        </div>
    `).join('');
}

function renderCertifications() {
    const grid = document.getElementById('certifications-grid');
    if (!grid) return;

    if (state.certifications.length === 0) {
        grid.innerHTML = `
            <div class="glass" style="grid-column: 1/-1; padding: 40px; text-align: center; color: var(--text-secondary);">
                <p>No certifications added yet. Click "Manage Portfolio" above to add some!</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = state.certifications.map(cert => `
        <div class="certification-card glass" onclick="openCertViewer('${cert.id}')">
            <div class="cert-icon-wrapper">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
            </div>
            <div class="cert-meta">
                <h3 class="cert-title">${escapeHTML(cert.name)}</h3>
                <span class="cert-issuer">${escapeHTML(cert.issuer)}</span>
            </div>
            <div class="cert-details">
                <span class="cert-date">Issued ${escapeHTML(cert.date)}</span>
                ${cert.credentialUrl ? `
                    <a href="${escapeHTML(cert.credentialUrl)}" target="_blank" class="cert-link" onclick="event.stopPropagation()">
                        Verify 
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                    </a>
                ` : ''}
            </div>
        </div>
    `).join('');
}

function renderManageLists() {
    // Render list for achievements editor
    const achList = document.getElementById('manage-achievements-list');
    if (achList) {
        achList.innerHTML = state.achievements.map(ach => `
            <div class="manage-item">
                <div class="manage-item-info">
                    <span class="manage-item-title">${escapeHTML(ach.title)}</span>
                    <span class="manage-item-sub">${escapeHTML(ach.category)} • ${escapeHTML(ach.date)}</span>
                </div>
                <button class="btn-delete" onclick="deleteAchievement('${ach.id}')" aria-label="Delete achievement">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                </button>
            </div>
        `).join('');
    }

    // Render list for certifications editor
    const certList = document.getElementById('manage-certifications-list');
    if (certList) {
        certList.innerHTML = state.certifications.map(cert => `
            <div class="manage-item">
                <div class="manage-item-info">
                    <span class="manage-item-title">${escapeHTML(cert.name)}</span>
                    <span class="manage-item-sub">${escapeHTML(cert.issuer)} • ${escapeHTML(cert.date)}</span>
                </div>
                <button class="btn-delete" onclick="deleteCertification('${cert.id}')" aria-label="Delete certification">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                </button>
            </div>
        `).join('');
    }
}

// Populate Edit Profile Form
function populateProfileForm() {
    document.getElementById('edit-name').value = state.profile.name || '';
    document.getElementById('edit-title').value = state.profile.title || '';
    document.getElementById('edit-bio').value = state.profile.bio || '';
    document.getElementById('edit-avatar').value = state.profile.avatar || '';
    document.getElementById('edit-email').value = state.profile.email || '';
    document.getElementById('edit-github').value = state.profile.github || '';
    document.getElementById('edit-linkedin').value = state.profile.linkedin || '';
    document.getElementById('edit-twitter').value = state.profile.twitter || '';
    document.getElementById('edit-resume').value = state.profile.resume || '';
}

// Action Handlers
function setupEventListeners() {
    // Modal Toggle
    const modal = document.getElementById('manage-modal');
    const openBtn = document.getElementById('open-manage-btn');
    const closeBtn = document.getElementById('close-manage-btn');

    if (openBtn && modal) {
        openBtn.addEventListener('click', () => {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    if (closeBtn && modal) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
            
            // Clean up routing path when closed
            if (window.location.pathname === "/manageprofile") {
                window.history.pushState({}, "", "/");
            } else if (window.location.hash === "#manageprofile") {
                window.location.hash = "";
            }
        });
    }

    // Close on outside click
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
                
                // Clean up routing path when closed
                if (window.location.pathname === "/manageprofile") {
                    window.history.pushState({}, "", "/");
                } else if (window.location.hash === "#manageprofile") {
                    window.location.hash = "";
                }
            }
        });
    }

    // URL Routing change listeners
    window.addEventListener('popstate', checkUrlRouting);
    window.addEventListener('hashchange', checkUrlRouting);

    // Modal Tabs Switching
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');

            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            const activeContent = document.getElementById(tabId);
            if (activeContent) activeContent.classList.add('active');
        });
    });

    // Profile Form Submit
    const profileForm = document.getElementById('profile-form');
    if (profileForm) {
        profileForm.addEventListener('submit', (e) => {
            e.preventDefault();
            state.profile.name = document.getElementById('edit-name').value;
            state.profile.title = document.getElementById('edit-title').value;
            state.profile.bio = document.getElementById('edit-bio').value;
            state.profile.avatar = document.getElementById('edit-avatar').value;
            state.profile.email = document.getElementById('edit-email').value;
            state.profile.github = document.getElementById('edit-github').value;
            state.profile.linkedin = document.getElementById('edit-linkedin').value;
            state.profile.twitter = document.getElementById('edit-twitter').value;
            state.profile.resume = document.getElementById('edit-resume').value;

            saveState();
            renderProfile();
            showStatusMessage('Profile updated successfully!');
        });
    }

    // Achievement Add Form Submit
    const achForm = document.getElementById('achievement-form');
    if (achForm) {
        achForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const newAch = {
                id: 'ach-' + Date.now(),
                title: document.getElementById('ach-title-input').value,
                category: document.getElementById('ach-cat-input').value,
                date: document.getElementById('ach-date-input').value,
                description: document.getElementById('ach-desc-input').value
            };

            state.achievements.unshift(newAch);
            saveState();
            renderAchievements();
            renderManageLists();
            achForm.reset();
            showStatusMessage('Achievement added!');
        });
    }

    // Certification Add Form Submit
    const certForm = document.getElementById('certification-form');
    if (certForm) {
        certForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const newCert = {
                id: 'cert-' + Date.now(),
                name: document.getElementById('cert-name-input').value,
                issuer: document.getElementById('cert-issuer-input').value,
                date: document.getElementById('cert-date-input').value,
                credentialUrl: document.getElementById('cert-url-input').value,
                credentialId: document.getElementById('cert-id-input').value,
                certImage: document.getElementById('cert-image-input').value
            };

            state.certifications.unshift(newCert);
            saveState();
            renderCertifications();
            renderManageLists();
            certForm.reset();
            showStatusMessage('Certification added!');
        });
    }

    // Data Export
    const exportBtn = document.getElementById('export-backup-btn');
    if (exportBtn) {
        exportBtn.addEventListener('click', () => {
            const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state, null, 2));
            const downloadAnchor = document.createElement('a');
            downloadAnchor.setAttribute("href", dataStr);
            downloadAnchor.setAttribute("download", `${state.profile.name.toLowerCase().replace(/\s+/g, '_')}_portfolio_backup.json`);
            document.body.appendChild(downloadAnchor);
            downloadAnchor.click();
            downloadAnchor.remove();
        });
    }

    // Data Import
    const importInput = document.getElementById('import-file-input');
    if (importInput) {
        importInput.addEventListener('change', (e) => {
            const fileReader = new FileReader();
            if (e.target.files.length === 0) return;

            fileReader.onload = function (event) {
                try {
                    const parsedData = JSON.parse(event.target.result);

                    if (parsedData.profile && parsedData.achievements && parsedData.certifications) {
                        state = parsedData;
                        saveState();
                        renderAll();
                        populateProfileForm();
                        showStatusMessage('Portfolio imported successfully!');
                    } else {
                        alert('Invalid backup file structure. Ensure it has profile, achievements, and certifications.');
                    }
                } catch (error) {
                    alert('Error parsing JSON backup file.');
                }
            };
            fileReader.readAsText(e.target.files[0]);
        });
    }

    // Lightbox modal closing listeners
    const lightbox = document.getElementById('cert-viewer-modal');
    const closeLightboxBtn = document.getElementById('close-lightbox-btn');
    if (closeLightboxBtn && lightbox) {
        closeLightboxBtn.addEventListener('click', () => {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
}

// Global scope delete operations
window.deleteAchievement = function (id) {
    if (confirm('Are you sure you want to delete this achievement?')) {
        state.achievements = state.achievements.filter(ach => ach.id !== id);
        saveState();
        renderAchievements();
        renderManageLists();
        showStatusMessage('Achievement deleted');
    }
};

window.deleteCertification = function (id) {
    if (confirm('Are you sure you want to delete this certification?')) {
        state.certifications = state.certifications.filter(cert => cert.id !== id);
        saveState();
        renderCertifications();
        renderManageLists();
        showStatusMessage('Certification deleted');
    }
};

// Global scope open cert viewer function
window.openCertViewer = function (id) {
    const cert = state.certifications.find(c => c.id === id);
    if (!cert || !cert.certImage) return;

    const lightbox = document.getElementById('cert-viewer-modal');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxSubtitle = document.getElementById('lightbox-subtitle');

    if (lightbox && lightboxImg && lightboxTitle && lightboxSubtitle) {
        lightboxImg.src = cert.certImage;
        lightboxTitle.textContent = cert.name;
        lightboxSubtitle.textContent = cert.issuer + (cert.date ? ` • ${cert.date}` : "");
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
};

// Help status banners inside management modal
function showStatusMessage(text) {
    const banner = document.createElement('div');
    banner.style.position = 'fixed';
    banner.style.bottom = '20px';
    banner.style.right = '20px';
    banner.style.background = 'var(--grad-primary)';
    banner.style.color = 'white';
    banner.style.padding = '12px 24px';
    banner.style.borderRadius = '8px';
    banner.style.boxShadow = '0 10px 25px rgba(0,0,0,0.3)';
    banner.style.zIndex = '9999';
    banner.style.fontFamily = 'var(--font-heading)';
    banner.style.fontWeight = '600';
    banner.style.fontSize = '0.95rem';
    banner.style.animation = 'slideIn 0.3s ease, fadeOut 0.3s ease 2.7s forwards';
    banner.textContent = text;

    // Inject style keyframes for dynamic alert banners if not present
    if (!document.getElementById('alert-banner-keyframes')) {
        const style = document.createElement('style');
        style.id = 'alert-banner-keyframes';
        style.innerHTML = `
            @keyframes slideIn {
                from { transform: translateY(100px); opacity: 0; }
                to { transform: translateY(0); opacity: 1; }
            }
            @keyframes fadeOut {
                to { opacity: 0; transform: translateY(-10px); }
            }
        `;
        document.head.appendChild(style);
    }

    document.body.appendChild(banner);
    setTimeout(() => banner.remove(), 3000);
}

// HTML Escaping for security
function escapeHTML(str) {
    if (!str) return '';
    return str.replace(/[&<>'"]/g,
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag] || tag)
    );
}

// Check URL routing to open/close the dashboard modal
function checkUrlRouting() {
    const modal = document.getElementById('manage-modal');
    if (modal) {
        if (window.location.pathname === "/manageprofile" || window.location.hash === "#manageprofile") {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        } else {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
}

// Kickstart Application
window.addEventListener('DOMContentLoaded', initApp);
