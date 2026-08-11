 // Add interactivity and animations
        document.addEventListener('DOMContentLoaded', function() {
            // Toggle switch animation
            const toggleSwitches = document.querySelectorAll('.toggle-switch input');
            toggleSwitches.forEach(toggle => {
                toggle.addEventListener('change', function() {
                    const status = this.nextElementSibling.nextElementSibling;
                    if (this.checked) {
                        status.textContent = 'Active';
                        status.style.color = '#10b981';
                        // Add a subtle animation
                        status.parentElement.style.animation = 'pulse 0.5s ease';
                        setTimeout(() => {
                            status.parentElement.style.animation = '';
                        }, 500);
                    } else {
                        status.textContent = 'Inactive';
                        status.style.color = '#64748b';
                    }
                });
            });
            
            // Sidebar menu item hover effect
            const menuItems = document.querySelectorAll('.settings-menu a');
            menuItems.forEach(item => {
                item.addEventListener('click', function(e) {
                    e.preventDefault();
                    menuItems.forEach(i => i.classList.remove('active'));
                    this.classList.add('active');
                    
                    // Add click animation
                    this.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        this.style.transform = '';
                    }, 200);
                });
            });
            
            // Button hover effects
            const buttons = document.querySelectorAll('.btn');
            buttons.forEach(button => {
                button.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-2px)';
                });
                
                button.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0)';
                });
            });
            
            // Form field focus effects
            const formControls = document.querySelectorAll('.form-control');
            formControls.forEach(control => {
                control.addEventListener('focus', function() {
                    this.parentElement.style.transform = 'translateX(5px)';
                });
                
                control.addEventListener('blur', function() {
                    this.parentElement.style.transform = 'translateX(0)';
                });
            });
            
            // Avatar upload simulation
            const avatarUpload = document.querySelector('.avatar-overlay');
            const avatarPreview = document.querySelector('.avatar-preview img');
            
            avatarUpload.addEventListener('click', function() {
                // In a real app, this would open a file picker
                // For demo, we'll just change the avatar to a random one
                const avatars = [
                    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
                    'https://images.unsplash.com/photo-1494790108755-2616b786d4d9?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
                    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
                    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'
                ];
                
                const randomAvatar = avatars[Math.floor(Math.random() * avatars.length)];
                avatarPreview.src = randomAvatar;
                
                // Show a success message
                alert('Avatar updated successfully!');
            });
            
            // Save changes button animation
            const saveButton = document.querySelector('.btn-primary');
            saveButton.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Add animation
                this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';
                this.style.cursor = 'not-allowed';
                
                setTimeout(() => {
                    this.innerHTML = '<i class="fas fa-check"></i> Changes Saved!';
                    this.style.backgroundColor = '#10b981';
                    
                    // Revert after 2 seconds
                    setTimeout(() => {
                        this.innerHTML = '<i class="fas fa-save"></i> Save Changes';
                        this.style.backgroundColor = '';
                        this.style.cursor = 'pointer';
                    }, 2000);
                }, 1500);
            });
            
            // Delete account button confirmation
            const deleteButton = document.querySelector('.btn-danger');
            deleteButton.addEventListener('click', function(e) {
                e.preventDefault();
                
                if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
                    this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Deleting...';
                    this.style.cursor = 'not-allowed';
                    
                    // Simulate deletion process
                    setTimeout(() => {
                        alert('Account deletion requested. You will receive a confirmation email shortly.');
                        this.innerHTML = '<i class="fas fa-trash-alt"></i> Delete Account';
                        this.style.cursor = 'pointer';
                    }, 2000);
                }
            });
        });