 // Sample bus data
        const busData = [
            {
                id: 1,
                route: "Downtown Express",
                routeNumber: "DX-101",
                busNumber: "BUS-2456",
                eta: "8 min",
                occupancy: "low",
                nextStop: "Central Station",
                direction: "To Downtown",
                lastUpdated: "2 min ago"
            },
            {
                id: 2,
                route: "University Loop",
                routeNumber: "UL-202",
                busNumber: "BUS-1892",
                eta: "15 min",
                occupancy: "medium",
                nextStop: "University Library",
                direction: "Clockwise",
                lastUpdated: "1 min ago"
            },
            {
                id: 3,
                route: "Northside Connector",
                routeNumber: "NC-305",
                busNumber: "BUS-3317",
                eta: "3 min",
                occupancy: "high",
                nextStop: "Maple Street",
                direction: "To Northside Mall",
                lastUpdated: "Just now"
            },
            {
                id: 4,
                route: "Airport Shuttle",
                routeNumber: "AS-404",
                busNumber: "BUS-4123",
                eta: "22 min",
                occupancy: "medium",
                nextStop: "Transit Center",
                direction: "To Airport Terminal",
                lastUpdated: "3 min ago"
            },
            {
                id: 5,
                route: "Riverfront Line",
                routeNumber: "RL-505",
                busNumber: "BUS-5678",
                eta: "12 min",
                occupancy: "low",
                nextStop: "Riverside Park",
                direction: "Eastbound",
                lastUpdated: "2 min ago"
            },
            {
                id: 6,
                route: "Westend Circulator",
                routeNumber: "WC-606",
                busNumber: "BUS-6245",
                eta: "5 min",
                occupancy: "high",
                nextStop: "Westgate Mall",
                direction: "Counter-clockwise",
                lastUpdated: "Just now"
            }
        ];

        // DOM elements
        const busDashboard = document.getElementById('bus-dashboard');
        const refreshBtn = document.getElementById('refresh-btn');
        const refreshStatus = document.getElementById('refresh-status');
        const currentTimeEl = document.getElementById('current-time');
        const searchInput = document.getElementById('search-input');
        const filterButtons = document.querySelectorAll('.filter-btn');

        // Initialize auto-refresh
        let autoRefresh = true;
        let refreshInterval = setInterval(updateBusData, 30000); // 30 seconds

        // Initialize the dashboard
        function initDashboard() {
            renderBusCards(busData);
            updateCurrentTime();
            setInterval(updateCurrentTime, 1000);
        }

        // Render bus cards
        function renderBusCards(buses) {
            busDashboard.innerHTML = '';
            
            buses.forEach(bus => {
                const occupancyClass = bus.occupancy === 'high' ? 'high' : 
                                     bus.occupancy === 'medium' ? 'medium' : 'low';
                
                const occupancyText = bus.occupancy === 'high' ? 'High' : 
                                    bus.occupancy === 'medium' ? 'Medium' : 'Low';
                
                const busCard = document.createElement('div');
                busCard.className = 'bus-card';
                busCard.setAttribute('data-occupancy', bus.occupancy);
                busCard.setAttribute('data-eta', parseInt(bus.eta));
                
                busCard.innerHTML = `
                    <div class="bus-header">
                        <div class="bus-route">
                            <div class="route-icon">
                                <i class="fas fa-route"></i>
                            </div>
                            <div class="route-info">
                                <h3>${bus.route}</h3>
                                <p>${bus.direction} • ${bus.routeNumber}</p>
                            </div>
                        </div>
                        <div class="bus-number">${bus.busNumber}</div>
                    </div>
                    <div class="bus-body">
                        <div class="status-item">
                            <div class="status-label">
                                <i class="fas fa-clock"></i>
                                <span>Estimated Arrival</span>
                            </div>
                            <div class="status-value eta">${bus.eta}</div>
                        </div>
                        <div class="status-item">
                            <div class="status-label">
                                <i class="fas fa-users"></i>
                                <span>Occupancy Level</span>
                            </div>
                            <div class="status-value">
                                <span class="occupancy ${occupancyClass}">${occupancyText}</span>
                            </div>
                        </div>
                        <div class="status-item">
                            <div class="status-label">
                                <i class="fas fa-map-marker-alt"></i>
                                <span>Next Stop</span>
                            </div>
                            <div class="status-value next-stop">${bus.nextStop}</div>
                        </div>
                    </div>
                    <div class="bus-footer">
                        <div class="live-indicator">
                            <div class="pulse"></div>
                            <span>LIVE</span>
                        </div>
                        <div class="last-update">Updated ${bus.lastUpdated}</div>
                    </div>
                `;
                
                busDashboard.appendChild(busCard);
            });
        }

        // Update bus data (simulated)
        function updateBusData() {
            if (!autoRefresh) return;
            
            // Add refreshing animation
            refreshBtn.classList.add('refreshing');
            
            // Simulate API call delay
            setTimeout(() => {
                // Update bus data with random changes
                busData.forEach(bus => {
                    // Randomly change ETA by ±2 minutes
                    let currentEta = parseInt(bus.eta);
                    let change = Math.floor(Math.random() * 5) - 2; // -2 to +2
                    let newEta = Math.max(1, currentEta + change);
                    bus.eta = `${newEta} min`;
                    
                    // Occasionally change occupancy
                    if (Math.random() > 0.7) {
                        const levels = ['low', 'medium', 'high'];
                        const currentIndex = levels.indexOf(bus.occupancy);
                        const newIndex = (currentIndex + (Math.random() > 0.5 ? 1 : -1) + 3) % 3;
                        bus.occupancy = levels[newIndex];
                    }
                    
                    // Update last updated time
                    bus.lastUpdated = "Just now";
                });
                
                // Re-render cards with animation
                const filteredBuses = filterBuses(busData, getActiveFilter());
                renderBusCards(filteredBuses);
                
                // Remove refreshing animation
                refreshBtn.classList.remove('refreshing');
                
                // Show notification
                showNotification('Bus data updated successfully!');
            }, 800);
        }

        // Update current time
        function updateCurrentTime() {
            const now = new Date();
            const timeString = now.toLocaleTimeString('en-US', { 
                hour: '2-digit', 
                minute: '2-digit',
                second: '2-digit',
                hour12: true 
            });
            currentTimeEl.textContent = timeString;
        }

        // Toggle auto-refresh
        refreshBtn.addEventListener('click', () => {
            autoRefresh = !autoRefresh;
            
            if (autoRefresh) {
                refreshStatus.textContent = 'ON';
                refreshBtn.innerHTML = '<i class="fas fa-sync-alt"></i> Auto-refresh: <span id="refresh-status">ON</span>';
                refreshInterval = setInterval(updateBusData, 30000);
                showNotification('Auto-refresh enabled');
            } else {
                refreshStatus.textContent = 'OFF';
                refreshBtn.innerHTML = '<i class="fas fa-sync-alt"></i> Auto-refresh: <span id="refresh-status">OFF</span>';
                clearInterval(refreshInterval);
                showNotification('Auto-refresh disabled');
            }
        });

        // Search functionality
        searchInput.addEventListener('input', () => {
            const searchTerm = searchInput.value.toLowerCase();
            const activeFilter = getActiveFilter();
            
            let filteredBuses = busData.filter(bus => {
                return (
                    bus.route.toLowerCase().includes(searchTerm) ||
                    bus.routeNumber.toLowerCase().includes(searchTerm) ||
                    bus.busNumber.toLowerCase().includes(searchTerm) ||
                    bus.nextStop.toLowerCase().includes(searchTerm)
                );
            });
            
            filteredBuses = filterBuses(filteredBuses, activeFilter);
            renderBusCards(filteredBuses);
        });

        // Filter functionality
        function getActiveFilter() {
            const activeBtn = document.querySelector('.filter-btn.active');
            return activeBtn ? activeBtn.getAttribute('data-filter') : 'all';
        }

        function filterBuses(buses, filter) {
            if (filter === 'all') return buses;
            
            if (filter === 'low') {
                return buses.filter(bus => bus.occupancy === 'low');
            }
            
            if (filter === 'arriving') {
                return buses.filter(bus => parseInt(bus.eta) <= 10);
            }
            
            return buses;
        }

        // Add event listeners to filter buttons
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons
                filterButtons.forEach(b => b.classList.remove('active'));
                // Add active class to clicked button
                btn.classList.add('active');
                
                // Apply filter
                const filter = btn.getAttribute('data-filter');
                const searchTerm = searchInput.value.toLowerCase();
                
                let filteredBuses = busData.filter(bus => {
                    return (
                        bus.route.toLowerCase().includes(searchTerm) ||
                        bus.routeNumber.toLowerCase().includes(searchTerm) ||
                        bus.busNumber.toLowerCase().includes(searchTerm) ||
                        bus.nextStop.toLowerCase().includes(searchTerm)
                    );
                });
                
                filteredBuses = filterBuses(filteredBuses, filter);
                renderBusCards(filteredBuses);
            });
        });

        // Show notification
        function showNotification(message) {
            // Create notification element
            const notification = document.createElement('div');
            notification.className = 'notification';
            notification.textContent = message;
            notification.style.cssText = `
                position: fixed;
                bottom: 20px;
                right: 20px;
                background-color: var(--primary);
                color: white;
                padding: 15px 25px;
                border-radius: 10px;
                box-shadow: 0 5px 15px rgba(0,0,0,0.2);
                z-index: 1000;
                animation: fadeInUp 0.3s ease-out;
                font-weight: 500;
            `;
            
            document.body.appendChild(notification);
            
            // Remove notification after 3 seconds
            setTimeout(() => {
                notification.style.animation = 'fadeInUp 0.3s ease-out reverse';
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 300);
            }, 3000);
        }

        // Initialize the dashboard
        document.addEventListener('DOMContentLoaded', initDashboard);