     // Initialize map with Delhi coordinates (capital of India)
        const map = L.map('map').setView([28.6139, 77.2090], 12);
        
        // Add tile layer (OpenStreetMap)
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 19,
        }).addTo(map);
        
        // Sample Indian bus data for Delhi city
        const buses = [
            { id: 1, name: "DTC Bus #101", route: "Kashmere Gate to Nehru Place", occupancy: 45, lat: 28.6692, lng: 77.2290, color: "#4caf50" },
            { id: 2, name: "DTC Bus #202", route: "Connaught Place to Karol Bagh", occupancy: 75, lat: 28.6339, lng: 77.2190, color: "#f44336" },
            { id: 3, name: "DTC Bus #305", route: "India Gate to Chandni Chowk", occupancy: 60, lat: 28.6200, lng: 77.2410, color: "#ff9800" },
            { id: 4, name: "DTC Bus #411", route: "Rajiv Chowk to Delhi University", occupancy: 30, lat: 28.6892, lng: 77.2090, color: "#4caf50" },
            { id: 5, name: "DTC Bus #522", route: "Red Fort to Qutub Minar", occupancy: 85, lat: 28.5245, lng: 77.1855, color: "#f44336" },
            { id: 6, name: "DTC Bus #618", route: "AIIMS to Dhaula Kuan", occupancy: 55, lat: 28.5670, lng: 77.2050, color: "#ff9800" },
            { id: 7, name: "DTC Bus #734", route: "Sarojini Nagar to Lajpat Nagar", occupancy: 40, lat: 28.5800, lng: 77.1950, color: "#4caf50" },
            { id: 8, name: "DTC Bus #809", route: "Hauz Khas to Saket", occupancy: 70, lat: 28.5500, lng: 77.1900, color: "#ff9800" }
        ];
        
        // Variables for bus markers and playback
        let busMarkers = [];
        let activeBusId = 1;
        let isPlaying = false;
        let playbackInterval;
        let playbackSpeed = 5;
        let playbackTime = 0;
        const maxPlaybackTime = 100;
        
        // Initialize the bus list and map markers
        function initializeBuses() {
            const busList = document.getElementById('busList');
            busList.innerHTML = '';
            
            buses.forEach(bus => {
                // Create bus list item
                const busItem = document.createElement('div');
                busItem.className = `bus-item ${bus.id === activeBusId ? 'active' : ''}`;
                busItem.dataset.id = bus.id;
                
                // Determine occupancy class
                let occupancyClass = 'low-occupancy';
                if (bus.occupancy >= 70) occupancyClass = 'high-occupancy';
                else if (bus.occupancy >= 40) occupancyClass = 'medium-occupancy';
                
                busItem.innerHTML = `
                    <div class="bus-info">
                        <h3>${bus.name}</h3>
                        <div class="bus-route">
                            <i class="fas fa-route"></i>
                            <span>${bus.route}</span>
                        </div>
                    </div>
                    <div class="occupancy-indicator">
                        <div class="occupancy-label">Occupancy</div>
                        <div class="occupancy-bar">
                            <div class="occupancy-fill ${occupancyClass}" style="width: ${bus.occupancy}%"></div>
                        </div>
                        <div class="occupancy-percent">${bus.occupancy}%</div>
                    </div>
                `;
                
                busItem.addEventListener('click', () => selectBus(bus.id));
                busList.appendChild(busItem);
                
                // Create bus marker on map
                const marker = L.marker([bus.lat, bus.lng], {
                    icon: L.divIcon({
                        className: 'bus-marker',
                        html: `<div style="background:${bus.color}; width:100%; height:100%; border-radius:50%; display:flex; align-items:center; justify-content:center;">${bus.id}</div>`,
                        iconSize: [30, 30],
                        iconAnchor: [15, 15]
                    })
                }).addTo(map);
                
                // Add popup to marker
                marker.bindPopup(`
                    <strong>${bus.name}</strong><br>
                    <strong>Route:</strong> ${bus.route}<br>
                    <strong>Occupancy:</strong> ${bus.occupancy}%<br>
                    <strong>Status:</strong> ${bus.occupancy > 70 ? 'Crowded' : bus.occupancy > 40 ? 'Moderate' : 'Light'}<br>
                    <strong>Last Update:</strong> Just now
                `);
                
                busMarkers.push({ id: bus.id, marker: marker, bus: bus });
            });
            
            // Center map on active bus
            centerOnActiveBus();
        }
        
        // Select a bus and center map on it
        function selectBus(busId) {
            activeBusId = busId;
            
            // Update bus list UI
            document.querySelectorAll('.bus-item').forEach(item => {
                if (parseInt(item.dataset.id) === busId) {
                    item.classList.add('active');
                } else {
                    item.classList.remove('active');
                }
            });
            
            // Center map on selected bus
            centerOnActiveBus();
            
            // Add a bounce animation to the selected bus marker
            const busMarker = busMarkers.find(m => m.id === busId);
            if (busMarker) {
                // Remove any existing bounce class
                const iconElement = busMarker.marker.getElement();
                if (iconElement) {
                    iconElement.classList.remove('bounce-marker');
                    
                    // Add bounce animation
                    setTimeout(() => {
                        iconElement.classList.add('bounce-marker');
                    }, 50);
                }
            }
        }
        
        // Center map on active bus
        function centerOnActiveBus() {
            const activeBus = busMarkers.find(m => m.id === activeBusId);
            if (activeBus) {
                map.setView([activeBus.bus.lat, activeBus.bus.lng], 15);
            }
        }
        
        // Update bus positions for playback simulation
        function simulateBusMovement() {
            busMarkers.forEach(busMarker => {
                // Add small random movement to each bus along Delhi roads
                const latChange = (Math.random() - 0.5) * 0.005;
                const lngChange = (Math.random() - 0.5) * 0.005;
                
                const newLat = busMarker.bus.lat + latChange;
                const newLng = busMarker.bus.lng + lngChange;
                
                // Update marker position with smooth animation
                busMarker.marker.setLatLng([newLat, newLng]);
                
                // Update bus data
                busMarker.bus.lat = newLat;
                busMarker.bus.lng = newLng;
                
                // Randomly change occupancy (simulating ticket scans)
                if (Math.random() > 0.7) {
                    const change = Math.floor(Math.random() * 15) - 7;
                    busMarker.bus.occupancy = Math.max(5, Math.min(100, busMarker.bus.occupancy + change));
                    
                    // Update occupancy display in bus list
                    const busItem = document.querySelector(`.bus-item[data-id="${busMarker.id}"]`);
                    if (busItem) {
                        const occupancyFill = busItem.querySelector('.occupancy-fill');
                        const occupancyPercent = busItem.querySelector('.occupancy-percent');
                        
                        // Determine occupancy class
                        let occupancyClass = 'low-occupancy';
                        if (busMarker.bus.occupancy >= 70) occupancyClass = 'high-occupancy';
                        else if (busMarker.bus.occupancy >= 40) occupancyClass = 'medium-occupancy';
                        
                        // Update occupancy display with animation
                        occupancyFill.className = `occupancy-fill ${occupancyClass}`;
                        occupancyFill.style.width = `${busMarker.bus.occupancy}%`;
                        occupancyPercent.textContent = `${busMarker.bus.occupancy}%`;
                        
                        // Update marker color based on occupancy
                        let newColor = "#4caf50";
                        if (busMarker.bus.occupancy >= 70) newColor = "#f44336";
                        else if (busMarker.bus.occupancy >= 40) newColor = "#ff9800";
                        
                        // Update marker appearance
                        busMarker.bus.color = newColor;
                        const iconElement = busMarker.marker.getElement();
                        if (iconElement) {
                            const innerDiv = iconElement.querySelector('div');
                            if (innerDiv) {
                                innerDiv.style.background = newColor;
                            }
                        }
                    }
                }
            });
        }
        
        // Playback control functions
        function playPlayback() {
            if (isPlaying) return;
            
            isPlaying = true;
            document.getElementById('playBtn').innerHTML = '<i class="fas fa-play"></i><span>Playing...</span>';
            
            playbackInterval = setInterval(() => {
                simulateBusMovement();
                
                // Update playback time
                playbackTime = Math.min(playbackTime + 1, maxPlaybackTime);
                updateTimeDisplay();
                
                // If reached max time, loop back to beginning
                if (playbackTime >= maxPlaybackTime) {
                    playbackTime = 0;
                }
            }, 1000 / playbackSpeed);
        }
        
        function pausePlayback() {
            isPlaying = false;
            clearInterval(playbackInterval);
            document.getElementById('playBtn').innerHTML = '<i class="fas fa-play"></i><span>Play Route</span>';
        }
        
        function resetPlayback() {
            pausePlayback();
            playbackTime = 0;
            updateTimeDisplay();
            
            // Reset bus positions to initial state
            buses.forEach((bus, index) => {
                busMarkers[index].bus.lat = bus.lat;
                busMarkers[index].bus.lng = bus.lng;
                busMarkers[index].bus.occupancy = bus.occupancy;
                busMarkers[index].bus.color = bus.color;
                busMarkers[index].marker.setLatLng([bus.lat, bus.lng]);
                
                // Reset occupancy display
                const busItem = document.querySelector(`.bus-item[data-id="${bus.id}"]`);
                if (busItem) {
                    const occupancyFill = busItem.querySelector('.occupancy-fill');
                    const occupancyPercent = busItem.querySelector('.occupancy-percent');
                    
                    // Determine occupancy class
                    let occupancyClass = 'low-occupancy';
                    if (bus.occupancy >= 70) occupancyClass = 'high-occupancy';
                    else if (bus.occupancy >= 40) occupancyClass = 'medium-occupancy';
                    
                    // Update occupancy display
                    occupancyFill.className = `occupancy-fill ${occupancyClass}`;
                    occupancyFill.style.width = `${bus.occupancy}%`;
                    occupancyPercent.textContent = `${bus.occupancy}%`;
                }
            });
            
            // Center on active bus
            centerOnActiveBus();
        }
        
        function updateTimeDisplay() {
            const hours = Math.floor(playbackTime / 4) + 10; // Start at 10 AM (typical busy time)
            const minutes = (playbackTime % 4) * 15;
            const ampm = hours >= 12 ? 'PM' : 'AM';
            const displayHours = hours % 12 || 12;
            const displayMinutes = minutes.toString().padStart(2, '0');
            
            document.getElementById('timeDisplay').textContent = 
                `${displayHours}:${displayMinutes} ${ampm}`;
        }
        
        // Initialize the application
        document.addEventListener('DOMContentLoaded', function() {
            // Initialize buses and map
            initializeBuses();
            
            // Set up playback controls
            document.getElementById('playBtn').addEventListener('click', playPlayback);
            document.getElementById('pauseBtn').addEventListener('click', pausePlayback);
            document.getElementById('resetBtn').addEventListener('click', resetPlayback);
            
            // Set up speed slider
            const speedSlider = document.getElementById('speedSlider');
            const speedValue = document.getElementById('speedValue');
            
            speedSlider.addEventListener('input', function() {
                playbackSpeed = parseInt(this.value);
                speedValue.textContent = `${playbackSpeed}x`;
                
                // If playback is active, update interval
                if (isPlaying) {
                    pausePlayback();
                    playPlayback();
                }
            });
            
            // Add CSS for bounce animation
            const style = document.createElement('style');
            style.textContent = `
                @keyframes bounce {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-15px); }
                }
                .bounce-marker {
                    animation: bounce 0.6s ease;
                }
            `;
            document.head.appendChild(style);
            
            // Initial time display
            updateTimeDisplay();
            
            // Add a welcome animation
            setTimeout(() => {
                document.querySelector('.logo i').style.animation = 'pulse 1.5s ease 3';
            }, 500);
        });
        
        // Simulate real-time updates (every 20 seconds)
        setInterval(() => {
            if (!isPlaying) {
                simulateBusMovement();
            }
        }, 20000);