import { supabase } from './supabase.js';

// Initialize Icons
lucide.createIcons();

// Export variables to window due to ES Module scope
window.navigate = navigate;
window.toggleAuthMode = toggleAuthMode;
window.handleAuthSubmit = handleAuthSubmit;
window.logout = logout;

// --- SPA Navigation Logic ---
function navigate(viewId) {
    document.querySelectorAll('.view').forEach(view => {
        view.classList.remove('active');
    });
    
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
    });
    
    const targetView = document.getElementById('view-' + viewId);
    if(targetView) {
        targetView.classList.add('active');
    }
    
    const navLink = document.getElementById('nav-' + viewId);
    if(navLink) {
        navLink.classList.add('active');
    }
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// --- Navbar Scroll Effect ---
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// --- 3D Hover Effect for Cards ---
const tiltCards = document.querySelectorAll('.tilt-card');
tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top; 
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -10;
        const rotateY = ((x - centerX) / centerX) * 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    });
});

// --- Counter Animation with Intersection Observer ---
const counters = document.querySelectorAll('.counter');
const speed = 200;

const animateCounters = (counter) => {
    const target = +counter.getAttribute('data-target');
    const count = +counter.innerText;
    const inc = target / speed;

    if (count < target) {
        counter.innerText = Math.ceil(count + inc);
        setTimeout(() => animateCounters(counter), 10);
    } else {
        counter.innerText = target;
    }
};

const observerOptions = { threshold: 0.5 };
const statsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters(entry.target);
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

counters.forEach(counter => {
    statsObserver.observe(counter);
});

// --- Scroll Reveal Animations ---
const revealElements = document.querySelectorAll('.scene-3d, .glass:not(.nav-brand)');
revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
});

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

revealElements.forEach(el => revealObserver.observe(el));

// --- Auth Toggle Logic ---
let isLoginMode = true;

function toggleAuthMode() {
    isLoginMode = !isLoginMode;
    const title = document.getElementById('auth-title');
    const desc = document.getElementById('auth-desc');
    const nameGroup = document.getElementById('name-group');
    const submitBtn = document.getElementById('auth-submit-btn');
    const switchText = document.getElementById('auth-switch-text');
    const toggleLink = switchText.nextElementSibling;
    
    const authWrapper = document.querySelector('.auth-form-wrapper');
    authWrapper.style.opacity = 0;
    
    setTimeout(() => {
        if (isLoginMode) {
            title.innerText = "Welcome Back";
            desc.innerText = "Log in to continue your learning journey.";
            nameGroup.style.display = "none";
            submitBtn.innerText = "Sign In";
            switchText.innerText = "Don't have an account?";
            toggleLink.innerText = "Sign Up";
        } else {
            title.innerText = "Create Account";
            desc.innerText = "Join d7amxEdu and transform your learning.";
            nameGroup.style.display = "block";
            submitBtn.innerText = "Sign Up";
            switchText.innerText = "Already have an account?";
            toggleLink.innerText = "Sign In";
        }
        authWrapper.style.opacity = 1;
    }, 300);
}

// --- WebRewinder Style 3D Parallax Scroll Engine ---
const parallaxTexts = document.querySelectorAll('.parallax-bg-text');
const scrollShape1 = document.querySelector('.shape-1');
const scrollShape2 = document.querySelector('.shape-2');
const heroContent = document.querySelector('.hero-content-3d');

let lastScrollY = window.scrollY;
let ticking = false;

