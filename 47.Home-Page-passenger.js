 // Bus Data with Live GPS Simulation
        const busData = [
            { 
                id: 1, 
                number: "M101", 
                route: "East Harlem - West Village", 
                status: "arriving", 
                distance: "0.4", 
                arrival: "2 min", 
                passengers: "42/60",
                delay: "0",
                color: "#4361ee",
                lat: 40.7829,
                lng: -73.9654
            },
            { 
                id: 2, 
                number: "Bx12", 
                route: "Fordham - Bay Plaza", 
                status: "delayed", 
                distance: "1.2", 
                arrival: "8 min", 
                passengers: "58/60",
                delay: "5",
                color: "#7209b7",
                lat: 40.8615,
                lng: -73.8862
            },
            { 
                id: 3, 
                number: "Q44", 
                route: "Bronx Zoo - Jamaica", 
                status: "ontime", 
                distance: "0.8", 
                arrival: "5 min", 
                passengers: "35/60",
                delay: "0",
                color: "#4CAF50",
                lat: 40.7128,
                lng: -74.0060
            },
            { 
                id: 4, 
                number: "M15", 
                route: "South Ferry - East Harlem", 
                status: "arriving", 
                distance: "0.3", 
                arrival: "1 min", 
                passengers: "28/60",
                delay: "1",
                color: "#f72585",
                lat: 40.7033,
                lng: -73.9881
            },
            { 
                id: 5, 
                number: "B46", 
                route: "Kings Plaza - Williamsburg", 
                status: "ontime", 
                distance: "1.5", 
                arrival: "10 min", 
                passengers: "52/60",
                delay: "0",
                color: "#FF9800",
                lat: 40.6782,
                lng: -73.9442
            },
            { 
                id: 6, 
                number: "Q58", 
                route: "Flushing - Ridgewood", 
                status: "delayed", 
                distance: "2.1", 
                arrival: "14 min", 
                passengers: "48/60",
                delay: "7",
                color: "#3a0ca3",
                lat: 40.7295,
                lng: -73.7985
            }
        ];

        // Initialize the application
        document.addEventListener('DOMContentLoaded', function() {
            // Render nearby buses list
            renderBusList();
            
            // Create bus markers on map
            createBusMarkers();
            
            // Setup button click events
            setupButtonEvents();
            
            // Start live GPS updates
            startLiveUpdates();
            
            // Update stats
            updateStats();
        });

        // Render nearby buses list
        function renderBusList() {
            const busesList = document.getElementById('buses-list');
            busesList.innerHTML = '';
            
            busData.forEach(bus => {
                const busCard = document.createElement('div');
                busCard.className = 'bus-card';
                busCard.dataset.busId = bus.id;
                
                // Status text
                let statusText = '';
                switch(bus.status) {
                    case 'arriving': statusText = 'Arriving'; break;
                    case 'delayed': statusText = 'Delayed'; break;
                    case 'ontime': statusText = 'On Time'; break;
                }
                
                // Random update time (simulating live updates)
                const updateTime = Math.floor(Math.random() * 30) + 1;
                
                busCard.innerHTML = `
                    <div class="bus-card-header">
                        <div class="bus-number">${bus.number}</div>
                        <div class="bus-status status-${bus.status}">${statusText}</div>
                    </div>
                    <div class="bus-route">
                        <i class="fas fa-route"></i>
                        ${bus.route}
                    </div>
                    <div class="bus-details">
                        <div class="detail-item">
                            <div class="detail-value">${bus.distance}</div>
                            <div class="detail-label">Miles Away</div>
                        </div>
                        <div class="detail-item">
                            <div class="detail-value">${bus.arrival}</div>
                            <div class="detail-label">Arrival</div>
                        </div>
                        <div class="detail-item">
                            <div class="detail-value">${bus.passengers.split('/')[0]}</div>
                            <div class="detail-label">Passengers</div>
                        </div>
                    </div>
                    <div class="bus-update-time">
                        <i class="fas fa-sync"></i>
                        Updated ${updateTime} seconds ago
                    </div>
                `;
                
                // Add click event to highlight bus on map
                busCard.addEventListener('click', () => highlightBusOnMap(bus.id));
                
                busesList.appendChild(busCard);
            });
        }

        // Create bus markers on the map
        function createBusMarkers() {
            const mapView = document.getElementById('live-map');
            
            // Clear existing markers (except stops and routes)
            const existingMarkers = mapView.querySelectorAll('.bus-marker');
            existingMarkers.forEach(marker => marker.remove());
            
            // Add new markers for each bus
            busData.forEach(bus => {
                // Convert lat/lng to map coordinates (simplified)
                const top = 20 + (bus.lat - 40.6) * 100; // Scale for demo
                const left = 20 + (bus.lng + 74.2) * 100; // Scale for demo
                
                const busMarker = document.createElement('div');
                busMarker.className = 'bus-marker';
                busMarker.style.top = `${top}%`;
                busMarker.style.left = `${left}%`;
                busMarker.style.background = bus.color;
                busMarker.dataset.busId = bus.id;
                
                busMarker.innerHTML = `<span>${bus.number}</span>`;
                
                // Add hover effect
                busMarker.addEventListener('mouseenter', function() {
                    this.style.transform = 'rotate(-45deg) scale(1.3)';
                    this.style.zIndex = '100';
                    highlightBusInList(bus.id);
                });
                
                busMarker.addEventListener('mouseleave', function() {
                    this.style.transform = 'rotate(-45deg) scale(1)';
                    this.style.zIndex = '10';
                    removeHighlightFromList();
                });
                
                // Add click event
                busMarker.addEventListener('click', () => highlightBusOnMap(bus.id));
                
                mapView.appendChild(busMarker);
            });
        }

        // Highlight bus on map when clicked in list
        function highlightBusOnMap(busId) {
            const bus = busData.find(b => b.id === busId);
            if (!bus) return;
            
            // Find the bus marker
            const markers = document.querySelectorAll('.bus-marker');
            markers.forEach(marker => {
                if (parseInt(marker.dataset.busId) === busId) {
                    // Create a pulsing effect
                    marker.style.boxShadow = '0 0 0 10px rgba(255, 255, 255, 0.5)';
                    marker.style.transform = 'rotate(-45deg) scale(1.5)';
                    marker.style.zIndex = '100';
                    
                    // Remove effect after 2 seconds
                    setTimeout(() => {
                        marker.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.2)';
                        marker.style.transform = 'rotate(-45deg) scale(1)';
                        marker.style.zIndex = '10';
                    }, 2000);
                }
            });
            
            // Also highlight in list
            highlightBusInList(busId);
        }

        // Highlight bus in list
        function highlightBusInList(busId) {
            const busCards = document.querySelectorAll('.bus-card');
            busCards.forEach(card => {
                if (parseInt(card.dataset.busId) === busId) {
                    card.style.boxShadow = '0 0 0 3px #4361ee, 0 15px 35px rgba(0, 0, 0, 0.15)';
                    card.style.transform = 'translateY(-8px)';
                } else {
                    card.style.boxShadow = '';
                    card.style.transform = '';
                }
            });
        }

        // Remove highlight from list
        function removeHighlightFromList() {
            const busCards = document.querySelectorAll('.bus-card');
            busCards.forEach(card => {
                card.style.boxShadow = '';
                card.style.transform = '';
            });
        }

        // Setup button click events
        function setupButtonEvents() {
            // Navigation buttons
            const navButtons = document.querySelectorAll('.nav-button');
            navButtons.forEach(button => {
                button.addEventListener('click', function() {
                    navButtons.forEach(btn => btn.classList.remove('active'));
                    this.classList.add('active');
                });
            });
            
            // Wallet buttons
            const walletButtons = document.querySelectorAll('.wallet-btn');
            walletButtons.forEach(button => {
                button.addEventListener('click', function() {
                    // Just visual feedback
                    this.style.transform = 'translateY(-2px)';
                    setTimeout(() => {
                        this.style.transform = '';
                    }, 200);
                });
            });
            
            // Refresh button
            const refreshBtn = document.getElementById('refresh-btn');
            refreshBtn.addEventListener('click', function() {
                // Add rotation animation
                this.style.transform = 'rotate(180deg)';
                
                // Update all data
                updateBusData();
                updateStats();
                
                // Show notification
                const liveIndicator = document.querySelector('.live-indicator span');
                const originalText = liveIndicator.textContent;
                liveIndicator.textContent = 'REFRESHING DATA...';
                
                setTimeout(() => {
                    this.style.transform = 'rotate(360deg)';
                    setTimeout(() => {
                        this.style.transform = '';
                        liveIndicator.textContent = 'DATA UPDATED';
                        setTimeout(() => {
                            liveIndicator.textContent = originalText;
                        }, 1500);
                    }, 300);
                }, 800);
            });
        }

        // Update bus data (simulate live GPS updates)
        function updateBusData() {
            // Update each bus's position slightly
            busData.forEach(bus => {
                // Random small movement
                bus.lat += (Math.random() * 0.002 - 0.001);
                bus.lng += (Math.random() * 0.002 - 0.001);
                
                // Update distance slightly
                const distanceChange = (Math.random() * 0.1 - 0.05);
                bus.distance = Math.max(0.1, parseFloat(bus.distance) + distanceChange).toFixed(1);
                
                // Update arrival time slightly
                const arrivalChange = Math.floor(Math.random() * 3) - 1;
                const currentArrival = parseInt(bus.arrival);
                bus.arrival = Math.max(1, currentArrival + arrivalChange) + ' min';
            });
            
            // Re-render list and markers
            renderBusList();
            createBusMarkers();
        }

        // Update stats
        function updateStats() {
            const activeBuses = document.getElementById('active-buses');
            const avgWait = document.getElementById('avg-wait');
            const busRoutes = document.getElementById('bus-routes');
            
            // Animate number changes
            animateValue(activeBuses, 14, 14 + Math.floor(Math.random() * 3), 1000);
            animateValue(avgWait, 3.5, 3.5 + (Math.random() * 0.5 - 0.25), 1000);
            animateValue(busRoutes, 8, 8 + Math.floor(Math.random() * 2), 1000);
        }

        // Animate value changes
        function animateValue(element, start, end, duration) {
            let startTimestamp = null;
            const step = (timestamp) => {
                if (!startTimestamp) startTimestamp = timestamp;
                const progress = Math.min((timestamp - startTimestamp) / duration, 1);
                const value = element === document.getElementById('avg-wait') 
                    ? (progress * (end - start) + start).toFixed(1)
                    : Math.floor(progress * (end - start) + start);
                element.textContent = value;
                if (progress < 1) {
                    window.requestAnimationFrame(step);
                }
            };
            window.requestAnimationFrame(step);
        }

        // Start live updates
        function startLiveUpdates() {
            // Update bus positions every 5 seconds
            setInterval(() => {
                // Move bus markers slightly
                const markers = document.querySelectorAll('.bus-marker');
                markers.forEach(marker => {
                    const currentTop = parseInt(marker.style.top);
                    const currentLeft = parseInt(marker.style.left);
                    
                    // Small random movement
                    const newTop = Math.max(10, Math.min(80, currentTop + (Math.random() * 2 - 1)));
                    const newLeft = Math.max(5, Math.min(85, currentLeft + (Math.random() * 2 - 1)));
                    
                    marker.style.top = `${newTop}%`;
                    marker.style.left = `${newLeft}%`;
                });
                
                // Update update times
                const updateTimes = document.querySelectorAll('.bus-update-time');
                updateTimes.forEach(time => {
                    const currentText = time.textContent;
                    const match = currentText.match(/Updated (\d+) seconds ago/);
                    if (match) {
                        const seconds = parseInt(match[1]) + 5;
                        time.innerHTML = `<i class="fas fa-sync"></i> Updated ${seconds} seconds ago`;
                    }
                });
            }, 5000);
            
            // Update data every 15 seconds
            setInterval(() => {
                updateBusData();
            }, 15000);
            
            // Update stats every 30 seconds
            setInterval(() => {
                updateStats();
            }, 30000);
        }