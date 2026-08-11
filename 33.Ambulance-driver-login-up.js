 // Password visibility toggle
        const togglePassword = document.getElementById('togglePassword');
        const passwordInput = document.getElementById('password');
        const eyeIcon = togglePassword.querySelector('i');
        
        togglePassword.addEventListener('click', function() {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            
            // Toggle eye icon
            if (type === 'text') {
                eyeIcon.classList.remove('fa-eye');
                eyeIcon.classList.add('fa-eye-slash');
            } else {
                eyeIcon.classList.remove('fa-eye-slash');
                eyeIcon.classList.add('fa-eye');
            }
        });

        // Form submission with validation
        const loginForm = document.getElementById('loginForm');
        const btnText = document.getElementById('btnText');
        const loadingIcon = document.getElementById('loadingIcon');
        const successAnimation = document.getElementById('successAnimation');
        
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const remember = document.getElementById('remember').checked;
            
            // Show loading state
            btnText.textContent = "Authenticating...";
            loadingIcon.style.display = "inline-block";
            loginForm.querySelector('.login-btn').disabled = true;
            
            // Simple validation
            if (!email || !password) {
                showMessage('Please fill in all fields', 'error');
                resetButton();
                return;
            }
            
            if (!validateEmail(email)) {
                showMessage('Please enter a valid email address', 'error');
                resetButton();
                return;
            }
            
            // Simulate API call delay
            setTimeout(() => {
                // Hide form and show success animation
                loginForm.style.display = 'none';
                successAnimation.style.display = 'block';
                
                // In a real application, you would send this data to a server
                console.log('Login attempt with:', {email, password, remember});
                
                // Simulate redirect after 2 seconds
                setTimeout(() => {
                    showMessage('Welcome to SparkFlow!', 'success');
                    // Redirect would happen here
                    // window.location.href = '/dashboard';
                }, 2000);
            }, 1500);
        });

        function resetButton() {
            btnText.textContent = "Sign In";
            loadingIcon.style.display = "none";
            loginForm.querySelector('.login-btn').disabled = false;
        }

        // Email validation helper
        function validateEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        }

        // Show temporary message
        function showMessage(text, type) {
            // Remove existing message if any
            const existingMessage = document.querySelector('.message');
            if (existingMessage) {
                existingMessage.remove();
            }
            
            // Create message element
            const message = document.createElement('div');
            message.className = `message ${type}`;
            message.textContent = text;
            message.style.cssText = `
                position: fixed;
                top: 25px;
                right: 25px;
                padding: 18px 30px;
                border-radius: 12px;
                color: white;
                font-weight: 600;
                z-index: 1000;
                box-shadow: 0 8px 25px rgba(0,0,0,0.2);
                animation: slideIn 0.5s ease-out;
                background: ${type === 'error' ? 'linear-gradient(45deg, #ff416c, #ff4b2b)' : 'linear-gradient(45deg, #4bb71b, #3a9c0f)'};
                max-width: 350px;
            `;
            
            document.body.appendChild(message);
            
            // Remove message after 4 seconds
            setTimeout(() => {
                message.style.animation = 'slideOut 0.5s ease-out forwards';
                setTimeout(() => message.remove(), 500);
            }, 4000);
        }

        // Add CSS for message animations
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%) translateY(-20px); opacity: 0; }
                to { transform: translateX(0) translateY(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0) translateY(0); opacity: 1; }
                to { transform: translateX(100%) translateY(-20px); opacity: 0; }
            }
        `;
        document.head.appendChild(style);

        // Add focus effects to inputs
        document.querySelectorAll('.input-field').forEach(input => {
            input.addEventListener('focus', function() {
                this.parentElement.classList.add('focused');
            });
            
            input.addEventListener('blur', function() {
                if (!this.value) {
                    this.parentElement.classList.remove('focused');
                }
            });
            
            // Trigger label animation if input has value on page load
            if (input.value) {
                input.dispatchEvent(new Event('input'));
            }
        });

        // Social login button interactions
        document.querySelectorAll('.social-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const platform = this.classList.contains('google') ? 'Google' : 
                               this.classList.contains('facebook') ? 'Facebook' : 'Twitter';
                
                showMessage(`Signing in with ${platform}...`, 'success');
                
                // Animate the clicked button
                this.style.transform = 'scale(0.9)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 200);
            });
        });

        // Add placeholder for demo
        window.addEventListener('load', function() {
            // Set demo email and password (for demo purposes only)
            document.getElementById('email').value = "hello@sparkflow.com";
            document.getElementById('password').value = "••••••••";
            
            // Trigger the label animation for demo values
            document.querySelectorAll('.input-field').forEach(input => {
                if (input.value) {
                    input.dispatchEvent(new Event('input'));
                }
            });
        });