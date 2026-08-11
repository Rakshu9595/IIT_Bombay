 // Feature switching function
        function switchFeature(featureId) {
            // Remove active class from all buttons
            document.querySelectorAll('.feature-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            
            // Add active class to clicked button
            const clickedBtn = document.querySelector(`[data-feature="${featureId}"]`);
            if (clickedBtn) {
                clickedBtn.classList.add('active');
            }
            
            // Hide all feature content
            document.querySelectorAll('.feature-content').forEach(content => {
                content.classList.remove('active');
            });
            
            // Show selected feature content
            const featureContent = document.getElementById(`${featureId}Content`);
            if (featureContent) {
                featureContent.classList.add('active');
            }
            
            // Scroll to top of content
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // Initialize the dashboard
        document.addEventListener('DOMContentLoaded', function() {
            // Profile dropdown functionality
            const profileDropdown = document.getElementById('profileDropdown');
            const profileBtn = document.getElementById('profileBtn');
            
            profileBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                profileDropdown.classList.toggle('active');
            });
            
            // Close dropdown when clicking outside
            document.addEventListener('click', function() {
                profileDropdown.classList.remove('active');
            });
            
            // Profile menu item clicks
            document.querySelectorAll('.profile-menu-item').forEach(item => {
                item.addEventListener('click', function() {
                    const itemText = this.querySelector('span').textContent;
                    showNotification(`${itemText} feature would open here`, 'info');
                    profileDropdown.classList.remove('active');
                });
            });
            
            // Table row animations
            const tableRows = document.querySelectorAll('.documents-table tbody tr');
            tableRows.forEach((row, index) => {
                row.style.animationDelay = `${0.1 * index}s`;
                row.style.animation = 'fadeInUp 0.5s ease forwards';
            });
            
            // Stat card animations
            const statCards = document.querySelectorAll('.stat-card');
            statCards.forEach(card => {
                card.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-8px)';
                });
                
                card.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0)';
                });
            });
            
            // Filter functionality
            const applyFiltersBtn = document.querySelector('.btn-primary');
            const resetFiltersBtn = document.querySelector('.btn-secondary');
            const statusFilter = document.getElementById('status');
            
            applyFiltersBtn.addEventListener('click', function() {
                const statusValue = statusFilter.value;
                const rows = document.querySelectorAll('.documents-table tbody tr');
                
                rows.forEach(row => {
                    const statusBadge = row.querySelector('.status-badge');
                    const statusText = statusBadge.className.includes('pending') ? 'pending' : 
                                     statusBadge.className.includes('in-review') ? 'in-review' :
                                     statusBadge.className.includes('approved') ? 'approved' : 'rejected';
                    
                    if (statusValue === 'all' || statusValue === statusText) {
                        row.style.display = '';
                    } else {
                        row.style.display = 'none';
                    }
                });
                
                showNotification('Filters applied successfully!', 'success');
            });
            
            resetFiltersBtn.addEventListener('click', function() {
                document.getElementById('vehicle-type').value = 'all';
                document.getElementById('status').value = 'all';
                document.getElementById('date-range').value = '';
                
                const rows = document.querySelectorAll('.documents-table tbody tr');
                rows.forEach(row => {
                    row.style.display = '';
                });
                
                showNotification('Filters reset successfully!', 'info');
            });
            
            // Action buttons functionality
            const approveButtons = document.querySelectorAll('.btn-approve');
            const rejectButtons = document.querySelectorAll('.btn-reject');
            const viewButtons = document.querySelectorAll('.btn-view');
            
            approveButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const row = this.closest('tr');
                    const vehicleName = row.querySelector('.vehicle-details h4').textContent;
                    const statusBadge = row.querySelector('.status-badge');
                    
                    statusBadge.className = 'status-badge status-approved';
                    statusBadge.textContent = 'Approved';
                    
                    showNotification(`Document for ${vehicleName} has been approved.`, 'success');
                });
            });
            
            rejectButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const row = this.closest('tr');
                    const vehicleName = row.querySelector('.vehicle-details h4').textContent;
                    const statusBadge = row.querySelector('.status-badge');
                    
                    statusBadge.className = 'status-badge status-rejected';
                    statusBadge.textContent = 'Rejected';
                    
                    showNotification(`Document for ${vehicleName} has been rejected.`, 'warning');
                });
            });
            
            viewButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const row = this.closest('tr');
                    const vehicleName = row.querySelector('.vehicle-details h4').textContent;
                    
                    showNotification(`Opening details for ${vehicleName}...`, 'info');
                });
            });
            
            // Button ripple effect
            const buttons = document.querySelectorAll('.btn, .btn-icon, .feature-btn');
            buttons.forEach(button => {
                button.addEventListener('click', function(e) {
                    // Create ripple effect
                    const ripple = document.createElement('span');
                    const rect = this.getBoundingClientRect();
                    const size = Math.max(rect.width, rect.height);
                    const x = e.clientX - rect.left - size/2;
                    const y = e.clientY - rect.top - size/2;
                    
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
                        pointer-events: none;
                    `;
                    
                    this.style.position = 'relative';
                    this.style.overflow = 'hidden';
                    this.appendChild(ripple);
                    
                    // Remove ripple after animation
                    setTimeout(() => {
                        ripple.remove();
                    }, 600);
                });
            });
            
            // Add CSS for ripple animation
            const style = document.createElement('style');
            style.textContent = `
                @keyframes ripple {
                    to {
                        transform: scale(4);
                        opacity: 0;
                    }
                }
                
                @keyframes slideInRight {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                
                @keyframes fadeOut {
                    from { opacity: 1; }
                    to { opacity: 0; }
                }
                
                .notification-badge {
                    background: var(--danger);
                    color: white;
                    font-size: 0.7rem;
                    padding: 2px 6px;
                    border-radius: 10px;
                    margin-left: auto;
                }
            `;
            document.head.appendChild(style);
        });
        
        // Notification function
        function showNotification(message, type) {
            // Create notification element
            const notification = document.createElement('div');
            notification.className = `notification notification-${type}`;
            notification.innerHTML = `
                <div class="notification-content">
                    <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
                    <span>${message}</span>
                </div>
                <button class="notification-close"><i class="fas fa-times"></i></button>
            `;
            
            // Add styles for notification
            notification.style.cssText = `
                position: fixed;
                top: 100px;
                right: 20px;
                background: ${type === 'success' ? '#d4edda' : type === 'warning' ? '#fff3cd' : '#cce5ff'};
                color: ${type === 'success' ? '#155724' : type === 'warning' ? '#856404' : '#004085'};
                padding: 15px 20px;
                border-radius: 8px;
                box-shadow: 0 5px 15px rgba(0,0,0,0.1);
                display: flex;
                align-items: center;
                justify-content: space-between;
                min-width: 300px;
                max-width: 400px;
                z-index: 1000;
                animation: slideInRight 0.3s ease, fadeOut 0.3s ease 2.7s forwards;
                border-left: 4px solid ${type === 'success' ? '#28a745' : type === 'warning' ? '#ffc107' : '#17a2b8'};
            `;
            
            document.body.appendChild(notification);
            
            // Close notification on button click
            notification.querySelector('.notification-close').addEventListener('click', function() {
                notification.remove();
            });
            
            // Auto remove after 3 seconds
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 3000);
        }