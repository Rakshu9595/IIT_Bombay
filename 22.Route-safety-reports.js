 // Page Navigation
        const dashboardView = document.getElementById('dashboardView');
        const privacyView = document.getElementById('privacyView');
        const termsView = document.getElementById('termsView');
        const contactView = document.getElementById('contactView');
        const helpView = document.getElementById('helpView');
        const pageNav = document.getElementById('pageNav');
        const backToDashboard = document.getElementById('backToDashboard');
        
        // Footer links
        const privacyLinkFooter = document.getElementById('privacyLinkFooter');
        const termsLinkFooter = document.getElementById('termsLinkFooter');
        const contactLinkFooter = document.getElementById('contactLinkFooter');
        const helpLinkFooter = document.getElementById('helpLinkFooter');
        
        // Logo buttons
        const logoBtn = document.getElementById('logoBtn');
        const footerLogoBtn = document.getElementById('footerLogoBtn');
        
        // Contact form links
        const termsLink = document.getElementById('termsLink');
        const privacyLink = document.getElementById('privacyLink');
        const privacyLink2 = document.getElementById('privacyLink2');
        
        // FAQ functionality
        const faqQuestions = document.querySelectorAll('.faq-question');
        
        // Modal elements
        const successModal = document.getElementById('successModal');
        const closeModal = document.getElementById('closeModal');
        const submitContact = document.getElementById('submitContact');
        const contactFromHelp = document.getElementById('contactFromHelp');
        
        // Function to show a specific page
        function showPage(page) {
            // Hide all pages
            dashboardView.style.display = 'none';
            privacyView.style.display = 'none';
            termsView.style.display = 'none';
            contactView.style.display = 'none';
            helpView.style.display = 'none';
            
            // Show the selected page
            page.style.display = 'block';
            
            // Show or hide page navigation
            if (page === dashboardView) {
                pageNav.classList.remove('active');
            } else {
                pageNav.classList.add('active');
            }
            
            // Scroll to top
            window.scrollTo(0, 0);
        }
        
        // Event listeners for footer links
        privacyLinkFooter.addEventListener('click', function(e) {
            e.preventDefault();
            showPage(privacyView);
        });
        
        termsLinkFooter.addEventListener('click', function(e) {
            e.preventDefault();
            showPage(termsView);
        });
        
        contactLinkFooter.addEventListener('click', function(e) {
            e.preventDefault();
            showPage(contactView);
        });
        
        helpLinkFooter.addEventListener('click', function(e) {
            e.preventDefault();
            showPage(helpView);
        });
        
        // Event listeners for logo buttons
        logoBtn.addEventListener('click', function() {
            showPage(dashboardView);
        });
        
        footerLogoBtn.addEventListener('click', function() {
            showPage(dashboardView);
        });
        
        // Back to dashboard button
        backToDashboard.addEventListener('click', function(e) {
            e.preventDefault();
            showPage(dashboardView);
        });
        
        // Contact form links to other pages
        termsLink.addEventListener('click', function(e) {
            e.preventDefault();
            showPage(termsView);
        });
        
        privacyLink.addEventListener('click', function(e) {
            e.preventDefault();
            showPage(privacyView);
        });
        
        privacyLink2.addEventListener('click', function(e) {
            e.preventDefault();
            showPage(privacyView);
        });
        
        // Contact from help button
        contactFromHelp.addEventListener('click', function() {
            showPage(contactView);
        });
        
        // FAQ functionality
        faqQuestions.forEach(question => {
            question.addEventListener('click', function() {
                const answer = this.nextElementSibling;
                const icon = this.querySelector('i');
                
                // Toggle active class
                this.classList.toggle('active');
                answer.classList.toggle('active');
                
                // Rotate icon
                if (this.classList.contains('active')) {
                    icon.style.transform = 'rotate(180deg)';
                } else {
                    icon.style.transform = 'rotate(0)';
                }
            });
        });
        
        // Contact form submission
        submitContact.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Simple validation
            const firstName = document.getElementById('firstName');
            const lastName = document.getElementById('lastName');
            const email = document.getElementById('email');
            const inquiryType = document.getElementById('inquiryType');
            const message = document.getElementById('message');
            const termsAgree = document.getElementById('termsAgree');
            
            let isValid = true;
            
            // Reset error states
            [firstName, lastName, email, inquiryType, message].forEach(field => {
                field.style.borderColor = '';
            });
            
            // Check required fields
            if (!firstName.value.trim()) {
                firstName.style.borderColor = 'var(--danger)';
                isValid = false;
            }
            
            if (!lastName.value.trim()) {
                lastName.style.borderColor = 'var(--danger)';
                isValid = false;
            }
            
            if (!email.value.trim() || !email.value.includes('@')) {
                email.style.borderColor = 'var(--danger)';
                isValid = false;
            }
            
            if (!inquiryType.value) {
                inquiryType.style.borderColor = 'var(--danger)';
                isValid = false;
            }
            
            if (!message.value.trim()) {
                message.style.borderColor = 'var(--danger)';
                isValid = false;
            }
            
            if (!termsAgree.checked) {
                showNotification('Please agree to the Terms of Service and Privacy Policy');
                isValid = false;
            }
            
            if (isValid) {
                // Show success modal
                successModal.classList.add('active');
                
                // Reset form (in a real app, this would be after successful server submission)
                document.querySelector('.contact-form').reset();
            } else {
                showNotification('Please fill in all required fields correctly');
            }
        });
        
        // Close modal
        closeModal.addEventListener('click', function() {
            successModal.classList.remove('active');
        });
        
        // Close modal when clicking outside
        successModal.addEventListener('click', function(e) {
            if (e.target === successModal) {
                successModal.classList.remove('active');
            }
        });
        
        // Interactive elements from original dashboard
        document.getElementById('routeSelect').addEventListener('change', function() {
            const routeName = this.options[this.selectedIndex].text;
            
            // Show loading animation
            const cards = document.querySelectorAll('.card');
            cards.forEach(card => {
                card.style.opacity = '0.7';
            });
            
            // Simulate data loading
            setTimeout(() => {
                cards.forEach(card => {
                    card.style.opacity = '1';
                });
                
                // Show notification
                showNotification(`Route data updated for: ${routeName}`);
            }, 800);
        });
        
        document.getElementById('refreshBtn').addEventListener('click', function() {
            const btn = this;
            const icon = btn.querySelector('i');
            
            // Add rotation animation
            icon.style.transform = 'rotate(360deg)';
            icon.style.transition = 'transform 0.5s ease';
            
            // Show loading state
            btn.disabled = true;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Refreshing...';
            
            // Simulate data refresh
            setTimeout(() => {
                // Reset button
                btn.disabled = false;
                btn.innerHTML = '<i class="fas fa-sync-alt"></i> Refresh';
                icon.style.transform = 'rotate(0)';
                
                // Show notification
                showNotification('Route safety data refreshed successfully!');
                
                // Add slight animation to cards
                const cards = document.querySelectorAll('.card');
                cards.forEach((card, index) => {
                    card.style.animation = 'none';
                    setTimeout(() => {
                        card.style.animation = `fadeInUp 0.6s ease-out ${index * 0.1}s forwards`;
                    }, 10);
                });
            }, 1500);
        });
        
        // Add click animations to action buttons
        const actionBtns = document.querySelectorAll('.action-btn');
        actionBtns.forEach(btn => {
            btn.addEventListener('click', function(e) {
                if (this.id === 'viewReportBtn' || this.id === 'flagIssuesBtn' || this.id === 'generatePlanBtn') {
                    e.preventDefault();
                    
                    this.style.transform = 'scale(0.98)';
                    setTimeout(() => {
                        this.style.transform = '';
                    }, 150);
                    
                    // Show different messages based on button
                    const title = this.querySelector('.action-title').textContent;
                    showNotification(`${title} action initiated. Generating report...`);
                }
            });
        });
        
        // Notification function
        function showNotification(message) {
            // Create notification element
            const notification = document.createElement('div');
            notification.innerHTML = `
                <div style="position: fixed; top: 20px; right: 20px; background: var(--primary); color: white; padding: 15px 20px; border-radius: 8px; box-shadow: 0 5px 15px rgba(0,0,0,0.2); z-index: 1000; display: flex; align-items: center; gap: 10px; animation: fadeInRight 0.3s ease-out;">
                    <i class="fas fa-check-circle"></i>
                    <span>${message}</span>
                </div>
            `;
            
            // Add to page
            document.body.appendChild(notification);
            
            // Remove after 3 seconds
            setTimeout(() => {
                notification.style.animation = 'fadeOutRight 0.3s ease-out forwards';
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 300);
            }, 3000);
            
            // Add animation styles if not already present
            if (!document.querySelector('#notification-styles')) {
                const style = document.createElement('style');
                style.id = 'notification-styles';
                style.textContent = `
                    @keyframes fadeInRight {
                        from { opacity: 0; transform: translateX(50px); }
                        to { opacity: 1; transform: translateX(0); }
                    }
                    @keyframes fadeOutRight {
                        from { opacity: 1; transform: translateX(0); }
                        to { opacity: 0; transform: translateX(50px); }
                    }
                `;
                document.head.appendChild(style);
            }
        }
        
        // Initialize progress bar animations on page load
        window.addEventListener('load', () => {
            const progressBars = document.querySelectorAll('.progress-fill');
            progressBars.forEach(bar => {
                // Reset width to 0 and then animate to actual width
                const width = bar.style.width;
                bar.style.width = '0';
                
                setTimeout(() => {
                    bar.style.width = width;
                }, 300);
            });
        });