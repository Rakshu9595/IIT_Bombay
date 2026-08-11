 // Comprehensive Alert System
        class DangerAlertSystem {
            constructor() {
                this.alerts = [];
                this.filteredAlerts = [];
                this.currentFilter = 'all';
                this.searchQuery = '';
                this.autoRefresh = true;
                this.refreshInterval = 10000; // 10 seconds
                this.refreshCountdown = 10;
                this.chart = null;
                this.notifications = [];
                this.alertTypes = [
                    { id: 'accident', name: 'Accident Ahead', icon: 'fas fa-car-crash', color: '#ff4757' },
                    { id: 'weather', name: 'Bad Weather Zone', icon: 'fas fa-cloud-showers-heavy', color: '#1e90ff' },
                    { id: 'roadblock', name: 'Road Block Detected', icon: 'fas fa-road-barrier', color: '#ffa502' },
                    { id: 'congestion', name: 'Traffic Congestion', icon: 'fas fa-traffic-light', color: '#ffd32a' },
                    { id: 'hazard', name: 'Road Hazard', icon: 'fas fa-road', color: '#ff6b81' },
                    { id: 'construction', name: 'Construction Zone', icon: 'fas fa-hard-hat', color: '#7bed9f' },
                    { id: 'police', name: 'Police Activity', icon: 'fas fa-police-box', color: '#3742fa' },
                    { id: 'animal', name: 'Animal Crossing', icon: 'fas fa-paw', color: '#ff6348' }
                ];
                
                this.locations = [
                    'Highway 101, Northbound, Lane 2',
                    'Interstate 5, Southbound, Exit 43',
                    'Route 66, Westbound, Mile Marker 12',
                    'City Center, Main Street & 5th Avenue',
                    'Bridge Approach, Eastern Span',
                    'Mountain Pass, Route 9, Curves 5-7',
                    'Tunnel Entrance, Northern Route',
                    'Coastal Highway, Section 8',
                    'Industrial Zone, Warehouse District',
                    'Residential Area, Oak Street'
                ];
                
                this.init();
            }

            init() {
                this.setupEventListeners();
                this.updateDateTime();
                this.generateInitialAlerts();
                this.renderAll();
                this.startAutoRefresh();
                this.startDateTimeUpdater();
            }

            setupEventListeners() {
                // Filter buttons
                document.querySelectorAll('.filter-btn').forEach(btn => {
                    btn.addEventListener('click', () => this.setFilter(btn.dataset.filter));
                });

                // Search input
                document.getElementById('searchInput').addEventListener('input', (e) => {
                    this.searchQuery = e.target.value.toLowerCase();
                    this.filterAlerts();
                    this.renderAlerts();
                });

                // Action buttons
                document.getElementById('newAlertBtn').addEventListener('click', () => this.showNewAlertModal());
                document.getElementById('exportBtn').addEventListener('click', () => this.exportReport());

                // Modal buttons
                document.getElementById('cancelAlert').addEventListener('click', () => this.hideModal());
                document.getElementById('submitAlert').addEventListener('click', () => this.submitNewAlert());
                
                // Severity buttons in modal
                document.querySelectorAll('.severity-btn').forEach(btn => {
                    btn.addEventListener('click', () => {
                        document.querySelectorAll('.severity-btn').forEach(b => b.classList.remove('active'));
                        btn.classList.add('active');
                    });
                });
            }

            generateInitialAlerts() {
                // Generate 8-12 initial alerts
                const count = Math.floor(Math.random() * 5) + 8;
                
                for (let i = 0; i < count; i++) {
                    this.alerts.push(this.generateRandomAlert());
                }
            }

            generateRandomAlert() {
                const type = this.alertTypes[Math.floor(Math.random() * this.alertTypes.length)];
                const location = this.locations[Math.floor(Math.random() * this.locations.length)];
                const severities = ['critical', 'high', 'medium', 'low'];
                const severity = severities[Math.floor(Math.random() * severities.length)];
                
                // Random time within last 24 hours
                const hoursAgo = Math.floor(Math.random() * 24);
                const minutesAgo = Math.floor(Math.random() * 60);
                const timestamp = new Date(Date.now() - (hoursAgo * 60 * 60 * 1000) - (minutesAgo * 60 * 1000));
                
                // Generate realistic descriptions
                const descriptions = {
                    accident: `Multiple vehicle collision reported. ${Math.floor(Math.random() * 3) + 1} vehicles involved. Emergency services dispatched.`,
                    weather: `Severe weather conditions. Reduced visibility to ${Math.floor(Math.random() * 200) + 50} meters. Drive with extreme caution.`,
                    roadblock: `Road completely blocked due to ${Math.random() > 0.5 ? 'construction work' : 'fallen debris'}. Detour available via alternate route.`,
                    congestion: `Heavy traffic congestion. Expected delay: ${Math.floor(Math.random() * 45) + 15} minutes. Average speed: ${Math.floor(Math.random() * 20) + 5} km/h.`,
                    hazard: `Road surface damage with multiple potholes. ${Math.random() > 0.5 ? 'Avoid right lane.' : 'Proceed with caution.'}`,
                    construction: `Construction zone active. Speed limit reduced to ${Math.floor(Math.random() * 30) + 20} km/h. Workers present.`,
                    police: `Police activity in area. ${Math.random() > 0.5 ? 'Traffic stop in progress.' : 'Investigation underway.'} Reduce speed.`,
                    animal: `Wild animal crossing reported. ${Math.random() > 0.5 ? 'Deer herd' : 'Moose'} spotted near roadway.`
                };

                const impactLevel = Math.floor(Math.random() * 100) + 1;
                const responseProgress = Math.floor(Math.random() * 100);
                const isResolved = Math.random() > 0.7 && severity !== 'critical';

                return {
                    id: Date.now() + i,
                    type: type,
                    location: location,
                    severity: severity,
                    description: descriptions[type.id] || 'Alert condition detected. Exercise caution.',
                    timestamp: timestamp,
                    impactLevel: impactLevel,
                    responseProgress: isResolved ? 100 : responseProgress,
                    isResolved: isResolved,
                    coordinates: {
                        x: Math.floor(Math.random() * 80) + 10,
                        y: Math.floor(Math.random() * 80) + 10
                    },
                    reportedBy: Math.random() > 0.5 ? 'Automated System' : 'User Report',
                    affectedRadius: Math.floor(Math.random() * 10) + 1
                };
            }

            setFilter(filter) {
                this.currentFilter = filter;
                document.querySelectorAll('.filter-btn').forEach(btn => {
                    btn.classList.toggle('active', btn.dataset.filter === filter);
                });
                this.filterAlerts();
                this.renderAlerts();
            }

            filterAlerts() {
                this.filteredAlerts = this.alerts.filter(alert => {
                    // Apply filter
                    if (this.currentFilter !== 'all' && this.currentFilter !== 'resolved') {
                        if (alert.severity !== this.currentFilter) return false;
                    }
                    
                    if (this.currentFilter === 'resolved' && !alert.isResolved) return false;
                    if (this.currentFilter !== 'resolved' && alert.isResolved) return false;
                    
                    // Apply search
                    if (this.searchQuery) {
                        const searchIn = alert.type.name.toLowerCase() + ' ' + alert.location.toLowerCase();
                        if (!searchIn.includes(this.searchQuery)) return false;
                    }
                    
                    return true;
                });
            }

            renderAll() {
                this.filterAlerts();
                this.renderAlerts();
                this.updateStatistics();
                this.renderTypeDistribution();
                this.updateMap();
                this.renderChart();
            }

            renderAlerts() {
                const container = document.getElementById('alertContainer');
                
                if (this.filteredAlerts.length === 0) {
                    container.innerHTML = `
                        <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; color: var(--light-3);">
                            <i class="fas fa-check-circle" style="font-size: 4rem; margin-bottom: 20px; opacity: 0.3;"></i>
                            <h3 style="margin-bottom: 10px;">No Alerts Found</h3>
                            <p>${this.searchQuery ? 'Try a different search term' : 'No active alerts matching current filters'}</p>
                        </div>
                    `;
                    return;
                }
                
                container.innerHTML = this.filteredAlerts.map(alert => this.createAlertCard(alert)).join('');
                
                // Add event listeners to action buttons
                container.querySelectorAll('.resolve-btn').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        const alertId = parseInt(e.target.closest('.alert-card').dataset.id);
                        this.resolveAlert(alertId);
                    });
                });
                
                container.querySelectorAll('.details-btn').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        const alertId = parseInt(e.target.closest('.alert-card').dataset.id);
                        this.showAlertDetails(alertId);
                    });
                });
            }

            createAlertCard(alert) {
                const timeString = alert.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                const dateString = alert.timestamp.toLocaleDateString();
                const timeAgo = this.getTimeAgo(alert.timestamp);
                
                return `
                    <div class="alert-card ${alert.severity} ${alert.isResolved ? 'resolved' : ''}" data-id="${alert.id}">
                        <div class="alert-header">
                            <div class="alert-type">
                                <div class="alert-icon" style="background: rgba(${this.hexToRgb(alert.type.color)}, 0.2); color: ${alert.type.color}">
                                    <i class="${alert.type.icon}"></i>
                                </div>
                                <div>
                                    <div class="alert-title">${alert.type.name}</div>
                                    <div class="alert-time" style="color: var(--light-3); font-size: 0.9rem; margin-top: 5px;">
                                        <i class="far fa-clock"></i> ${timeAgo} • ${timeString}
                                    </div>
                                </div>
                            </div>
                            <div class="alert-badge badge-${alert.severity}">
                                ${alert.severity.toUpperCase()} RISK
                            </div>
                        </div>
                        <div class="alert-content">
                            <p class="alert-description">${alert.description}</p>
                            
                            <div class="alert-details-grid">
                                <div class="detail-item">
                                    <span class="detail-label">Location</span>
                                    <span class="detail-value">
                                        <i class="fas fa-map-marker-alt" style="color: ${alert.type.color}"></i>
                                        ${alert.location}
                                    </span>
                                </div>
                                <div class="detail-item">
                                    <span class="detail-label">Reported By</span>
                                    <span class="detail-value">
                                        <i class="fas fa-user"></i>
                                        ${alert.reportedBy}
                                    </span>
                                </div>
                                <div class="detail-item">
                                    <span class="detail-label">Impact Level</span>
                                    <span class="detail-value">
                                        <i class="fas fa-chart-line"></i>
                                        ${alert.impactLevel}/100
                                    </span>
                                </div>
                                <div class="detail-item">
                                    <span class="detail-label">Affected Radius</span>
                                    <span class="detail-value">
                                        <i class="fas fa-expand-arrows-alt"></i>
                                        ${alert.affectedRadius} km
                                    </span>
                                </div>
                            </div>
                            
                            <div class="progress-container">
                                <div class="progress-label">
                                    <span>Response Progress</span>
                                    <span>${alert.responseProgress}%</span>
                                </div>
                                <div class="progress-bar">
                                    <div class="progress-fill" style="width: ${alert.responseProgress}%; background: ${this.getSeverityColor(alert.severity)};"></div>
                                </div>
                            </div>
                            
                            <div class="alert-actions">
                                ${!alert.isResolved ? `
                                    <button class="alert-btn primary resolve-btn">
                                        <i class="fas fa-check-circle"></i> Mark Resolved
                                    </button>
                                ` : ''}
                                <button class="alert-btn secondary details-btn">
                                    <i class="fas fa-info-circle"></i> View Details
                                </button>
                            </div>
                        </div>
                    </div>
                `;
            }

            updateStatistics() {
                const critical = this.alerts.filter(a => a.severity === 'critical' && !a.isResolved).length;
                const high = this.alerts.filter(a => a.severity === 'high' && !a.isResolved).length;
                const medium = this.alerts.filter(a => a.severity === 'medium' && !a.isResolved).length;
                const low = this.alerts.filter(a => a.severity === 'low' && !a.isResolved).length;
                
                document.getElementById('criticalCount').textContent = critical;
                document.getElementById('highCount').textContent = high;
                document.getElementById('mediumCount').textContent = medium;
                document.getElementById('lowCount').textContent = low;
                
                // Update emergency banner
                const emergencyBanner = document.getElementById('emergencyBanner');
                if (critical > 0) {
                    emergencyBanner.style.display = 'flex';
                } else {
                    emergencyBanner.style.display = 'none';
                }
            }

            renderTypeDistribution() {
                const container = document.getElementById('typeDistribution');
                const typeCounts = {};
                
                this.alertTypes.forEach(type => {
                    typeCounts[type.id] = this.alerts.filter(a => a.type.id === type.id && !a.isResolved).length;
                });
                
                // Sort by count
                const sortedTypes = [...this.alertTypes].sort((a, b) => typeCounts[b.id] - typeCounts[a.id]);
                
                container.innerHTML = sortedTypes.map(type => `
                    <div class="type-item">
                        <div class="type-info">
                            <div class="type-icon" style="background: rgba(${this.hexToRgb(type.color)}, 0.2); color: ${type.color}">
                                <i class="${type.icon}"></i>
                            </div>
                            <span>${type.name}</span>
                        </div>
                        <div class="type-count">${typeCounts[type.id]}</div>
                    </div>
                `).join('');
            }

            renderChart() {
                const ctx = document.getElementById('alertTrendChart').getContext('2d');
                
                if (this.chart) {
                    this.chart.destroy();
                }
                
                // Generate hourly data for last 24 hours
                const labels = [];
                const data = [];
                
                for (let i = 23; i >= 0; i--) {
                    const hour = new Date(Date.now() - i * 60 * 60 * 1000);
                    labels.push(hour.getHours().toString().padStart(2, '0') + ':00');
                    
                    // Count alerts in this hour
                    const hourStart = new Date(hour);
                    hourStart.setMinutes(0, 0, 0);
                    const hourEnd = new Date(hourStart);
                    hourEnd.setHours(hourStart.getHours() + 1);
                    
                    const count = this.alerts.filter(a => 
                        a.timestamp >= hourStart && a.timestamp < hourEnd && !a.isResolved
                    ).length;
                    
                    data.push(count);
                }
                
                this.chart = new Chart(ctx, {
                    type: 'line',
                    data: {
                        labels: labels,
                        datasets: [{
                            label: 'Alerts per Hour',
                            data: data,
                            borderColor: '#ff6b81',
                            backgroundColor: 'rgba(255, 107, 129, 0.1)',
                            borderWidth: 3,
                            fill: true,
                            tension: 0.4,
                            pointBackgroundColor: '#ff4757',
                            pointBorderColor: '#ffffff',
                            pointBorderWidth: 2,
                            pointRadius: 5
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: {
                                display: false
                            }
                        },
                        scales: {
                            y: {
                                beginAtZero: true,
                                grid: {
                                    color: 'rgba(255, 255, 255, 0.1)'
                                },
                                ticks: {
                                    color: 'rgba(255, 255, 255, 0.7)'
                                }
                            },
                            x: {
                                grid: {
                                    color: 'rgba(255, 255, 255, 0.1)'
                                },
                                ticks: {
                                    color: 'rgba(255, 255, 255, 0.7)'
                                }
                            }
                        }
                    }
                });
            }

            updateMap() {
                const container = document.getElementById('mapContainer');
                const mapMarkers = container.querySelectorAll('.map-marker');
                mapMarkers.forEach(marker => marker.remove());
                
                const activeAlerts = this.alerts.filter(a => !a.isResolved);
                document.getElementById('mapActiveAlerts').textContent = activeAlerts.length;
                document.getElementById('mapCoverage').textContent = activeAlerts.length * 5 + 'km';
                
                activeAlerts.forEach(alert => {
                    const marker = document.createElement('div');
                    marker.className = 'map-marker';
                    marker.style.left = `${alert.coordinates.x}%`;
                    marker.style.top = `${alert.coordinates.y}%`;
                    marker.style.background = this.getSeverityColor(alert.severity);
                    marker.style.boxShadow = `0 0 20px ${this.getSeverityColor(alert.severity)}`;
                    marker.innerHTML = `<i class="${alert.type.icon}"></i>`;
                    
                    marker.addEventListener('click', () => {
                        this.showAlertDetails(alert.id);
                    });
                    
                    container.appendChild(marker);
                });
            }

            showNewAlertModal() {
                document.getElementById('newAlertModal').style.display = 'flex';
            }

            hideModal() {
                document.getElementById('newAlertModal').style.display = 'none';
            }

            submitNewAlert() {
                const typeSelect = document.getElementById('alertTypeSelect');
                const location = document.getElementById('alertLocation').value;
                const description = document.getElementById('alertDescription').value;
                const severityBtn = document.querySelector('.severity-btn.active');
                
                if (!location.trim() || !description.trim()) {
                    this.showNotification('Please fill in all fields', 'warning');
                    return;
                }
                
                const type = this.alertTypes.find(t => t.id === typeSelect.value);
                const severity = severityBtn.dataset.severity;
                
                const newAlert = {
                    id: Date.now(),
                    type: type,
                    location: location,
                    severity: severity,
                    description: description,
                    timestamp: new Date(),
                    impactLevel: Math.floor(Math.random() * 100) + 1,
                    responseProgress: 0,
                    isResolved: false,
                    coordinates: {
                        x: Math.floor(Math.random() * 80) + 10,
                        y: Math.floor(Math.random() * 80) + 10
                    },
                    reportedBy: 'User Report',
                    affectedRadius: Math.floor(Math.random() * 10) + 1
                };
                
                this.alerts.unshift(newAlert);
                this.showNotification(`New ${severity} alert reported successfully`, 'success');
                this.hideModal();
                this.renderAll();
                
                // Reset form
                document.getElementById('alertLocation').value = '';
                document.getElementById('alertDescription').value = '';
            }

            resolveAlert(alertId) {
                const alert = this.alerts.find(a => a.id === alertId);
                if (alert) {
                    alert.isResolved = true;
                    alert.responseProgress = 100;
                    this.showNotification(`Alert marked as resolved`, 'success');
                    this.renderAll();
                }
            }

            showAlertDetails(alertId) {
                const alert = this.alerts.find(a => a.id === alertId);
                if (alert) {
                    const timeString = alert.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
                    const dateString = alert.timestamp.toLocaleDateString();
                    
                    const details = `
                        <strong>Alert Details:</strong><br><br>
                        <strong>Type:</strong> ${alert.type.name}<br>
                        <strong>Severity:</strong> ${alert.severity.toUpperCase()}<br>
                        <strong>Location:</strong> ${alert.location}<br>
                        <strong>Reported:</strong> ${dateString} at ${timeString}<br>
                        <strong>Reported By:</strong> ${alert.reportedBy}<br>
                        <strong>Impact Level:</strong> ${alert.impactLevel}/100<br>
                        <strong>Affected Radius:</strong> ${alert.affectedRadius} km<br>
                        <strong>Status:</strong> ${alert.isResolved ? 'Resolved' : 'Active'}<br>
                        <strong>Response Progress:</strong> ${alert.responseProgress}%<br><br>
                        <strong>Description:</strong><br>${alert.description}
                    `;
                    
                    alert(details);
                }
            }

            exportReport() {
                const activeAlerts = this.alerts.filter(a => !a.isResolved);
                const report = {
                    generated: new Date().toISOString(),
                    totalAlerts: this.alerts.length,
                    activeAlerts: activeAlerts.length,
                    criticalAlerts: activeAlerts.filter(a => a.severity === 'critical').length,
                    alertsByType: {},
                    alerts: activeAlerts.map(a => ({
                        type: a.type.name,
                        severity: a.severity,
                        location: a.location,
                        timestamp: a.timestamp.toISOString(),
                        description: a.description
                    }))
                };
                
                this.alertTypes.forEach(type => {
                    report.alertsByType[type.name] = activeAlerts.filter(a => a.type.id === type.id).length;
                });
                
                // In a real app, this would generate a downloadable file
                this.showNotification('Report generated and ready for download', 'info');
                console.log('Export Report:', JSON.stringify(report, null, 2));
            }

            showNotification(message, type = 'info') {
                const notificationPanel = document.getElementById('notificationPanel');
                const notificationId = Date.now();
                
                const notification = document.createElement('div');
                notification.className = `notification ${type}`;
                notification.innerHTML = `
                    <div class="notification-icon">
                        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
                    </div>
                    <div class="notification-content">
                        <h4>${type.charAt(0).toUpperCase() + type.slice(1)}</h4>
                        <p>${message}</p>
                    </div>
                    <button class="notification-close" onclick="this.parentElement.remove()">
                        <i class="fas fa-times"></i>
                    </button>
                `;
                
                notificationPanel.appendChild(notification);
                
                // Auto-remove after 5 seconds
                setTimeout(() => {
                    if (notification.parentElement) {
                        notification.remove();
                    }
                }, 5000);
                
                this.notifications.push(notificationId);
            }

            startAutoRefresh() {
                setInterval(() => {
                    if (this.autoRefresh) {
                        this.refreshCountdown--;
                        document.getElementById('refreshCountdown').textContent = this.refreshCountdown;
                        
                        if (this.refreshCountdown <= 0) {
                            this.refreshCountdown = 10;
                            this.generateNewAlerts();
                        }
                    }
                }, 1000);
            }

            generateNewAlerts() {
                // 30% chance of generating a new alert
                if (Math.random() < 0.3) {
                    const newAlert = this.generateRandomAlert();
                    this.alerts.unshift(newAlert);
                    
                    // Show notification for critical/high alerts
                    if (newAlert.severity === 'critical' || newAlert.severity === 'high') {
                        this.showNotification(`New ${newAlert.severity} alert: ${newAlert.type.name}`, newAlert.severity);
                    }
                    
                    this.renderAll();
                }
            }

            startDateTimeUpdater() {
                setInterval(() => this.updateDateTime(), 1000);
            }

            updateDateTime() {
                const now = new Date();
                document.getElementById('currentTime').textContent = 
                    now.getHours().toString().padStart(2, '0') + ':' +
                    now.getMinutes().toString().padStart(2, '0') + ':' +
                    now.getSeconds().toString().padStart(2, '0');
                
                document.getElementById('currentDate').textContent = 
                    now.toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                    });
            }

            getTimeAgo(timestamp) {
                const now = new Date();
                const diff = now - timestamp;
                const minutes = Math.floor(diff / 60000);
                const hours = Math.floor(minutes / 60);
                const days = Math.floor(hours / 24);
                
                if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
                if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
                if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
                return 'Just now';
            }

            getSeverityColor(severity) {
                const colors = {
                    critical: '#ff4757',
                    high: '#ff6b81',
                    medium: '#ffa502',
                    low: '#ffd32a'
                };
                return colors[severity] || '#1e90ff';
            }

            hexToRgb(hex) {
                const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
                return result ? 
                    `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : 
                    '255, 255, 255';
            }
        }

        // Initialize the system when page loads
        document.addEventListener('DOMContentLoaded', () => {
            window.alertSystem = new DangerAlertSystem();
        });