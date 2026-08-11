 // Perfect User-Friendly Implementation
        document.addEventListener('DOMContentLoaded', function() {
            // Initialize with animations
            setTimeout(() => {
                showToast('Welcome to Ambulance Document Portal!', 'info', 'Ready to upload your documents?');
            }, 1000);

            // Initialize all upload areas
            initializeUploadAreas();
            // Initialize form validation
            initializeFormValidation();
            // Initialize submit button
            initializeSubmitButton();
            // Initialize modals and toasts
            initializeModals();
            // Update initial progress
            updateProgress();
        });

        // Upload Area Functionality
        function initializeUploadAreas() {
            document.querySelectorAll('.upload-area').forEach(area => {
                const fileInput = area.querySelector('.file-input');
                const filePreview = area.nextElementSibling;
                const fileName = filePreview.querySelector('h4');
                const fileSize = filePreview.querySelector('p');
                const previewBtn = filePreview.querySelector('.preview-btn');
                const removeBtn = filePreview.querySelector('.remove-btn');
                
                // Click to upload
                area.addEventListener('click', (e) => {
                    if (e.target !== previewBtn && e.target !== removeBtn) {
                        fileInput.click();
                    }
                });
                
                // Drag and drop
                area.addEventListener('dragover', (e) => {
                    e.preventDefault();
                    area.classList.add('dragover');
                });
                
                area.addEventListener('dragleave', () => {
                    area.classList.remove('dragover');
                });
                
                area.addEventListener('drop', (e) => {
                    e.preventDefault();
                    area.classList.remove('dragover');
                    
                    if (e.dataTransfer.files.length) {
                        fileInput.files = e.dataTransfer.files;
                        handleFileSelect(fileInput, fileName, fileSize);
                        showToast('File added via drag & drop', 'success', 'Document ready for upload');
                    }
                });
                
                // File selection
                fileInput.addEventListener('change', () => {
                    handleFileSelect(fileInput, fileName, fileSize);
                });
                
                // Preview button
                previewBtn.addEventListener('click', () => {
                    if (fileInput.files.length) {
                        showToast('Preview feature', 'info', 'In a real app, this would show document preview');
                    }
                });
                
                // Remove button
                removeBtn.addEventListener('click', () => {
                    fileInput.value = '';
                    filePreview.style.display = 'none';
                    fileName.textContent = 'No file selected';
                    fileSize.textContent = 'Upload document';
                    updateProgress();
                    showToast('File removed', 'warning', 'You can upload a new document');
                });
            });
        }

        function handleFileSelect(input, fileName, fileSize) {
            if (input.files && input.files[0]) {
                const file = input.files[0];
                
                // Validate file size (10MB limit)
                if (file.size > 10 * 1024 * 1024) {
                    showToast('File too large', 'error', 'Maximum file size is 10MB');
                    input.value = '';
                    return;
                }
                
                // Validate file type
                const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'];
                if (!validTypes.includes(file.type)) {
                    showToast('Invalid file type', 'error', 'Please upload PDF, JPG, or PNG files');
                    input.value = '';
                    return;
                }
                
                // Update preview
                fileName.textContent = file.name.length > 30 ? file.name.substring(0, 30) + '...' : file.name;
                fileSize.textContent = formatFileSize(file.size);
                input.parentElement.nextElementSibling.style.display = 'block';
                
                // Update icon based on file type
                const fileIcon = input.parentElement.nextElementSibling.querySelector('.file-icon i');
                if (file.type.includes('pdf')) {
                    fileIcon.className = 'fas fa-file-pdf';
                } else if (file.type.includes('image')) {
                    fileIcon.className = 'fas fa-file-image';
                }
                
                updateProgress();
                showToast('File selected', 'success', 'Document ready for submission');
            }
        }

        // Form Validation
        function initializeFormValidation() {
            const formInputs = ['hospitalName', 'hospitalAddress', 'hospitalContact', 'ambulanceType', 'licenseExpiry'];
            
            formInputs.forEach(inputId => {
                const input = document.getElementById(inputId);
                if (input) {
                    input.addEventListener('input', updateProgress);
                    input.addEventListener('change', updateProgress);
                    
                    // Special validation for phone
                    if (inputId === 'hospitalContact') {
                        input.addEventListener('input', function() {
                            this.value = this.value.replace(/[^0-9+\-\s]/g, '');
                        });
                    }
                    
                    // Special validation for date
                    if (inputId === 'licenseExpiry') {
                        input.addEventListener('change', function() {
                            const selectedDate = new Date(this.value);
                            const today = new Date();
                            if (selectedDate < today) {
                                showToast('Invalid date', 'warning', 'License expiry date cannot be in the past');
                            }
                        });
                    }
                }
            });
        }

        // Progress Tracking
        function updateProgress() {
            const totalItems = 4; // RC, License, Hospital, Expiry
            let completedItems = 0;
            
            // Check RC file
            if (document.getElementById('rcFile').files.length > 0) completedItems++;
            
            // Check License file
            if (document.getElementById('licenseFile').files.length > 0) completedItems++;
            
            // Check Hospital name
            if (document.getElementById('hospitalName').value.trim()) completedItems++;
            
            // Check Expiry date
            if (document.getElementById('licenseExpiry').value) completedItems++;
            
            const percentage = Math.round((completedItems / totalItems) * 100);
            
            // Update stats
            document.getElementById('uploadStats').textContent = `${percentage}%`;
            
            // Update checklist
            updateChecklist(completedItems);
            
            // Update wizard progress
            const progressFill = document.querySelector('.wizard-progress-fill');
            const wizardFillPercentage = 33.33 + (percentage * 33.33 / 100);
            progressFill.style.width = `${wizardFillPercentage}%`;
            
            // Update checklist items
            const checklistItems = {
                rc: document.getElementById('rcFile').files.length > 0,
                license: document.getElementById('licenseFile').files.length > 0,
                hospital: document.getElementById('hospitalName').value.trim() !== '',
                expiry: document.getElementById('licenseExpiry').value !== ''
            };
            
            Object.entries(checklistItems).forEach(([key, completed]) => {
                const item = document.getElementById(`checklist${key.charAt(0).toUpperCase() + key.slice(1)}`);
                if (item) {
                    item.classList.toggle('completed', completed);
                    const icon = item.querySelector('.checklist-status i');
                    icon.className = completed ? 'fas fa-check' : 'fas fa-circle';
                    icon.style.fontSize = completed ? '12px' : '8px';
                }
            });
        }

        function updateChecklist(completedItems) {
            const checklistItems = document.querySelectorAll('.checklist-item');
            checklistItems.forEach((item, index) => {
                if (index < completedItems) {
                    item.classList.add('completed');
                } else {
                    item.classList.remove('completed');
                }
            });
        }

        // Submit Button
        function initializeSubmitButton() {
            const submitBtn = document.getElementById('submitBtn');
            const progressContainer = document.getElementById('progressContainer');
            const progressFill = document.getElementById('progressFill');
            const progressText = document.getElementById('progressText');
            
            submitBtn.addEventListener('click', async function() {
                // Validate all required fields
                const errors = validateSubmission();
                
                if (errors.length > 0) {
                    showToast('Missing information', 'error', errors[0]);
                    // Highlight missing fields
                    highlightMissingFields(errors);
                    return;
                }
                
                // Disable button and show progress
                this.disabled = true;
                this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
                progressContainer.classList.add('active');
                
                // Simulate upload process
                let progress = 0;
                const uploadSteps = [
                    'Validating documents...',
                    'Uploading RC certificate...',
                    'Uploading driver license...',
                    'Processing hospital information...',
                    'Encrypting data...',
                    'Finalizing submission...'
                ];
                
                for (let i = 0; i < uploadSteps.length; i++) {
                    progressText.textContent = uploadSteps[i];
                    progress = ((i + 1) / uploadSteps.length) * 100;
                    progressFill.style.width = `${progress}%`;
                    
                    // Simulate network delay
                    await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 500));
                }
                
                // Complete upload
                setTimeout(() => {
                    // Show success modal
                    document.getElementById('successModal').classList.add('active');
                    
                    // Reset button
                    this.disabled = false;
                    this.innerHTML = '<i class="fas fa-paper-plane"></i> Submit All Documents';
                    progressContainer.classList.remove('active');
                    progressFill.style.width = '0%';
                    
                    showToast('Submission complete!', 'success', 'Your documents have been submitted successfully');
                }, 1000);
            });
        }

        function validateSubmission() {
            const errors = [];
            
            if (!document.getElementById('rcFile').files.length) {
                errors.push('Ambulance RC document is required');
            }
            
            if (!document.getElementById('licenseFile').files.length) {
                errors.push('Driver\'s license is required');
            }
            
            if (!document.getElementById('hospitalName').value.trim()) {
                errors.push('Hospital name is required');
            }
            
            if (!document.getElementById('hospitalAddress').value.trim()) {
                errors.push('Hospital address is required');
            }
            
            if (!document.getElementById('hospitalContact').value.trim()) {
                errors.push('Emergency contact number is required');
            }
            
            if (!document.getElementById('ambulanceType').value) {
                errors.push('Ambulance type is required');
            }
            
            if (!document.getElementById('licenseExpiry').value) {
                errors.push('License expiry date is required');
            } else {
                const expiryDate = new Date(document.getElementById('licenseExpiry').value);
                const today = new Date();
                if (expiryDate < today) {
                    errors.push('License expiry date must be in the future');
                }
            }
            
            return errors;
        }

        function highlightMissingFields(errors) {
            // Remove previous highlights
            document.querySelectorAll('.form-input, .form-select, .form-textarea').forEach(input => {
                input.style.boxShadow = '';
            });
            
            // Add highlights for missing fields
            errors.forEach(error => {
                let input;
                if (error.includes('RC')) input = document.getElementById('rcFile');
                else if (error.includes('license')) input = document.getElementById('licenseFile');
                else if (error.includes('Hospital name')) input = document.getElementById('hospitalName');
                else if (error.includes('address')) input = document.getElementById('hospitalAddress');
                else if (error.includes('contact')) input = document.getElementById('hospitalContact');
                else if (error.includes('type')) input = document.getElementById('ambulanceType');
                else if (error.includes('expiry')) input = document.getElementById('licenseExpiry');
                
                if (input) {
                    input.style.boxShadow = '0 0 0 3px rgba(239, 68, 68, 0.2)';
                    input.style.borderColor = 'var(--danger)';
                    
                    // Scroll to the first error
                    if (errors[0] === error) {
                        input.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                }
            });
        }

        // Modals and Toasts
        function initializeModals() {
            // Success modal
            document.getElementById('modalClose').addEventListener('click', () => {
                document.getElementById('successModal').classList.remove('active');
            });
            
            document.getElementById('modalPrint').addEventListener('click', () => {
                showToast('Printing receipt', 'info', 'Opening print dialog...');
                setTimeout(() => {
                    document.getElementById('successModal').classList.remove('active');
                }, 1000);
            });
            
            document.getElementById('modalDashboard').addEventListener('click', () => {
                showToast('Redirecting to dashboard', 'info', 'Please wait...');
                setTimeout(() => {
                    document.getElementById('successModal').classList.remove('active');
                    // In real app, would redirect to dashboard
                }, 1500);
            });
            
            // Toast close button
            document.getElementById('toastClose').addEventListener('click', () => {
                document.getElementById('toast').classList.remove('active');
            });
            
            // Close toast after 5 seconds
            setInterval(() => {
                document.getElementById('toast').classList.remove('active');
            }, 5000);
        }

        function showToast(type, title, message) {
            const toast = document.getElementById('toast');
            const toastTitle = document.getElementById('toastTitle');
            const toastMessage = document.getElementById('toastMessage');
            
            // Set type and content
            toast.className = `toast ${type}`;
            toastTitle.textContent = title;
            toastMessage.textContent = message;
            
            // Set icon based on type
            const icon = toast.querySelector('.toast-icon i');
            switch(type) {
                case 'success': icon.className = 'fas fa-check-circle'; break;
                case 'error': icon.className = 'fas fa-exclamation-circle'; break;
                case 'warning': icon.className = 'fas fa-exclamation-triangle'; break;
                case 'info': icon.className = 'fas fa-info-circle'; break;
            }
            
            // Show toast with animation
            toast.classList.remove('active');
            setTimeout(() => {
                toast.classList.add('active');
            }, 10);
            
            // Auto-hide after 4 seconds
            setTimeout(() => {
                toast.classList.remove('active');
            }, 4000);
        }

        // Utility Functions
        function formatFileSize(bytes) {
            if (bytes === 0) return '0 Bytes';
            const k = 1024;
            const sizes = ['Bytes', 'KB', 'MB', 'GB'];
            const i = Math.floor(Math.log(bytes) / Math.log(k));
            return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
        }

        // Keyboard shortcuts for accessibility
        document.addEventListener('keydown', (e) => {
            // Ctrl + Enter to submit
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                document.getElementById('submitBtn').click();
            }
            
            // Escape to close modal
            if (e.key === 'Escape') {
                document.getElementById('successModal').classList.remove('active');
                document.getElementById('toast').classList.remove('active');
            }
        });

        // Save form data to localStorage (auto-save)
        function autoSaveForm() {
            const formData = {
                hospitalName: document.getElementById('hospitalName').value,
                hospitalAddress: document.getElementById('hospitalAddress').value,
                hospitalContact: document.getElementById('hospitalContact').value,
                ambulanceType: document.getElementById('ambulanceType').value,
                licenseExpiry: document.getElementById('licenseExpiry').value
            };
            
            localStorage.setItem('ambulanceFormData', JSON.stringify(formData));
        }

        // Load saved form data
        function loadSavedForm() {
            const savedData = localStorage.getItem('ambulanceFormData');
            if (savedData) {
                const formData = JSON.parse(savedData);
                Object.keys(formData).forEach(key => {
                    const element = document.getElementById(key);
                    if (element) element.value = formData[key];
                });
                updateProgress();
                showToast('Auto-saved data restored', 'info', 'Your previous entries have been restored');
            }
        }

        // Auto-save every 10 seconds
        document.querySelectorAll('.form-input, .form-select, .form-textarea').forEach(input => {
            input.addEventListener('input', autoSaveForm);
        });

        // Load saved data on page load
        loadSavedForm();