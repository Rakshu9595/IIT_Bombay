 document.addEventListener('DOMContentLoaded', function() {
            // Tab Switching
            const tabBtns = document.querySelectorAll('.tab-btn');
            const tabContents = document.querySelectorAll('.tab-content');
            
            tabBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    const tabId = btn.getAttribute('data-tab');
                    
                    // Update active tab button
                    tabBtns.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    
                    // Update active tab content
                    tabContents.forEach(content => {
                        content.classList.remove('active');
                        if (content.id === tabId) {
                            content.classList.add('active');
                        }
                    });
                });
            });
            
            // Password Toggle
            function setupPasswordToggle(passwordId, toggleId) {
                const passwordField = document.getElementById(passwordId);
                const toggleBtn = document.getElementById(toggleId);
                
                toggleBtn.addEventListener('click', () => {
                    const type = passwordField.getAttribute('type') === 'password' ? 'text' : 'password';
                    passwordField.setAttribute('type', type);
                    toggleBtn.innerHTML = type === 'password' ? '<i class="fas fa-eye"></i>' : '<i class="fas fa-eye-slash"></i>';
                });
            }
            
            setupPasswordToggle('loginPassword', 'toggleLoginPassword');
            setupPasswordToggle('signupPassword', 'toggleSignupPassword');
            
            // Password Strength Checker
            const passwordField = document.getElementById('signupPassword');
            const confirmPasswordField = document.getElementById('confirmPassword');
            const strengthFill = document.getElementById('passwordStrength');
            const strengthText = document.getElementById('passwordStrengthText');
            const matchIcon = document.getElementById('passwordMatchIcon');
            const matchText = document.getElementById('passwordMatchText');
            
            function checkPasswordStrength(password) {
                let strength = 0;
                
                // Length check
                if (password.length >= 8) strength += 25;
                if (password.length >= 12) strength += 15;
                
                // Character variety
                if (/[A-Z]/.test(password)) strength += 20;
                if (/[a-z]/.test(password)) strength += 20;
                if (/[0-9]/.test(password)) strength += 20;
                if (/[^A-Za-z0-9]/.test(password)) strength += 20;
                
                return strength;
            }
            
            function updatePasswordStrength() {
                const password = passwordField.value;
                const strength = checkPasswordStrength(password);
                
                strengthFill.style.width = strength + '%';
                
                // Update color and text based on strength
                if (strength < 30) {
                    strengthFill.style.background = '#ef4444';
                    strengthText.textContent = 'Password strength: Weak';
                } else if (strength < 60) {
                    strengthFill.style.background = '#f59e0b';
                    strengthText.textContent = 'Password strength: Fair';
                } else if (strength < 80) {
                    strengthFill.style.background = '#3b82f6';
                    strengthText.textContent = 'Password strength: Good';
                } else {
                    strengthFill.style.background = '#10b981';
                    strengthText.textContent = 'Password strength: Strong';
                }
                
                strengthText.style.color = strengthFill.style.background;
                
                // Check password match
                checkPasswordMatch();
            }
            
            function checkPasswordMatch() {
                const password = passwordField.value;
                const confirm = confirmPasswordField.value;
                
                if (!confirm) {
                    matchText.textContent = '';
                    matchIcon.innerHTML = '<i class="fas fa-times"></i>';
                    matchIcon.style.color = '#94a3b8';
                    return;
                }
                
                if (password === confirm) {
                    matchText.textContent = 'Passwords match';
                    matchText.style.color = '#10b981';
                    matchIcon.innerHTML = '<i class="fas fa-check"></i>';
                    matchIcon.style.color = '#10b981';
                } else {
                    matchText.textContent = 'Passwords do not match';
                    matchText.style.color = '#ef4444';
                    matchIcon.innerHTML = '<i class="fas fa-times"></i>';
                    matchIcon.style.color = '#ef4444';
                }
            }
            
            passwordField.addEventListener('input', updatePasswordStrength);
            confirmPasswordField.addEventListener('input', checkPasswordMatch);
            
            // Back Button
            document.getElementById('backBtn').addEventListener('click', function() {
                this.style.transform = 'translateX(-10px)';
                setTimeout(() => {
                    this.style.transform = 'translateX(0)';
                    alert('Redirecting to homepage...');
                    // window.location.href = 'index.html';
                }, 300);
            });
            
            // Form Submission
            document.getElementById('loginForm').addEventListener('submit', function(e) {
                e.preventDefault();
                const submitBtn = this.querySelector('.submit-btn');
                const originalText = submitBtn.innerHTML;
                
                // Simulate loading
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Authenticating...';
                submitBtn.disabled = true;
                
                // Simulate API call
                setTimeout(() => {
                    // Success state
                    submitBtn.innerHTML = '<i class="fas fa-check"></i> Login Successful!';
                    submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
                    
                    setTimeout(() => {
                        alert('Redirecting to Admin Dashboard...');
                        // window.location.href = 'dashboard.html';
                        submitBtn.innerHTML = originalText;
                        submitBtn.disabled = false;
                        submitBtn.style.background = '';
                        this.reset();
                    }, 1500);
                }, 2000);
            });
            
            document.getElementById('signupForm').addEventListener('submit', function(e) {
                e.preventDefault();
                const submitBtn = this.querySelector('.submit-btn');
                const originalText = submitBtn.innerHTML;
                
                // Validate password match
                if (passwordField.value !== confirmPasswordField.value) {
                    alert('Passwords do not match!');
                    return;
                }
                
                // Validate terms
                if (!document.getElementById('terms').checked) {
                    alert('Please agree to the terms and conditions.');
                    return;
                }
                
                // Simulate loading
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing Request...';
                submitBtn.disabled = true;
                
                // Simulate API call
                setTimeout(() => {
                    // Success state
                    submitBtn.innerHTML = '<i class="fas fa-check"></i> Request Submitted!';
                    submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
                    
                    setTimeout(() => {
                        alert('Your admin access request has been submitted. You will receive an email with further instructions.');
                        submitBtn.innerHTML = originalText;
                        submitBtn.disabled = false;
                        submitBtn.style.background = '';
                        this.reset();
                        updatePasswordStrength();
                        
                        // Switch to login tab
                        document.querySelector('[data-tab="login"]').click();
                    }, 1500);
                }, 2000);
            });
            
            // Social login buttons
            document.querySelectorAll('.social-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    const platform = this.classList.contains('google') ? 'Google' :
                                   this.classList.contains('microsoft') ? 'Microsoft' : 'GitHub';
                    
                    const originalText = this.innerHTML;
                    this.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
                    
                    setTimeout(() => {
                        alert(`${platform} authentication would open here in a real application.`);
                        this.innerHTML = originalText;
                    }, 1000);
                });
            });
            
            // Animation on load
            const animatedElements = document.querySelectorAll('.animate-slide');
            animatedElements.forEach((el, index) => {
                el.style.animationDelay = `${index * 0.1}s`;
            });
        });