 document.addEventListener('DOMContentLoaded', function() {
            // Sample bus data
            const buses = [
                { id: 1, route: "Zone A - Downtown", status: "delayed", delay: "15 min", driver: "M. Johnson", passengers: 42, nextStop: "Central Station", location: { x: 25, y: 30 } },
                { id: 2, route: "Zone B - Suburbs", status: "ontime", delay: "0 min", driver: "S. Williams", passengers: 38, nextStop: "Green Park", location: { x: 60, y: 50 } },
                { id: 3, route: "Zone C - University", status: "delayed", delay: "8 min", driver: "R. Davis", passengers: 55, nextStop: "Campus West", location: { x: 40, y: 70 } },
                { id: 4, route: "Zone D - Industrial", status: "ahead", delay: "-5 min", driver: "J. Miller", passengers: 28, nextStop: "Factory District", location: { x: 75, y: 40 } },
                { id: 5, route: "Zone E - Express", status: "ontime", delay: "0 min", driver: "A. Wilson", passengers: 60, nextStop: "Terminal 3", location: { x: 50, y: 20 } },
                { id: 6, route: "Zone F - Residential", status: "delayed", delay: "12 min", driver: "T. Brown", passengers: 35, nextStop: "Maple Street", location: { x: 20, y: 60 } }
            ];

            // Sample delay reasons
            const delayReasons = [
                "Traffic congestion on main road",
                "Accident on highway causing delays",
                "Road construction diverting routes",
                "Mechanical issue resolved at depot",
                "Passenger emergency requiring assistance",
                "Severe weather slowing operations"
            ];

            // Initialize the dashboard
            updateDashboard();
            initializeMap();
            
            // Set up auto-refresh every 30 seconds
            setInterval(updateDashboard, 30000);
            
            // Set up toggle functionality
            document.getElementById('delayToggle').addEventListener('change', function() {
                const showDelaysOnly = this.checked;
                filterBuses(showDelaysOnly);
            });

            // Update the last updated time
            function updateTime() {
                const now = new Date();
                const timeString = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
                document.getElementById('update-time').textContent = timeString;
            }
            
            updateTime();
            setInterval(updateTime, 60000);

            // Initialize bus markers on the map
            function initializeMap() {
                const mapContainer = document.getElementById('mapContainer');
                
                // Remove overlay after animation
                setTimeout(() => {
                    document.getElementById('mapOverlay').style.opacity = '0';
                    setTimeout(() => {
                        document.getElementById('mapOverlay').style.display = 'none';
                    }, 500);
                }, 2000);
                
                // Create bus markers
                buses.forEach(bus => {
                    const marker = document.createElement('div');
                    marker.className = 'bus-marker';
                    marker.id = `bus-marker-${bus.id}`;
                    marker.style.left = `${bus.location.x}%`;
                    marker.style.top = `${bus.location.y}%`;
                    
                    // Add status color
                    if (bus.status === 'delayed') {
                        marker.style.backgroundColor = 'var(--danger)';
                    } else if (bus.status === 'ontime') {
                        marker.style.backgroundColor = 'var(--success)';
                    } else {
                        marker.style.backgroundColor = 'var(--warning)';
                    }
                    
                    // Add tooltip
                    marker.title = `${bus.route} - ${bus.status === 'delayed' ? 'Delayed by ' + bus.delay : bus.status}`;
                    
                    mapContainer.appendChild(marker);
                });
                
                // Animate bus markers
                animateBuses();
            }
            
            // Animate bus movement on the map
            function animateBuses() {
                buses.forEach(bus => {
                    const marker = document.getElementById(`bus-marker-${bus.id}`);
                    if (!marker) return;
                    
                    // Generate new random position within bounds
                    const newX = Math.max(5, Math.min(95, bus.location.x + (Math.random() * 10 - 5)));
                    const newY = Math.max(5, Math.min(95, bus.location.y + (Math.random() * 10 - 5)));
                    
                    // Update bus location
                    bus.location.x = newX;
                    bus.location.y = newY;
                    
                    // Animate to new position
                    marker.style.transition = 'all 30s linear';
                    marker.style.left = `${newX}%`;
                    marker.style.top = `${newY}%`;
                });
                
                // Change animation every 30 seconds
                setTimeout(animateBuses, 30000);
            }
            
            // Update the dashboard with bus data
            function updateDashboard() {
                updateBusCards();
                updateDelayList();
                updateStats();
            }
            
            // Create bus cards
            function updateBusCards() {
                const busGrid = document.getElementById('busGrid');
                busGrid.innerHTML = '';
                
                buses.forEach(bus => {
                    const busCard = document.createElement('div');
                    busCard.className = `bus-card ${bus.status}`;
                    
                    // Status text for display
                    let statusText = '';
                    let statusClass = '';
                    
                    if (bus.status === 'delayed') {
                        statusText = `Delayed by ${bus.delay}`;
                        statusClass = 'status-delayed';
                    } else if (bus.status === 'ontime') {
                        statusText = 'On Time';
                        statusClass = 'status-ontime';
                    } else {
                        statusText = 'Ahead of Schedule';
                        statusClass = 'status-ahead';
                    }
                    
                    busCard.innerHTML = `
                        <div class="bus-header">
                            <div class="bus-route">${bus.route}</div>
                            <div class="bus-status ${statusClass}">${statusText}</div>
                        </div>
                        <div class="bus-details">
                            <div class="detail-row">
                                <span class="detail-label">Driver:</span>
                                <span class="detail-value">${bus.driver}</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">Passengers:</span>
                                <span class="detail-value">${bus.passengers} / 60</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">Next Stop:</span>
                                <span class="detail-value">${bus.nextStop}</span>
                            </div>
                            ${bus.status === 'delayed' ? 
                            `<div class="delay-indicator">
                                <i class="fas fa-exclamation-circle" style="color: var(--danger);"></i>
                                <span class="delay-time">Delayed by ${bus.delay}</span>
                            </div>` : ''}
                        </div>
                    `;
                    
                    busGrid.appendChild(busCard);
                });
            }
            
            // Filter buses based on toggle
            function filterBuses(showDelaysOnly) {
                const busCards = document.querySelectorAll('.bus-card');
                
                busCards.forEach(card => {
                    if (showDelaysOnly) {
                        if (card.classList.contains('delayed')) {
                            card.style.display = 'block';
                        } else {
                            card.style.display = 'none';
                        }
                    } else {
                        card.style.display = 'block';
                    }
                });
            }
            
            // Update delay list
            function updateDelayList() {
                const delayList = document.getElementById('delayList');
                delayList.innerHTML = '';
                
                // Filter delayed buses
                const delayedBuses = buses.filter(bus => bus.status === 'delayed');
                
                // Add up to 3 delays to the list
                delayedBuses.slice(0, 3).forEach(bus => {
                    const randomReason = delayReasons[Math.floor(Math.random() * delayReasons.length)];
                    
                    const delayItem = document.createElement('div');
                    delayItem.className = 'delay-item';
                    delayItem.innerHTML = `
                        <div class="delay-icon">
                            <i class="fas fa-clock"></i>
                        </div>
                        <div class="delay-info">
                            <div class="delay-route">${bus.route}</div>
                            <div class="delay-reason">${randomReason}</div>
                        </div>
                        <div class="delay-time">${bus.delay}</div>
                    `;
                    
                    delayList.appendChild(delayItem);
                });
                
                // If no delays, show message
                if (delayedBuses.length === 0) {
                    delayList.innerHTML = '<p style="text-align: center; color: var(--gray); padding: 20px;">No delays reported at this time.</p>';
                }
            }
            
            // Update statistics
            function updateStats() {
                const totalBuses = buses.length;
                const delayedBuses = buses.filter(bus => bus.status === 'delayed').length;
                const onTimeBuses = buses.filter(bus => bus.status === 'ontime').length;
                
                document.getElementById('totalBuses').textContent = totalBuses;
                document.getElementById('delayedBuses').textContent = delayedBuses;
                document.getElementById('onTimeBuses').textContent = onTimeBuses;
            }
        });