function updateParallax() {
    const scrollY = window.scrollY;
    if (parallaxTexts.length > 0) {
        parallaxTexts[0].style.transform = `translate3d(${scrollY * 0.5}px, ${scrollY * 0.1}px, -100px)`;
        if (parallaxTexts[1]) {
            parallaxTexts[1].style.transform = `translate3d(${-scrollY * 0.4}px, ${-scrollY * 0.05}px, -200px)`;
        }
    }
    if (scrollShape1) {
        scrollShape1.style.transform = `translate3d(0, ${scrollY * 0.7}px, 0) rotate(${scrollY * 0.2}deg)`;
    }
    if (scrollShape2) {
        scrollShape2.style.transform = `translate3d(0, ${-scrollY * 0.5}px, 0) rotate(${-scrollY * 0.15}deg)`;
    }
    if (heroContent && scrollY < window.innerHeight) {
        const opacity = Math.max(0, 1 - (scrollY / 500));
        const scale = Math.max(0.8, 1 - (scrollY / 2000));
        heroContent.style.transform = `translate3d(0, ${scrollY * 0.4}px, 0) scale(${scale})`;
        heroContent.style.opacity = opacity;
    }
    ticking = false;
}

window.addEventListener('scroll', () => {
    lastScrollY = window.scrollY;
    if (!ticking) {
        window.requestAnimationFrame(() => {
            updateParallax();
        });
        ticking = true;
    }
});


// ==========================================
// SUPABASE BACKEND INTEGRATION
// ==========================================

let currentUser = null;

// Initial Session Check & Listener
supabase.auth.onAuthStateChange((event, session) => {
    if (session && session.user) {
        currentUser = session.user;
        console.log("User logged in:", currentUser.email);
        const activeView = document.querySelector('.view.active');
        if (activeView && activeView.id === 'view-auth') {
            navigate('dashboard');
        }
        loadDashboard();
    } else {
        currentUser = null;
        console.log("User logged out");
        const activeView = document.querySelector('.view.active');
        if (activeView && (activeView.id === 'view-dashboard' || activeView.id === 'view-learning')) {
            navigate('auth');
        }
    }
});

async function logout() {
    const { error } = await supabase.auth.signOut();
    if (error) {
        console.error("Logout failed", error);
        alert(error.message);
    } else {
        navigate('home');
    }
}

async function handleAuthSubmit() {
    const errorDiv = document.getElementById('auth-error');
    const email = document.getElementById('auth-email').value;
    const password = document.getElementById('auth-password').value;
    errorDiv.style.display = 'none';

    try {
        if (isLoginMode) {
            const { data, error } = await supabase.auth.signInWithPassword({ email, password });
            if (error) throw error;
            alert('Success');
            navigate('dashboard');
        } else {
            const name = document.getElementById('auth-name').value;
            const { data, error } = await supabase.auth.signUp({ email, password });
            if (error) throw error;
            
            // Try inserting into users table
            if (data.user) {
                await supabase.from('users').insert([{ id: data.user.id, name: name, email: email }]);
            }
            alert('Success');
            navigate('dashboard');
        }
    } catch (err) {
        errorDiv.innerText = err.message || "Authentication failed.";
        errorDiv.style.display = 'block';
        alert(err.message || 'Error executing auth request');
    }
}

