 // Animate progress fill
        document.addEventListener('DOMContentLoaded', function() {
            const progressFill = document.getElementById('progressFill');
            progressFill.style.width = '60%';
            
            // Simulate real-time progress update
            setTimeout(() => {
                const activeStep = document.querySelector('.step-icon.active');
                activeStep.style.animation = 'pulse 2s infinite';
            }, 1000);
            
            // Search form submission
            const searchForm = document.querySelector('.search-form');
            const complaintIdInput = document.getElementById('complaintId');
            
            searchForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const complaintId = complaintIdInput.value.trim();
                
                if (complaintId) {
                    // Show loading state
                    const submitBtn = searchForm.querySelector('.search-btn');
                    const originalText = submitBtn.innerHTML;
                    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Tracking...';
                    submitBtn.disabled = true;
                    
                    // Simulate API call
                    setTimeout(() => {
                        // In a real app, you would fetch complaint data here
                        // For demo, we'll just show an alert and reset
                        alert(`Tracking complaint: ${complaintId}\n\nThis is a demo. In a real application, this would fetch and display complaint data.`);
                        
                        submitBtn.innerHTML = originalText;
                        submitBtn.disabled = false;
                    }, 1500);
                } else {
                    complaintIdInput.focus();
                }
            });
            
            // Add hover effects to progress steps
            const stepIcons = document.querySelectorAll('.step-icon');
            stepIcons.forEach(icon => {
                icon.addEventListener('mouseenter', function() {
                    if (!this.classList.contains('active') && !this.classList.contains('completed')) {
                        this.style.transform = 'scale(1.05)';
                        this.style.borderColor = '#2d5cc2';
                    }
                });
                
                icon.addEventListener('mouseleave', function() {
                    if (!this.classList.contains('active') && !this.classList.contains('completed')) {
                        this.style.transform = 'scale(1)';
                        this.style.borderColor = '#e0e0e0';
                    }
                });
            });
            
            // Simulate real-time updates every 10 seconds
            setInterval(() => {
                // Randomly update the progress (for demo purposes)
                const randomProgress = Math.min(90, 60 + Math.random() * 20);
                progressFill.style.width = `${randomProgress}%`;
                
                // Update active step time
                const activeTimeElement = document.querySelector('.step-icon.active').parentElement.querySelector('.time');
                const now = new Date();
                const timeString = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
                activeTimeElement.textContent = `Updated: ${timeString}`;
            }, 10000);
        });