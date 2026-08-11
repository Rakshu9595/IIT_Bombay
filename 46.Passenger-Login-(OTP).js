 document.addEventListener('DOMContentLoaded', function() {
            // DOM Elements
            const phoneForm = document.getElementById('phoneForm');
            const otpForm = document.getElementById('otpForm');
            const successMessage = document.getElementById('successMessage');
            const generalLoading = document.getElementById('generalLoading');
            const phoneInput = document.getElementById('phone');
            const phoneNumberDisplay = document.getElementById('phoneNumberDisplay');
            const sendOtpBtn = document.getElementById('sendOtpBtn');
            const sendOtpLoading = document.getElementById('sendOtpLoading');
            const sendOtpBtnText = sendOtpBtn.querySelector('.btn-text');
            const verifyOtpBtn = document.getElementById('verifyOtpBtn');
            const verifyOtpLoading = document.getElementById('verifyOtpLoading');
            const verifyOtpBtnText = verifyOtpBtn.querySelector('.btn-text');
            const otpInputs = document.querySelectorAll('.otp-input');
            const resendOtpLink = document.getElementById('resendOtp');
            const backToPhoneLink = document.getElementById('backToPhone');
            const countdownElement = document.getElementById('countdown');
            
            // Variables
            let countdown;
            let timeLeft = 120; // 2 minutes in seconds
            let phoneNumber = '';
            
            // Format phone number as user types for Indian numbers
            phoneInput.addEventListener('input', function(e) {
                let value = e.target.value.replace(/\D/g, '');
                
                // Ensure it starts with +91 and remove any additional 91s
                if (!value.startsWith('91')) {
                    value = '91' + value;
                }
                
                // Keep only 12 digits total (+91 plus 10-digit number)
                if (value.length > 12) value = value.substring(0, 12);
                
                // Format as +91 XXXXX XXXXX
                if (value.length <= 2) {
                    e.target.value = '+91';
                } else {
                    const phoneDigits = value.substring(2); // Remove the 91
                    if (phoneDigits.length <= 5) {
                        e.target.value = `+91 ${phoneDigits}`;
                    } else {
                        e.target.value = `+91 ${phoneDigits.substring(0,5)} ${phoneDigits.substring(5,10)}`;
                    }
                }
            });
            
            // Validate Indian phone number format
            function validateIndianPhoneNumber(phone) {
                const digits = phone.replace(/\D/g, '').substring(2); // Remove +91
                // Check length is 10 digits and first digit is between 6-9 (Indian mobile numbers)
                return digits.length === 10 && /^[6789]/.test(digits);
            }
            
            // Handle phone form submission
            document.getElementById('loginForm').addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Get and validate phone number
                phoneNumber = phoneInput.value.trim();
                
                // Validate Indian mobile number format
                if (!validateIndianPhoneNumber(phoneNumber)) {
                    phoneInput.style.borderColor = '#dc3545';
                    phoneInput.classList.add('shake');
                    
                    // Show error message
                    const errorMsg = document.createElement('div');
                    errorMsg.style.color = '#dc3545';
                    errorMsg.style.fontSize = '12px';
                    errorMsg.style.marginTop = '5px';
                    errorMsg.innerHTML = 'Please enter a valid 10-digit Indian mobile number (starting with 6,7,8,9)';
                    
                    // Remove any existing error message
                    const existingError = phoneInput.parentNode.parentNode.querySelector('.error-message');
                    if (existingError) {
                        existingError.remove();
                    }
                    
                    errorMsg.className = 'error-message';
                    phoneInput.parentNode.parentNode.appendChild(errorMsg);
                    
                    setTimeout(() => {
                        phoneInput.classList.remove('shake');
                    }, 500);
                    return;
                }
                
                // Remove error message if exists
                const existingError = phoneInput.parentNode.parentNode.querySelector('.error-message');
                if (existingError) {
                    existingError.remove();
                }
                
                // Show loading state
                sendOtpBtnText.style.display = 'none';
                sendOtpLoading.style.display = 'block';
                sendOtpBtn.disabled = true;
                
                // Simulate API call to send OTP
                setTimeout(() => {
                    // Hide phone form, show OTP form
                    phoneForm.style.display = 'none';
                    otpForm.style.display = 'block';
                    
                    // Display phone number in a clean format
                    const cleanNumber = phoneNumber.replace(/\D/g, '').substring(2);
                    phoneNumberDisplay.textContent = `+91 ${cleanNumber.substring(0,5)} ${cleanNumber.substring(5)}`;
                    
                    // Reset button state
                    sendOtpBtnText.style.display = 'inline';
                    sendOtpLoading.style.display = 'none';
                    sendOtpBtn.disabled = false;
                    
                    // Start countdown timer
                    startCountdown();
                    
                    // Focus first OTP input
                    otpInputs[0].focus();
                }, 1500);
            });
            
            // Handle OTP input navigation
            otpInputs.forEach((input, index) => {
                input.addEventListener('input', function(e) {
                    // Only allow digits
                    this.value = this.value.replace(/\D/g, '');
                    
                    // Mark as filled
                    if (this.value) {
                        this.classList.add('filled');
                    } else {
                        this.classList.remove('filled');
                    }
                    
                    // Auto-focus next input if current is filled
                    if (this.value && index < otpInputs.length - 1) {
                        otpInputs[index + 1].focus();
                    }
                    
                    // Enable verify button if all inputs are filled
                    const allFilled = Array.from(otpInputs).every(input => input.value);
                    verifyOtpBtn.disabled = !allFilled;
                });
                
                // Handle backspace
                input.addEventListener('keydown', function(e) {
                    if (e.key === 'Backspace' && !this.value && index > 0) {
                        otpInputs[index - 1].focus();
                    }
                });
                
                // Handle paste
                input.addEventListener('paste', function(e) {
                    e.preventDefault();
                    const pastedData = e.clipboardData.getData('text').replace(/\D/g, '');
                    
                    if (pastedData.length === 6) {
                        // Fill all OTP inputs with pasted data
                        for (let i = 0; i < 6; i++) {
                            otpInputs[i].value = pastedData[i] || '';
                            otpInputs[i].classList.add('filled');
                        }
                        // Focus last input
                        otpInputs[5].focus();
                        // Enable verify button
                        verifyOtpBtn.disabled = false;
                    }
                });
            });
            
            // Handle OTP verification
            verifyOtpBtn.addEventListener('click', function() {
                // Get OTP value
                const otp = Array.from(otpInputs).map(input => input.value).join('');
                
                if (otp.length !== 6) {
                    // Shake OTP inputs
                    otpInputs.forEach(input => {
                        input.classList.add('shake');
                    });
                    
                    setTimeout(() => {
                        otpInputs.forEach(input => {
                            input.classList.remove('shake');
                        });
                    }, 500);
                    
                    return;
                }
                
                // Show loading state
                verifyOtpBtnText.style.display = 'none';
                verifyOtpLoading.style.display = 'block';
                verifyOtpBtn.disabled = true;
                verifyOtpBtn.classList.remove('pulse');
                
                // Simulate OTP verification API call
                setTimeout(() => {
                    // Hide OTP form, show success message
                    otpForm.style.display = 'none';
                    successMessage.style.display = 'block';
                    
                    // Reset button state
                    verifyOtpBtnText.style.display = 'inline';
                    verifyOtpLoading.style.display = 'none';
                    
                    // Simulate redirect after 2 seconds
                    setTimeout(() => {
                        successMessage.innerHTML += `
                            <div style="margin-top: 20px;">
                                <div class="spinner" style="width: 20px; height: 20px; border-width: 2px; display: inline-block; margin-right: 10px;"></div>
                                <span>Redirecting now...</span>
                            </div>
                        `;
                        
                        // In a real app, this would redirect to the dashboard
                        // window.location.href = '/dashboard';
                    }, 2000);
                }, 2000);
            });
            
            // Handle resend OTP
            resendOtpLink.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Show loading state briefly
                generalLoading.style.display = 'block';
                otpForm.style.opacity = '0.5';
                
                // Simulate resend API call
                setTimeout(() => {
                    generalLoading.style.display = 'none';
                    otpForm.style.opacity = '1';
                    
                    // Reset OTP inputs
                    otpInputs.forEach(input => {
                        input.value = '';
                        input.classList.remove('filled');
                    });
                    
                    // Refocus first input
                    otpInputs[0].focus();
                    
                    // Reset and restart timer
                    clearInterval(countdown);
                    timeLeft = 120;
                    updateCountdown();
                    startCountdown();
                    
                    // Show brief notification
                    const originalText = resendOtpLink.textContent;
                    resendOtpLink.textContent = 'OTP Sent!';
                    resendOtpLink.style.color = 'var(--success)';
                    
                    setTimeout(() => {
                        resendOtpLink.textContent = originalText;
                        resendOtpLink.style.color = 'var(--primary)';
                    }, 2000);
                }, 1000);
            });
            
            // Handle back to phone number
            backToPhoneLink.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Hide OTP form, show phone form
                otpForm.style.display = 'none';
                phoneForm.style.display = 'block';
                
                // Clear OTP inputs
                otpInputs.forEach(input => {
                    input.value = '';
                    input.classList.remove('filled');
                });
                
                // Reset timer
                clearInterval(countdown);
                timeLeft = 120;
                updateCountdown();
                
                // Reset button
                verifyOtpBtn.disabled = true;
                verifyOtpBtn.classList.add('pulse');
            });
            
            // Countdown timer functions
            function startCountdown() {
                countdown = setInterval(() => {
                    timeLeft--;
                    updateCountdown();
                    
                    if (timeLeft <= 0) {
                        clearInterval(countdown);
                        countdownElement.textContent = '00:00';
                        countdownElement.style.color = '#dc3545';
                        
                        // Disable verify button
                        verifyOtpBtn.disabled = true;
                        verifyOtpBtn.style.opacity = '0.7';
                        verifyOtpBtn.classList.remove('pulse');
                    }
                }, 1000);
            }
            
            function updateCountdown() {
                const minutes = Math.floor(timeLeft / 60);
                const seconds = timeLeft % 60;
                countdownElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            }
            
            // Initialize
            updateCountdown();
            
            // Set initial placeholder with Indian format
            phoneInput.placeholder = "+91 98765 43210";
            
            // Pre-focus on phone input for better UX
            setTimeout(() => {
                phoneInput.focus();
            }, 100);
        });