 // DOM Elements
        const sidebar = document.getElementById('sidebar');
        const menuToggle = document.getElementById('menuToggle');
        const mainContent = document.getElementById('mainContent');
        const notificationBtn = document.getElementById('notificationBtn');
        const notificationModal = document.getElementById('notificationModal');
        const closeModal = document.getElementById('closeModal');
        const mobileSOS = document.getElementById('mobileSOS');
        const viewAllAlerts = document.getElementById('viewAllAlerts');
        const tripProgress = document.getElementById('tripProgress');
        
        // Toggle Sidebar on Mobile
        menuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('active');
            document.body.style.overflow = sidebar.classList.contains('active') ? 'hidden' : 'auto';
        });
        
        // Close sidebar when clicking outside on mobile
        document.addEventListener('click', (event) => {
            if (window.innerWidth <= 992) {
                if (!sidebar.contains(event.target) && !menuToggle.contains(event.target) && sidebar.classList.contains('active')) {
                    sidebar.classList.remove('active');
                    document.body.style.overflow = 'auto';
                }
            }
        });
        
        // Notifications Modal
        notificationBtn.addEventListener('click', () => {
            notificationModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
        
        closeModal.addEventListener('click', () => {
            notificationModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
        
        // Close modal when clicking outside
        notificationModal.addEventListener('click', (event) => {
            if (event.target === notificationModal) {
                notificationModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
        
        // View All Alerts
        viewAllAlerts.addEventListener('click', () => {
            notificationModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
        
        // Mobile SOS Button
        mobileSOS.addEventListener('click', (e) => {
            e.preventDefault();
            handleAction('sos');
        });
        
        // Handle Quick Actions
        function handleAction(action) {
            const actions = {
                predict: {
                    title: "Accident Prediction",
                    message: "Analyzing your route and driving patterns for potential risks...",
                    icon: "fas fa-chart-line",
                    color: "#8B5CF6"
                },
                route: {
                    title: "Safe Route",
                    message: "Calculating the safest route based on current traffic, weather, and road conditions...",
                    icon: "fas fa-route",
                    color: "#10B981"
                },
                alerts: {
                    title: "Danger Alerts",
                    message: "Fetching real-time hazard alerts for your current location and route...",
                    icon: "fas fa-bell",
                    color: "#F59E0B"
                },
                sos: {
                    title: "EMERGENCY SOS ACTIVATED",
                    message: "Emergency services have been notified with your exact location and vehicle details. Help is on the way. Stay on the line.",
                    icon: "fas fa-phone-alt",
                    color: "#EF4444"
                }
            };
            
            const actionInfo = actions[action];
            
            // Create custom alert
            const alertDiv = document.createElement('div');
            alertDiv.className = 'alert-item';
            alertDiv.style.animation = 'slideIn 0.5s ease';
            alertDiv.style.borderLeftColor = actionInfo.color;
            
            alertDiv.innerHTML = `
                <div class="alert-icon" style="background: ${actionInfo.color + '20'}; color: ${actionInfo.color}">
                    <i class="${actionInfo.icon}"></i>
                </div>
                <div class="alert-content">
                    <h4>${actionInfo.title}</h4>
                    <p>${actionInfo.message}</p>
                </div>
                <div class="alert-time">Just now</div>
            `;
            
            // Add to alerts container
            const alertsContainer = document.querySelector('.alerts-container');
            alertsContainer.insertBefore(alertDiv, alertsContainer.firstChild);
            
            // Update alert count
            const alertBadge = document.querySelector('.notification-badge');
            alertBadge.textContent = parseInt(alertBadge.textContent) + 1;
            
            // For SOS, add emergency effects
            if (action === 'sos') {
                // Visual emergency effect
                document.body.style.animation = 'none';
                setTimeout(() => {
                    document.body.style.animation = 'pulse 0.5s 3';
                }, 10);
                
                // Update SOS button
                const sosBtn = document.querySelector('.sos');
                sosBtn.innerHTML = `
                    <div class="action-icon" style="background: #991B1B; animation: pulse 0.8s infinite;">
                        <i class="fas fa-phone-alt"></i>
                    </div>
                    <h3>EMERGENCY CALLING...</h3>
                    <p>Stay on the line. Help is on the way.</p>
                    <div class="action-badge" style="background: #FEE2E2; color: #991B1B;">ACTIVE</div>
                `;
                
                // Show emergency alert
                setTimeout(() => {
                    alert(`🚨 EMERGENCY SOS ACTIVATED!\n\nYour location has been sent to emergency services.\n\nVehicle: Ford Transit (ABC-123)\nLocation: Route 66, Barstow, CA\nEstimated arrival: 8-12 minutes\n\nStay calm and wait for assistance.`);
                }, 500);
            } else {
                // Show confirmation for other actions
                setTimeout(() => {
                    alert(`✅ ${actionInfo.title}\n\n${actionInfo.message}`);
                }, 300);
            }
        }
        
        // Simulate real-time data updates
        function updateRealTimeData() {
            // Update trip progress
            const currentWidth = parseFloat(tripProgress.style.width) || 65;
            const newWidth = Math.min(currentWidth + 0.2, 100);
            tripProgress.style.width = newWidth + '%';
            
            // Update progress text
            const progressText = document.querySelector('.trip-progress-info span:first-child');
            if (progressText) {
                progressText.textContent = Math.floor(newWidth) + '% Complete';
            }
            
            // Randomly add new alerts (10% chance)
            if (Math.random() > 0.9) {
                const alertTypes = [
                    {
                        icon: 'fas fa-traffic-light',
                        title: 'Traffic Congestion',
                        message: 'Heavy traffic ahead. Expect 15-20 minute delay.',
                        type: 'warning',
                        color: '#F59E0B'
                    },
                    {
                        icon: 'fas fa-car-battery',
                        title: 'Vehicle Health',
                        message: 'Tire pressure low in rear left tire. Check ASAP.',
                        type: 'danger',
                        color: '#EF4444'
                    },
                    {
                        icon: 'fas fa-thermometer-half',
                        title: 'Weather Update',
                        message: 'Temperature dropping. Possible ice on roads ahead.',
                        type: 'warning',
                        color: '#F59E0B'
                    }
                ];
                
                const randomAlert = alertTypes[Math.floor(Math.random() * alertTypes.length)];
                
                // Create new alert
                const alertDiv = document.createElement('div');
                alertDiv.className = `alert-item ${randomAlert.type === 'warning' ? 'warning' : ''}`;
                alertDiv.style.animation = 'slideIn 0.5s ease';
                
                alertDiv.innerHTML = `
                    <div class="alert-icon" style="background: ${randomAlert.color + '20'}; color: ${randomAlert.color}">
                        <i class="${randomAlert.icon}"></i>
                    </div>
                    <div class="alert-content">
                        <h4>${randomAlert.title}</h4>
                        <p>${randomAlert.message}</p>
                    </div>
                    <div class="alert-time">Just now</div>
                `;
                
                // Add to alerts container
                const alertsContainer = document.querySelector('.alerts-container');
                alertsContainer.insertBefore(alertDiv, alertsContainer.firstChild);
                
                // Update alert count
                const alertBadges = document.querySelectorAll('.notification-badge');
                alertBadges.forEach(badge => {
                    badge.textContent = parseInt(badge.textContent) + 1;
                });
                
                // Show notification
                if ('Notification' in window && Notification.permission === 'granted') {
                    new Notification(`SafeDrive Alert: ${randomAlert.title}`, {
                        body: randomAlert.message,
                        icon: 'https://cdn-icons-png.flaticon.com/512/2991/2991148.png'
                    });
                }
            }
        }
        
        // Request notification permission
        if ('Notification' in window) {
            if (Notification.permission === 'default') {
                Notification.requestPermission();
            }
        }
        
        // Initialize with some data
        document.addEventListener('DOMContentLoaded', () => {
            // Set initial trip progress
            tripProgress.style.width = '65%';
            
            // Update data every 10 seconds
            setInterval(updateRealTimeData, 10000);
            
            // Add click handlers to action cards for keyboard accessibility
            document.querySelectorAll('.action-card').forEach(card => {
                card.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        const actionClass = Array.from(card.classList).find(cls => 
                            ['predict', 'route', 'alerts', 'sos'].includes(cls)
                        );
                        if (actionClass) handleAction(actionClass);
                    }
                });
            });
            
            // Add loading state simulation
            setTimeout(() => {
                document.querySelectorAll('.dashboard-card').forEach(card => {
                    card.classList.remove('loading');
                });
            }, 1500);
        });
        
        // Handle window resize
        window.addEventListener('resize', () => {
            if (window.innerWidth > 992) {
                sidebar.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });