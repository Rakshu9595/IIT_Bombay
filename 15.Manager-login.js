 // Generate animated particles
        function createParticles() {
            const particlesContainer = document.getElementById('particles');
            const particleCount = 30;
            
            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.classList.add('particle');
                
                // Random size
                const size = Math.random() * 10 + 5;
                particle.style.width = `${size}px`;
                particle.style.height = `${size}px`;
                
                // Random position
                particle.style.left = `${Math.random() * 100}%`;
                
                // Random animation delay and duration
                const delay = Math.random() * 15;
                const duration = Math.random() * 10 + 15;
                particle.style.animationDelay = `${delay}s`;
                particle.style.animationDuration = `${duration}s`;
                
                // Random color
                const colors = [
                    'rgba(56, 182, 255, 0.6)',
                    'rgba(138, 43, 226, 0.6)',
                    'rgba(255, 255, 255, 0.6)',
                    'rgba(38, 208, 206, 0.6)'
                ];
                const color = colors[Math.floor(Math.random() * colors.length)];
                particle.style.backgroundColor = color;
                
                particlesContainer.appendChild(particle);
            }
        }
        
        // DOM elements
        const loginForm = document.getElementById('loginForm');
        const togglePassword = document.getElementById('togglePassword');
        const passwordField = document.getElementById('password');
        const loginButton = document.getElementById('loginButton');
        const btnText = document.getElementById('btnText');
        const successMessage = document.getElementById('successMessage');
        const usernameError = document.getElementById('username-error');
        const passwordError = document.getElementById('password-error');
        const usernameField = document.getElementById('username');
        
        // Create particles on load
        document.addEventListener('DOMContentLoaded', function() {
            createParticles();
            
            // Add entrance animation to input fields
            const inputs = document.querySelectorAll('.input-field');
            inputs.forEach((input, index) => {
                input.style.animation = `fadeIn 0.5s ease-out ${0.5 + (index * 0.1)}s both`;
            });
        });
        
        // Toggle password visibility
        togglePassword.addEventListener('click', function() {
            const type = passwordField.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordField.setAttribute('type', type);
            
            // Toggle eye icon
            this.innerHTML = type === 'password' 
                ? '<i class="far fa-eye"></i>' 
                : '<i class="far fa-eye-slash"></i>';
            
            // Add animation effect
            this.style.transform = 'translateY(-50%) scale(1.3)';
            setTimeout(() => {
                this.style.transform = 'translateY(-50%) scale(1)';
            }, 200);
        });
        
        // Form submission with validation
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Reset previous errors
            resetErrors();
            
            // Get form values
            const username = usernameField.value.trim();
            const password = passwordField.value.trim();
            
            let isValid = true;
            
            // Username validation
            if (username.length < 4) {
                showError(usernameField, usernameError, "Username must be at least 4 characters");
                isValid = false;
            }
            
            // Password validation
            const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
            if (!passwordRegex.test(password)) {
                showError(passwordField, passwordError, "Password must be 8+ chars with uppercase, lowercase and number");
                isValid = false;
            }
            
            // If valid, simulate login process
            if (isValid) {
                // Show loading state
                loginButton.classList.add('loading');
                btnText.style.visibility = 'hidden';
                
                // Simulate API call with delay
                setTimeout(() => {
                    // Hide loading state
                    loginButton.classList.remove('loading');
                    btnText.style.visibility = 'visible';
                    
                    // Show success message
                    successMessage.style.display = 'block';
                    
                    // Add confetti effect on success
                    createConfetti();
                    
                    // Reset form after successful login
                    setTimeout(() => {
                        loginForm.reset();
                        successMessage.style.display = 'none';
                        
                        // In a real application, this would redirect to the dashboard
                        // window.location.href = "dashboard.html";
                        
                        // For demo purposes, show a success modal
                        showSuccessModal();
                    }, 2500);
                }, 2000);
            }
        });
        
        // Helper function to show error
        function showError(inputElement, errorElement, message) {
            inputElement.classList.add('error-shake');
            errorElement.textContent = message;
            errorElement.style.display = 'block';
            
            // Remove error class after animation
            setTimeout(() => {
                inputElement.classList.remove('error-shake');
            }, 500);
        }
        
        // Helper function to reset errors
        function resetErrors() {
            const errorMessages = document.querySelectorAll('.error-message');
            const inputFields = document.querySelectorAll('.input-field');
            
            errorMessages.forEach(error => {
                error.style.display = 'none';
            });
            
            inputFields.forEach(field => {
                field.classList.remove('error-shake');
            });
        }
        
        // Create confetti effect on successful login
        function createConfetti() {
            const confettiCount = 100;
            const container = document.querySelector('.portal-container');
            
            for (let i = 0; i < confettiCount; i++) {
                const confetti = document.createElement('div');
                confetti.innerHTML = ['★', '✦', '❖', '⚝', '✧'][Math.floor(Math.random() * 5)];
                confetti.style.position = 'absolute';
                confetti.style.color = ['#1a2980', '#26d0ce', '#8a2be2', '#00d68f'][Math.floor(Math.random() * 4)];
                confetti.style.fontSize = Math.random() * 20 + 10 + 'px';
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.top = '-50px';
                confetti.style.opacity = '0';
                confetti.style.zIndex = '9999';
                confetti.style.pointerEvents = 'none';
                confetti.style.textShadow = '0 0 5px rgba(255,255,255,0.8)';
                
                container.appendChild(confetti);
                
                // Animate confetti
                const animation = confetti.animate([
                    { opacity: 0, transform: 'translateY(0) rotate(0deg)' },
                    { opacity: 1, transform: `translateY(${Math.random() * 300 + 100}px) rotate(${Math.random() * 360}deg)` }
                ], {
                    duration: Math.random() * 1000 + 1000,
                    easing: 'cubic-bezier(0.215, 0.610, 0.355, 1)'
                });
                
                // Remove confetti after animation
                animation.onfinish = () => confetti.remove();
            }
        }
        
        // Show success modal
        function showSuccessModal() {
            const modal = document.createElement('div');
            modal.innerHTML = `
                <div style="
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0,0,0,0.8);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    z-index: 10000;
                    animation: fadeIn 0.3s ease;
                ">
                    <div style="
                        background: white;
                        border-radius: 20px;
                        padding: 40px;
                        max-width: 500px;
                        width: 90%;
                        text-align: center;
                        box-shadow: 0 20px 60px rgba(0,0,0,0.5);
                        animation: successPop 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                    ">
                        <div style="
                            width: 80px;
                            height: 80px;
                            background: linear-gradient(135deg, #00d68f, #00b37d);
                            border-radius: 50%;
                            display: flex;
                            align-items: center;
                            justify-content: center;
                            margin: 0 auto 25px;
                            font-size: 36px;
                            color: white;
                        ">
                            <i class="fas fa-check"></i>
                        </div>
                        <h2 style="color: #2c3e50; margin-bottom: 15px;">Access Granted</h2>
                        <p style="color: #666; margin-bottom: 30px; line-height: 1.5;">
                            Welcome back, Manager! You've successfully authenticated. Redirecting to your secure zonal dashboard...
                        </p>
                        <button id="closeModal" style="
                            background: linear-gradient(90deg, #1a2980, #8a2be2);
                            color: white;
                            border: none;
                            border-radius: 10px;
                            padding: 15px 40px;
                            font-size: 16px;
                            font-weight: 600;
                            cursor: pointer;
                            transition: all 0.3s ease;
                        ">Continue to Dashboard</button>
                    </div>
                </div>
            `;
            
            document.body.appendChild(modal);
            
            // Close modal on button click
            modal.querySelector('#closeModal').addEventListener('click', function() {
                modal.style.animation = 'fadeIn 0.3s ease reverse';
                setTimeout(() => {
                    document.body.removeChild(modal);
                }, 300);
            });
        }
        
        // Add focus animations to input fields
        const inputFields = document.querySelectorAll('.input-field');
        inputFields.forEach(field => {
            field.addEventListener('focus', function() {
                this.parentElement.style.transform = 'scale(1.02)';
            });
            
            field.addEventListener('blur', function() {
                this.parentElement.style.transform = 'scale(1)';
            });
        });