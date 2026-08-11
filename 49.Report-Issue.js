  // DOM Elements
        const mediaTypes = document.querySelectorAll('.media-type');
        const uploadArea = document.getElementById('uploadArea');
        const filePreview = document.getElementById('filePreview');
        const complaintForm = document.getElementById('complaintForm');
        const issueType = document.getElementById('issueType');
        const complaintText = document.getElementById('complaintText');
        
        // Media Type Selection
        mediaTypes.forEach(type => {
            type.addEventListener('click', () => {
                // Remove active class from all
                mediaTypes.forEach(t => t.classList.remove('active'));
                // Add active class to clicked
                type.classList.add('active');
                
                // Update upload area text based on selection
                const mediaType = type.getAttribute('data-type');
                updateUploadArea(mediaType);
            });
        });
        
        // Update upload area based on media type
        function updateUploadArea(type) {
            const uploadIcon = uploadArea.querySelector('i');
            const uploadText = uploadArea.querySelector('p');
            const uploadSubtext = uploadArea.querySelectorAll('p')[1];
            
            if (type === 'photo') {
                uploadIcon.className = 'fas fa-camera';
                uploadText.innerHTML = 'Drag & drop photos here or <span>browse</span>';
                uploadSubtext.textContent = 'Supports: JPG, PNG, GIF (Max 10MB)';
            } else if (type === 'audio') {
                uploadIcon.className = 'fas fa-microphone';
                uploadText.innerHTML = 'Drag & drop audio files here or <span>browse</span>';
                uploadSubtext.textContent = 'Supports: MP3, WAV, M4A (Max 10MB)';
            } else {
                uploadIcon.className = 'fas fa-cloud-upload-alt';
                uploadText.innerHTML = 'Drag & drop files here or <span>browse</span>';
                uploadSubtext.textContent = 'Supports: JPG, PNG, MP3, WAV (Max 10MB)';
            }
        }
        
        // File Upload Simulation
        let fileCounter = 0;
        
        uploadArea.addEventListener('click', () => {
            // In a real app, this would trigger a file input dialog
            // For demo, we'll simulate adding a file
            const activeType = document.querySelector('.media-type.active').getAttribute('data-type');
            addSimulatedFile(activeType);
        });
        
        // Drag and drop simulation
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.style.borderColor = 'var(--secondary)';
            uploadArea.style.backgroundColor = 'rgba(67, 97, 238, 0.05)';
        });
        
        uploadArea.addEventListener('dragleave', () => {
            uploadArea.style.borderColor = 'var(--primary)';
            uploadArea.style.backgroundColor = 'transparent';
        });
        
        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.style.borderColor = 'var(--primary)';
            uploadArea.style.backgroundColor = 'transparent';
            
            const activeType = document.querySelector('.media-type.active').getAttribute('data-type');
            addSimulatedFile(activeType);
        });
        
        function addSimulatedFile(type) {
            fileCounter++;
            
            // Determine file icon and name based on type
            let fileIcon, fileName;
            
            if (type === 'photo') {
                fileIcon = 'fas fa-image';
                fileName = `photo_${fileCounter}.jpg`;
            } else if (type === 'audio') {
                fileIcon = 'fas fa-file-audio';
                fileName = `recording_${fileCounter}.mp3`;
            } else {
                fileIcon = 'fas fa-file';
                fileName = `file_${fileCounter}.txt`;
            }
            
            // Create file preview element
            const fileItem = document.createElement('div');
            fileItem.className = 'file-item';
            fileItem.innerHTML = `
                <i class="${fileIcon}"></i>
                <span>${fileName}</span>
                <button class="remove-file" data-id="${fileCounter}">
                    <i class="fas fa-times"></i>
                </button>
            `;
            
            // Add to preview area
            filePreview.appendChild(fileItem);
            
            // Add animation
            fileItem.style.animation = 'fadeIn 0.5s ease-out';
            
            // Add remove functionality
            const removeBtn = fileItem.querySelector('.remove-file');
            removeBtn.addEventListener('click', () => {
                fileItem.style.animation = 'fadeOut 0.3s ease-out';
                setTimeout(() => {
                    filePreview.removeChild(fileItem);
                }, 300);
            });
            
            // Show notification
            showNotification(`File "${fileName}" added successfully!`, 'success');
        }
        
        // Form Submission
        complaintForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Form validation
            if (!issueType.value) {
                showNotification('Please select an issue type', 'error');
                issueType.focus();
                return;
            }
            
            if (!complaintText.value.trim()) {
                showNotification('Please describe your issue', 'error');
                complaintText.focus();
                return;
            }
            
            // In a real app, this would submit to a server
            // For demo, we'll show a success message
            const submitBtn = complaintForm.querySelector('.submit-btn');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
            submitBtn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                showNotification('Complaint submitted successfully! It has been logged to the admin dashboard.', 'success');
                
                // Reset form
                complaintForm.reset();
                filePreview.innerHTML = '';
                mediaTypes[0].click(); // Reset to text type
                
                // Reset button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Add a new complaint to the dashboard preview
                addNewComplaintToDashboard();
            }, 1500);
        });
        
        // Add a new complaint to the dashboard preview
        function addNewComplaintToDashboard() {
            const dashboardContent = document.querySelector('.dashboard-content');
            const newComplaint = document.createElement('div');
            newComplaint.className = 'complaint-card';
            newComplaint.innerHTML = `
                <div class="complaint-header">
                    <span class="complaint-id">#COMP-2023-0${Math.floor(Math.random() * 90 + 10)}</span>
                    <span class="complaint-status" style="background: var(--warning);">New</span>
                </div>
                <p class="complaint-text">${complaintText.value.substring(0, 100)}${complaintText.value.length > 100 ? '...' : ''}</p>
                <div class="complaint-footer">
                    <span><i class="far fa-clock"></i> Just now</span>
                    <span><i class="fas fa-user"></i> You</span>
                </div>
            `;
            
            // Add to top of dashboard
            dashboardContent.prepend(newComplaint);
            
            // Add animation
            newComplaint.style.animation = 'fadeInUp 0.5s ease-out';
        }
        
        // Show notification
        function showNotification(message, type) {
            // Remove existing notification
            const existingNotification = document.querySelector('.notification');
            if (existingNotification) {
                existingNotification.remove();
            }
            
            // Create notification element
            const notification = document.createElement('div');
            notification.className = `notification ${type}`;
            notification.textContent = message;
            
            // Style the notification
            notification.style.position = 'fixed';
            notification.style.top = '20px';
            notification.style.right = '20px';
            notification.style.padding = '15px 25px';
            notification.style.borderRadius = '10px';
            notification.style.color = 'white';
            notification.style.fontWeight = '500';
            notification.style.zIndex = '1000';
            notification.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
            notification.style.animation = 'fadeInDown 0.3s ease-out';
            
            if (type === 'success') {
                notification.style.background = 'var(--success)';
            } else if (type === 'error') {
                notification.style.background = 'var(--danger)';
            } else {
                notification.style.background = 'var(--primary)';
            }
            
            // Add to page
            document.body.appendChild(notification);
            
            // Remove after 3 seconds
            setTimeout(() => {
                notification.style.animation = 'fadeOut 0.3s ease-out';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.parentNode.removeChild(notification);
                    }
                }, 300);
            }, 3000);
        }
        
        // Initialize page with some interactions
        document.addEventListener('DOMContentLoaded', () => {
            // Add a subtle animation to feature cards on scroll
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }
                });
            }, observerOptions);
            
            // Observe feature cards
            document.querySelectorAll('.feature-card').forEach(card => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                observer.observe(card);
            });
        });