  document.addEventListener('DOMContentLoaded', function() {
            // Get role selection elements
            const driverOption = document.getElementById('driverOption');
            const conductorOption = document.getElementById('conductorOption');
            const roleSliderTrack = document.getElementById('roleSliderTrack');
            const leftPanel = document.getElementById('leftPanel');
            const loginTitle = document.getElementById('loginTitle');
            const loginButton = document.getElementById('loginButton');
            const panelTitle = document.getElementById('panelTitle');
            const panelDescription = document.getElementById('panelDescription');
            const featuresList = document.getElementById('featuresList');
            const loginSubtitle = document.getElementById('loginSubtitle');
            const idLabel = document.getElementById('idLabel');
            const securityNote = document.getElementById('securityNote');
            const registerLink = document.getElementById('registerLink');
            const inputIcons = document.querySelectorAll('.input-with-icon i');
            const forgotPasswordLink = document.querySelector('.forgot-password');
            
            // Set initial state
            let currentRole = 'driver';
            
            // Driver features
            const driverFeatures = [
                "<li><i class='fas fa-shield-alt'></i> Multi-factor authentication for enhanced security</li>",
                "<li><i class='fas fa-route'></i> Real-time route tracking and adjustments</li>",
                "<li><i class='fas fa-cogs'></i> Direct access to bus control systems</li>",
                "<li><i class='fas fa-user-check'></i> Passenger management tools</li>",
                "<li><i class='fas fa-clock'></i> Schedule and shift management</li>"
            ];
            
            // Conductor features
            const conductorFeatures = [
                "<li><i class='fas fa-shield-alt'></i> Multi-factor authentication for enhanced security</li>",
                "<li><i class='fas fa-ticket-alt'></i> Ticket sales and fare collection system</li>",
                "<li><i class='fas fa-users'></i> Passenger boarding and alighting management</li>",
                "<li><i class='fas fa-cash-register'></i> Cash handling and daily reports</li>",
                "<li><i class='fas fa-clipboard-check'></i> Route compliance and passenger counting</li>"
            ];
            
            // Switch to driver role
            function switchToDriver() {
                currentRole = 'driver';
                
                // Update UI for driver
                driverOption.classList.add('active');
                conductorOption.classList.remove('active');
                roleSliderTrack.classList.remove('conductor');
                
                leftPanel.classList.remove('conductor-mode');
                loginTitle.classList.remove('conductor-mode');
                loginButton.classList.remove('conductor-mode');
                
                // Update text content
                panelTitle.textContent = "Secure Driver Access Portal";
                panelDescription.textContent = "Authorized bus drivers can access vehicle controls, route information, and passenger management systems through this secure portal.";
                loginTitle.innerHTML = "<i class='fas fa-id-card'></i> Driver Login";
                loginSubtitle.textContent = "Enter your credentials to access the bus control system";
                idLabel.textContent = "Driver ID";
                document.getElementById('driverId').placeholder = "Enter your driver ID";
                securityNote.innerHTML = "<i class='fas fa-shield-alt'></i> <strong>Security Notice:</strong> This portal is for authorized bus drivers only. Unauthorized access is prohibited and may be subject to legal action.";
                registerLink.textContent = "Request account access";
                
                // Update features list
                featuresList.innerHTML = driverFeatures.join('');
                
                // Update input icons color
                inputIcons.forEach(icon => {
                    icon.style.color = "#2a5c9e";
                });
                
                // Update forgot password link color
                forgotPasswordLink.style.color = "#2a5c9e";
                
                // Update button text
                document.getElementById('buttonText').textContent = "Login to Driver Panel";
                
                // Update notification for demonstration
                showNotification("Switched to Driver mode", "info");
            }
            
            // Switch to conductor role
            function switchToConductor() {
                currentRole = 'conductor';
                
                // Update UI for conductor
                conductorOption.classList.add('active');
                driverOption.classList.remove('active');
                roleSliderTrack.classList.add('conductor');
                
                leftPanel.classList.add('conductor-mode');
                loginTitle.classList.add('conductor-mode');
                loginButton.classList.add('conductor-mode');
                
                // Update text content
                panelTitle.textContent = "Conductor Management Portal";
                panelDescription.textContent = "Authorized bus conductors can manage ticket sales, passenger boarding, fare collection, and daily reports through this secure portal.";
                loginTitle.innerHTML = "<i class='fas fa-user-tie'></i> Conductor Login";
                loginSubtitle.textContent = "Enter your credentials to access the conductor management system";
                idLabel.textContent = "Conductor ID";
                document.getElementById('driverId').placeholder = "Enter your conductor ID";
                securityNote.innerHTML = "<i class='fas fa-shield-alt'></i> <strong>Security Notice:</strong> This portal is for authorized bus conductors only. Unauthorized access is prohibited and may be subject to legal action.";
                registerLink.textContent = "Request conductor account";
                
                // Update features list
                featuresList.innerHTML = conductorFeatures.join('');
                
                // Update input icons color
                inputIcons.forEach(icon => {
                    icon.style.color = "#2aa1a9";
                });
                
                // Update forgot password link color
                forgotPasswordLink.style.color = "#2aa1a9";
                
                // Update button text
                document.getElementById('buttonText').textContent = "Login to Conductor Panel";
                
                // Update notification for demonstration
                showNotification("Switched to Conductor mode", "info");
            }
            
            // Add event listeners to role options
            driverOption.addEventListener('click', switchToDriver);
            conductorOption.addEventListener('click', switchToConductor);
            
            // Password visibility toggle
            const togglePassword = document.getElementById('togglePassword');
            const passwordInput = document.getElementById('password');
            const passwordIcon = togglePassword.querySelector('i');
            
            togglePassword.addEventListener('click', function() {
                const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
                passwordInput.setAttribute('type', type);
                
                // Toggle icon
                if (type === 'text') {
                    passwordIcon.classList.remove('fa-eye');
                    passwordIcon.classList.add('fa-eye-slash');
                } else {
                    passwordIcon.classList.remove('fa-eye-slash');
                    passwordIcon.classList.add('fa-eye');
                }
            });
            
            // Form submission
            const loginForm = document.getElementById('loginForm');
            const buttonText = document.getElementById('buttonText');
            const loadingSpinner = document.getElementById('loadingSpinner');
            const notification = document.getElementById('notification');
            const notificationText = document.getElementById('notification-text');
            
            // Function to show notification
            function showNotification(message, type = 'success') {
                notificationText.textContent = message;
                
                if (type === 'success') {
                    notification.style.background = "#4caf50";
                    notification.querySelector('i').className = "fas fa-check-circle";
                } else if (type === 'error') {
                    notification.style.background = "#f44336";
                    notification.querySelector('i').className = "fas fa-exclamation-triangle";
                } else if (type === 'info') {
                    notification.style.background = "#2196f3";
                    notification.querySelector('i').className = "fas fa-info-circle";
                }
                
                notification.classList.add('show');
                
                setTimeout(function() {
                    notification.classList.remove('show');
                }, 3000);
            }
            
            // Function to redirect to bus dashboard
            function redirectToBusDashboard() {
                // Show loading state
                buttonText.textContent = "Redirecting...";
                loadingSpinner.style.display = "block";
                loginButton.disabled = true;
                
                // Show success notification
                const roleName = currentRole === 'driver' ? 'Driver' : 'Conductor';
                showNotification(`${roleName} login successful! Redirecting to ${currentRole} dashboard...`, 'success');
                
                // Delay redirect to show notification and loading animation
                setTimeout(function() {
                    // Navigate to the bus dashboard page
                    window.location.href = "38.Bus-Dashboard.html";
                }, 2000); // 2 second delay before redirect
            }
            
            loginForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Get form values
                const driverId = document.getElementById('driverId').value;
                const password = document.getElementById('password').value;
                const remember = document.getElementById('remember').checked;
                
                // Show loading state
                buttonText.textContent = "Authenticating...";
                loadingSpinner.style.display = "block";
                loginButton.disabled = true;
                
                // Simulate authentication process (in a real app, this would be an API call)
                setTimeout(function() {
                    // Hide loading state
                    buttonText.textContent = currentRole === 'driver' ? "Login to Driver Panel" : "Login to Conductor Panel";
                    loadingSpinner.style.display = "none";
                    loginButton.disabled = false;
                    
                    // Simple validation
                    if (driverId && password) {
                        // Show success notification and redirect
                        const roleName = currentRole === 'driver' ? 'Driver' : 'Conductor';
                        showNotification(`${roleName} login successful! Redirecting to ${currentRole} dashboard...`, 'success');
                        
                        // Redirect to bus dashboard after a short delay
                        setTimeout(function() {
                            window.location.href = "38.Bus-Dashboard.html";
                        }, 1500); // 1.5 second delay before redirect
                        
                        // Reset form after successful login
                        loginForm.reset();
                    } else {
                        // Show error notification
                        showNotification("Please enter both ID and Password", 'error');
                    }
                }, 1500); // Simulate 1.5 second authentication delay
            });
            
            // Forgot password link
            forgotPasswordLink.addEventListener('click', function(e) {
                e.preventDefault();
                
                const roleName = currentRole === 'driver' ? 'driver' : 'conductor';
                showNotification(`Password reset instructions have been sent to your registered email for ${roleName} account.`, 'info');
            });
            
            // Alternative login buttons
            const idCardBtn = document.getElementById('idCardBtn');
            const mobileBtn = document.getElementById('mobileBtn');
            const dispatchBtn = document.getElementById('dispatchBtn');
            
            idCardBtn.addEventListener('click', function() {
                const roleName = currentRole === 'driver' ? 'driver' : 'conductor';
                showNotification(`${roleName.charAt(0).toUpperCase() + roleName.slice(1)} ID Card authentication selected. Please tap your ${roleName} ID card on the reader.`, 'info');
            });
            
            mobileBtn.addEventListener('click', function() {
                const roleName = currentRole === 'driver' ? 'driver' : 'conductor';
                showNotification(`Mobile authentication selected. Check your TransitPro mobile app for ${roleName} verification code.`, 'info');
            });
            
            dispatchBtn.addEventListener('click', function() {
                const roleName = currentRole === 'driver' ? 'driver' : 'conductor';
                showNotification(`Dispatch authentication initiated for ${roleName}. You will receive a call from dispatch for verification.`, 'info');
            });
            
            // Register link
            registerLink.addEventListener('click', function(e) {
                e.preventDefault();
                const roleName = currentRole === 'driver' ? 'driver' : 'conductor';
                showNotification(`Account request form for ${roleName} role will open in a new window.`, 'info');
            });
            
            // Quick login for demo purposes (you can remove this in production)
            // Add a hidden quick login button for testing
            const quickLoginBtn = document.createElement('button');
            quickLoginBtn.innerHTML = '<i class="fas fa-rocket"></i> Quick Demo Login';
            quickLoginBtn.style.cssText = `
                position: fixed;
                bottom: 20px;
                right: 20px;
                background: var(--secondary-color);
                color: white;
                border: none;
                border-radius: 10px;
                padding: 12px 20px;
                font-weight: 600;
                cursor: pointer;
                box-shadow: var(--shadow);
                z-index: 1000;
                transition: var(--transition);
                display: flex;
                align-items: center;
                gap: 10px;
            `;
            quickLoginBtn.onmouseover = function() {
                this.style.transform = 'translateY(-3px)';
                this.style.boxShadow = '0 7px 15px rgba(255, 152, 0, 0.3)';
            };
            quickLoginBtn.onmouseout = function() {
                this.style.transform = 'translateY(0)';
                this.style.boxShadow = 'var(--shadow)';
            };
            quickLoginBtn.onclick = function() {
                // Auto-fill form and redirect
                document.getElementById('driverId').value = 'DRV' + Math.floor(1000 + Math.random() * 9000);
                document.getElementById('password').value = 'demo123';
                document.getElementById('remember').checked = true;
                
                // Trigger login and redirect
                const roleName = currentRole === 'driver' ? 'Driver' : 'Conductor';
                showNotification(`Demo ${roleName} login successful! Redirecting to dashboard...`, 'success');
                
                // Show loading on main button
                buttonText.textContent = "Demo Login...";
                loadingSpinner.style.display = "block";
                loginButton.disabled = true;
                
                // Redirect after short delay
                setTimeout(function() {
                    window.location.href = "38.Bus-Dashboard.html";
                }, 1500);
            };
            
            document.body.appendChild(quickLoginBtn);
        });