 document.addEventListener('DOMContentLoaded', function() {
            // Initialize variables
            let autoRefreshInterval;
            let refreshCountdown = 5;
            let alertCount = 5;
            
            // DOM Elements
            const sidebar = document.getElementById('sidebar');
            const menuToggle = document.getElementById('menuToggle');
            const sidebarToggle = document.getElementById('sidebarToggle');
            const refreshBtn = document.getElementById('refreshBtn');
            const alertNotification = document.getElementById('alertNotification');
            const alertTitle = document.getElementById('alertTitle');
            const alertMessage = document.getElementById('alertMessage');
            const alertClose = document.getElementById('alertClose');
            const lastUpdated = document.getElementById('lastUpdated');
            
            // Mobile menu toggle
            menuToggle.addEventListener('click', function() {
                sidebar.classList.toggle('active');
                this.innerHTML = sidebar.classList.contains('active') 
                    ? '<i class="fas fa-times"></i>' 
                    : '<i class="fas fa-bars"></i>';
            });
            
            // Sidebar collapse toggle - THIS IS THE ONLY FUNCTIONAL BUTTON
            sidebarToggle.addEventListener('click', function() {
                sidebar.classList.toggle('collapsed');
                this.querySelector('i').classList.toggle('fa-chevron-left');
                this.querySelector('i').classList.toggle('fa-chevron-right');
            });
            
            // Close sidebar when clicking outside on mobile
            document.addEventListener('click', function(event) {
                if (window.innerWidth <= 1200 && 
                    !sidebar.contains(event.target) && 
                    !menuToggle.contains(event.target) && 
                    sidebar.classList.contains('active')) {
                    sidebar.classList.remove('active');
                    menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
                }
            });
            
            // Menu item click handler - SHOW DISABLED NOTIFICATION
            document.querySelectorAll('.menu-item.disabled').forEach(item => {
                item.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    // Show notification that navigation is disabled
                    alertTitle.textContent = 'Navigation Disabled';
                    alertMessage.textContent = 'Only sidebar toggle is functional in this demo. Other menu items are disabled.';
                    alertNotification.classList.add('show');
                    
                    // Auto-hide after 5 seconds
                    setTimeout(() => {
                        alertNotification.classList.remove('show');
                    }, 5000);
                });
            });
            
            // Close alert notification
            alertClose.addEventListener('click', function() {
                alertNotification.classList.remove('show');
            });
            
            // Sample alerts data
            const alertsData = [
                {
                    id: 1,
                    type: 'sos',
                    title: 'SOS Emergency',
                    description: 'Passenger activated SOS button on Bus #B-247',
                    location: 'Central District, Zone 3',
                    time: '2 minutes ago',
                    badge: 'CRITICAL'
                },
                {
                    id: 2,
                    type: 'emergency',
                    title: 'Traffic Accident',
                    description: 'Two-vehicle collision detected by AI Camera #C-128',
                    location: 'Northern Expressway',
                    time: '8 minutes ago',
                    badge: 'HIGH'
                },
                {
                    id: 3,
                    type: 'info',
                    title: 'Overcrowding Alert',
                    description: 'Bus #B-512 at 120% capacity',
                    location: 'Downtown Terminal',
                    time: '15 minutes ago',
                    badge: 'MEDIUM'
                },
                {
                    id: 4,
                    type: 'sos',
                    title: 'Medical Emergency',
                    description: 'Passenger reported cardiac emergency',
                    location: 'Bus #B-315, Route 42',
                    time: '22 minutes ago',
                    badge: 'CRITICAL'
                },
                {
                    id: 5,
                    type: 'emergency',
                    title: 'Traffic Signal Failure',
                    description: 'Signal #TS-84 malfunction detected',
                    location: 'Western Intersection',
                    time: '35 minutes ago',
                    badge: 'HIGH'
                }
            ];
            
            // Function to render alerts
            function renderAlerts() {
                const container = document.getElementById('alertsContainer');
                container.innerHTML = '';
                
                alertsData.forEach(alert => {
                    const alertElement = document.createElement('div');
                    alertElement.className = `alert-item ${alert.type}`;
                    alertElement.innerHTML = `
                        <div class="alert-icon">
                            <i class="fas fa-${alert.type === 'sos' ? 'exclamation-triangle' : alert.type === 'emergency' ? 'ambulance' : 'info-circle'}"></i>
                        </div>
                        <div class="alert-content">
                            <div class="alert-title">
                                ${alert.title}
                                <span class="alert-badge">${alert.badge}</span>
                            </div>
                            <div class="alert-desc">${alert.description}</div>
                            <div class="alert-meta">
                                <span><i class="fas fa-map-marker-alt"></i> ${alert.location}</span>
                                <span><i class="fas fa-clock"></i> ${alert.time}</span>
                            </div>
                        </div>
                        <div class="alert-action">
                            <button class="action-btn" onclick="handleAlertAction(${alert.id})">
                                <i class="fas fa-eye me-1"></i> View
                            </button>
                        </div>
                    `;
                    
                    container.appendChild(alertElement);
                });
                
                document.getElementById('activeAlerts').textContent = `${alertsData.length} Active`;
            }
            
            // Initial render
            renderAlerts();
            
            // Function to simulate new alert
            function addNewAlert() {
                const newAlertId = alertsData.length + 1;
                const alertTypes = ['sos', 'emergency', 'info'];
                const alertType = alertTypes[Math.floor(Math.random() * alertTypes.length)];
                
                const newAlert = {
                    id: newAlertId,
                    type: alertType,
                    title: alertType === 'sos' ? 'New SOS Emergency' : 
                           alertType === 'emergency' ? 'New Incident Detected' : 'System Alert',
                    description: alertType === 'sos' ? 'Emergency SOS signal received from passenger' :
                               alertType === 'emergency' ? 'AI system detected potential incident' : 
                               'System performance alert triggered',
                    location: `Zone ${Math.floor(Math.random() * 8) + 1}`,
                    time: 'Just now',
                    badge: alertType === 'sos' ? 'CRITICAL' : alertType === 'emergency' ? 'HIGH' : 'INFO'
                };
                
                alertsData.unshift(newAlert);
                renderAlerts();
                
                // Highlight new alert
                const container = document.getElementById('alertsContainer');
                if (container.firstChild) {
                    container.firstChild.classList.add('new-alert');
                }
                
                // Update badge count
                const badges = document.querySelectorAll('.menu-badge');
                if (badges.length > 0) {
                    const randomBadge = badges[Math.floor(Math.random() * badges.length)];
                    const current = parseInt(randomBadge.textContent) || 0;
                    randomBadge.textContent = current + 1;
                }
            }
            
            // Function to update stats with animation
            function updateStats() {
                // Animate number counters
                const statNumbers = {
                    totalBuses: Math.floor(Math.random() * 100) + 1200,
                    totalEmergencies: Math.floor(Math.random() * 10) + 15,
                    totalComplaints: Math.floor(Math.random() * 50) + 320,
                    totalResolved: Math.floor(Math.random() * 100) + 1850,
                    avgResponse: (Math.random() * 0.5 + 2).toFixed(1),
                    trafficFlow: Math.floor(Math.random() * 10) + 85,
                    passengerCount: (Math.random() * 5 + 40).toFixed(1) + 'K',
                    aiAccuracy: (Math.random() * 1 + 97.5).toFixed(1)
                };
                
                Object.keys(statNumbers).forEach(statId => {
                    const element = document.getElementById(statId);
                    if (element) {
                        animateCounter(element, statNumbers[statId]);
                    }
                });
                
                // Update time
                const now = new Date();
                const timeString = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
                document.getElementById('lastUpdated').textContent = timeString;
                
                // Show refresh indicator
                const indicator = document.getElementById('refreshIndicator');
                indicator.style.display = 'flex';
                setTimeout(() => {
                    indicator.style.display = 'none';
                }, 1500);
            }
            
            // Function to animate counter values
            function animateCounter(element, targetValue) {
                const currentValue = parseFloat(element.textContent.replace(/[^0-9.]/g, ''));
                const suffix = element.textContent.replace(/[0-9.]/g, '');
                const isPercent = element.textContent.includes('%');
                const isK = element.textContent.includes('K');
                
                let current = currentValue;
                const increment = (targetValue - currentValue) / 30;
                
                const timer = setInterval(() => {
                    current += increment;
                    
                    if ((increment > 0 && current >= targetValue) || 
                        (increment < 0 && current <= targetValue)) {
                        element.textContent = isK ? 
                            `${targetValue.toFixed(1)}K` : 
                            isPercent ? 
                            `${targetValue.toFixed(1)}%` : 
                            Math.round(targetValue).toLocaleString();
                        clearInterval(timer);
                    } else {
                        element.textContent = isK ? 
                            `${current.toFixed(1)}K` : 
                            isPercent ? 
                            `${current.toFixed(1)}%` : 
                            Math.round(current).toLocaleString();
                    }
                }, 30);
            }
            
            // Function to update countdown timer
            function updateCountdown() {
                const countdownElement = document.getElementById('refreshCountdown');
                refreshCountdown--;
                
                if (refreshCountdown <= 0) {
                    refreshCountdown = 5;
                    updateStats();
                    
                    // Randomly add new alert (30% chance)
                    if (Math.random() < 0.3) {
                        addNewAlert();
                    }
                }
                
                countdownElement.textContent = `${refreshCountdown}s`;
            }
            
            // Manual refresh button
            refreshBtn.addEventListener('click', function() {
                // Add rotation animation
                this.style.transform = 'rotate(180deg)';
                setTimeout(() => {
                    this.style.transform = 'rotate(0deg)';
                }, 300);
                
                updateStats();
                refreshCountdown = 5;
            });
            
            // Start auto-refresh
            autoRefreshInterval = setInterval(updateCountdown, 1000);
            
            // Initial stats update
            updateStats();
            
            // Handle alert action
            window.handleAlertAction = function(alertId) {
                // Show notification that this is a demo
                alertTitle.textContent = 'Demo Mode';
                alertMessage.textContent = `This would open detailed view for Alert #${alertId} in a real application.`;
                alertNotification.classList.add('show');
                
                // Auto-hide after 5 seconds
                setTimeout(() => {
                    alertNotification.classList.remove('show');
                }, 5000);
            };
            
            // Simulate initial data load animation
            setTimeout(() => {
                const statCards = document.querySelectorAll('.stat-card');
                statCards.forEach(card => {
                    card.style.animation = 'none';
                    setTimeout(() => {
                        card.style.animation = 'cardAppear 0.6s ease-out';
                    }, 10);
                });
            }, 100);
            
            // Simulate periodic new alerts
            setInterval(() => {
                if (Math.random() < 0.2) { // 20% chance every 30 seconds
                    addNewAlert();
                }
            }, 30000);
            
            // Add keyboard shortcuts
            document.addEventListener('keydown', function(e) {
                // Ctrl+R to refresh
                if (e.ctrlKey && e.key === 'r') {
                    e.preventDefault();
                    refreshBtn.click();
                }
                
                // Esc to close alert
                if (e.key === 'Escape') {
                    alertNotification.classList.remove('show');
                }
                
                // Ctrl+Left to collapse sidebar
                if (e.ctrlKey && e.key === 'ArrowLeft') {
                    sidebar.classList.toggle('collapsed');
                    const icon = sidebarToggle.querySelector('i');
                    icon.classList.toggle('fa-chevron-left');
                    icon.classList.toggle('fa-chevron-right');
                }
            });
        });