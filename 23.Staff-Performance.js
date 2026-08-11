 // Add interactivity and animations
        document.addEventListener('DOMContentLoaded', function() {
            // Control buttons functionality
            const controlButtons = document.querySelectorAll('.control-btn');
            controlButtons.forEach(button => {
                button.addEventListener('click', function() {
                    controlButtons.forEach(btn => btn.classList.remove('active'));
                    this.classList.add('active');
                    
                    // Add a subtle animation when switching views
                    this.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        this.style.transform = 'scale(1)';
                    }, 150);
                });
            });
            
            // Action buttons functionality
            const actionButtons = document.querySelectorAll('.action-btn:not(:disabled)');
            actionButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const driverName = this.closest('tr').querySelector('.driver-name').textContent;
                    const driverId = this.closest('tr').querySelector('.driver-id').textContent.replace('ID: ', '');
                    
                    // Auto-fill the assignment form
                    document.getElementById('driver-select').value = driverId;
                    
                    // Show a confirmation animation
                    this.textContent = 'Assigned!';
                    this.style.backgroundColor = '#28a745';
                    this.style.color = 'white';
                    
                    setTimeout(() => {
                        this.textContent = 'Assign';
                        this.style.backgroundColor = '';
                        this.style.color = '';
                    }, 2000);
                });
            });
            
            // Assign button functionality
            const assignBtn = document.querySelector('.assign-btn');
            assignBtn.addEventListener('click', function() {
                const driverSelect = document.getElementById('driver-select');
                const routeSelect = document.getElementById('route-select');
                const startTime = document.getElementById('start-time');
                
                if (!driverSelect.value || !routeSelect.value || !startTime.value) {
                    alert('Please fill in all assignment details before proceeding.');
                    return;
                }
                
                // Button animation
                this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Assigning...';
                this.style.opacity = '0.8';
                
                setTimeout(() => {
                    this.innerHTML = '<i class="fas fa-check"></i> Assignment Complete!';
                    this.style.background = 'linear-gradient(135deg, #28a745, #20c997)';
                    
                    // Reset after 2 seconds
                    setTimeout(() => {
                        this.innerHTML = '<i class="fas fa-user-check"></i> Assign Driver';
                        this.style.background = 'linear-gradient(135deg, var(--primary), var(--secondary))';
                        this.style.opacity = '1';
                        
                        // Reset form
                        driverSelect.value = '';
                        routeSelect.value = '';
                        startTime.value = '';
                    }, 2000);
                }, 1500);
            });
            
            // Search functionality
            const searchInput = document.querySelector('.search-box input');
            searchInput.addEventListener('input', function() {
                const searchTerm = this.value.toLowerCase();
                const rows = document.querySelectorAll('tbody tr');
                
                rows.forEach(row => {
                    const driverName = row.querySelector('.driver-name').textContent.toLowerCase();
                    const driverId = row.querySelector('.driver-id').textContent.toLowerCase();
                    
                    if (driverName.includes(searchTerm) || driverId.includes(searchTerm)) {
                        row.style.display = '';
                        // Add highlight animation
                        row.style.animation = 'none';
                        setTimeout(() => {
                            row.style.animation = 'fadeIn 0.5s ease-out';
                        }, 10);
                    } else {
                        row.style.display = 'none';
                    }
                });
            });
            
            // Add hover effects to table rows
            const tableRows = document.querySelectorAll('tbody tr');
            tableRows.forEach(row => {
                row.addEventListener('mouseenter', function() {
                    this.style.transition = 'all 0.3s ease';
                });
            });
            
            // Initialize with some data animation
            setTimeout(() => {
                document.querySelector('.stats-overview').style.opacity = '1';
            }, 300);
        });