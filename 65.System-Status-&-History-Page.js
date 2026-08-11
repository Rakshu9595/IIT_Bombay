 document.addEventListener('DOMContentLoaded', function() {
            // Initialize tooltips
            initTooltips();
            
            // Filter functionality
            setupFilters();
            
            // Button actions
            setupButtonActions();
            
            // Table row interactions
            setupTableInteractions();
            
            // Animation on scroll
            setupScrollAnimations();
            
            // Real-time updates simulation
            simulateRealTimeUpdates();
        });

        function initTooltips() {
            // Add tooltip data attributes
            const tooltipElements = document.querySelectorAll('.tooltip');
            tooltipElements.forEach(el => {
                const tooltipText = el.getAttribute('data-tooltip');
                if (tooltipText) {
                    const tooltipSpan = document.createElement('span');
                    tooltipSpan.className = 'tooltip-text';
                    tooltipSpan.textContent = tooltipText;
                    el.appendChild(tooltipSpan);
                }
            });
        }

        function setupFilters() {
            const applyBtn = document.getElementById('applyFilters');
            const resetBtn = document.getElementById('resetFilters');
            const dateRange = document.getElementById('dateRange');
            const eventType = document.getElementById('eventType');
            const severity = document.getElementById('severity');
            const driver = document.getElementById('driver');

            applyBtn.addEventListener('click', function() {
                // Show loading state
                const originalText = applyBtn.innerHTML;
                applyBtn.innerHTML = '<span class="loading"></span> Applying...';
                applyBtn.disabled = true;

                // Simulate API call
                setTimeout(() => {
                    // Show success message
                    showNotification('Filters applied successfully!', 'success');
                    
                    // Restore button
                    applyBtn.innerHTML = originalText;
                    applyBtn.disabled = false;
                    
                    // Animate table updates
                    animateTableRefresh();
                }, 800);
            });

            resetBtn.addEventListener('click', function() {
                dateRange.value = 'week';
                eventType.value = 'all';
                severity.value = 'all';
                driver.value = 'all';
                
                showNotification('Filters reset to default', 'info');
            });
        }

        function setupButtonActions() {
            // Print button
            document.getElementById('printBtn').addEventListener('click', function() {
                window.print();
            });

            // Export button
            document.getElementById('exportBtn').addEventListener('click', function() {
                const btn = this;
                const originalText = btn.innerHTML;
                
                btn.innerHTML = '<span class="loading"></span> Preparing export...';
                btn.disabled = true;
                
                setTimeout(() => {
                    showNotification('Export started! Your file will download shortly.', 'success');
                    btn.innerHTML = originalText;
                    btn.disabled = false;
                    
                    // In a real app, this would trigger a file download
                    // window.location.href = '/api/export-history';
                }, 1500);
            });

            // Refresh accidents button
            document.getElementById('refreshAccidents').addEventListener('click', function() {
                const btn = this;
                btn.innerHTML = '<span class="loading"></span>';
                
                setTimeout(() => {
                    showNotification('Accident predictions refreshed', 'success');
                    btn.innerHTML = '<i class="fas fa-sync-alt"></i> Refresh';
                }, 1000);
            });

            // Configure alerts button
            document.getElementById('configureAlerts').addEventListener('click', function() {
                showNotification('Opening alert configuration...', 'info');
                // In real app: window.location.href = '/alerts/configure';
            });
        }

        function setupTableInteractions() {
            // Add click effects to table rows
            const tableRows = document.querySelectorAll('tbody tr');
            tableRows.forEach(row => {
                row.addEventListener('click', function(e) {
                    if (!e.target.closest('a')) {
                        this.style.backgroundColor = 'rgba(92, 107, 192, 0.1)';
                        
                        // Reset other rows
                        tableRows.forEach(r => {
                            if (r !== this) {
                                r.style.backgroundColor = '';
                            }
                        });
                    }
                });
            });

            // Add double-click to view details
            tableRows.forEach(row => {
                row.addEventListener('dblclick', function() {
                    showNotification('Opening detailed view...', 'info');
                    // In real app: window.location.href = '/details/' + row.dataset.id;
                });
            });
        }

        function setupScrollAnimations() {
            // Add animation classes on scroll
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

            // Observe all history sections
            document.querySelectorAll('.history-section').forEach(section => {
                section.style.opacity = '0';
                section.style.transform = 'translateY(20px)';
                section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                observer.observe(section);
            });
        }

        function simulateRealTimeUpdates() {
            // Simulate live updates every 30 seconds
            setInterval(() => {
                // Randomly update one of the stats
                const stats = ['accident', 'route', 'sos', 'alert'];
                const randomStat = stats[Math.floor(Math.random() * stats.length)];
                const statElement = document.querySelector(`.stat-card.${randomStat} .stat-number`);
                
                if (statElement) {
                    const current = parseInt(statElement.textContent);
                    const change = Math.random() > 0.5 ? 1 : -1;
                    const newValue = Math.max(0, current + change);
                    
                    // Animate the change
                    statElement.style.transform = 'scale(1.1)';
                    statElement.style.color = change > 0 ? 'var(--accent-success)' : 'var(--accent-danger)';
                    
                    setTimeout(() => {
                        statElement.textContent = newValue;
                        statElement.style.transform = 'scale(1)';
                        statElement.style.color = '';
                    }, 300);
                }
            }, 30000); // 30 seconds
        }

        function animateTableRefresh() {
            const tables = document.querySelectorAll('.history-table-container');
            tables.forEach(table => {
                table.style.boxShadow = '0 0 0 3px rgba(0, 172, 193, 0.3)';
                setTimeout(() => {
                    table.style.boxShadow = '';
                }, 800);
            });
        }

        function showNotification(message, type = 'info') {
            // Create notification element
            const notification = document.createElement('div');
            notification.className = `notification notification-${type}`;
            notification.innerHTML = `
                <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
                <span>${message}</span>
                <button class="notification-close"><i class="fas fa-times"></i></button>
            `;
            
            // Add styles
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: ${type === 'success' ? '#4caf50' : type === 'error' ? '#ff5252' : '#2196f3'};
                color: white;
                padding: 15px 20px;
                border-radius: 8px;
                box-shadow: 0 5px 15px rgba(0,0,0,0.2);
                z-index: 10000;
                display: flex;
                align-items: center;
                gap: 10px;
                animation: slideInRight 0.3s ease, fadeOut 0.3s ease 2.7s;
                animation-fill-mode: forwards;
            `;
            
            // Add close button functionality
            notification.querySelector('.notification-close').addEventListener('click', () => {
                notification.style.animation = 'fadeOut 0.3s ease';
                setTimeout(() => notification.remove(), 300);
            });
            
            document.body.appendChild(notification);
            
            // Auto-remove after 3 seconds
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.style.animation = 'fadeOut 0.3s ease';
                    setTimeout(() => notification.remove(), 300);
                }
            }, 3000);
            
            // Add animation keyframes
            if (!document.getElementById('notification-styles')) {
                const style = document.createElement('style');
                style.id = 'notification-styles';
                style.textContent = `
                    @keyframes slideInRight {
                        from { transform: translateX(100%); opacity: 0; }
                        to { transform: translateX(0); opacity: 1; }
                    }
                    @keyframes fadeOut {
                        from { opacity: 1; transform: translateX(0); }
                        to { opacity: 0; transform: translateX(100%); }
                    }
                    .notification-close {
                        background: none;
                        border: none;
                        color: white;
                        cursor: pointer;
                        padding: 0;
                        margin-left: 10px;
                    }
                `;
                document.head.appendChild(style);
            }
        }

        // Keyboard shortcuts
        document.addEventListener('keydown', function(e) {
            // Ctrl/Cmd + F to focus filters
            if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
                e.preventDefault();
                document.getElementById('dateRange').focus();
                showNotification('Use arrow keys to navigate filters', 'info');
            }
            
            // Escape to reset filters
            if (e.key === 'Escape') {
                document.getElementById('resetFilters').click();
            }
        });

        // Add responsive table sorting (simplified)
        document.querySelectorAll('th').forEach((th, index) => {
            th.style.cursor = 'pointer';
            th.addEventListener('click', function() {
                const table = this.closest('table');
                const tbody = table.querySelector('tbody');
                const rows = Array.from(tbody.querySelectorAll('tr'));
                
                // Simple alphabetical sorting for demo
                rows.sort((a, b) => {
                    const aText = a.children[index].textContent;
                    const bText = b.children[index].textContent;
                    return aText.localeCompare(bText);
                });
                
                // Reorder rows
                rows.forEach(row => tbody.appendChild(row));
                
                // Show sort indicator
                showNotification(`Sorted by ${this.textContent}`, 'info');
            });
        });