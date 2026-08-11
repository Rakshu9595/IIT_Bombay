  document.addEventListener('DOMContentLoaded', function() {
            // Elements
            const roleOptions = document.querySelectorAll('.role-option');
            const selectedRoleInput = document.getElementById('selectedRole');
            const togglePassword = document.getElementById('togglePassword');
            const passwordInput = document.getElementById('password');
            const loginForm = document.getElementById('loginForm');
            const errorAlert = document.getElementById('errorAlert');
            const loginButton = document.getElementById('loginButton');
            const loadingSpinner = document.getElementById('loadingSpinner');
            
            // Login option elements
            const badgeTab = document.getElementById('badgeTab');
            const emailTab = document.getElementById('emailTab');
            const badgeGroup = document.getElementById('badgeGroup');
            const emailGroup = document.getElementById('emailGroup');
            const badgeInput = document.getElementById('badgeNumber');
            const emailInput = document.getElementById('email');
            const forgotPasswordLink = document.getElementById('forgotPasswordLink');

            // Current login method
            let loginMethod = 'badge'; // 'badge' or 'email'

            // Role selection
            roleOptions.forEach(option => {
                option.addEventListener('click', function() {
                    // Remove selected class from all options
                    roleOptions.forEach(opt => opt.classList.remove('selected'));
                    
                    // Add selected class to clicked option
                    this.classList.add('selected');
                    
                    // Set the value to hidden input
                    selectedRoleInput.value = this.getAttribute('data-role');
                });
            });

            // Toggle between badge and email login
            badgeTab.addEventListener('click', function() {
                if (loginMethod !== 'badge') {
                    // Switch to badge login
                    loginMethod = 'badge';
                    badgeTab.classList.add('active');
                    emailTab.classList.remove('active');
                    
                    // Show badge field, hide email field with animation
                    badgeGroup.style.display = 'block';
                    badgeGroup.style.opacity = '0';
                    badgeGroup.style.transform = 'translateY(20px)';
                    
                    emailGroup.style.display = 'none';
                    
                    // Animate badge field in
                    setTimeout(() => {
                        badgeGroup.style.transition = 'all 0.5s ease';
                        badgeGroup.style.opacity = '1';
                        badgeGroup.style.transform = 'translateY(0)';
                    }, 10);
                    
                    // Set required attributes
                    badgeInput.required = true;
                    emailInput.required = false;
                    
                    // Clear email field
                    emailInput.value = '';
                }
            });

            emailTab.addEventListener('click', function() {
                if (loginMethod !== 'email') {
                    // Switch to email login
                    loginMethod = 'email';
                    emailTab.classList.add('active');
                    badgeTab.classList.remove('active');
                    
                    // Show email field, hide badge field with animation
                    emailGroup.style.display = 'block';
                    emailGroup.style.opacity = '0';
                    emailGroup.style.transform = 'translateY(20px)';
                    
                    badgeGroup.style.display = 'none';
                    
                    // Animate email field in
                    setTimeout(() => {
                        emailGroup.style.transition = 'all 0.5s ease';
                        emailGroup.style.opacity = '1';
                        emailGroup.style.transform = 'translateY(0)';
                    }, 10);
                    
                    // Set required attributes
                    emailInput.required = true;
                    badgeInput.required = false;
                    
                    // Clear badge field
                    badgeInput.value = '';
                }
            });

            // Password visibility toggle
            togglePassword.addEventListener('click', function() {
                const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
                passwordInput.setAttribute('type', type);
                
                // Toggle eye icon
                const icon = this.querySelector('i');
                icon.classList.toggle('fa-eye');
                icon.classList.toggle('fa-eye-slash');
            });

            // Forgot password link
            forgotPasswordLink.addEventListener('click', function(e) {
                e.preventDefault();
                alert('Password Reset: Please contact your department IT support or supervisor to reset your password. For security reasons, password resets require supervisor authorization.');
            });

            // Form submission
            loginForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Get form values based on login method
                let identifier;
                let identifierValue;
                
                if (loginMethod === 'badge') {
                    identifier = 'badge';
                    identifierValue = badgeInput.value.trim();
                    
                    if (!identifierValue) {
                        showError('Please enter your badge number.');
                        return;
                    }
                    
                    if (!/^\d{5,7}$/.test(identifierValue)) {
                        showError('Badge number must be 5-7 digits.');
                        return;
                    }
                } else {
                    identifier = 'email';
                    identifierValue = emailInput.value.trim();
                    
                    if (!identifierValue) {
                        showError('Please enter your official email.');
                        return;
                    }
                    
                    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifierValue)) {
                        showError('Please enter a valid email address.');
                        return;
                    }
                    
                    if (!identifierValue.endsWith('.gov') && !identifierValue.endsWith('.police') && !identifierValue.endsWith('.pd')) {
                        showError('Please use your official department email (.gov, .police, or .pd domain).');
                        return;
                    }
                }
                
                const password = passwordInput.value.trim();
                const role = selectedRoleInput.value;
                
                // Basic validation
                if (!password) {
                    showError('Please enter your password.');
                    return;
                }
                
                if (!role) {
                    showError('Please select your role.');
                    return;
                }
                
                if (password.length < 6) {
                    showError('Password must be at least 6 characters.');
                    return;
                }
                
                // Show loading state
                loginButton.style.display = 'none';
                loadingSpinner.style.display = 'block';
                errorAlert.style.display = 'none';
                
                // Simulate authentication process
                setTimeout(() => {
                    // This is a demo - in real implementation, this would be an API call
                    const isAuthenticated = authenticateUser(identifierValue, password, role, loginMethod);
                    
                    if (isAuthenticated) {
                        // Successful login
                        showSuccess(`Welcome, ${getRoleTitle(role)}! Redirecting to dashboard...`);
                        
                        // For demo purposes, we'll just reset the form after a delay
                        setTimeout(() => {
                            resetForm();
                            alert(`✅ Login Successful!\n\nRole: ${getRoleTitle(role)}\nLogin Method: ${loginMethod === 'badge' ? 'Badge Number' : 'Email'}\nIdentifier: ${identifierValue}\n\nIn a real system, you would be redirected to the ${role} dashboard.`);
                        }, 1500);
                    } else {
                        // Failed login
                        showError('Invalid credentials. Please check your login details and try again.');
                    }
                    
                    // Hide loading state
                    loginButton.style.display = 'flex';
                    loadingSpinner.style.display = 'none';
                }, 1500);
            });

            // Demo authentication function
            function authenticateUser(identifier, password, role, method) {
                // Demo credentials for testing
                const demoCredentials = {
                    // Badge number credentials
                    '12345': { 
                        password: 'police123', 
                        roles: ['officer', 'detective'],
                        email: 'officer.jones@pd.gov'
                    },
                    '67890': { 
                        password: 'secure456', 
                        roles: ['supervisor', 'admin'],
                        email: 'captain.smith@police.gov'
                    },
                    '11111': { 
                        password: 'demo', 
                        roles: ['officer', 'detective', 'supervisor', 'admin'],
                        email: 'demo.user@law.gov'
                    },
                    // Email credentials
                    'officer.jones@pd.gov': { 
                        password: 'police123', 
                        roles: ['officer', 'detective'],
                        badge: '12345'
                    },
                    'captain.smith@police.gov': { 
                        password: 'secure456', 
                        roles: ['supervisor', 'admin'],
                        badge: '67890'
                    },
                    'demo.user@law.gov': { 
                        password: 'demo', 
                        roles: ['officer', 'detective', 'supervisor', 'admin'],
                        badge: '11111'
                    },
                    // Additional demo emails
                    'officer.demo@police.gov': { 
                        password: 'demo123', 
                        roles: ['officer'],
                        badge: '22222'
                    },
                    'detective.demo@pd.gov': { 
                        password: 'demo456', 
                        roles: ['detective'],
                        badge: '33333'
                    }
                };
                
                // Check if identifier exists
                if (demoCredentials[identifier]) {
                    // Check password and role
                    if (demoCredentials[identifier].password === password && 
                        demoCredentials[identifier].roles.includes(role)) {
                        return true;
                    }
                }
                
                return false;
            }

            // Helper function to get role title
            function getRoleTitle(role) {
                const titles = {
                    'officer': 'Police Officer',
                    'detective': 'Detective',
                    'supervisor': 'Supervisor',
                    'admin': 'Administrator'
                };
                return titles[role] || 'User';
            }

            // Show error message
            function showError(message) {
                errorAlert.innerHTML = `<i class="fas fa-exclamation-circle"></i><div>${message}</div>`;
                errorAlert.style.display = 'flex';
                errorAlert.classList.remove('alert-success');
                errorAlert.classList.add('alert-error');
                
                // Add shake animation to form
                loginForm.style.animation = 'none';
                setTimeout(() => {
                    loginForm.style.animation = 'shake 0.5s ease';
                }, 10);
                
                // Remove animation after it completes
                setTimeout(() => {
                    loginForm.style.animation = '';
                }, 500);
            }

            // Show success message
            function showSuccess(message) {
                errorAlert.innerHTML = `<i class="fas fa-check-circle"></i><div>${message}</div>`;
                errorAlert.style.display = 'flex';
                errorAlert.classList.remove('alert-error');
                errorAlert.classList.add('alert-success');
            }

            // Reset form
            function resetForm() {
                loginForm.reset();
                roleOptions.forEach(opt => opt.classList.remove('selected'));
                selectedRoleInput.value = '';
                errorAlert.style.display = 'none';
                passwordInput.setAttribute('type', 'password');
                const eyeIcon = togglePassword.querySelector('i');
                eyeIcon.classList.remove('fa-eye-slash');
                eyeIcon.classList.add('fa-eye');
                
                // Reset to badge login
                if (loginMethod !== 'badge') {
                    badgeTab.click();
                }
            }

            // Add shake animation for errors
            const style = document.createElement('style');
            style.textContent = `
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
                    20%, 40%, 60%, 80% { transform: translateX(5px); }
                }
            `;
            document.head.appendChild(style);

            // Demo: Auto-select a role and prefill demo credentials
            setTimeout(() => {
                roleOptions[0].click(); // Select Police Officer role
                badgeInput.value = '11111';
                passwordInput.value = 'demo';
                
                // Test both login methods
                console.log('Demo Credentials Available:');
                console.log('Badge Login: 11111 / demo (all roles)');
                console.log('Email Login: demo.user@law.gov / demo (all roles)');
                console.log('Badge Login: 12345 / police123 (officer, detective)');
                console.log('Email Login: officer.jones@pd.gov / police123 (officer, detective)');
            }, 500);
            
            // Test email tab functionality
            setTimeout(() => {
                console.log('Try clicking the Email Address tab to switch login method');
            }, 1000);
        });