  // Enhanced initialization with loading screen
        window.addEventListener('load', function() {
            setTimeout(init, 2000); // Show loading screen for 2 seconds
        });
        
        // Matrix rain effect with Hindi and Kannada characters ONLY
        function createMatrixRain() {
            const matrixRain = document.getElementById('matrixRain');
            const columns = Math.floor(window.innerWidth / 25);
            
            // Hindi character set
            const hindiChars = [
                'अ', 'आ', 'इ', 'ई', 'उ', 'ऊ', 'ऋ', 'ए', 'ऐ', 'ओ', 'औ',
                'क', 'ख', 'ग', 'घ', 'ङ', 'च', 'छ', 'ज', 'झ', 'ञ',
                'ट', 'ठ', 'ड', 'ढ', 'ण', 'त', 'थ', 'द', 'ध', 'न',
                'प', 'फ', 'ब', 'भ', 'म', 'य', 'र', 'ल', 'व', 'श',
                'ष', 'स', 'ह', 'क्ष', 'त्र', 'ज्ञ'
            ];
            
            // Kannada character set
            const kannadaChars = [
                'ಅ', 'ಆ', 'ಇ', 'ಈ', 'ಉ', 'ಊ', 'ಋ', 'ಎ', 'ಏ', 'ಐ', 'ಒ', 'ಓ', 'ಔ',
                'ಕ', 'ಖ', 'ಗ', 'ಘ', 'ಙ', 'ಚ', 'ಛ', 'ಜ', 'ಝ', 'ಞ',
                'ಟ', 'ಠ', 'ಡ', 'ಢ', 'ಣ', 'ತ', 'ಥ', 'ದ', 'ಧ', 'ನ',
                'ಪ', 'ಫ', 'ಬ', 'ಭ', 'ಮ', 'ಯ', 'ರ', 'ಲ', 'ವ', 'ಶ',
                'ಷ', 'ಸ', 'ಹ', 'ಳ'
            ];
            
            // Combine Hindi and Kannada characters with some numbers
            const allChars = [...hindiChars, ...kannadaChars, '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
            
            for (let i = 0; i < columns; i++) {
                const column = document.createElement('div');
                column.className = 'matrix-column';
                column.style.left = `${i * 25}px`;
                column.style.animationDuration = `${Math.random() * 3 + 2}s`;
                column.style.animationDelay = `${Math.random() * 2}s`;
                column.style.fontFamily = `'Arial Unicode MS', 'Nirmala UI', 'Kannada Sangam MN', sans-serif`;
                
                // Add random characters
                const charCount = Math.floor(Math.random() * 20) + 15;
                for (let j = 0; j < charCount; j++) {
                    const char = document.createElement('div');
                    char.textContent = allChars[Math.floor(Math.random() * allChars.length)];
                    char.style.opacity = Math.random() * 0.6 + 0.2;
                    char.style.fontSize = `${Math.random() * 6 + 14}px`;
                    char.style.marginBottom = '1px';
                    char.style.color = j === 0 ? '#ffffff' : 
                                      j < 3 ? '#00ff9d' : 
                                      j < 7 ? '#00d4ff' : 
                                      j < 12 ? '#ff00e6' : 
                                      '#b0b7c3';
                    column.appendChild(char);
                }
                
                matrixRain.appendChild(column);
            }
        }
        
        // ALL OTHER JAVASCRIPT CODE REMAINS EXACTLY THE SAME AS YOUR ORIGINAL
        // Indian Cities Data
        const indianCities = {
            delhi: {
                name: "Delhi",
                coordinates: [28.6139, 77.2090],
                trafficDensity: 85,
                color: "#ff4757",
                vehicles: 425,
                alerts: ["Heavy congestion on Ring Road", "Accident reported near India Gate"]
            },
            mumbai: {
                name: "Mumbai",
                coordinates: [19.0760, 72.8777],
                trafficDensity: 65,
                color: "#ffa502",
                vehicles: 368,
                alerts: ["Moderate traffic on Western Express Highway"]
            },
            bangalore: {
                name: "Bangalore",
                coordinates: [12.9716, 77.5946],
                trafficDensity: 90,
                color: "#ff4757",
                vehicles: 312,
                alerts: ["Severe congestion on ORR", "Multiple accidents reported"]
            },
            chennai: {
                name: "Chennai",
                coordinates: [13.0827, 80.2707],
                trafficDensity: 60,
                color: "#2ed573",
                vehicles: 287,
                alerts: ["Normal traffic conditions"]
            },
            kolkata: {
                name: "Kolkata",
                coordinates: [22.5726, 88.3639],
                trafficDensity: 70,
                color: "#ffa502",
                vehicles: 245,
                alerts: ["Heavy traffic on EM Bypass"]
            },
            hyderabad: {
                name: "Hyderabad",
                coordinates: [17.3850, 78.4867],
                trafficDensity: 55,
                color: "#2ed573",
                vehicles: 198,
                alerts: ["Moderate traffic on IT corridor"]
            }
        };
        
        let activeCity = 'delhi';
        let map;
        let heatmapLayer;
        let trafficMarkers = [];
        let accidentMarkers = [];
        let totalVehicles = 1245;
        let processingTime = 45;
        let lastFrameTime = Date.now();
        let frameCount = 0;
        let fps = 45;
        let confidenceValue = 85;
        
        // Data for performance graphs
        let vehicleData = [];
        let speedData = [];
        let performanceData = [];
        
        // Initialize vehicle counts
        function initializeVehicleCounts() {
            const vehicleCounts = {
                car: 856,
                bus: 124,
                bike: 187,
                truck: 78
            };
            
            document.getElementById('carCount').textContent = vehicleCounts.car;
            document.getElementById('busCount').textContent = vehicleCounts.bus;
            document.getElementById('bikeCount').textContent = vehicleCounts.bike;
            document.getElementById('truckCount').textContent = vehicleCounts.truck;
            document.getElementById('totalVehicles').textContent = totalVehicles;
            document.getElementById('detectionCount').textContent = Object.values(vehicleCounts).reduce((a, b) => a + b, 0);
        }
        
        // Initialize India Map
        function initIndiaMap() {
            // Create map centered on India
            map = L.map('indiaMap').setView([22.9734, 78.6569], 5);
            
            // Add dark theme tile layer
            L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
                attribution: '© CARTO',
                maxZoom: 18
            }).addTo(map);
            
            // Add OpenStreetMap layer as overlay
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap contributors',
                maxZoom: 18,
                opacity: 0.3
            }).addTo(map);
            
            // Initialize heatmap
            initHeatmap();
            
            // Add traffic markers
            addTrafficMarkers();
            
            // Add accident markers
            addAccidentMarkers();
            
            // Fit bounds to India
            map.fitBounds([
                [6.746, 68.162],
                [35.674, 97.395]
            ]);
            
            // Add custom controls
            addMapControls();
        }
        
        // Initialize heatmap
        function initHeatmap() {
            const heatmapData = [];
            
            // Generate heatmap data for cities
            Object.values(indianCities).forEach(city => {
                const intensity = city.trafficDensity / 100;
                heatmapData.push([
                    city.coordinates[0],
                    city.coordinates[1],
                    intensity * 0.8
                ]);
                
                // Add surrounding points for spread effect
                for (let i = 0; i < 3; i++) {
                    heatmapData.push([
                        city.coordinates[0] + (Math.random() - 0.5) * 0.5,
                        city.coordinates[1] + (Math.random() - 0.5) * 0.5,
                        intensity * 0.3
                    ]);
                }
            });
            
            heatmapLayer = L.heatLayer(heatmapData, {
                radius: 35,
                blur: 25,
                maxZoom: 15,
                gradient: {
                    0.1: '#2ed573',
                    0.3: '#ffa502',
                    0.6: '#ff4757'
                }
            }).addTo(map);
        }
        
        // Add traffic markers
        function addTrafficMarkers() {
            Object.values(indianCities).forEach(city => {
                // Create custom marker
                const marker = L.circleMarker(city.coordinates, {
                    radius: 15,
                    fillColor: city.color,
                    color: '#ffffff',
                    weight: 3,
                    opacity: 1,
                    fillOpacity: 0.8,
                    className: 'traffic-marker'
                }).addTo(map);
                
                // Add popup with city info
                marker.bindPopup(`
                    <div style="font-family: 'Poppins', sans-serif; min-width: 250px;">
                        <h3 style="margin: 0 0 10px 0; color: ${city.color};">
                            <i class="fas fa-city"></i> ${city.name}
                        </h3>
                        <div style="margin-bottom: 10px;">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                                <span>Traffic Density:</span>
                                <strong>${city.trafficDensity}%</strong>
                            </div>
                            <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                                <span>Active Vehicles:</span>
                                <strong>${city.vehicles}</strong>
                            </div>
                        </div>
                        <div style="font-size: 13px; color: #666; margin-top: 10px;">
                            <i class="fas fa-exclamation-circle"></i> ${city.alerts[0]}
                        </div>
                    </div>
                `);
                
                trafficMarkers.push(marker);
            });
        }
        
        // Add accident markers
        function addAccidentMarkers() {
            const accidentLocations = [
                { name: "Delhi Accident", coords: [28.65, 77.23], severity: "high" },
                { name: "Bangalore Accident", coords: [12.98, 77.58], severity: "high" },
                { name: "Mumbai Incident", coords: [19.10, 72.88], severity: "medium" }
            ];
            
            accidentLocations.forEach(accident => {
                const marker = L.circleMarker(accident.coords, {
                    radius: 12,
                    fillColor: '#9b59b6',
                    color: '#ffffff',
                    weight: 3,
                    opacity: 1,
                    fillOpacity: 0.9,
                    className: 'accident-marker'
                }).addTo(map);
                
                marker.bindPopup(`
                    <div style="font-family: 'Poppins', sans-serif; min-width: 200px;">
                        <h3 style="margin: 0 0 10px 0; color: #9b59b6;">
                            <i class="fas fa-car-crash"></i> ${accident.name}
                        </h3>
                        <p style="margin: 5px 0; font-size: 14px;">
                            <strong>Severity:</strong> ${accident.severity.toUpperCase()}
                        </p>
                        <p style="margin: 5px 0; font-size: 14px;">
                            <strong>Status:</strong> Emergency services dispatched
                        </p>
                    </div>
                `);
                
                accidentMarkers.push(marker);
            });
        }
        
        // Add map controls
        function addMapControls() {
            // Custom zoom control
            L.control.zoom({
                position: 'topright',
                zoomInTitle: 'Zoom in',
                zoomOutTitle: 'Zoom out'
            }).addTo(map);
        }
        
        // Update statistics
        function updateStatistics() {
            const now = Date.now();
            processingTime = now - lastFrameTime;
            document.getElementById('processingTime').textContent = processingTime;
            document.getElementById('inferenceSpeed').textContent = `${processingTime}ms`;
            
            // Update average speed
            const speed = indianCities[activeCity].trafficDensity > 80 ? 35 : 
                         indianCities[activeCity].trafficDensity > 60 ? 45 : 55;
            document.getElementById('avgSpeed').textContent = speed;
            
            // Update confidence value
            confidenceValue = 80 + Math.random() * 15;
            document.getElementById('confidenceValue').textContent = `${Math.round(confidenceValue)}%`;
            
            // Update FPS counter
            frameCount++;
            if (frameCount % 30 === 0) {
                fps = Math.round(1000 / (processingTime || 1));
                document.getElementById('fpsCounter').textContent = `FPS: ${fps}`;
                
                // Update stream latency
                const latency = Math.round(processingTime + Math.random() * 50);
                document.getElementById('streamLatency').textContent = `${latency}ms`;
                
                // Update active vehicles
                const vehicleChange = Math.floor(Math.random() * 50) - 25;
                totalVehicles = Math.max(1000, totalVehicles + vehicleChange);
                document.getElementById('totalVehicles').textContent = totalVehicles;
                document.getElementById('activeVehicles').textContent = totalVehicles;
                
                // Update detection count
                const detectionChange = Math.floor(Math.random() * 20) - 10;
                const currentDetections = parseInt(document.getElementById('detectionCount').textContent);
                const newDetections = Math.max(30, currentDetections + detectionChange);
                document.getElementById('detectionCount').textContent = newDetections;
                
                // Add data to graphs
                updateGraphs();
            }
            
            lastFrameTime = now;
        }
        
        // Update performance graphs
        function updateGraphs() {
            // Add new data points
            vehicleData.push(totalVehicles % 1000);
            speedData.push(indianCities[activeCity].trafficDensity > 80 ? 35 : 
                          indianCities[activeCity].trafficDensity > 60 ? 45 : 55);
            performanceData.push(processingTime);
            
            // Keep only last 20 points
            if (vehicleData.length > 20) {
                vehicleData.shift();
                speedData.shift();
                performanceData.shift();
            }
            
            // Draw graphs
            drawGraph('vehicleGraph', vehicleData, '#00d4ff');
            drawGraph('speedGraph', speedData, '#2ed573');
            drawGraph('performanceGraph', performanceData, '#ff00e6');
        }
        
        // Draw graph
        function drawGraph(canvasId, data, color) {
            const svg = document.getElementById(canvasId);
            svg.innerHTML = '';
            
            if (data.length < 2) return;
            
            const width = svg.clientWidth;
            const height = svg.clientHeight;
            const max = Math.max(...data);
            const min = Math.min(...data);
            const range = max - min || 1;
            
            // Create path
            let path = `M0 ${height - ((data[0] - min) / range) * height}`;
            for (let i = 1; i < data.length; i++) {
                const x = (i / (data.length - 1)) * width;
                const y = height - ((data[i] - min) / range) * height;
                path += ` L${x} ${y}`;
            }
            
            // Draw line
            const pathEl = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            pathEl.setAttribute('d', path);
            pathEl.setAttribute('class', 'graph-line');
            pathEl.setAttribute('stroke', color);
            svg.appendChild(pathEl);
            
            // Draw points
            for (let i = 0; i < data.length; i++) {
                if (i % 2 === 0) continue;
                
                const x = (i / (data.length - 1)) * width;
                const y = height - ((data[i] - min) / range) * height;
                
                const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
                circle.setAttribute('cx', x);
                circle.setAttribute('cy', y);
                circle.setAttribute('r', '4');
                circle.setAttribute('class', 'graph-point');
                circle.setAttribute('fill', color);
                svg.appendChild(circle);
            }
        }
        
        // Generate alerts - ALL ORIGINAL ENGLISH CONTENT
        function generateAlerts() {
            const alertContainer = document.getElementById('alertContainer');
            const alerts = [
                {
                    title: "🚨 POTENTIAL ACCIDENT DETECTED",
                    time: "Just now",
                    desc: "Unusual vehicle deceleration and clustering at Delhi intersection",
                    priority: "high"
                },
                {
                    title: "⚠️ TRAFFIC CONGESTION ALERT",
                    time: "2 mins ago",
                    desc: "Vehicle density exceeding 85% capacity on Mumbai-Pune Expressway",
                    priority: "medium"
                },
                {
                    title: "🚗 STOPPED VEHICLE DETECTED",
                    time: "5 mins ago",
                    desc: "Vehicle stationary for 90+ seconds in Bangalore no-parking zone",
                    priority: "medium"
                },
                {
                    title: "↪️ WRONG-WAY DRIVER DETECTED",
                    time: "12 mins ago",
                    desc: "Vehicle moving against traffic flow on Chennai one-way street",
                    priority: "high"
                },
                {
                    title: "🚶 PEDESTRIAN IN ROADWAY",
                    time: "18 mins ago",
                    desc: "Pedestrian detected crossing outside designated crosswalk in Kolkata",
                    priority: "medium"
                }
            ];
            
            // Clear previous alerts
            alertContainer.innerHTML = '';
            
            // Add new alerts
            alerts.forEach((alert, index) => {
                const alertEl = document.createElement('div');
                alertEl.className = 'alert-item';
                alertEl.style.animationDelay = `${index * 0.1}s`;
                alertEl.style.borderLeftColor = alert.priority === 'high' ? '#ff4757' : '#ffa502';
                
                alertEl.innerHTML = `
                    <div class="alert-header">
                        <div class="alert-title">
                            <i class="fas fa-exclamation-triangle"></i> ${alert.title}
                        </div>
                        <div class="alert-time">${alert.time}</div>
                    </div>
                    <div class="alert-desc">${alert.desc}</div>
                `;
                alertContainer.appendChild(alertEl);
            });
            
            // Update active alerts count
            document.getElementById('activeAlerts').textContent = alerts.filter(a => a.priority === 'high').length;
        }
        
        // Show notification - ALL ORIGINAL ENGLISH CONTENT
        function showNotification(title, message, type = "info") {
            const notification = document.createElement('div');
            notification.className = 'notification';
            
            let icon = 'fas fa-info-circle';
            let borderColor = '#00d4ff';
            
            if (type === "warning") {
                icon = 'fas fa-exclamation-triangle';
                borderColor = '#ffa502';
            } else if (type === "danger") {
                icon = 'fas fa-exclamation-circle';
                borderColor = '#ff4757';
            } else if (type === "success") {
                icon = 'fas fa-check-circle';
                borderColor = '#2ed573';
            }
            
            notification.style.borderLeftColor = borderColor;
            
            notification.innerHTML = `
                <div class="notification-icon" style="background: ${borderColor}20; color: ${borderColor};">
                    <i class="${icon}"></i>
                </div>
                <div class="notification-content">
                    <h4>${title}</h4>
                    <p>${message}</p>
                </div>
            `;
            
            document.body.appendChild(notification);
            
            // Remove notification after 5 seconds
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 5000);
        }
        
        // City switching
        document.querySelectorAll('.camera-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                // Add click animation
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 150);
                
                // Update active button
                document.querySelectorAll('.camera-btn').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                // Update active city
                activeCity = this.dataset.camera;
                
                // Fly to city on map
                const city = indianCities[activeCity];
                map.flyTo(city.coordinates, 12, {
                    duration: 1.5
                });
                
                // Show notification
                showNotification(
                    "📍 CITY SWITCHED", 
                    `Now viewing: ${city.name}\nTraffic Density: ${city.trafficDensity}%`, 
                    "info"
                );
            });
        });
        
        // Control buttons
        document.getElementById('recordBtn').addEventListener('click', function() {
            const isRecording = this.classList.toggle('recording');
            this.innerHTML = isRecording ? 
                '<i class="fas fa-stop-circle"></i>' : 
                '<i class="fas fa-video"></i>';
            this.style.background = isRecording ? 
                'rgba(255, 71, 87, 0.3)' : 
                'rgba(0, 0, 0, 0.4)';
            
            showNotification(
                isRecording ? "🔴 RECORDING STARTED" : "⏹️ RECORDING STOPPED",
                isRecording ? 
                    "Traffic map data is now being recorded to cloud storage" :
                    "Recording saved to archive (30 min duration)",
                isRecording ? "danger" : "info"
            );
        });
        
        document.getElementById('captureBtn').addEventListener('click', function() {
            this.style.transform = 'scale(0.8)';
            setTimeout(() => {
                this.style.transform = '';
            }, 300);
            
            showNotification(
                "📸 MAP CAPTURED",
                "Current traffic map state saved to analysis database",
                "success"
            );
        });
        
        document.getElementById('analyzeBtn').addEventListener('click', function() {
            this.classList.toggle('analyzing');
            const isAnalyzing = this.classList.contains('analyzing');
            this.innerHTML = isAnalyzing ? 
                '<i class="fas fa-spinner fa-spin"></i>' : 
                '<i class="fas fa-brain"></i>';
            
            showNotification(
                isAnalyzing ? "🧠 DEEP ANALYSIS STARTED" : "ANALYSIS COMPLETE",
                isAnalyzing ? 
                    "Running advanced pattern recognition on traffic data" :
                    "Analysis complete. 3 new traffic patterns identified",
                isAnalyzing ? "info" : "success"
            );
            
            if (isAnalyzing) {
                setTimeout(() => {
                    this.classList.remove('analyzing');
                    this.innerHTML = '<i class="fas fa-brain"></i>';
                }, 5000);
            }
        });
        
        // Fullscreen toggle
        document.getElementById('fullscreenBtn').addEventListener('click', function() {
            const container = document.querySelector('.camera-container');
            
            if (!document.fullscreenElement) {
                if (container.requestFullscreen) {
                    container.requestFullscreen();
                }
                this.innerHTML = '<i class="fas fa-compress"></i>';
                showNotification("🖥️ FULLSCREEN MODE", "Traffic map is now in fullscreen mode", "info");
            } else {
                if (document.exitFullscreen) {
                    document.exitFullscreen();
                }
                this.innerHTML = '<i class="fas fa-expand"></i>';
            }
        });
        
        // Playback speed control
        document.getElementById('playbackSpeed').addEventListener('input', function() {
            const speed = this.value;
            showNotification(
                "⏩ PLAYBACK SPEED",
                `Traffic visualization speed set to ${speed}x`,
                "info"
            );
        });
        
        // Initialize the application
        function init() {
            createMatrixRain(); // This is the only changed function
            initializeVehicleCounts();
            initIndiaMap();
            generateAlerts();
            updateGraphs();
            
            // Hide loading screen
            document.querySelector('.loading-screen').style.display = 'none';
            
            // Show welcome notification
            setTimeout(() => {
                showNotification(
                    "🚀 AI VISION PRO INITIALIZED", 
                    "India Traffic Map active. Monitoring 6 major cities with real-time traffic analytics.", 
                    "success"
                );
            }, 500);
            
            // Start animation loop
            function animate() {
                updateStatistics();
                requestAnimationFrame(animate);
            }
            
            // Start animation
            animate();
            
            // Simulate occasional alerts
            setInterval(() => {
                if (Math.random() > 0.7) {
                    const alertTypes = [
                        {
                            title: "🚨 HEAVY TRAFFIC DETECTED",
                            message: "Vehicle density exceeding 90% capacity. Consider traffic diversion.",
                            type: "warning"
                        },
                        {
                            title: "⚠️ ACCIDENT ALERT",
                            message: "Multiple vehicles stopped abruptly. Possible collision detected.",
                            type: "danger"
                        },
                        {
                            title: "🔍 ROAD HAZARD IDENTIFIED",
                            message: "Large object detected on roadway. Requires immediate attention.",
                            type: "warning"
                        }
                    ];
                    const alert = alertTypes[Math.floor(Math.random() * alertTypes.length)];
                    
                    showNotification(alert.title, alert.message, alert.type);
                    
                    // Also add to alert panel
                    const alertContainer = document.getElementById('alertContainer');
                    const newAlert = document.createElement('div');
                    newAlert.className = 'alert-item';
                    newAlert.style.animation = 'alertSlide 0.6s ease-out';
                    newAlert.style.borderLeftColor = alert.type === 'danger' ? '#ff4757' : '#ffa502';              
                    newAlert.innerHTML = `
                        <div class="alert-header">
                            <div class="alert-title">
                                <i class="fas fa-exclamation-triangle"></i> ${alert.title}
                            </div>
                            <div class="alert-time">Just now</div>
                        </div>
                        <div class="alert-desc">${alert.message}</div>
                    `;
                    
                    // Insert at top and limit to 6 alerts
                    alertContainer.insertBefore(newAlert, alertContainer.firstChild);
                    if (alertContainer.children.length > 6) {
                        alertContainer.removeChild(alertContainer.lastChild);
                    }
                }
            }, 8000);
            
            // Update heatmap periodically
            setInterval(() => {
                if (heatmapLayer) {
                    const newHeatmapData = [];
                    Object.values(indianCities).forEach(city => {
                        // Randomly adjust traffic density
                        const change = Math.random() > 0.5 ? 5 : -5;
                        city.trafficDensity = Math.max(20, Math.min(95, city.trafficDensity + change));
                        
                        const intensity = city.trafficDensity / 100;
                        newHeatmapData.push([
                            city.coordinates[0],
                            city.coordinates[1],
                            intensity * 0.8
                        ]);
                        
                        for (let i = 0; i < 2; i++) {
                            newHeatmapData.push([
                                city.coordinates[0] + (Math.random() - 0.5) * 0.3,
                                city.coordinates[1] + (Math.random() - 0.5) * 0.3,
                                intensity * 0.2
                            ]);
                        }
                    });
                    
                    heatmapLayer.setLatLngs(newHeatmapData);
                }
            }, 10000);
        }