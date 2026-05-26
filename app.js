/**
 * @fileoverview Frontend Logic & Security Core for SFI RIT Portal
 * @author Senior Web Developer Persona
 */

document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================================================
       0. ACTIVE NAV LINK HIGHLIGHTING
       ========================================================================== */
    const setActiveNavLink = () => {
        const navLinks = document.querySelectorAll('.nav-link');
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === currentPage || (currentPage === '' && href === 'index.html')) {
                link.classList.add('active');
            }
        });
    };
    
    // Set active link on page load
    setActiveNavLink();
    
    /* ==========================================================================
       1. INTERSECTION OBSERVER (High-Performance Scroll Animations)
       ========================================================================== */
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-fade');
    
    // Configure observer options
    const revealOptions = {
        threshold: 0.15, // Trigger when 15% of the element is visible
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            
            // Add visibility class to trigger CSS transition
            entry.target.classList.add('is-visible');
            
            // Unobserve after revealing to save resources
            observer.unobserve(entry.target);
        });
    }, revealOptions);

    revealElements.forEach(el => revealOnScroll.observe(el));

    /* ==========================================================================
       2. MOCK TEST SECURE ENGINE (Anti-Cheat & Page Closure Feature)
       ========================================================================== */
    const initBtn = document.getElementById('init-test-btn');
    const secureEnv = document.getElementById('secure-test-environment');
    const submitBtn = document.getElementById('submit-test-btn');
    
    let isTestActive = false;

    // Initialize the test
    initBtn.addEventListener('click', async () => {
        const userConsent = confirm("SECURITY WARNING: You are entering a strictly monitored testing environment. Tab switching, minimizing, or losing focus will result in immediate termination. Proceed?");
        
        if (userConsent) {
            isTestActive = true;
            
            // Attempt to force Fullscreen Mode for deep immersion/lockdown
            try {
                if (document.documentElement.requestFullscreen) {
                    await document.documentElement.requestFullscreen();
                }
            } catch (err) {
                console.warn(`Fullscreen API restricted by browser: ${err.message}`);
            }

            // Hide body overflow to prevent background scrolling, show portal
            document.body.style.overflow = 'hidden';
            secureEnv.classList.remove('hidden');
        }
    });

    // Submitting the test normally
    submitBtn.addEventListener('click', () => {
        isTestActive = false;
        alert('Assessment submitted successfully. Lal Salaam!');
        gracefulExit();
    });

    /**
     * Strict Focus Monitor (Page Closure Feature)
     * Detects visibility change (Tab switch) and window blur (Alt+Tab, clicking outside)
     */
    
    // 1. Page Visibility API
    document.addEventListener("visibilitychange", () => {
        if (document.visibilityState !== "visible" && isTestActive) {
            executeTerminationProtocol("Tab change or loss of browser visibility detected.");
        }
    });

    // 2. Window Blur API
    window.addEventListener("blur", () => {
        if (isTestActive) {
            executeTerminationProtocol("Window lost focus. Clicking outside the test environment is prohibited.");
        }
    });

    /**
     * Executes the forceful closure of the test.
     * @param {string} reason - The specific violation that triggered termination.
     */
    function executeTerminationProtocol(reason) {
        isTestActive = false; // Prevent infinite loops
        gracefulExit();
        
        // Overwrite the DOM completely to simulate Page Closure
        document.body.innerHTML = `
            <div style="height: 100vh; width: 100vw; display: flex; flex-direction: column; justify-content: center; align-items: center; background: #030305; color: #e60000; font-family: 'Syncopate', sans-serif; text-align: center; padding: 2rem;">
                <h1 style="font-size: clamp(2rem, 5vw, 4rem); margin-bottom: 1rem;">SECURITY VIOLATION</h1>
                <p style="font-family: 'Inter', sans-serif; font-size: 1.2rem; color: #fff; max-width: 600px; margin-bottom: 2rem;">
                    ${reason}<br><br>The Anti-Cheat Engine has triggered a forced Page Closure and terminated your session.
                </p>
                <button onclick="location.reload()" style="padding: 1rem 2rem; background: #e60000; color: white; border: none; cursor: pointer; font-family: 'Syncopate', sans-serif; border-radius: 4px;">Return to Portal</button>
            </div>
        `;
    }

    /**
     * Cleans up the UI and exits fullscreen.
     */
    function gracefulExit() {
        secureEnv.classList.add('hidden');
        document.body.style.overflow = 'auto'; // Restore scroll
        
        if (document.fullscreenElement) {
            document.exitFullscreen().catch(err => console.warn(err));
        }
    }
});