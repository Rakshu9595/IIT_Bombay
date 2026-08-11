// Initialize animations when page loads
        document.addEventListener('DOMContentLoaded', function() {
            // Animate config cards one by one
            const configCards = document.querySelectorAll('.config-card');
            configCards.forEach((card, index) => {
                setTimeout(() => {
                    card.classList.add('animated');
                }, 300 * (index + 1));
            });

            // Add hover effect to cards
            configCards.forEach(card => {
                card.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-10px)';
                });
                
                card.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0)';
                });
            });

            // Initialize slider values
            updateSliderValue('device-limit', document.getElementById('device-limit').value);
            updateSliderValue('confidence-threshold', document.getElementById('confidence-threshold').value);
            updateSliderValue('anomaly-detection', document.getElementById('anomaly-detection').value);
        });

        // Function to update slider value display
        function updateSliderValue(sliderId, value) {
            const valueElement = document.getElementById(`${sliderId}-value`);
            
            if (sliderId === 'confidence-threshold') {
                valueElement.textContent = `${value}%`;
                // Change color based on value
                if (value > 90) {
                    valueElement.style.background = 'var(--success-color)';
                } else if (value > 75) {
                    valueElement.style.background = 'var(--warning-color)';
                } else {
                    valueElement.style.background = 'var(--danger-color)';
                }
            } else if (sliderId === 'anomaly-detection') {
                valueElement.textContent = `${value}/10`;
                // Change color based on value
                if (value > 8) {
                    valueElement.style.background = 'var(--danger-color)';
                } else if (value > 5) {
                    valueElement.style.background = 'var(--warning-color)';
                } else {
                    valueElement.style.background = 'var(--success-color)';
                }
            } else {
                valueElement.textContent = value;
            }
        }

        // Function to copy API key
        function copyApiKey(keyType) {
            const keyDisplay = document.getElementById(`${keyType}-key-display`);
            const keyText = keyDisplay.textContent;
            
            // Create a temporary textarea to copy from
            const tempTextArea = document.createElement('textarea');
            tempTextArea.value = keyText;
            document.body.appendChild(tempTextArea);
            tempTextArea.select();
            document.execCommand('copy');
            document.body.removeChild(tempTextArea);
            
            // Visual feedback
            const copyBtn = event.currentTarget;
            const originalText = copyBtn.innerHTML;
            copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
            copyBtn.style.background = 'var(--success-color)';
            
            setTimeout(() => {
                copyBtn.innerHTML = originalText;
                copyBtn.style.background = '';
            }, 2000);
        }

        // Save button functionality
        document.getElementById('save-btn').addEventListener('click', function() {
            // Show saving animation
            const saveBtn = this;
            const originalText = saveBtn.innerHTML;
            saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';
            saveBtn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                // Success feedback
                saveBtn.innerHTML = '<i class="fas fa-check"></i> Saved Successfully!';
                saveBtn.style.background = 'var(--success-color)';
                
                // Show success message
                showNotification('All configurations have been saved successfully!', 'success');
                
                // Reset button after delay
                setTimeout(() => {
                    saveBtn.innerHTML = originalText;
                    saveBtn.style.background = '';
                    saveBtn.disabled = false;
                }, 3000);
            }, 1500);
        });

        // Reset button functionality
        document.getElementById('reset-btn').addEventListener('click', function() {
            if (confirm('Are you sure you want to reset all configurations to default values?')) {
                // Show resetting animation
                const resetBtn = this;
                const originalText = resetBtn.innerHTML;
                resetBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Resetting...';
                resetBtn.disabled = true;
                
                // Simulate reset process
                setTimeout(() => {
                    // Reset all values to defaults
                    document.getElementById('api-autorenew').checked = true;
                    document.getElementById('iot-status').checked = true;
                    document.getElementById('device-limit').value = 25;
                    document.getElementById('data-interval').value = '30';
                    document.getElementById('iot-security').value = 'tls12';
                    document.getElementById('confidence-threshold').value = 85;
                    document.getElementById('anomaly-detection').value = 7;
                    document.getElementById('auto-learning').checked = true;
                    document.getElementById('decision-logging').value = 'standard';
                    
                    // Update slider displays
                    updateSliderValue('device-limit', 25);
                    updateSliderValue('confidence-threshold', 85);
                    updateSliderValue('anomaly-detection', 7);
                    
                    // Success feedback
                    resetBtn.innerHTML = '<i class="fas fa-check"></i> Reset Complete!';
                    resetBtn.style.background = 'var(--success-color)';
                    
                    // Show success message
                    showNotification('All configurations have been reset to default values!', 'info');
                    
                    // Reset button after delay
                    setTimeout(() => {
                        resetBtn.innerHTML = originalText;
                        resetBtn.style.background = '';
                        resetBtn.disabled = false;
                    }, 3000);
                }, 1500);
            }
        });

        // Function to show notification
        function showNotification(message, type) {
            // Create notification element
            const notification = document.createElement('div');
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 15px 25px;
                border-radius: 12px;
                color: white;
                font-weight: 500;
                z-index: 1000;
                box-shadow: 0 10px 25px rgba(0,0,0,0.2);
                animation: slideInRight 0.5s ease-out, fadeOut 0.5s ease-out 2.5s forwards;
            `;
            
            // Set color based on type
            if (type === 'success') {
                notification.style.background = 'var(--success-color)';
            } else if (type === 'error') {
                notification.style.background = 'var(--danger-color)';
            } else {
                notification.style.background = 'var(--primary-color)';
            }
            
            notification.textContent = message;
            document.body.appendChild(notification);
            
            // Remove notification after animation
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 3000);
        }

        // Add CSS for notification animations
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            @keyframes fadeOut {
                from {
                    opacity: 1;
                }
                to {
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);