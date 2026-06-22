document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. STICKY HEADER & SCROLLSPY
       ========================================================================== */
    const header = document.querySelector('.site-header');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky header on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        highlightNavOnScroll();
    });

    // Highlight navigation links on scroll (Scrollspy)
    function highlightNavOnScroll() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120; // offset for sticky header
            const sectionId = current.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelector('.nav-menu a[href*=' + sectionId + ']')?.classList.add('active');
            } else {
                document.querySelector('.nav-menu a[href*=' + sectionId + ']')?.classList.remove('active');
            }
        });
    }

    /* ==========================================================================
       2. MOBILE NAVIGATION MENU
       ========================================================================== */
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const primaryNav = document.querySelector('.nav-menu');

    if (mobileMenuToggle && primaryNav) {
        mobileMenuToggle.addEventListener('click', () => {
            const isOpen = primaryNav.classList.contains('open');
            primaryNav.classList.toggle('open');
            mobileMenuToggle.classList.toggle('open');
            mobileMenuToggle.setAttribute('aria-expanded', !isOpen);
        });

        // Close menu when clicking a nav link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                primaryNav.classList.remove('open');
                mobileMenuToggle.classList.remove('open');
                mobileMenuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    /* ==========================================================================
       3. TAB MENU (Vorstand, Instrumente, Chronik)
       ========================================================================== */
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const targetTabId = btn.getAttribute('aria-controls');
            
            // Remove active classes
            tabButtons.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            tabPanels.forEach(p => p.classList.remove('active'));
            
            // Add active classes to current tab
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            const targetPanel = document.getElementById(targetTabId);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });

    /* ==========================================================================
       4. FILTERABLE GALLERY
       ========================================================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const filterValue = btn.getAttribute('data-filter');
            
            // Update active button styling
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Filter gallery items
            galleryItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    // Animation delay for entering effect
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300); // matches CSS transitions
                }
            });
        });
    });

    /* ==========================================================================
       5. INSTAGRAM SIMULATOR & POST DETAIL MODAL
       ========================================================================== */
    // Post Data (simulated database)
    const postData = {
        "1": {
            img: "assets/concert.png",
            username: "zitadellengarde_vechta",
            location: "Vechta, Germany",
            likes: 142,
            liked: false,
            caption: "Was für ein sensationeller Auftritt gestern! 🎉 Die Zitadellengarde hat das Festzelt gerockt. Vielen Dank an alle Fans für die tolle Unterstützung! 🎺🥁 #schützenfest #vechta #musikverein #blasmusik #zitadellengarde #ladypower",
            comments: [
                { user: "marie_music", text: "Super Auftritt! Freue mich schon auf das nächste Jahr! 🎺✨" },
                { user: "bsv_vechta_fan", text: "Ihr wart der Hammer am Schützenfest-Montag! 🥁🔥" },
                { user: "lena_l", text: "Klasse Bild! Ladypower pur an der Querflöte! 👭❤️" }
            ]
        },
        "2": {
            img: "assets/learning.png",
            username: "zitadellengarde_vechta",
            location: "Musikraum Vechta",
            likes: 98,
            liked: false,
            caption: "Nachwuchsförderung wird bei uns großgeschrieben! Gestern hatten wir wieder eine tolle Probestunde mit unseren Mädels an der Querflöte. Du möchtest auch ein Instrument lernen? Melde dich bei uns! 🎶✨ #musiclessons #flute #vechta #nachwuchs #instrumentlernen",
            comments: [
                { user: "musikerin_vechta", text: "Eure Nachwuchsarbeit ist einfach spitze! 👍" },
                { user: "hallo_welt", text: "So wichtig für die Jugend vor Ort!" }
            ]
        },
        "3": {
            img: "assets/hero.png",
            username: "zitadellengarde_vechta",
            location: "Zitadelle Vechta",
            likes: 185,
            liked: false,
            caption: "Gruppenfoto vor historischer Kulisse! 🏰 Stolz präsentieren wir unsere Uniformen und Instrumente an der Zitadelle Vechta. Hier schlägt das Herz unseres Vereins! ❤️🎺 #zitelle #vechta #heimatliebe #vereinsleben #garde #marschmusik",
            comments: [
                { user: "clara_k", text: "Sehr schönes Foto! Die Uniformen stehen euch super." },
                { user: "simon_s_fan", text: "Tolles Team!" }
            ]
        }
    };

    const igImageContainers = document.querySelectorAll('.ig-image-container');
    const igModal = document.getElementById('instagram-post-modal');
    const modalImg = document.getElementById('modal-post-img');
    const modalUsername = document.getElementById('modal-username');
    const modalLocation = document.getElementById('modal-location');
    const modalCaptionText = document.getElementById('modal-caption-text');
    const modalLikesCount = document.getElementById('modal-likes-count');
    const modalCommentsList = document.querySelector('.ig-modal-comments-list');
    const modalCloseBtn = document.querySelector('.ig-modal-close');
    const modalBackdrop = document.querySelector('.ig-modal-backdrop');
    const commentInput = document.getElementById('modal-new-comment-input');
    const postCommentBtn = document.getElementById('modal-post-comment-btn');
    const modalLikeBtn = document.getElementById('modal-like-btn');
    let currentPostId = null;

    // Enable/Disable comment submit button based on text input
    if (commentInput) {
        commentInput.addEventListener('input', () => {
            postCommentBtn.disabled = commentInput.value.trim() === '';
        });
    }

    // Like buttons logic in the feed card
    const feedLikeButtons = document.querySelectorAll('.ig-card .like-btn');
    feedLikeButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const card = btn.closest('.ig-card');
            const postId = card.getAttribute('data-post-id');
            toggleLike(postId, btn);
        });
    });

    // Helper to toggle like status
    function toggleLike(postId, buttonElement) {
        const post = postData[postId];
        if (!post) return;

        post.liked = !post.liked;
        if (post.liked) {
            post.likes++;
            buttonElement.classList.add('liked');
            buttonElement.innerHTML = '<i class="fa-solid fa-heart"></i>';
        } else {
            post.likes--;
            buttonElement.classList.remove('liked');
            buttonElement.innerHTML = '<i class="fa-regular fa-heart"></i>';
        }

        // Update likes display in the main card feed
        const card = document.querySelector(`.ig-card[data-post-id="${postId}"]`);
        if (card) {
            const likesText = card.querySelector('.ig-likes-count');
            if (likesText) likesText.textContent = `${post.likes} Personen gefällt das`;
            const overlayLikes = card.querySelector('.ig-overlay span:first-child');
            if (overlayLikes) overlayLikes.innerHTML = `<i class="fa-solid fa-heart"></i> ${post.likes}`;
        }

        // Update modal likes display if currently viewing this post
        if (currentPostId === postId) {
            modalLikesCount.textContent = post.likes;
            if (post.liked) {
                modalLikeBtn.classList.add('liked');
                modalLikeBtn.innerHTML = '<i class="fa-solid fa-heart"></i>';
            } else {
                modalLikeBtn.classList.remove('liked');
                modalLikeBtn.innerHTML = '<i class="fa-regular fa-heart"></i>';
            }
        }
    }

    // Modal Like button
    if (modalLikeBtn) {
        modalLikeBtn.addEventListener('click', () => {
            if (currentPostId) {
                toggleLike(currentPostId, modalLikeBtn);
            }
        });
    }

    // Open Instagram Modal
    igImageContainers.forEach(container => {
        container.addEventListener('click', () => {
            const card = container.closest('.ig-card');
            const postId = card.getAttribute('data-post-id');
            openPostModal(postId);
        });
    });

    function openPostModal(postId) {
        const post = postData[postId];
        if (!post) return;
        
        currentPostId = postId;
        modalImg.src = post.img;
        modalUsername.textContent = post.username;
        modalLocation.textContent = post.location;
        modalLikesCount.textContent = post.likes;
        modalCaptionText.innerHTML = post.caption;

        // Set like button state in modal
        if (post.liked) {
            modalLikeBtn.classList.add('liked');
            modalLikeBtn.innerHTML = '<i class="fa-solid fa-heart"></i>';
        } else {
            modalLikeBtn.classList.remove('liked');
            modalLikeBtn.innerHTML = '<i class="fa-regular fa-heart"></i>';
        }

        // Render Comments list
        modalCommentsList.innerHTML = '';
        
        // Add caption as first comment/description
        const captionItem = document.createElement('div');
        captionItem.className = 'comment-item';
        captionItem.innerHTML = `<strong>${post.username}</strong> <span>${post.caption}</span>`;
        modalCommentsList.appendChild(captionItem);

        // Add user comments
        post.comments.forEach(c => {
            const commentItem = document.createElement('div');
            commentItem.className = 'comment-item';
            commentItem.innerHTML = `<strong>${c.user}</strong> <span>${c.text}</span>`;
            modalCommentsList.appendChild(commentItem);
        });

        // Show Modal
        igModal.style.display = 'flex';
        document.body.style.overflow = 'hidden'; // prevent background scrolling
    }

    // Close Modal Logic
    function closeInstagramModal() {
        igModal.style.display = 'none';
        document.body.style.overflow = '';
        currentPostId = null;
        if (commentInput) {
            commentInput.value = '';
            postCommentBtn.disabled = true;
        }
    }

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeInstagramModal);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeInstagramModal);

    // Post comment logic
    if (postCommentBtn) {
        postCommentBtn.addEventListener('click', () => {
            const commentText = commentInput.value.trim();
            if (commentText && currentPostId) {
                const post = postData[currentPostId];
                
                // Save comment locally (simulated)
                post.comments.push({ user: "besucher_vechta", text: commentText });
                
                // Add new comment element to list
                const commentItem = document.createElement('div');
                commentItem.className = 'comment-item';
                commentItem.innerHTML = `<strong>besucher_vechta</strong> <span>${commentText}</span>`;
                modalCommentsList.appendChild(commentItem);
                
                // Update card comment count in feed
                const card = document.querySelector(`.ig-card[data-post-id="${currentPostId}"]`);
                if (card) {
                    const overlayComments = card.querySelector('.ig-overlay span:last-child');
                    if (overlayComments) overlayComments.innerHTML = `<i class="fa-solid fa-comment"></i> ${post.comments.length}`;
                }

                // Reset input
                commentInput.value = '';
                postCommentBtn.disabled = true;
                
                // Scroll comment box to bottom
                modalCommentsList.scrollTop = modalCommentsList.scrollHeight;
            }
        });

        // Trigger post on pressing Enter
        commentInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !postCommentBtn.disabled) {
                postCommentBtn.click();
            }
        });
    }

    // Focus comment field when clicking comment icon in modal footer
    const modalFocusComment = document.getElementById('modal-focus-comment');
    if (modalFocusComment) {
        modalFocusComment.addEventListener('click', () => {
            commentInput?.focus();
        });
    }

    /* ==========================================================================
       6. CONTACT FORM VALIDATION & SIMULATION
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    const formSuccessBanner = document.getElementById('form-success-banner');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isValid = true;
            
            // Name validation
            const nameInput = document.getElementById('form-name');
            const nameGroup = nameInput.closest('.form-group');
            if (nameInput.value.trim() === '') {
                nameGroup.classList.add('invalid');
                isValid = false;
            } else {
                nameGroup.classList.remove('invalid');
            }

            // Email validation
            const emailInput = document.getElementById('form-email');
            const emailGroup = emailInput.closest('.form-group');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value.trim())) {
                emailGroup.classList.add('invalid');
                isValid = false;
            } else {
                emailGroup.classList.remove('invalid');
            }

            // Message validation
            const messageInput = document.getElementById('form-message');
            const messageGroup = messageInput.closest('.form-group');
            if (messageInput.value.trim() === '') {
                messageGroup.classList.add('invalid');
                isValid = false;
            } else {
                messageGroup.classList.remove('invalid');
            }

            // Privacy checkbox validation
            const privacyInput = document.getElementById('form-privacy');
            const privacyGroup = privacyInput.closest('.form-checkbox');
            if (!privacyInput.checked) {
                privacyGroup.classList.add('invalid');
                isValid = false;
            } else {
                privacyGroup.classList.remove('invalid');
            }

            // Simulated form submit
            if (isValid) {
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                
                // Show loading state
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sendet...';
                
                // Capture input values before reset
                const name = nameInput.value.trim();
                const email = emailInput.value.trim();
                const interest = document.getElementById('form-interest').options[document.getElementById('form-interest').selectedIndex].text;
                const message = messageInput.value.trim();

                setTimeout(() => {
                    // Reset form and show success
                    contactForm.reset();
                    submitBtn.innerHTML = originalText;
                    
                    formSuccessBanner.style.display = 'flex';
                    submitBtn.disabled = false;
                    
                    // Open default mail client with prefilled details
                    const mailtoUrl = `mailto:zitadellengarde@gmx.de?subject=Kontaktanfrage von ${encodeURIComponent(name)}&body=Hallo Zitadellengarde Vechta,%0D%0DName: ${encodeURIComponent(name)}%0DE-Mail: ${encodeURIComponent(email)}%0DInteresse: ${encodeURIComponent(interest)}%0D%0DNachricht:%0D${encodeURIComponent(message)}`;
                    window.location.href = mailtoUrl;

                    // Hide success banner after 8 seconds
                    setTimeout(() => {
                        formSuccessBanner.style.display = 'none';
                    }, 8000);
                    
                }, 1200);
            }
        });

        // Instant validation on input focusout/change
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('focusout', () => {
                const group = input.closest('.form-group') || input.closest('.form-checkbox');
                if (input.required) {
                    if (input.type === 'checkbox' && !input.checked) {
                        group.classList.add('invalid');
                    } else if (input.type === 'email') {
                        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                        if (!emailRegex.test(input.value.trim())) {
                            group.classList.add('invalid');
                        } else {
                            group.classList.remove('invalid');
                        }
                    } else if (input.value.trim() === '') {
                        group.classList.add('invalid');
                    } else {
                        group.classList.remove('invalid');
                    }
                }
            });

            input.addEventListener('input', () => {
                const group = input.closest('.form-group') || input.closest('.form-checkbox');
                if (input.type === 'checkbox' && input.checked) {
                    group.classList.remove('invalid');
                } else if (input.value.trim() !== '') {
                    if (input.type === 'email') {
                        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                        if (emailRegex.test(input.value.trim())) {
                            group.classList.remove('invalid');
                        }
                    } else {
                        group.classList.remove('invalid');
                    }
                }
            });
        });
    }

    /* ==========================================================================
       7. DSGVO COOKIE CONSENT BANNER & SETTINGS
       ========================================================================== */
    const cookieBanner = document.getElementById('cookie-consent-banner');
    const cookieAcceptAll = document.getElementById('cookie-accept-all-btn');
    const cookieReject = document.getElementById('cookie-reject-btn');
    const cookieSettingsToggle = document.getElementById('cookie-settings-toggle-btn');
    const cookieSettingsPanel = document.getElementById('cookie-settings-panel');
    const cookieSaveSettings = document.getElementById('cookie-save-settings-btn');
    const cookieSettingsFooterBtn = document.getElementById('cookie-settings-btn');

    const statCheck = document.getElementById('cookie-stat-check');
    const socialCheck = document.getElementById('cookie-social-check');

    // Check if user has already set cookie preferences
    const consentValue = localStorage.getItem('zg_cookie_consent');
    if (!consentValue) {
        // Show banner with delay
        setTimeout(() => {
            if (cookieBanner) cookieBanner.style.display = 'block';
        }, 1000);
    } else {
        // Apply consents if they exist
        const consents = JSON.parse(consentValue);
        applyCookieConsents(consents);
    }

    function applyCookieConsents(consents) {
        // Analytics
        if (consents.analytics) {
            console.log("Cookie Consent: Analytics enabled");
            // Enable analytical scripts here
        } else {
            console.log("Cookie Consent: Analytics disabled");
        }

        // Social Media
        if (consents.social) {
            console.log("Cookie Consent: Social Media integrations enabled");
            // Enable FB/Instagram plugins here
        } else {
            console.log("Cookie Consent: Social Media integrations disabled");
        }
    }

    function saveConsents(analyticsVal, socialVal) {
        const consents = {
            necessary: true,
            analytics: analyticsVal,
            social: socialVal
        };
        localStorage.setItem('zg_cookie_consent', JSON.stringify(consents));
        applyCookieConsents(consents);
        if (cookieBanner) cookieBanner.style.display = 'none';
    }

    // Banner Buttons
    if (cookieAcceptAll) {
        cookieAcceptAll.addEventListener('click', () => {
            saveConsents(true, true);
        });
    }

    if (cookieReject) {
        cookieReject.addEventListener('click', () => {
            saveConsents(false, false);
        });
    }

    // Toggle settings panel
    if (cookieSettingsToggle) {
        cookieSettingsToggle.addEventListener('click', () => {
            const isVisible = cookieSettingsPanel.style.display === 'block';
            cookieSettingsPanel.style.display = isVisible ? 'none' : 'block';
            cookieSettingsToggle.textContent = isVisible ? 'Einstellungen' : 'Einstellungen ausblenden';
        });
    }

    // Save customized settings
    if (cookieSaveSettings) {
        cookieSaveSettings.addEventListener('click', () => {
            saveConsents(statCheck.checked, socialCheck.checked);
        });
    }

    // Reopen settings from footer
    if (cookieSettingsFooterBtn) {
        cookieSettingsFooterBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Populate checkboxes from localStorage
            const savedCons = localStorage.getItem('zg_cookie_consent');
            if (savedCons) {
                const consents = JSON.parse(savedCons);
                statCheck.checked = consents.analytics;
                socialCheck.checked = consents.social;
            }
            
            if (cookieBanner) {
                cookieBanner.style.display = 'block';
                cookieSettingsPanel.style.display = 'block';
                if (cookieSettingsToggle) cookieSettingsToggle.textContent = 'Einstellungen ausblenden';
            }
        });
    }
});
