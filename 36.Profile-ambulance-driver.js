        // Tab Switching Functionality
        document.querySelectorAll('.tab-btn').forEach(button => {
            button.addEventListener('click', () => {
                // Remove active class from all tabs and content
                document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
                document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
                
                // Add active class to clicked tab
                button.classList.add('active');
                
                // Show corresponding content
                const tabId = button.getAttribute('data-tab');
                document.getElementById(`${tabId}-tab`).classList.add('active');
            });
        });

        // Edit Toggle Functionality
        const editDriverBtn = document.getElementById('editDriverBtn');
        const driverForm = document.getElementById('driverForm');
        const formControls = driverForm.querySelectorAll('.form-control, select');
        const cancelBtn = document.getElementById('cancelBtn');
        const saveDraftBtn = document.getElementById('saveDraftBtn');
        const submitUpdateBtn = document.getElementById('submitUpdateBtn');
        const requestVerificationBtn = document.getElementById('requestVerificationBtn');

        let isEditing = false;

        editDriverBtn.addEventListener('click', () => {
            isEditing = !isEditing;
            
            if (isEditing) {
                // Enable editing
                formControls.forEach(control => control.disabled = false);
                editDriverBtn.innerHTML = '<i class="fas fa-lock"></i> Lock Editing';
                editDriverBtn.style.background = 'var(--warning-orange)';
                
                // Show action buttons
                cancelBtn.style.display = 'flex';
                saveDraftBtn.style.display = 'flex';
                submitUpdateBtn.style.display = 'flex';
                requestVerificationBtn.style.display = 'none';
            } else {
                // Disable editing
                formControls.forEach(control => control.disabled = true);
                editDriverBtn.innerHTML = '<i class="fas fa-edit"></i> Edit Information';
                editDriverBtn.style.background = 'var(--emergency-blue)';
                
                // Hide action buttons
                cancelBtn.style.display = 'none';
                saveDraftBtn.style.display = 'none';
                submitUpdateBtn.style.display = 'none';
                requestVerificationBtn.style.display = 'flex';
            }
        });

        // Cancel button functionality
        cancelBtn.addEventListener('click', () => {
            if (confirm('Are you sure? All unsaved changes will be lost.')) {
                // Reset form to original values
                formControls.forEach(control => control.disabled = true);
                editDriverBtn.innerHTML = '<i class="fas fa-edit"></i> Edit Information';
                editDriverBtn.style.background = 'var(--emergency-blue)';
                
                // Reset button visibility
                cancelBtn.style.display = 'none';
                saveDraftBtn.style.display = 'none';
                submitUpdateBtn.style.display = 'none';
                requestVerificationBtn.style.display = 'flex';
                
                isEditing = false;
                
                // Show success message
                showNotification('Changes discarded successfully', 'info');
            }
        });

        // Save draft functionality
        saveDraftBtn.addEventListener('click', () => {
            // In a real app, this would save to local storage or backend
            showNotification('Draft saved successfully', 'success');
        });

        // Submit for verification
        submitUpdateBtn.addEventListener('click', () => {
            if (confirm('Submit these changes for official verification? This will trigger a review process.')) {
                // Disable form
                formControls.forEach(control => control.disabled = true);
                editDriverBtn.innerHTML = '<i class="fas fa-edit"></i> Edit Information';
                editDriverBtn.style.background = 'var(--emergency-blue)';
                
                // Reset button visibility
                cancelBtn.style.display = 'none';
                saveDraftBtn.style.display = 'none';
                submitUpdateBtn.style.display = 'none';
                requestVerificationBtn.style.display = 'flex';
                
                isEditing = false;
                
                // Show success message
                showNotification('Profile submitted for verification! Status will update soon.', 'success');
            }
        });

        // Request re-verification
        requestVerificationBtn.addEventListener('click', () => {
            if (confirm('Request a full re-verification of your profile? This may take 24-48 hours.')) {
                showNotification('Re-verification requested. You will be notified when complete.', 'info');
            }
        });

        // File upload functionality
        document.getElementById('photoUpload').addEventListener('click', () => {
            if (isEditing) {
                // Create file input
                const fileInput = document.createElement('input');
                fileInput.type = 'file';
                fileInput.accept = 'image/*';
                
                fileInput.addEventListener('change', (e) => {
                    const file = e.target.files[0];
                    if (file) {
                        // In a real app, upload the file
                        showNotification(`File "${file.name}" selected for upload`, 'success');
                    }
                });
                
                fileInput.click();
            } else {
                showNotification('Please enable editing mode to upload files', 'warning');
            }
        });

        // Notification function
        function showNotification(message, type) {
            // Create notification element
            const notification = document.createElement('div');
            notification.className = `notification ${type}`;
            notification.innerHTML = `
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
                <span>${message}</span>
            `;
            
            // Style the notification
            notification.style.cssText = `
                position: fixed;
                top: 100px;
                right: 20px;
                background: ${type === 'success' ? 'var(--success-green)' : type === 'warning' ? 'var(--warning-orange)' : 'var(--emergency-blue)'};
                color: white;
                padding: 15px 25px;
                border-radius: 10px;
                display: flex;
                align-items: center;
                gap: 10px;
                box-shadow: var(--shadow);
                z-index: 10000;
                animation: slideInRight 0.3s ease-out;
            `;
            
            // Add to page
            document.body.appendChild(notification);
            
            // Remove after 3 seconds
            setTimeout(() => {
                notification.style.animation = 'slideOutRight 0.3s ease-out';
                setTimeout(() => notification.remove(), 300);
            }, 3000);
            
            // Add keyframes for animation
            if (!document.querySelector('#notification-styles')) {
                const style = document.createElement('style');
                style.id = 'notification-styles';
                style.textContent = `
                    @keyframes slideInRight {
                        from { transform: translateX(100%); opacity: 0; }
                        to { transform: translateX(0); opacity: 1; }
                    }
                    @keyframes slideOutRight {
                        from { transform: translateX(0); opacity: 1; }
                        to { transform: translateX(100%); opacity: 0; }
                    }
                `;
                document.head.appendChild(style);
            }
        }

        // Form validation for required fields
        document.querySelectorAll('.required').forEach(label => {
            const input = document.getElementById(label.getAttribute('for'));
            if (input) {
                input.addEventListener('blur', () => {
                    if (!input.value.trim() && isEditing) {
                        input.style.borderColor = 'var(--emergency-red)';
                    } else {
                        input.style.borderColor = '#e0e0e0';
                    }
                });
            }
        });