 // Sample data
        const sampleUsers = [
            { id: 1, name: "Sarah Johnson", email: "sarah@company.com", role: "admin", department: "IT", status: "active", lastActive: "2 hours ago" },
            { id: 2, name: "Michael Chen", email: "michael@company.com", role: "manager", department: "Sales", status: "active", lastActive: "30 minutes ago" },
            { id: 3, name: "David Wilson", email: "david@company.com", role: "staff", department: "Marketing", status: "inactive", lastActive: "3 days ago" },
            { id: 4, name: "Lisa Brown", email: "lisa@company.com", role: "viewer", department: "Finance", status: "active", lastActive: "1 hour ago" },
            { id: 5, name: "Robert Taylor", email: "robert@company.com", role: "staff", department: "HR", status: "active", lastActive: "5 hours ago" },
            { id: 6, name: "Emma Davis", email: "emma@company.com", role: "manager", department: "Operations", status: "active", lastActive: "Just now" },
            { id: 7, name: "James Miller", email: "james@company.com", role: "admin", department: "IT", status: "active", lastActive: "Yesterday" },
            { id: 8, name: "Olivia Wilson", email: "olivia@company.com", role: "staff", department: "Marketing", status: "active", lastActive: "2 hours ago" }
        ];

        const sampleLogs = [
            { type: "New User Added", user: "Sarah Johnson", role: "admin", time: "10:45 AM", details: "Sarah Johnson added to the system" },
            { type: "Role Updated", user: "Michael Chen", role: "manager", time: "09:30 AM", details: "Michael Chen's role changed from Staff to Manager" },
            { type: "Status Changed", user: "David Wilson", role: "staff", time: "Yesterday, 4:22 PM", details: "David Wilson account deactivated" },
            { type: "Permission Updated", user: "Lisa Brown", role: "viewer", time: "Yesterday, 11:15 AM", details: "Lisa Brown granted additional viewing permissions" },
            { type: "New User Added", user: "Robert Taylor", role: "staff", time: "Mar 12, 2:40 PM", details: "Robert Taylor added with limited access" },
            { type: "Role Updated", user: "Emma Davis", role: "manager", time: "Mar 11, 10:15 AM", details: "Emma Davis promoted to Manager role" },
            { type: "Password Reset", user: "James Miller", role: "admin", time: "Mar 10, 3:45 PM", details: "Password reset requested and completed" }
        ];

        document.addEventListener('DOMContentLoaded', function() {
            // Initialize users table
            populateUsersTable();
            
            // Initialize activity logs
            populateActivityLogs();
            
            // Theme toggle - FIXED: No rotating animation in navbar
            const themeToggle = document.getElementById('themeToggle');
            themeToggle.addEventListener('click', function() {
                document.body.classList.toggle('dark-mode');
                const icon = this.querySelector('i');
                if (document.body.classList.contains('dark-mode')) {
                    icon.className = 'fas fa-sun';
                } else {
                    icon.className = 'fas fa-moon';
                }
                
                // Smooth transition effect
                document.body.style.opacity = '0.8';
                setTimeout(() => {
                    document.body.style.opacity = '1';
                }, 300);
                
                // Show notification
                showNotification(`Switched to ${document.body.classList.contains('dark-mode') ? 'dark' : 'light'} mode`, 'info');
            });
            
            // User profile dropdown
            const userProfile = document.getElementById('userProfile');
            const userDropdown = document.getElementById('userDropdown');
            
            userProfile.addEventListener('click', function(e) {
                e.stopPropagation();
                userDropdown.classList.toggle('show');
            });
            
            // Close dropdown when clicking outside
            document.addEventListener('click', function() {
                userDropdown.classList.remove('show');
            });
            
            // Prevent dropdown from closing when clicking inside it
            userDropdown.addEventListener('click', function(e) {
                e.stopPropagation();
            });
            
            // Status toggle
            const statusToggle = document.getElementById('statusToggle');
            const statusMessage = document.getElementById('statusMessage');
            
            statusToggle.addEventListener('change', function() {
                if (this.checked) {
                    statusMessage.innerHTML = '<i class="fas fa-check-circle"></i> Account will be created as Active';
                    statusMessage.style.background = 'rgba(76, 201, 240, 0.1)';
                    statusMessage.style.color = '#4cc9f0';
                } else {
                    statusMessage.innerHTML = '<i class="fas fa-exclamation-circle"></i> Account will be created as Inactive';
                    statusMessage.style.background = 'rgba(247, 37, 133, 0.1)';
                    statusMessage.style.color = '#f72585';
                }
                
                // Add animation
                statusMessage.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    statusMessage.style.transform = 'scale(1)';
                }, 300);
            });
            
            // Role selection animation
            const roleOptions = document.querySelectorAll('.role-option label');
            roleOptions.forEach(option => {
                option.addEventListener('click', function() {
                    roleOptions.forEach(opt => {
                        opt.style.transform = 'translateY(0) scale(1)';
                    });
                    
                    this.style.transform = 'translateY(-5px) scale(1.05)';
                    
                    // Update permissions based on role
                    updatePermissionsForRole();
                });
            });
            
            // Navbar search functionality
            const navSearchInput = document.querySelector('.nav-search input');
            navSearchInput.addEventListener('input', function() {
                const searchTerm = this.value.toLowerCase();
                const rows = document.querySelectorAll('#usersTableBody tr');
                
                rows.forEach(row => {
                    const text = row.textContent.toLowerCase();
                    if (text.includes(searchTerm)) {
                        row.style.display = '';
                        row.style.animation = 'fadeIn 0.5s ease-out';
                    } else {
                        row.style.display = 'none';
                    }
                });
            });
            
            // Create account button
            const createAccountBtn = document.getElementById('createAccountBtn');
            
            createAccountBtn.addEventListener('click', function() {
                // Get form values
                const fullName = document.getElementById('fullName').value || 'New User';
                const email = document.getElementById('email').value || 'newuser@example.com';
                const username = document.getElementById('username').value || 'newuser';
                const department = document.getElementById('department').value || 'General';
                const selectedRole = document.querySelector('input[name="role"]:checked').value;
                const isActive = document.getElementById('statusToggle').checked;
                
                // Button animation
                this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
                this.style.background = 'linear-gradient(135deg, #4cc9f0 0%, #4361ee 100%)';
                
                setTimeout(() => {
                    // Reset button
                    this.innerHTML = '<i class="fas fa-check"></i> Account Created Successfully';
                    this.style.background = 'linear-gradient(135deg, #4caf50 0%, #2e7d32 100%)';
                    
                    // Add new user to sample data
                    const newUserId = sampleUsers.length + 1;
                    const newUser = {
                        id: newUserId,
                        name: fullName,
                        email: email,
                        role: selectedRole,
                        department: department,
                        status: isActive ? 'active' : 'inactive',
                        lastActive: 'Just now'
                    };
                    
                    sampleUsers.unshift(newUser);
                    
                    // Add new log
                    const roleBadges = {
                        'admin': 'badge-admin',
                        'manager': 'badge-manager',
                        'staff': 'badge-staff',
                        'viewer': 'badge-viewer'
                    };
                    
                    const roleNames = {
                        'admin': 'Administrator',
                        'manager': 'Manager',
                        'staff': 'Staff',
                        'viewer': 'Viewer'
                    };
                    
                    const now = new Date();
                    const timeString = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
                    const dateString = now.toLocaleDateString();
                    
                    const newLog = {
                        type: "New User Added",
                        user: fullName,
                        role: selectedRole,
                        time: `${dateString}, ${timeString}`,
                        details: `${fullName} added to the system as ${isActive ? 'Active' : 'Inactive'}`
                    };
                    
                    sampleLogs.unshift(newLog);
                    
                    // Update UI
                    populateUsersTable();
                    populateActivityLogs();
                    
                    // Reset form after 2 seconds
                    setTimeout(() => {
                        document.getElementById('fullName').value = '';
                        document.getElementById('email').value = '';
                        document.getElementById('username').value = '';
                        document.getElementById('department').value = '';
                        document.getElementById('notes').value = '';
                        
                        this.innerHTML = '<i class="fas fa-user-plus"></i> Create User Account';
                        this.style.background = 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)';
                        
                        // Show success notification
                        showNotification('User created successfully!', 'success');
                    }, 2000);
                    
                    // Update stats
                    updateStats();
                    
                    // Update last update time
                    updateLastUpdateTime();
                }, 1500);
            });
            
            // Quick action buttons
            document.getElementById('bulkImportBtn').addEventListener('click', function() {
                document.getElementById('importModal').style.display = 'flex';
            });
            
            document.getElementById('closeImportModal').addEventListener('click', function() {
                document.getElementById('importModal').style.display = 'none';
            });
            
            document.getElementById('exportDataBtn').addEventListener('click', function() {
                showNotification('Exporting user data...', 'info');
                setTimeout(() => {
                    showNotification('Data exported successfully!', 'success');
                }, 1000);
            });
            
            document.getElementById('auditLogBtn').addEventListener('click', function() {
                showNotification('Opening audit log...', 'info');
            });
            
            // Notification button
            document.getElementById('notificationBtn').addEventListener('click', function() {
                showNotification('You have 3 unread notifications', 'info');
            });
            
            // Floating buttons
            document.getElementById('helpBtn').addEventListener('click', function() {
                showNotification('Opening help documentation...', 'info');
            });
            
            document.getElementById('quickAddBtn').addEventListener('click', function() {
                document.getElementById('fullName').focus();
                showNotification('Ready to add new user!', 'info');
            });
            
            document.getElementById('refreshBtn').addEventListener('click', function() {
                this.querySelector('i').className = 'fas fa-spinner fa-spin';
                setTimeout(() => {
                    populateUsersTable();
                    populateActivityLogs();
                    updateStats();
                    updateLastUpdateTime();
                    this.querySelector('i').className = 'fas fa-sync-alt';
                    showNotification('Data refreshed successfully!', 'success');
                }, 1000);
            });
            
            // Close modal when clicking outside
            window.addEventListener('click', function(event) {
                if (event.target === document.getElementById('importModal')) {
                    document.getElementById('importModal').style.display = 'none';
                }
            });
            
            // Initialize last update time
            updateLastUpdateTime();
            
            // Add hover effect to cards
            const cards = document.querySelectorAll('.card');
            cards.forEach(card => {
                card.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-5px)';
                });
                
                card.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0)';
                });
            });
        });
        
        function populateUsersTable() {
            const tableBody = document.getElementById('usersTableBody');
            tableBody.innerHTML = '';
            
            sampleUsers.forEach(user => {
                const row = document.createElement('tr');
                
                // Role badge
                const roleBadgeClass = `badge-${user.role}`;
                const roleDisplayName = user.role.charAt(0).toUpperCase() + user.role.slice(1);
                
                row.innerHTML = `
                    <td>
                        <div style="font-weight: 600;">${user.name}</div>
                        <div style="font-size: 0.85rem; color: var(--gray);">${user.email}</div>
                    </td>
                    <td><span class="user-badge ${roleBadgeClass}">${roleDisplayName}</span></td>
                    <td>${user.department}</td>
                    <td>
                        <span class="${user.status === 'active' ? 'status-active' : 'status-inactive'}">
                            <i class="fas fa-circle" style="font-size: 0.7rem;"></i> ${user.status === 'active' ? 'Active' : 'Inactive'}
                        </span>
                    </td>
                    <td>${user.lastActive}</td>
                    <td>
                        <div class="user-actions">
                            <button class="action-btn edit-btn" onclick="editUser(${user.id})">
                                <i class="fas fa-edit"></i> Edit
                            </button>
                            <button class="action-btn delete-btn" onclick="deleteUser(${user.id})">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                `;
                
                // Add animation delay based on index
                row.style.animationDelay = `${sampleUsers.indexOf(user) * 0.1}s`;
                row.style.animation = 'fadeInRight 0.5s ease-out both';
                
                tableBody.appendChild(row);
            });
        }
        
        function populateActivityLogs() {
            const logsContainer = document.querySelector('.logs-container');
            logsContainer.innerHTML = '';
            
            sampleLogs.forEach(log => {
                const logItem = document.createElement('div');
                logItem.className = 'log-item';
                
                const roleBadgeClass = `badge-${log.role}`;
                const roleDisplayName = log.role.charAt(0).toUpperCase() + log.role.slice(1);
                
                logItem.innerHTML = `
                    <div class="log-header">
                        <span>${log.type}</span>
                        <span class="log-time">${log.time}</span>
                    </div>
                    <div class="log-details">
                        <span class="user-badge ${roleBadgeClass}">${roleDisplayName}</span>
                        ${log.details}
                    </div>
                `;
                
                // Add animation delay
                logItem.style.animationDelay = `${sampleLogs.indexOf(log) * 0.1}s`;
                logItem.style.animation = 'fadeInLeft 0.5s ease-out both';
                
                logsContainer.appendChild(logItem);
            });
        }
        
        function updatePermissionsForRole() {
            const selectedRole = document.querySelector('input[name="role"]:checked').value;
            const checkboxes = document.querySelectorAll('.permission-item input');
            
            // Reset all checkboxes
            checkboxes.forEach(checkbox => {
                checkbox.checked = false;
            });
            
            // Set permissions based on role
            switch(selectedRole) {
                case 'admin':
                    checkboxes.forEach(checkbox => checkbox.checked = true);
                    break;
                case 'manager':
                    checkboxes[0].checked = true; // User Management
                    checkboxes[1].checked = true; // Content Editing
                    checkboxes[5].checked = true; // Report Generation
                    break;
                case 'staff':
                    checkboxes[1].checked = true; // Content Editing
                    checkboxes[5].checked = true; // Report Generation
                    break;
                case 'viewer':
                    checkboxes[5].checked = true; // Report Generation
                    break;
            }
        }
        
        function updateStats() {
            // Update total staff
            const totalStaffElement = document.querySelector('.stat-card:nth-child(1) p');
            totalStaffElement.textContent = sampleUsers.length;
            
            // Update today's updates (simulate random)
            const updatesTodayElement = document.querySelector('.stat-card:nth-child(3) p');
            const newUpdateCount = Math.floor(Math.random() * 5) + 18;
            updatesTodayElement.textContent = newUpdateCount;
            
            // Update active users
            const activeUsers = sampleUsers.filter(user => user.status === 'active').length;
            const activeUsersElement = document.querySelector('.stat-card:nth-child(4) p');
            activeUsersElement.textContent = activeUsers;
            
            // Add animation to updated stats
            const statCards = document.querySelectorAll('.stat-card');
            statCards.forEach(card => {
                card.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    card.style.transform = 'scale(1)';
                }, 300);
            });
        }
        
        function updateLastUpdateTime() {
            const now = new Date();
            const timeString = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
            document.getElementById('lastUpdateTime').textContent = timeString;
        }
        
        function showNotification(message, type) {
            // Create notification element
            const notification = document.createElement('div');
            notification.className = 'log-item';
            notification.style.position = 'fixed';
            notification.style.top = '100px';
            notification.style.right = '20px';
            notification.style.zIndex = '3000';
            notification.style.width = '300px';
            notification.style.cursor = 'pointer';
            
            let icon = 'fa-info-circle';
            let bgColor = 'rgba(67, 97, 238, 0.1)';
            
            if (type === 'success') {
                icon = 'fa-check-circle';
                bgColor = 'rgba(76, 201, 240, 0.1)';
            } else if (type === 'error') {
                icon = 'fa-exclamation-circle';
                bgColor = 'rgba(247, 37, 133, 0.1)';
            }
            
            notification.innerHTML = `
                <div class="log-header">
                    <span><i class="fas ${icon}"></i> Notification</span>
                    <span class="log-time">Just now</span>
                </div>
                <div class="log-details">${message}</div>
            `;
            
            notification.style.background = bgColor;
            
            document.body.appendChild(notification);
            
            // Animate in
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                notification.style.transform = 'translateX(0)';
                notification.style.transition = 'transform 0.3s ease-out';
            }, 10);
            
            // Remove after 5 seconds
            setTimeout(() => {
                notification.style.transform = 'translateX(100%)';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.parentNode.removeChild(notification);
                    }
                }, 300);
            }, 5000);
            
            // Click to dismiss
            notification.addEventListener('click', function() {
                this.style.transform = 'translateX(100%)';
                setTimeout(() => {
                    if (this.parentNode) {
                        this.parentNode.removeChild(this);
                    }
                }, 300);
            });
        }
        
        // User action functions
        function editUser(userId) {
            const user = sampleUsers.find(u => u.id === userId);
            if (user) {
                document.getElementById('fullName').value = user.name;
                document.getElementById('email').value = user.email;
                document.getElementById('username').value = user.email.split('@')[0];
                document.getElementById('department').value = user.department.toLowerCase();
                
                // Set role
                document.querySelector(`input[value="${user.role}"]`).checked = true;
                
                // Set status
                document.getElementById('statusToggle').checked = user.status === 'active';
                document.getElementById('statusToggle').dispatchEvent(new Event('change'));
                
                showNotification(`Editing user: ${user.name}`, 'info');
                
                // Scroll to form
                document.querySelector('.main-content').scrollIntoView({ behavior: 'smooth' });
            }
        }
        
        function deleteUser(userId) {
            const user = sampleUsers.find(u => u.id === userId);
            if (user && confirm(`Are you sure you want to delete ${user.name}?`)) {
                const index = sampleUsers.findIndex(u => u.id === userId);
                sampleUsers.splice(index, 1);
                
                // Add deletion log
                const now = new Date();
                const timeString = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
                const dateString = now.toLocaleDateString();
                
                sampleLogs.unshift({
                    type: "User Deleted",
                    user: user.name,
                    role: user.role,
                    time: `${dateString}, ${timeString}`,
                    details: `${user.name} removed from the system`
                });
                
                populateUsersTable();
                populateActivityLogs();
                updateStats();
                showNotification(`User ${user.name} deleted successfully`, 'success');
            }
        }