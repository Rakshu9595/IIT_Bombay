 document.addEventListener('DOMContentLoaded', function() {
            const loginForm = document.getElementById('loginForm');
            const errorMessage = document.getElementById('errorMessage');
            const errorText = document.getElementById('errorText');
            const loginBtn = document.getElementById('loginBtn');
            const loadingSpinner = document.getElementById('loadingSpinner');
            const successMessage = document.getElementById('successMessage');
            const forgotPasswordLink = document.getElementById('forgotPassword');
            
            // Function to simulate API call to backend
            async function loginToBackend(credentials) {
                // In a real implementation, this would be a fetch request to your backend
                // Example:
                // const response = await fetch('http://your-backend/api/login', {
                //     method: 'POST',
                //     headers: { 'Content-Type': 'application/json' },
                //     body: JSON.stringify(credentials)
                // });
                
                // Simulating API call delay
                return new Promise((resolve, reject) => {
                    setTimeout(() => {
                        // Mock validation - In real app, this would be handled by backend
                        const validEmail = credentials.email === 'driver@example.com' || credentials.email === 'driver123';
                        const validPassword = credentials.password === 'password123';
                        
                        if (validEmail && validPassword) {
                            // Mock successful response with JWT token
                            resolve({
                                success: true,
                                token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkRyaXZlciBVc2VyIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
                                user: {
                                    id: 123,
                                    name: 'John Driver',
                                    role: 'driver'
                                }
                            });
                        } else {
                            // Mock error response
                            reject({
                                success: false,
                                message: 'Invalid email/username or password'
                            });
                        }
                    }, 1500); // Simulate network delay
                });
            }
            
            // Form submission handler
            loginForm.addEventListener('submit', async function(e) {
                e.preventDefault();
                
                // Get form values
                const email = document.getElementById('email').value.trim();
                const password = document.getElementById('password').value;
                
                // Hide previous error/success messages
                errorMessage.style.display = 'none';
                successMessage.style.display = 'none';
                
                // Show loading state
                loginBtn.disabled = true;
                loadingSpinner.style.display = 'block';
                loginBtn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Signing In...';
                
                try {
                    // Send login request to backend
                    const response = await loginToBackend({ email, password });
                    
                    if (response.success) {
                        // Store JWT token in localStorage (or sessionStorage)
                        localStorage.setItem('driver_token', response.token);
                        localStorage.setItem('driver_user', JSON.stringify(response.user));
                        
                        // Show success message
                        successMessage.style.display = 'block';
                        loginBtn.style.display = 'none';
                        
                        // Redirect to driver dashboard after 2 seconds
                        setTimeout(() => {
                            window.location.href = 'driver-dashboard.html';
                        }, 2000);
                    }
                } catch (error) {
                    // Show error message
                    errorText.textContent = error.message || 'Login failed. Please try again.';
                    errorMessage.style.display = 'block';
                    
                    // Shake animation for error
                    errorMessage.style.animation = 'none';
                    setTimeout(() => {
                        errorMessage.style.animation = 'shake 0.5s ease-in-out';
                    }, 10);
                    
                    // Reset button state
                    loginBtn.disabled = false;
                    loadingSpinner.style.display = 'none';
                    loginBtn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Sign In';
                }
            });
            
            // Forgot password link handler
            forgotPasswordLink.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Show temporary message
                const originalText = errorText.textContent;
                errorText.textContent = 'Password reset feature coming soon. Please contact your administrator.';
                errorMessage.style.display = 'block';
                errorMessage.style.backgroundColor = 'rgba(243, 156, 18, 0.1)';
                errorMessage.style.borderLeftColor = 'var(--warning)';
                errorMessage.style.color = 'var(--warning)';
                
                // Reset after 5 seconds
                setTimeout(() => {
                    errorMessage.style.display = 'none';
                    errorText.textContent = originalText;
                    errorMessage.style.backgroundColor = 'rgba(231, 76, 60, 0.1)';
                    errorMessage.style.borderLeftColor = 'var(--accent)';
                    errorMessage.style.color = 'var(--accent)';
                }, 5000);
            });
            
            // Check if user is already logged in (demo purpose)
            function checkExistingLogin() {
                const token = localStorage.getItem('driver_token');
                if (token) {
                    // User is already logged in, offer to redirect
                    const confirmRedirect = confirm('You appear to be already logged in. Would you like to go to the dashboard?');
                    if (confirmRedirect) {
                        window.location.href = 'driver-dashboard.html';
                    }
                }
            }
            
            // Check for existing login on page load
            checkExistingLogin();
            
            // Add focus effects to form inputs
            const inputs = document.querySelectorAll('.form-control');
            inputs.forEach(input => {
                input.addEventListener('focus', function() {
                    this.parentElement.parentElement.classList.add('focused');
                });
                
                input.addEventListener('blur', function() {
                    this.parentElement.parentElement.classList.remove('focused');
                });
            });
            
            // Demo credentials autofill for testing
            const demoCredentialsBtn = document.createElement('button');
            demoCredentialsBtn.type = 'button';
            demoCredentialsBtn.innerHTML = '<i class="fas fa-key"></i> Use Demo Credentials';
            demoCredentialsBtn.style.cssText = `
                background: transparent;
                border: 1px solid var(--secondary);
                color: var(--secondary);
                padding: 10px 15px;
                border-radius: 8px;
                font-size: 14px;
                cursor: pointer;
                margin-top: 20px;
                width: 100%;
                transition: all 0.3s ease;
            `;
            demoCredentialsBtn.onmouseover = function() {
                this.style.backgroundColor = 'rgba(52, 152, 219, 0.1)';
            };
            demoCredentialsBtn.onmouseout = function() {
                this.style.backgroundColor = 'transparent';
            };
            
            demoCredentialsBtn.addEventListener('click', function() {
                document.getElementById('email').value = 'driver@example.com';
                document.getElementById('password').value = 'password123';
                errorMessage.style.display = 'none';
                
                // Show a hint
                const hint = document.createElement('div');
                hint.innerHTML = 'Demo credentials filled. Click "Sign In" to continue.';
                hint.style.cssText = `
                    background-color: rgba(39, 174, 96, 0.1);
                    color: var(--success);
                    padding: 10px;
                    border-radius: 5px;
                    margin-top: 10px;
                    text-align: center;
                    font-size: 14px;
                    border-left: 4px solid var(--success);
                `;
                
                const existingHint = document.querySelector('.demo-hint');
                if (existingHint) existingHint.remove();
                
                hint.classList.add('demo-hint');
                this.parentNode.insertBefore(hint, this.nextSibling);
                
                setTimeout(() => {
                    if (document.querySelector('.demo-hint')) {
                        document.querySelector('.demo-hint').style.opacity = '0';
                        setTimeout(() => {
                            if (document.querySelector('.demo-hint')) {
                                document.querySelector('.demo-hint').remove();
                            }
                        }, 500);
                    }
                }, 3000);
            });
            
            // Add demo button to form
            loginForm.appendChild(demoCredentialsBtn);
        });