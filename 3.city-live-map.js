      // Initialize map
        const map = L.map('map').setView([40.7128, -74.0060], 12); // New York coordinates
        
        // Add tile layer
        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
            attribution: '© OpenStreetMap, © CartoDB',
            maxZoom: 19,
        }).addTo(map);
        
        // Initialize layer groups
        const busLayer = L.layerGroup().addTo(map);
        const accidentLayer = L.layerGroup().addTo(map);
        const sosLayer = L.layerGroup().addTo(map);
        
        // Heatmap data (simulated)
        let heatmapData = [];
        let heatmapLayer = null;
        
        // Initialize data
        let busCount = 42;
        let accidentCount = 3;
        let sosCount = 2;
        let trafficLevel = "High";
        
        // Update statistics display
        function updateStats() {
            document.getElementById('busCount').textContent = busCount;
            document.getElementById('accidentCount').textContent = accidentCount;
            document.getElementById('sosCount').textContent = sosCount;
            document.getElementById('trafficLevel').textContent = trafficLevel;
        }
        
        // Generate random data points
        function generateRandomPoints(center, radius, count) {
            const points = [];
            for (let i = 0; i < count; i++) {
                const angle = Math.random() * 2 * Math.PI;
                const dist = Math.random() * radius;
                const lat = center[0] + (dist * Math.cos(angle) / 69);
                const lng = center[1] + (dist * Math.sin(angle) / (69 * Math.cos(center[0] * Math.PI / 180)));
                points.push([lat, lng]);
            }
            return points;
        }
        
        // Initialize bus markers
        function initializeBusMarkers() {
            const center = [40.7128, -74.0060];
            const busPoints = generateRandomPoints(center, 2, busCount);
            
            busPoints.forEach((point, index) => {
                const busIcon = L.divIcon({
                    className: 'custom-div-icon',
                    html: `<div class="marker-bus"><i class="fas fa-bus"></i></div>`,
                    iconSize: [20, 20],
                    iconAnchor: [10, 10]
                });
                
                const marker = L.marker(point, { icon: busIcon })
                    .addTo(busLayer)
                    .bindPopup(`<b>Bus #${index + 101}</b><br>Route: Downtown Express<br>Passengers: ~${Math.floor(Math.random() * 40)}<br>Status: On Time`);
                
                // Add click event for admin details
                marker.on('click', function() {
                    showDetails({
                        type: 'bus',
                        title: `Bus #${index + 101}`,
                        details: [
                            {label: 'Vehicle ID', value: `B-${index + 101}`},
                            {label: 'Route', value: 'Downtown Express'},
                            {label: 'Driver', value: 'John Smith'},
                            {label: 'Passenger Count', value: Math.floor(Math.random() * 40)},
                            {label: 'Last Update', value: '2 minutes ago'},
                            {label: 'Speed', value: `${Math.floor(Math.random() * 30) + 20} mph`},
                            {label: 'Status', value: 'On Schedule'}
                        ]
                    });
                });
            });
        }
        
        // Initialize accident markers
        function initializeAccidentMarkers() {
            const center = [40.7128, -74.0060];
            const accidentPoints = generateRandomPoints(center, 1.5, accidentCount);
            
            accidentPoints.forEach((point, index) => {
                const accidentIcon = L.divIcon({
                    className: 'custom-div-icon',
                    html: `<div class="marker-accident"><i class="fas fa-car-crash"></i></div>`,
                    iconSize: [24, 24],
                    iconAnchor: [12, 12]
                });
                
                const severity = index === 0 ? 'High' : (index === 1 ? 'Medium' : 'Low');
                const marker = L.marker(point, { icon: accidentIcon })
                    .addTo(accidentLayer)
                    .bindPopup(`<b>Accident Report #${index + 1}</b><br>Severity: ${severity}<br>Reported: ${Math.floor(Math.random() * 30) + 5} min ago`);
                
                // Add click event for admin details
                marker.on('click', function() {
                    showDetails({
                        type: 'accident',
                        title: `Accident Report #${index + 1}`,
                        details: [
                            {label: 'Location', value: 'Intersection of 5th Ave & 42nd St'},
                            {label: 'Severity', value: severity},
                            {label: 'Time Reported', value: `${Math.floor(Math.random() * 30) + 5} minutes ago`},
                            {label: 'Vehicles Involved', value: `${Math.floor(Math.random() * 4) + 1}`},
                            {label: 'Injuries Reported', value: severity === 'High' ? 'Yes' : 'No'},
                            {label: 'Emergency Response', value: 'Dispatched'},
                            {label: 'Traffic Impact', value: 'Significant delays'}
                        ]
                    });
                });
            });
        }
        
        // Initialize SOS markers
        function initializeSOSMarkers() {
            const center = [40.7128, -74.0060];
            const sosPoints = generateRandomPoints(center, 1, sosCount);
            
            sosPoints.forEach((point, index) => {
                const sosIcon = L.divIcon({
                    className: 'custom-div-icon',
                    html: `<div class="marker-sos"><i class="fas fa-exclamation-triangle"></i></div>`,
                    iconSize: [28, 28],
                    iconAnchor: [14, 14]
                });
                
                const marker = L.marker(point, { icon: sosIcon })
                    .addTo(sosLayer)
                    .bindPopup(`<b>SOS Alert #${index + 1}</b><br>Type: ${index === 0 ? 'Medical Emergency' : 'Road Hazard'}<br>Priority: High`);
                
                // Add click event for admin details
                marker.on('click', function() {
                    const isMedical = index === 0;
                    showDetails({
                        type: 'sos',
                        title: `SOS Alert #${index + 1}`,
                        details: [
                            {label: 'Alert Type', value: isMedical ? 'Medical Emergency' : 'Road Hazard'},
                            {label: 'Priority', value: 'High'},
                            {label: 'Time Received', value: `${Math.floor(Math.random() * 10) + 1} minutes ago`},
                            {label: 'Location Accuracy', value: 'High (GPS + Cellular)'},
                            {label: 'Reporter ID', value: isMedical ? 'Citizen App User' : 'City Sensor #C-42'},
                            {label: 'Details', value: isMedical ? 'Cardiac incident reported by bystander' : 'Large pothole detected on main road'},
                            {label: 'Response Status', value: isMedical ? 'Ambulance en route' : 'Repair crew dispatched'}
                        ],
                        isSOS: true
                    });
                });
            });
        }
        
        // Initialize heatmap
        function initializeHeatmap() {
            const center = [40.7128, -74.0060];
            const heatPoints = generateRandomPoints(center, 2, 100);
            
            // Add intensity values (0 to 1)
            heatmapData = heatPoints.map(point => [point[0], point[1], Math.random()]);
            
            heatmapLayer = L.heatLayer(heatmapData, {
                radius: 25,
                blur: 15,
                maxZoom: 17,
                gradient: {0.1: 'blue', 0.3: 'lime', 0.5: 'yellow', 0.7: 'orange', 1: 'red'}
            }).addTo(map);
        }
        
        // Show details panel
        function showDetails(data) {
            const panel = document.getElementById('detailsPanel');
            const title = document.getElementById('detailTitle');
            const content = document.getElementById('detailsContent');
            
            title.textContent = data.title;
            
            let detailsHTML = '';
            data.details.forEach(detail => {
                detailsHTML += `
                    <div class="detail-item">
                        <div class="detail-label">${detail.label}</div>
                        <div class="detail-value">${detail.value}</div>
                    </div>
                `;
            });
            
            // Add action buttons for admin
            detailsHTML += `
                <div style="display: flex; gap: 10px; margin-top: 20px;">
                    <button class="close-btn" style="flex:1; border-radius: 8px; padding: 10px;" onclick="handleAction('resolve')">
                        <i class="fas fa-check"></i> Mark Resolved
                    </button>
                    <button class="close-btn" style="flex:1; border-radius: 8px; padding: 10px;" onclick="handleAction('assign')">
                        <i class="fas fa-user-tie"></i> Assign Team
                    </button>
                </div>
            `;
            
            content.innerHTML = detailsHTML;
            
            // Add SOS alert styling
            if (data.isSOS) {
                panel.classList.add('sos-alert');
            } else {
                panel.classList.remove('sos-alert');
            }
            
            panel.style.display = 'block';
        }
        
        // Handle admin actions
        function handleAction(action) {
            const notification = document.createElement('div');
            notification.className = 'update-notification';
            notification.innerHTML = `<i class="fas fa-check-circle"></i> ${action === 'resolve' ? 'Item marked as resolved' : 'Team assigned successfully'}`;
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.remove();
            }, 3000);
            
            // Close details panel
            document.getElementById('detailsPanel').style.display = 'none';
        }
        
        // Toggle layers
        document.getElementById('toggleBus').addEventListener('change', function(e) {
            if (e.target.checked) {
                busLayer.addTo(map);
            } else {
                map.removeLayer(busLayer);
            }
        });
        
        document.getElementById('toggleTraffic').addEventListener('change', function(e) {
            if (e.target.checked) {
                heatmapLayer.addTo(map);
            } else {
                map.removeLayer(heatmapLayer);
            }
        });
        
        document.getElementById('toggleAccident').addEventListener('change', function(e) {
            if (e.target.checked) {
                accidentLayer.addTo(map);
            } else {
                map.removeLayer(accidentLayer);
            }
        });
        
        document.getElementById('toggleSOS').addEventListener('change', function(e) {
            if (e.target.checked) {
                sosLayer.addTo(map);
            } else {
                map.removeLayer(sosLayer);
            }
        });
        
        // Close details panel
        document.getElementById('closeDetails').addEventListener('click', function() {
            document.getElementById('detailsPanel').style.display = 'none';
        });
        
        // Simulate WebSocket updates
        function simulateWebSocketUpdates() {
            // Update last update time
            const now = new Date();
            document.getElementById('lastUpdate').textContent = `Last update: ${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
            
            // Randomly update bus positions
            busLayer.eachLayer(function(layer) {
                if (Math.random() > 0.7) {
                    const latlng = layer.getLatLng();
                    const newLat = latlng.lat + (Math.random() - 0.5) * 0.005;
                    const newLng = latlng.lng + (Math.random() - 0.5) * 0.005;
                    layer.setLatLng([newLat, newLng]);
                }
            });
            
            // Occasionally add new markers
            if (Math.random() > 0.9) {
                // Add new accident with 10% probability
                if (Math.random() > 0.7) {
                    accidentCount++;
                    updateStats();
                    initializeAccidentMarkers();
                }
                
                // Add new SOS with 5% probability
                if (Math.random() > 0.95) {
                    sosCount++;
                    updateStats();
                    initializeSOSMarkers();
                }
            }
            
            // Update heatmap occasionally
            if (Math.random() > 0.8) {
                heatmapData.forEach(point => {
                    point[2] = Math.min(1, point[2] + (Math.random() - 0.5) * 0.2);
                });
                heatmapLayer.setLatLngs(heatmapData);
            }
        }
        
        // Initialize the map with data
        initializeBusMarkers();
        initializeAccidentMarkers();
        initializeSOSMarkers();
        initializeHeatmap();
        updateStats();
        
        // Set up WebSocket simulation
        setInterval(simulateWebSocketUpdates, 3000);
        
        // Show welcome notification
        setTimeout(() => {
            const notification = document.createElement('div');
            notification.className = 'update-notification';
            notification.innerHTML = `<i class="fas fa-bell"></i> City Live Map initialized with real-time data`;
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.remove();
            }, 3000);
        }, 1000);