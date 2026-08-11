  // Initialize Map
        let map = L.map('accidentMap').setView([40.7128, -74.0060], 12);
        
        // Add OpenStreetMap tiles
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 19
        }).addTo(map);

        // Create animated background particles
        function createAlertBackground() {
            const bg = document.getElementById('alertBg');
            for (let i = 0; i < 15; i++) {
                const pulse = document.createElement('div');
                pulse.className = 'alert-pulse';
                
                const size = Math.random() * 200 + 50;
                const left = Math.random() * 100;
                const top = Math.random() * 100;
                const delay = Math.random() * 5;
                const duration = Math.random() * 3 + 2;
                
                pulse.style.width = `${size}px`;
                pulse.style.height = `${size}px`;
                pulse.style.left = `${left}%`;
                pulse.style.top = `${top}%`;
                pulse.style.animationDelay = `${delay}s`;
                pulse.style.animationDuration = `${duration}s`;
                
                bg.appendChild(pulse);
            }
        }

        // Accident Data
        const accidents = [
            {
                id: "ACC-2024-001",
                time: "10:23:45 AM",
                location: "5th Avenue & 42nd Street",
                coordinates: [40.7549, -73.9840],
                severity: "high",
                vehicles: 3,
                injuries: 2,
                description: "Multi-vehicle collision with injuries",
                snapshot: "https://images.unsplash.com/photo-1580274455191-1c62238fa333?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "ACC-2024-002",
                time: "10:15:22 AM",
                location: "Broadway & 34th Street",
                coordinates: [40.7490, -73.9880],
                severity: "medium",
                vehicles: 2,
                injuries: 0,
                description: "Side-swipe collision, minor damage",
                snapshot: "https://images.unsplash.com/photo-1589652043056-ba1a2c4830a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "ACC-2024-003",
                time: "09:58:11 AM",
                location: "Central Park West & 79th Street",
                coordinates: [40.7821, -73.9742],
                severity: "low",
                vehicles: 1,
                injuries: 0,
                description: "Single vehicle collision with barrier",
                snapshot: "https://images.unsplash.com/photo-1582794543139-8ac9cad4690d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "ACC-2024-004",
                time: "09:42:36 AM",
                location: "Wall Street & Broadway",
                coordinates: [40.7075, -74.0113],
                severity: "high",
                vehicles: 4,
                injuries: 3,
                description: "Major pile-up during rush hour",
                snapshot: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            },
            {
                id: "ACC-2024-005",
                time: "09:25:14 AM",
                location: "Queens Boulevard & Roosevelt Avenue",
                coordinates: [40.7486, -73.9372],
                severity: "medium",
                vehicles: 2,
                injuries: 1,
                description: "Rear-end collision with injuries",
                snapshot: "https://images.unsplash.com/photo-1567336273898-ebd5f99b5c44?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            }
        ];

        let markers = [];
        let currentAlert = null;

        // Initialize the page
        document.addEventListener('DOMContentLoaded', function() {
            createAlertBackground();
            initializeMapMarkers();
            loadAlerts();
            loadSnapshots();
            setupEventListeners();
            simulateLiveUpdates();
        });

        // Initialize map markers
        function initializeMapMarkers() {
            accidents.forEach(accident => {
                const marker = L.marker(accident.coordinates)
                    .addTo(map)
                    .bindPopup(`
                        <strong>${accident.id}</strong><br>
                        ${accident.location}<br>
                        Severity: ${accident.severity.toUpperCase()}<br>
                        Time: ${accident.time}
                    `);
                
                marker.accident = accident;
                markers.push(marker);
                
                // Add click event to marker
                marker.on('click', function() {
                    selectAlert(accident);
                });
            });
            
            // Fit map to show all markers
            const group = new L.featureGroup(markers);
            map.fitBounds(group.getBounds().pad(0.1));
        }

        // Load alerts into the container
        function loadAlerts() {
            const container = document.getElementById('alertsContainer');
            container.innerHTML = '';
            
            accidents.forEach(accident => {
                const alertItem = document.createElement('div');
                alertItem.className = 'alert-item';
                alertItem.dataset.id = accident.id;
                
                alertItem.innerHTML = `
                    <div class="alert-header">
                        <div class="alert-id">
                            <i class="fas fa-car-crash"></i>
                            ${accident.id}
                        </div>
                        <div class="alert-time">${accident.time}</div>
                    </div>
                    <div class="alert-location">
                        <i class="fas fa-map-marker-alt"></i>
                        ${accident.location}
                    </div>
                    <p style="color: var(--gray); font-size: 14px; margin-top: 10px;">${accident.description}</p>
                    <div class="alert-severity severity-${accident.severity}">
                        ${accident.severity.toUpperCase()} SEVERITY
                    </div>
                `;
                
                alertItem.addEventListener('click', () => selectAlert(accident));
                container.appendChild(alertItem);
            });
        }

        // Load snapshots
        function loadSnapshots() {
            const grid = document.getElementById('snapshotGrid');
            grid.innerHTML = '';
            
            accidents.forEach(accident => {
                const snapshot = document.createElement('div');
                snapshot.className = 'snapshot-card';
                snapshot.dataset.id = accident.id;
                
                snapshot.innerHTML = `
                    <img src="${accident.snapshot}" alt="Accident Snapshot" class="snapshot-img">
                    <div class="ai-badge">
                        <i class="fas fa-robot"></i>
                        AI DETECTED
                    </div>
                    <div class="snapshot-overlay">
                        <h4 style="margin-bottom: 5px;">${accident.id}</h4>
                        <p style="font-size: 14px; opacity: 0.9;">${accident.location}</p>
                        <p style="font-size: 12px; margin-top: 10px;">${accident.time}</p>
                    </div>
                `;
                
                snapshot.addEventListener('click', () => selectAlert(accident));
                grid.appendChild(snapshot);
            });
        }

        // Select an alert
        function selectAlert(accident) {
            currentAlert = accident;
            
            // Update alert items
            document.querySelectorAll('.alert-item').forEach(item => {
                item.classList.remove('active');
                if (item.dataset.id === accident.id) {
                    item.classList.add('active');
                }
            });
            
            // Update map view
            map.setView(accident.coordinates, 16);
            
            // Update map overlay
            document.getElementById('incidentDetails').textContent = accident.description;
            document.getElementById('selectedSeverity').textContent = accident.severity.toUpperCase();
            document.getElementById('selectedVehicles').textContent = accident.vehicles;
            document.getElementById('selectedInjuries').textContent = accident.injuries;
            
            // Highlight marker
            markers.forEach(marker => {
                if (marker.accident.id === accident.id) {
                    marker.openPopup();
                }
            });
        }

        // Setup event listeners
        function setupEventListeners() {
            // Transport alert button
            document.querySelector('.alert-transport .alert-btn').addEventListener('click', function() {
                if (currentAlert) {
                    sendAlert('Transport Department', currentAlert);
                } else {
                    sendAlert('Transport Department');
                }
            });
            
            // Police alert button
            document.querySelector('.alert-police .alert-btn').addEventListener('click', function() {
                if (currentAlert) {
                    sendAlert('Police Department', currentAlert);
                } else {
                    sendAlert('Police Department');
                }
            });
            
            // Analytics button
            document.querySelector('.log-analytics .alert-btn').addEventListener('click', function() {
                showAnalytics();
            });
        }

        // Send alert to department
        function sendAlert(department, accident = null) {
            const alertText = accident 
                ? `Alert sent to ${department} for ${accident.id} at ${accident.location}`
                : `Alert sent to ${department} for all active incidents`;
            
            // Show notification
            showNotification(alertText, 'success');
            
            // Update stats
            updateStats();
        }

        // Show analytics
        function showAnalytics() {
            showNotification('Opening analytics dashboard with incident logs...', 'info');
            
            // Simulate analytics data
            setTimeout(() => {
                showNotification('Analytics dashboard loaded. Showing patterns and prevention insights.', 'info');
            }, 1000);
        }

        // Show notification
        function showNotification(message, type = 'info') {
            const notification = document.createElement('div');
            notification.style.cssText = `
                position: fixed;
                top: 100px;
                right: 30px;
                background: ${type === 'success' ? '#2a9d8f' : '#457b9d'};
                color: white;
                padding: 20px 25px;
                border-radius: 15px;
                box-shadow: var(--shadow-heavy);
                z-index: 1000;
                animation: slideInRight 0.5s ease;
                max-width: 400px;
                display: flex;
                align-items: center;
                gap: 15px;
            `;
            
            notification.innerHTML = `
                <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
                <div>
                    <strong style="font-size: 16px;">${type === 'success' ? 'ALERT SENT' : 'ANALYTICS'}</strong>
                    <div style="font-size: 14px; margin-top: 5px;">${message}</div>
                </div>
            `;
            
            document.body.appendChild(notification);
            
            // Remove after 4 seconds
            setTimeout(() => {
                notification.style.animation = 'slideInRight 0.5s ease reverse';
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 500);
            }, 4000);
        }

        // Update statistics
        function updateStats() {
            const liveAlerts = document.getElementById('liveAlerts');
            const todayAlerts = document.getElementById('todayAlerts');
            const responseTime = document.getElementById('responseTime');
            
            // Animate number changes
            animateValue(liveAlerts, parseInt(liveAlerts.textContent), Math.floor(Math.random() * 5) + 10, 1000);
            animateValue(todayAlerts, parseInt(todayAlerts.textContent), Math.floor(Math.random() * 10) + 45, 1000);
            
            // Update response time
            const newTime = (Math.random() * 1 + 3.5).toFixed(1);
            responseTime.innerHTML = `${newTime}<span style="font-size: 18px;">min</span>`;
            
            // Update map timestamp
            const now = new Date();
            document.getElementById('mapUpdateTime').textContent = 
                `Updated: ${now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}`;
        }

        // Animate number values
        function animateValue(element, start, end, duration) {
            let startTimestamp = null;
            const step = (timestamp) => {
                if (!startTimestamp) startTimestamp = timestamp;
                const progress = Math.min((timestamp - startTimestamp) / duration, 1);
                element.textContent = Math.floor(progress * (end - start) + start);
                if (progress < 1) {
                    window.requestAnimationFrame(step);
                }
            };
            window.requestAnimationFrame(step);
        }

        // Simulate live updates
        function simulateLiveUpdates() {
            setInterval(() => {
                // Randomly add new alerts
                if (Math.random() > 0.7) {
                    const newAccident = {
                        id: `ACC-2024-${String(accidents.length + 1).padStart(3, '0')}`,
                        time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', second:'2-digit'}),
                        location: `Street ${Math.floor(Math.random() * 100)} & Avenue ${Math.floor(Math.random() * 10)}`,
                        coordinates: [40.7128 + (Math.random() - 0.5) * 0.1, -74.0060 + (Math.random() - 0.5) * 0.1],
                        severity: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)],
                        vehicles: Math.floor(Math.random() * 4) + 1,
                        injuries: Math.floor(Math.random() * 3),
                        description: ['Collision detected', 'Multi-vehicle accident', 'Single vehicle incident'][Math.floor(Math.random() * 3)],
                        snapshot: 'https://images.unsplash.com/photo-1580274455191-1c62238fa333?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                    };
                    
                    accidents.unshift(newAccident);
                    loadAlerts();
                    loadSnapshots();
                    initializeMapMarkers();
                    updateStats();
                    
                    // Show new alert notification
                    showNotification('New accident detected: ${newAccident.id}', 'info');
                }
            }, 15000); // Check every 15 seconds
        }