 document.getElementById('driverForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const formData = {
                fullName: document.getElementById('fullName').value,
                ambulanceReg: document.getElementById('ambulanceReg').value,
                licenseNumber: document.getElementById('licenseNumber').value,
                phoneNumber: document.getElementById('phoneNumber').value,
                email: document.getElementById('email').value,
                hospitalName: document.getElementById('hospitalName').value,
                notes: document.getElementById('notes').value
            };
            
            // Simple validation
            const phoneRegex = /^[0-9]{10}$/;
            if (!phoneRegex.test(formData.phoneNumber.replace(/\D/g, ''))) {
                alert('Please enter a valid 10-digit phone number');
                return;
            }
            
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(formData.email)) {
                alert('Please enter a valid email address');
                return;
            }
            
            // In a real application, you would send this data to a server
            // For demonstration, we'll show a success message
            const submitBtn = document.querySelector('.submit-btn');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
            submitBtn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                alert(`Thank you ${formData.fullName}! Your registration as an ambulance driver has been submitted successfully. Our team will contact you shortly for verification.`);
                
                // Reset form
                document.getElementById('driverForm').reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Add a success animation
                const card = document.querySelector('.card');
                card.style.transform = 'translateY(-10px)';
                setTimeout(() => {
                    card.style.transform = 'translateY(0)';
                }, 300);
            }, 1500);
        });
        
        // Add some interactive animations to form inputs
        const inputs = document.querySelectorAll('input, select');
        inputs.forEach(input => {
            input.addEventListener('focus', function() {
                this.parentElement.style.transform = 'scale(1.02)';
            });
            
            input.addEventListener('blur', function() {
                this.parentElement.style.transform = 'scale(1)';
            });
        });