 // Modal elements
        const updateModal = document.getElementById('updateModal');
        const deleteModal = document.getElementById('deleteModal');
        const logoutModal = document.getElementById('logoutModal');
        
        // Buttons to open modals
        const updateBtn = document.getElementById('updateBtn');
        const deleteBtn = document.getElementById('deleteBtn');
        const logoutBtn = document.getElementById('logoutBtn');
        
        // Close buttons
        const closeUpdateModal = document.getElementById('closeUpdateModal');
        const closeDeleteModal = document.getElementById('closeDeleteModal');
        const closeLogoutModal = document.getElementById('closeLogoutModal');
        
        // Cancel buttons
        const cancelUpdate = document.getElementById('cancelUpdate');
        const cancelDelete = document.getElementById('cancelDelete');
        const cancelLogout = document.getElementById('cancelLogout');
        
        // Action buttons
        const saveChangesBtn = document.getElementById('saveChanges');
        const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
        const confirmLogoutBtn = document.getElementById('confirmLogout');
        
        // Delete confirmation input
        const confirmDeleteInput = document.getElementById('confirmDelete');
        
        // Open Update Modal
        updateBtn.addEventListener('click', () => {
            updateModal.classList.add('active');
        });
        
        // Open Delete Modal
        deleteBtn.addEventListener('click', () => {
            deleteModal.classList.add('active');
        });
        
        // Open Logout Modal
        logoutBtn.addEventListener('click', () => {
            logoutModal.classList.add('active');
        });
        
        // Close Update Modal
        closeUpdateModal.addEventListener('click', () => {
            updateModal.classList.remove('active');
        });
        
        // Close Delete Modal
        closeDeleteModal.addEventListener('click', () => {
            deleteModal.classList.remove('active');
        });
        
        // Close Logout Modal
        closeLogoutModal.addEventListener('click', () => {
            logoutModal.classList.remove('active');
        });
        
        // Cancel Update
        cancelUpdate.addEventListener('click', () => {
            updateModal.classList.remove('active');
        });
        
        // Cancel Delete
        cancelDelete.addEventListener('click', () => {
            deleteModal.classList.remove('active');
            confirmDeleteInput.value = '';
            confirmDeleteBtn.disabled = true;
        });
        
        // Cancel Logout
        cancelLogout.addEventListener('click', () => {
            logoutModal.classList.remove('active');
        });
        
        // Save Changes
        saveChangesBtn.addEventListener('click', () => {
            const fullName = document.getElementById('fullName').value;
            const email = document.getElementById('email').value;
            const department = document.getElementById('department').value;
            
            // In a real app, this would send data to server
            alert(`Profile updated successfully!\n\nName: ${fullName}\nEmail: ${email}\nDepartment: ${department}`);
            updateModal.classList.remove('active');
            
            // Update the profile info on the page
            document.querySelector('.profile-name').textContent = fullName.split(' ')[0] + ' ' + fullName.split(' ')[1];
            document.querySelectorAll('.detail-value')[1].textContent = fullName;
            document.querySelectorAll('.detail-value')[2].textContent = email;
            document.querySelectorAll('.detail-value')[3].textContent = department;
        });
        
        // Delete confirmation logic
        confirmDeleteInput.addEventListener('input', () => {
            if (confirmDeleteInput.value.toUpperCase() === 'DELETE') {
                confirmDeleteBtn.disabled = false;
            } else {
                confirmDeleteBtn.disabled = true;
            }
        });
        
        // Confirm Delete
        confirmDeleteBtn.addEventListener('click', () => {
            alert('Account deletion request submitted. Your account will be permanently deleted after administrative review.');
            deleteModal.classList.remove('active');
            confirmDeleteInput.value = '';
            confirmDeleteBtn.disabled = true;
        });
        
        // Confirm Logout
        confirmLogoutBtn.addEventListener('click', () => {
            alert('You have been successfully logged out from the Traffic Control System.');
            logoutModal.classList.remove('active');
            
            // In a real app, this would redirect to login page
            // window.location.href = '/login';
        });
        
        // Close modals when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target === updateModal) {
                updateModal.classList.remove('active');
            }
            if (e.target === deleteModal) {
                deleteModal.classList.remove('active');
                confirmDeleteInput.value = '';
                confirmDeleteBtn.disabled = true;
            }
            if (e.target === logoutModal) {
                logoutModal.classList.remove('active');
            }
        });
        
        // Add animation to action buttons on hover
        document.querySelectorAll('.action-btn').forEach(btn => {
            btn.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-5px)';
            });
            
            btn.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
            });
        });
        
        // Add ripple effect to buttons
        document.querySelectorAll('.btn, .action-btn').forEach(button => {
            button.addEventListener('click', function(e) {
                // Create ripple element
                const ripple = document.createElement('span');
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.cssText = `
                    position: absolute;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.7);
                    transform: scale(0);
                    animation: ripple 0.6s linear;
                    width: ${size}px;
                    height: ${size}px;
                    top: ${y}px;
                    left: ${x}px;
                `;
                
                // Add ripple animation style if not already added
                if (!document.querySelector('#ripple-style')) {
                    const style = document.createElement('style');
                    style.id = 'ripple-style';
                    style.textContent = `
                        @keyframes ripple {
                            to {
                                transform: scale(4);
                                opacity: 0;
                            }
                        }
                    `;
                    document.head.appendChild(style);
                }
                
                this.style.position = 'relative';
                this.style.overflow = 'hidden';
                this.appendChild(ripple);
                
                // Remove ripple after animation
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });
        });