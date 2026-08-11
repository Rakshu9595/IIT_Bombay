 // Form steps navigation
        const steps = document.querySelectorAll('.step');
        const formSections = document.querySelectorAll('.form-section');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const submitBtn = document.getElementById('submitBtn');
        const confirmation = document.getElementById('confirmation');
        
        let currentStep = 0;
        
        // Show current step
        function showStep(step) {
            // Hide all form sections
            formSections.forEach(section => {
                section.classList.remove('active');
            });
            
            // Show current form section
            formSections[step].classList.add('active');
            
            // Update step indicators
            steps.forEach((stepElement, index) => {
                if (index < step) {
                    stepElement.classList.remove('active');
                    stepElement.classList.add('completed');
                } else if (index === step) {
                    stepElement.classList.add('active');
                    stepElement.classList.remove('completed');
                } else {
                    stepElement.classList.remove('active', 'completed');
                }
            });
            
            // Update navigation buttons
            if (step === 0) {
                prevBtn.style.display = 'none';
                nextBtn.style.display = 'flex';
                submitBtn.style.display = 'none';
            } else if (step === formSections.length - 1) {
                prevBtn.style.display = 'flex';
                nextBtn.style.display = 'none';
                submitBtn.style.display = 'flex';
                updateReviewSummary();
            } else {
                prevBtn.style.display = 'flex';
                nextBtn.style.display = 'flex';
                submitBtn.style.display = 'none';
            }
            
            // Scroll to top of form section
            formSections[step].scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        
        // Next button click
        nextBtn.addEventListener('click', () => {
            // Validate current step before proceeding
            if (validateStep(currentStep)) {
                if (currentStep < formSections.length - 1) {
                    currentStep++;
                    showStep(currentStep);
                }
            } else {
                alert('Please fill in all required fields before proceeding.');
            }
        });
        
        // Previous button click
        prevBtn.addEventListener('click', () => {
            if (currentStep > 0) {
                currentStep--;
                showStep(currentStep);
            }
        });
        
        // Validate current step
        function validateStep(step) {
            const currentSection = formSections[step];
            const requiredInputs = currentSection.querySelectorAll('[required]');
            
            for (let input of requiredInputs) {
                if (!input.value.trim()) {
                    input.focus();
                    // Add visual feedback for missing field
                    input.style.borderColor = 'var(--primary)';
                    setTimeout(() => {
                        input.style.borderColor = '';
                    }, 2000);
                    return false;
                }
                
                // Special validation for email
                if (input.type === 'email' && input.value.trim()) {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(input.value.trim())) {
                        alert('Please enter a valid email address.');
                        input.focus();
                        return false;
                    }
                }
                
                // Special validation for VIN (17 characters)
                if (input.id === 'vin' && input.value.trim().length !== 17) {
                    alert('VIN must be exactly 17 characters.');
                    input.focus();
                    return false;
                }
            }
            
            return true;
        }
        
        // File upload functionality
        const fileUploads = document.querySelectorAll('.file-upload');
        fileUploads.forEach(upload => {
            const fileInput = upload.querySelector('input[type="file"]');
            const fileListId = upload.parentElement.querySelector('.file-list').id;
            
            upload.addEventListener('click', () => {
                fileInput.click();
            });
            
            fileInput.addEventListener('change', (e) => {
                const files = Array.from(e.target.files);
                const fileList = document.getElementById(fileListId);
                
                files.forEach(file => {
                    // Check file size (5MB limit)
                    if (file.size > 5 * 1024 * 1024) {
                        alert(`File ${file.name} exceeds 5MB limit. Please upload a smaller file.`);
                        return;
                    }
                    
                    // Check file type
                    const validTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
                    if (!validTypes.includes(file.type)) {
                        alert(`File ${file.name} is not a supported format. Please upload PDF, JPG, or PNG files.`);
                        return;
                    }
                    
                    // Create file item
                    const fileItem = document.createElement('div');
                    fileItem.className = 'file-item';
                    
                    const fileName = document.createElement('div');
                    fileName.className = 'file-name';
                    
                    // Choose icon based on file type
                    let iconClass = 'fas fa-file';
                    if (file.type === 'application/pdf') {
                        iconClass = 'fas fa-file-pdf';
                    } else if (file.type.startsWith('image/')) {
                        iconClass = 'fas fa-file-image';
                    }
                    
                    fileName.innerHTML = `
                        <i class="${iconClass}"></i>
                        <span>${file.name} (${formatFileSize(file.size)})</span>
                    `;
                    
                    const removeBtn = document.createElement('button');
                    removeBtn.className = 'remove-file';
                    removeBtn.innerHTML = '<i class="fas fa-times"></i>';
                    removeBtn.addEventListener('click', () => {
                        fileItem.remove();
                    });
                    
                    fileItem.appendChild(fileName);
                    fileItem.appendChild(removeBtn);
                    fileList.appendChild(fileItem);
                });
                
                // Reset file input to allow uploading same file again
                fileInput.value = '';
            });
        });
        
        // Format file size
        function formatFileSize(bytes) {
            if (bytes < 1024) return bytes + ' bytes';
            else if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
            else return (bytes / 1048576).toFixed(1) + ' MB';
        }
        
        // Update review summary
        function updateReviewSummary() {
            const reviewSummary = document.getElementById('reviewSummary');
            
            // Get form values
            const vehicleType = document.getElementById('vehicleType').value;
            const vehicleMake = document.getElementById('vehicleMake').value;
            const vehicleModel = document.getElementById('vehicleModel').value;
            const vehicleYear = document.getElementById('vehicleYear').value;
            const vehicleLicense = document.getElementById('vehicleLicense').value;
            const agency = document.getElementById('agency').value;
            const driverName = document.getElementById('driverName').value;
            const driverEmail = document.getElementById('driverEmail').value;
            const driverPhone = document.getElementById('driverPhone').value;
            
            // Count uploaded files
            const registrationFiles = document.getElementById('registrationList').children.length;
            const insuranceFiles = document.getElementById('insuranceList').children.length;
            const licenseFiles = document.getElementById('licenseList').children.length;
            const evocFiles = document.getElementById('evocList').children.length;
            const additionalFiles = document.getElementById('additionalList').children.length;
            
            reviewSummary.innerHTML = `
                <div style="background-color: #f8f9fa; padding: 20px; border-radius: ${getComputedStyle(document.documentElement).getPropertyValue('--radius')}">
                    <h4>Vehicle Information:</h4>
                    <p><strong>Type:</strong> ${vehicleType.replace('_', ' ').toUpperCase() || 'Not provided'}</p>
                    <p><strong>Make/Model:</strong> ${vehicleMake || 'Not provided'} ${vehicleModel || ''}</p>
                    <p><strong>Year:</strong> ${vehicleYear || 'Not provided'}</p>
                    <p><strong>License Plate:</strong> ${vehicleLicense || 'Not provided'}</p>
                    <p><strong>Agency:</strong> ${agency || 'Not provided'}</p>
                    
                    <h4 style="margin-top: 20px;">Driver Information:</h4>
                    <p><strong>Name:</strong> ${driverName || 'Not provided'}</p>
                    <p><strong>Email:</strong> ${driverEmail || 'Not provided'}</p>
                    <p><strong>Phone:</strong> ${driverPhone || 'Not provided'}</p>
                    
                    <h4 style="margin-top: 20px;">Documents Uploaded:</h4>
                    <p><strong>Registration:</strong> ${registrationFiles} file(s)</p>
                    <p><strong>Insurance:</strong> ${insuranceFiles} file(s)</p>
                    <p><strong>Driver's License:</strong> ${licenseFiles} file(s)</p>
                    <p><strong>EVOC Certificate:</strong> ${evocFiles} file(s)</p>
                    <p><strong>Additional Documents:</strong> ${additionalFiles} file(s)</p>
                </div>
            `;
        }
        
        // Form submission
        document.getElementById('registrationForm').addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Validate terms agreement
            if (!document.getElementById('terms').checked) {
                alert('You must agree to the terms and conditions before submitting.');
                return;
            }
            
            // In a real application, you would send the form data to a server here
            // For this demo, we'll just show the confirmation message
            
            // Hide form and show confirmation
            document.querySelector('.form-container').style.display = 'none';
            confirmation.style.display = 'block';
            
            // Scroll to confirmation
            confirmation.scrollIntoView({ behavior: 'smooth' });
        });
        
        // Initialize form
        showStep(0);
        
        // Set minimum date for certification expiry to today
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('certificationExpiry').setAttribute('min', today);
        
        // Set maximum date for vehicle year to current year
        const currentYear = new Date().getFullYear();
        document.getElementById('vehicleYear').setAttribute('max', currentYear);
        
        // Set default value for vehicle year to current year
        document.getElementById('vehicleYear').value = currentYear;
        
        // Add visual feedback for file upload areas
        fileUploads.forEach(upload => {
            upload.addEventListener('dragover', (e) => {
                e.preventDefault();
                upload.style.borderColor = 'var(--secondary-light)';
                upload.style.backgroundColor = '#e8f4f8';
            });
            
            upload.addEventListener('dragleave', () => {
                upload.style.borderColor = '';
                upload.style.backgroundColor = '';
            });
        });