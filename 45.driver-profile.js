  document.addEventListener('DOMContentLoaded', function() {
            // Set current date in footer
            const currentDate = new Date().toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            document.getElementById('currentDate').textContent = currentDate;

            // Get DOM elements
            const editToggleBtn = document.getElementById('editToggleBtn');
            const saveBtn = document.getElementById('saveBtn');
            const editImageBtn = document.getElementById('editImageBtn');
            const driverForm = document.getElementById('driverForm');
            const toast = document.getElementById('toast');
            const formInputs = driverForm.querySelectorAll('.form-control');
            
            // Edit toggle functionality
            let editMode = false;
            
            editToggleBtn.addEventListener('click', function() {
                editMode = !editMode;
                
                if (editMode) {
                    // Enable all inputs
                    formInputs.forEach(input => {
                        input.disabled = false;
                        input.style.animation = 'pulse 2s infinite';
                    });
                    
                    // Show save button
                    saveBtn.classList.add('active');
                    
                    // Update button
                    editToggleBtn.innerHTML = '<i class="fas fa-times"></i><span>Cancel Edit</span>';
                    editToggleBtn.classList.add('edit-mode');
                    
                } else {
                    // Disable all inputs
                    formInputs.forEach(input => {
                        input.disabled = true;
                        input.style.animation = '';
                    });
                    
                    // Hide save button
                    saveBtn.classList.remove('active');
                    
                    // Update button
                    editToggleBtn.innerHTML = '<i class="fas fa-edit"></i><span>Edit Details</span>';
                    editToggleBtn.classList.remove('edit-mode');
                }
            });
            
            // Save button functionality
            saveBtn.addEventListener('click', function() {
                // Show saving state
                saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>Saving...</span>';
                saveBtn.style.background = '#6b7280';
                
                // Simulate API call delay
                setTimeout(() => {
                    // Show success toast
                    toast.classList.add('show');
                    
                    // Reset save button
                    saveBtn.innerHTML = '<i class="fas fa-save"></i><span>Save Changes</span>';
                    saveBtn.style.background = '';
                    
                    // Turn off edit mode
                    editMode = false;
                    formInputs.forEach(input => {
                        input.disabled = true;
                        input.style.animation = '';
                    });
                    
                    saveBtn.classList.remove('active');
                    editToggleBtn.innerHTML = '<i class="fas fa-edit"></i><span>Edit Details</span>';
                    editToggleBtn.classList.remove('edit-mode');
                    
                    // Hide toast after 3 seconds
                    setTimeout(() => {
                        toast.classList.remove('show');
                    }, 3000);
                    
                    // Update last updated date
                    const now = new Date().toLocaleTimeString('en-US', {
                        hour: '2-digit',
                        minute: '2-digit'
                    });
                    document.getElementById('currentDate').textContent = `${currentDate} at ${now}`;
                }, 1500);
            });
            
            // Edit image button functionality
            editImageBtn.addEventListener('click', function() {
                // In a real app, this would open a file picker
                // For demo, we'll just change the image
                const profileImg = document.querySelector('.profile-img');
                const currentSrc = profileImg.src;
                
                // Toggle between two different images
                if (currentSrc.includes('unsplash')) {
                    profileImg.src = 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80';
                } else {
                    profileImg.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80';
                }
                
                // Show toast notification
                toast.querySelector('span').textContent = 'Profile picture updated!';
                toast.classList.add('show');
                
                setTimeout(() => {
                    toast.classList.remove('show');
                }, 2000);
            });
            
            // Add some interactive animations to stat cards
            const statCards = document.querySelectorAll('.stat-card');
            statCards.forEach(card => {
                card.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-8px)';
                });
                
                card.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0)';
                });
            });
            
            // Add input focus effects
            formInputs.forEach(input => {
                input.addEventListener('focus', function() {
                    this.parentElement.style.transform = 'scale(1.02)';
                });
                
                input.addEventListener('blur', function() {
                    this.parentElement.style.transform = 'scale(1)';
                });
            });
        });