async function loadDashboard() {
    if (!currentUser) return;
    
    // Update User Profile UI
    const profileContainers = document.querySelectorAll('.user-profile-sm');
    profileContainers.forEach(container => {
        const nameDiv = container.querySelector('div div:first-child');
        if(nameDiv) nameDiv.innerText = currentUser.email;
    });

    const courseList = document.getElementById('course-list');
    try {
        // Fetch real courses from Supabase
        const { data: courses, error } = await supabase.from('courses').select('*');
        if (error) throw error;
        
        if (!courses || courses.length === 0) {
            courseList.innerHTML = `<p style="color:var(--text-muted)">No data yet</p>`;
        } else {
            courseList.innerHTML = '';
            courses.forEach(course => {
                courseList.innerHTML += `
                    <div class="course-card glass" onclick="navigate('learning')">
                        <div class="course-icon-bg"><i data-lucide="${course.icon || 'code'}"></i></div>
                        <h4>${course.title}</h4>
                        <div class="course-meta">
                            <span>${course.lessons || 0} Lessons</span>
                            <span>${course.progress_percent || 0}%</span>
                        </div>
                        <div class="progress-bar-bg">
                            <div class="progress-bar-fill" style="width: ${course.progress_percent || 0}%"></div>
                        </div>
                    </div>
                `;
            });
        }
        
        // Fetch uploaded files
        const fileList = document.getElementById('file-list');
        const { data: files, error: filesError } = await supabase
            .from('files')
            .select('*')
            .eq('user_id', currentUser.id);
            
        if (filesError) throw filesError;
        
        if (!files || files.length === 0) {
             fileList.innerHTML = `<p style="color:var(--text-muted)">No files uploaded yet</p>`;
        } else {
            fileList.innerHTML = '';
            files.forEach(fileRec => {
                const uploadDate = new Date(fileRec.created_at).toLocaleDateString() || 'Just now';
                const fileType = fileRec.type ? fileRec.type.split('/')[0] : 'File';
                
                fileList.innerHTML += `
                    <div class="course-card glass" onclick="window.open('${fileRec.url}', '_blank')">
                        <div class="course-icon-bg" style="height: 60px;"><i data-lucide="file"></i></div>
                        <h4 style="font-size: 1rem; margin-top: 10px; word-break: break-all;">${fileRec.filename}</h4>
                        <div style="display: flex; justify-content: space-between; font-size: 0.8rem; color: var(--text-muted); margin-top: 5px;">
                            <span style="text-transform: capitalize;">${fileType}</span>
                            <span>${uploadDate}</span>
                        </div>
                    </div>
                `;
            });
        }
        
        lucide.createIcons();
    } catch (err) {
        console.error("Failed to load dashboard data", err);
        courseList.innerHTML = `<p style="color:#ff4757">Error connecting to database.</p>`;
    }
}

// Override drag & drop logic for Supabase Storage
const dropZone = document.getElementById('drop-zone');
if (dropZone) {
    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('dragover');
    });
    dropZone.addEventListener('dragleave', (e) => {
        e.preventDefault();
        dropZone.classList.remove('dragover');
    });

    dropZone.addEventListener('drop', async (e) => {
        e.preventDefault();
        dropZone.classList.remove('dragover');
        
        if (!currentUser) {
            alert("Must be logged in to upload files.");
            return;
        }

        if (e.dataTransfer.files.length) {
            const file = e.dataTransfer.files[0];
            const h3 = dropZone.querySelector('h3');
            const p = dropZone.querySelector('p');
            
            h3.innerText = "Uploading to Cloud...";
            p.innerText = "Running...";
            
            const filePath = `${currentUser.id}/${Date.now()}_${file.name}`;
            
            try {
                // 1. Upload to Supabase Storage
                const { data: uploadData, error: uploadError } = await supabase.storage
                    .from('files')
                    .upload(filePath, file);
                    
                if (uploadError) throw uploadError;
                
                // 2. Get Public URL
                const { data: { publicUrl } } = supabase.storage
                    .from('files')
                    .getPublicUrl(filePath);

                // 3. Save File Reference to Database Record
                const { error: dbError } = await supabase.from('files').insert([{
                    user_id: currentUser.id,
                    filename: file.name,
                    type: file.type || 'Unknown',
                    url: publicUrl
                }]);
                
                if (dbError) throw dbError;

                h3.innerText = "Upload Complete!";
                p.innerText = file.name;
                dropZone.style.borderColor = "#8b5cf6";
                
                alert("Success"); // As requested by prompt
                loadDashboard();
                
                setTimeout(() => {
                    h3.innerText = "Drag & Drop Files Here";
                    p.innerText = "Support for PDF, MP4, and images.";
                    dropZone.style.borderColor = "";
                }, 3000);
            } catch (error) {
                h3.innerText = "Upload Failed";
                p.innerText = error.message;
                dropZone.style.borderColor = "#ff4757";
                alert(error.message);
                
                setTimeout(() => {
                    h3.innerText = "Drag & Drop Files Here";
                    p.innerText = "Support for PDF, MP4, and images.";
                    dropZone.style.borderColor = "";
                }, 3000);
            }
        }
    });
}
