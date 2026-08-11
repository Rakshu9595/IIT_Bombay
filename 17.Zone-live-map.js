 // Initialize the map
        const map = L.map('map').setView([40.7128, -74.0060], 13);
        
        // Add OpenStreetMap tiles
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 18,
        }).addTo(map);
        
        // Zone boundaries data
        const zones = {
            'zone-1': { // Downtown Zone
                center: [40.7128, -74.0060],
                bounds: [[40.70, -74.02], [40.73, -73.98]],
                buses: [
                    {pos: [40.715, -74.005], id: 101, route: "Route 12"},
                    {pos: [40.718, -74.008], id: 102, route: "Route 5"},
                    {pos: [40.710, -74.012], id: 103, route: "Route 8"},
                    {pos: [40.705, -74.003], id: 104, route: "Route 15"},
                    {pos: [40.720, -73.995], id: 105, route: "Route 22"}
                ]
            },
            'zone-2': { // Northside Zone
                center: [40.78, -73.95],
                bounds: [[40.76, -73.97], [40.80, -73.93]],
                buses: [
                    {pos: [40.775, -73.955], id: 201, route: "Route 10"},
                    {pos: [40.785, -73.948], id: 202, route: "Route 7"},
                    {pos: [40.770, -73.960], id: 203, route: "Route 18"}
                ]
            },
            'zone-3': { // Eastside Zone
                center: [40.75, -73.92],
                bounds: [[40.73, -73.94], [40.77, -73.90]],
                buses: [
                    {pos: [40.745, -73.925], id: 301, route: "Route 14"},
                    {pos: [40.755, -73.915], id: 302, route: "Route 9"},
                    {pos: [40.740, -73.930], id: 303, route: "Route 21"}
                ]
            },
            'zone-4': { // Westside Zone
                center: [40.75, -74.05],
                bounds: [[40.73, -74.07], [40.77, -74.03]],
                buses: [
                    {pos: [40.745, -74.055], id: 401, route: "Route 11"},
                    {pos: [40.755, -74.045], id: 402, route: "Route 16"},
                    {pos: [40.740, -74.060], id: 403, route: "Route 19"}
                ]
            },
            'zone-5': { // Southside Zone
                center: [40.68, -74.00],
                bounds: [[40.66, -74.02], [40.70, -73.98]],
                buses: [
                    {pos: [40.675, -74.005], id: 501, route: "Route 3"},
                    {pos: [40.685, -73.995], id: 502, route: "Route 6"},
                    {pos: [40.670, -74.010], id: 503, route: "Route 13"}
                ]
            }
        };
        
        // Map markers and layers
        let busMarkers = [];
        let zoneLayer = null;
        
        // Function to update the map for a selected zone
        function updateZone(zoneId) {
            const zone = zones[zoneId];
            
            // Remove existing bus markers
            busMarkers.forEach(marker => map.removeLayer(marker));
            busMarkers = [];
            
            // Remove existing zone layer
            if (zoneLayer) {
                map.removeLayer(zoneLayer);
            }
            
            // Set map view to zone
            map.setView(zone.center, 14);
            
            // Add zone boundary
            zoneLayer = L.rectangle(zone.bounds, {
                color: "#00c6ff",
                weight: 3,
                fillOpacity: 0.05,
                fillColor: "#00c6ff"
            }).addTo(map);
            
            // Add bus markers for the zone
            zone.buses.forEach(bus => {
                const busIcon = L.divIcon({
                    html: `<div class="pulse" style="background: #0072ff; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 10px rgba(0,114,255,0.7);"></div>`,
                    iconSize: [26, 26],
                    className: 'bus-marker'
                });
                
                const marker = L.marker(bus.pos, {icon: busIcon})
                    .addTo(map)
                    .bindPopup(`<b>Bus #${bus.id}</b><br>${bus.route}<br>Status: <span style="color:#00c851">On Time</span>`);
                
                busMarkers.push(marker);
            });
            
            // Add traffic simulation (random traffic points)
            for (let i = 0; i < 15; i++) {
                const lat = zone.bounds[0][0] + Math.random() * (zone.bounds[1][0] - zone.bounds[0][0]);
                const lng = zone.bounds[0][1] + Math.random() * (zone.bounds[1][1] - zone.bounds[0][1]);
                
                const trafficIntensity = Math.random();
                let color, size;
                
                if (trafficIntensity > 0.7) {
                    color = '#ff5722';
                    size = 12;
                } else if (trafficIntensity > 0.4) {
                    color = '#ffc107';
                    size = 8;
                } else {
                    color = '#00c851';
                    size = 6;
                }
                
                const trafficIcon = L.divIcon({
                    html: `<div style="background: ${color}; width: ${size}px; height: ${size}px; border-radius: 50%; opacity: 0.7;"></div>`,
                    iconSize: [size, size],
                    className: 'traffic-marker'
                });
                
                L.marker([lat, lng], {icon: trafficIcon}).addTo(map);
            }
            
            // Update statistics based on zone
            updateZoneStats(zoneId);
        }
        
        // Function to update zone statistics
        function updateZoneStats(zoneId) {
            const stats = {
                'zone-1': {buses: 24, traffic: 'Medium', speed: 38, incidents: 2},
                'zone-2': {buses: 18, traffic: 'Low', speed: 45, incidents: 1},
                'zone-3': {buses: 15, traffic: 'Medium', speed: 40, incidents: 0},
                'zone-4': {buses: 20, traffic: 'High', speed: 28, incidents: 3},
                'zone-5': {buses: 16, traffic: 'Low', speed: 42, incidents: 1}
            };
            
            const zoneStats = stats[zoneId];
            
            document.getElementById('bus-count').textContent = zoneStats.buses;
            document.getElementById('traffic-level').textContent = zoneStats.traffic;
            document.getElementById('avg-speed').textContent = zoneStats.speed;
            document.getElementById('incidents').textContent = zoneStats.incidents;
            
            // Update traffic level color
            const trafficElement = document.getElementById('traffic-level');
            trafficElement.className = '';
            if (zoneStats.traffic === 'Low') {
                trafficElement.style.color = '#00c851';
            } else if (zoneStats.traffic === 'Medium') {
                trafficElement.style.color = '#ffc107';
            } else {
                trafficElement.style.color = '#ff5722';
            }
        }
        
        // Initialize with default zone
        updateZone('zone-1');
        
        // Zone selector change event
        document.getElementById('zone-select').addEventListener('change', function() {
            updateZone(this.value);
            
            // Add animation effect
            const mapContainer = document.querySelector('.map-container');
            mapContainer.style.transform = 'scale(0.98)';
            setTimeout(() => {
                mapContainer.style.transform = 'scale(1)';
                mapContainer.style.transition = 'transform 0.3s ease';
            }, 300);
        });
        
        // Refresh button event
        document.getElementById('refresh-btn').addEventListener('click', function() {
            // Show loading effect
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Refreshing...';
            this.classList.remove('pulse');
            
            // Simulate data refresh
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-sync-alt"></i> Refresh Live Data';
                this.classList.add('pulse');
                
                // Update with slight changes to simulate live data
                const currentZone = document.getElementById('zone-select').value;
                updateZone(currentZone);
                
                // Show notification
                showNotification('Zone data refreshed successfully!');
            }, 1500);
        });
        
        // Alert button event
        document.getElementById('alert-btn').addEventListener('click', function() {
            const zoneName = document.getElementById('zone-select').options[document.getElementById('zone-select').selectedIndex].text;
            showNotification(`Alert sent to all operators in ${zoneName}`);
            
            // Visual feedback
            this.style.background = 'linear-gradient(to right, #ff416c, #ff4b2b)';
            setTimeout(() => {
                this.style.background = 'rgba(255, 255, 255, 0.1)';
            }, 500);
        });
        
        // Focus button event
        document.getElementById('focus-btn').addEventListener('click', function() {
            const currentZone = document.getElementById('zone-select').value;
            const zone = zones[currentZone];
            
            // Fly to zone with zoom
            map.flyToBounds(zone.bounds);
            
            // Highlight zone boundary
            zoneLayer.setStyle({fillOpacity: 0.1, weight: 5});
            setTimeout(() => {
                zoneLayer.setStyle({fillOpacity: 0.05, weight: 3});
            }, 2000);
            
            showNotification('Zone view focused');
        });
        
        // Function to show notifications
        function showNotification(message) {
            // Remove existing notification
            const existingNotification = document.querySelector('.notification');
            if (existingNotification) {
                existingNotification.remove();
            }
            
            // Create notification
            const notification = document.createElement('div');
            notification.className = 'notification';
            notification.innerHTML = `
                <div style="position: fixed; top: 20px; right: 20px; background: rgba(0, 0, 0, 0.8); color: white; padding: 15px 25px; border-radius: 10px; border-left: 5px solid #00c6ff; z-index: 10000; backdrop-filter: blur(10px); box-shadow: 0 5px 15px rgba(0,0,0,0.3); animation: fadeInRight 0.5s ease-out;">
                    <i class="fas fa-check-circle" style="color: #00c6ff; margin-right: 10px;"></i>
                    ${message}
                </div>
            `;
            
            document.body.appendChild(notification);
            
            // Remove notification after 3 seconds
            setTimeout(() => {
                notification.style.animation = 'fadeOutRight 0.5s ease-out';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.parentNode.removeChild(notification);
                    }
                }, 500);
            }, 3000);
        }
        
        // Add CSS for notification animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes fadeInRight {
                from { opacity: 0; transform: translateX(100px); }
                to { opacity: 1; transform: translateX(0); }
            }
            @keyframes fadeOutRight {
                from { opacity: 1; transform: translateX(0); }
                to { opacity: 0; transform: translateX(100px); }
            }
        `;
        document.head.appendChild(style);
        
        // Simulate live updates every 30 seconds
        setInterval(() => {
            // Randomly update some bus positions for realism
            if (busMarkers.length > 0) {
                const randomIndex = Math.floor(Math.random() * busMarkers.length);
                const marker = busMarkers[randomIndex];
                
                // Slightly move the bus marker
                const currentLatLng = marker.getLatLng();
                const newLat = currentLatLng.lat + (Math.random() * 0.002 - 0.001);
                const newLng = currentLatLng.lng + (Math.random() * 0.002 - 0.001);
                
                marker.setLatLng([newLat, newLng]);
                
                // Update popup with "live" timestamp
                const now = new Date();
                const timeString = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
                marker.setPopupContent(`<b>Bus #${101 + randomIndex}</b><br>Route ${12 + randomIndex}<br>Status: <span style="color:#00c851">On Time</span><br><small>Updated: ${timeString}</small>`);
            }
        }, 30000);