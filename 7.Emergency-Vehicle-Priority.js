 // System state
        let activeVehicleId = 1;
        let isCorridorActive = false;
        let isVehicleMoving = false;
        let vehicleInterval;
        let corridorInterval;
        let systemStatusInterval;
        
        // Enhanced emergency vehicles data
        const emergencyVehicles = [
            {
                id: 1,
                type: "Ambulance",
                identifier: "AMB-101",
                status: "Emergency",
                priority: "Critical",
                destination: "City General Hospital",
                currentLocation: "Downtown Area",
                estimatedArrival: "8 min",
                crewSize: 3,
                patientOnBoard: true,
                vehicleId: "VH-AMB-101",
                department: "Medical Emergency",
                phone: "+1-555-EMERGENCY",
                coordinates: { x: 20, y: 20 }
            },
            {
                id: 2,
                type: "Fire Engine",
                identifier: "FR-205",
                status: "Emergency",
                priority: "Critical",
                destination: "Industrial District",
                currentLocation: "Fire Station 5",
                estimatedArrival: "12 min",
                crewSize: 5,
                patientOnBoard: false,
                vehicleId: "VH-FIRE-205",
                department: "Fire Department",
                phone: "+1-555-FIRE",
                coordinates: { x: 50, y: 50 }
            },
            {
                id: 3,
                type: "Ambulance",
                identifier: "AMB-112",
                status: "Priority",
                priority: "High",
                destination: "Central Clinic",
                currentLocation: "West Suburbs",
                estimatedArrival: "15 min",
                crewSize: 2,
                patientOnBoard: true,
                vehicleId: "VH-AMB-112",
                department: "Medical Transport",
                phone: "+1-555-MEDICAL",
                coordinates: { x: 80, y: 80 }
            },
            {
                id: 4,
                type: "Police SUV",
                identifier: "POL-307",
                status: "Emergency",
                priority: "High",
                destination: "City Center",
                currentLocation: "Highway Patrol",
                estimatedArrival: "6 min",
                crewSize: 2,
                patientOnBoard: false,
                vehicleId: "VH-POL-307",
                department: "Police Department",
                phone: "+1-555-POLICE",
                coordinates: { x: 20, y: 80 }
            }
        ];
        
        // Map intersections with enhanced data
        const intersections = [
            { id: "I1", x: 20, y: 20, name: "Main & 1st", signalId: "SIG-101", status: "normal" },
            { id: "I2", x: 50, y: 20, name: "Main & 2nd", signalId: "SIG-102", status: "normal" },
            { id: "I3", x: 80, y: 20, name: "Main & 3rd", signalId: "SIG-103", status: "normal" },
            { id: "I4", x: 20, y: 50, name: "Oak & 1st", signalId: "SIG-104", status: "normal" },
            { id: "I5", x: 50, y: 50, name: "Oak & 2nd", signalId: "SIG-105", status: "normal" },
            { id: "I6", x: 80, y: 50, name: "Oak & 3rd", signalId: "SIG-106", status: "normal" },
            { id: "I7", x: 20, y: 80, name: "Pine & 1st", signalId: "SIG-107", status: "normal" },
            { id: "I8", x: 50, y: 80, name: "Pine & 2nd", signalId: "SIG-108", status: "normal" },
            { id: "I9", x: 80, y: 80, name: "Pine & 3rd", signalId: "SIG-109", status: "normal" }
        ];
        
        // Roads connecting intersections
        const roads = [
            { from: "I1", to: "I2", direction: "horizontal" },
            { from: "I2", to: "I3", direction: "horizontal" },
            { from: "I4", to: "I5", direction: "horizontal" },
            { from: "I5", to: "I6", direction: "horizontal" },
            { from: "I7", to: "I8", direction: "horizontal" },
            { from: "I8", to: "I9", direction: "horizontal" },
            { from: "I1", to: "I4", direction: "vertical" },
            { from: "I4", to: "I7", direction: "vertical" },
            { from: "I2", to: "I5", direction: "vertical" },
            { from: "I5", to: "I8", direction: "vertical" },
            { from: "I3", to: "I6", direction: "vertical" },
            { from: "I6", to: "I9", direction: "vertical" }
        ];
        
        // Green corridor path
        let corridorPath = ["I1", "I2", "I5", "I8", "I9"];
        let controlledSignals = ["I1", "I2", "I5", "I8", "I9"];
        
        // Initialize the system
        function initializeSystem() {
            // Render emergency vehicles list
            renderEmergencyVehicles();
            
            // Render the map
            renderMap();
            
            // Render signal control grid
            renderSignalControlGrid();
            
            // Add event listeners
            document.getElementById('calculateRouteBtn').addEventListener('click', calculateGreenCorridor);
            document.getElementById('activateCorridorBtn').addEventListener('click', activateGreenCorridor);
            document.getElementById('simulateVehicleBtn').addEventListener('click', simulateVehicleMovement);
            
            // Add initial vehicle to map
            addEmergencyVehicleToMap(1);
            
            // Update system status
            updateSystemStatus();
            
            // Update time display
            updateTimeDisplay();
            
            // Start system status interval
            systemStatusInterval = setInterval(updateSystemStatus, 5000);
            
            // Update time display every second
            setInterval(updateTimeDisplay, 1000);
        }
        
        // Render emergency vehicles list
        function renderEmergencyVehicles() {
            const vehiclesList = document.getElementById('vehiclesList');
            vehiclesList.innerHTML = '';
            
            emergencyVehicles.forEach(vehicle => {
                const vehicleCard = document.createElement('div');
                vehicleCard.className = `vehicle-card ${vehicle.id === activeVehicleId ? 'active' : ''}`;
                vehicleCard.dataset.id = vehicle.id;
                
                // Determine icon based on vehicle type
                let iconClass = 'fas fa-ambulance';
                if (vehicle.type === "Fire Engine") iconClass = 'fas fa-fire-extinguisher';
                if (vehicle.type === "Police SUV") iconClass = 'fas fa-shield-alt';
                
                // Determine status class
                let statusClass = "status-normal";
                if (vehicle.status === "Emergency") statusClass = "status-emergency";
                if (vehicle.status === "Priority") statusClass = "status-priority";
                
                vehicleCard.innerHTML = `
                    <div class="vehicle-icon">
                        <i class="${iconClass}"></i>
                    </div>
                    <div class="vehicle-info">
                        <h3>
                            ${vehicle.type} 
                            <span class="vehicle-type-badge">${vehicle.identifier}</span>
                        </h3>
                        <p style="color: #94a3b8; margin-bottom: 10px;">To: <strong>${vehicle.destination}</strong></p>
                        <div class="vehicle-details">
                            <div class="detail-item">
                                <i class="fas fa-map-marker-alt"></i>
                                <span>${vehicle.currentLocation}</span>
                            </div>
                            <div class="detail-item">
                                <i class="fas fa-clock"></i>
                                <span>ETA: ${vehicle.estimatedArrival}</span>
                            </div>
                            <div class="detail-item">
                                <i class="fas fa-user-friends"></i>
                                <span>Crew: ${vehicle.crewSize}</span>
                            </div>
                            <div class="detail-item">
                                <i class="fas fa-phone-alt"></i>
                                <span>${vehicle.phone}</span>
                            </div>
                        </div>
                    </div>
                    <div class="vehicle-status">
                        <div class="status-badge ${statusClass}">${vehicle.status}</div>
                        <div class="status-badge status-priority">${vehicle.priority} Priority</div>
                    </div>
                `;
                
                vehicleCard.addEventListener('click', () => selectVehicle(vehicle.id));
                vehiclesList.appendChild(vehicleCard);
            });
        }
        
        // Select an emergency vehicle
        function selectVehicle(vehicleId) {
            activeVehicleId = vehicleId;
            
            // Update UI
            document.querySelectorAll('.vehicle-card').forEach(card => {
                if (parseInt(card.dataset.id) === vehicleId) {
                    card.classList.add('active');
                } else {
                    card.classList.remove('active');
                }
            });
            
            // Update vehicle on map
            updateVehicleOnMap(vehicleId);
            
            // Update system status
            updateSystemStatus();
            
            // Add animation to selected vehicle
            const selectedCard = document.querySelector(`.vehicle-card[data-id="${vehicleId}"]`);
            selectedCard.style.transform = 'scale(1.03)';
            setTimeout(() => {
                selectedCard.style.transform = '';
            }, 300);
        }
        
        // Render the map visualization
        function renderMap() {
            const mapContainer = document.getElementById('mapContainer');
            mapContainer.innerHTML = '';
            
            // Render roads
            roads.forEach(road => {
                const fromIntersection = intersections.find(i => i.id === road.from);
                const toIntersection = intersections.find(i => i.id === road.to);
                
                const roadElement = document.createElement('div');
                roadElement.className = `road ${road.direction}`;
                
                if (road.direction === "horizontal") {
                    roadElement.style.left = `${fromIntersection.x}%`;
                    roadElement.style.top = `${fromIntersection.y}%`;
                    roadElement.style.width = `${toIntersection.x - fromIntersection.x}%`;
                } else {
                    roadElement.style.left = `${fromIntersection.x}%`;
                    roadElement.style.top = `${fromIntersection.y}%`;
                    roadElement.style.height = `${toIntersection.y - fromIntersection.y}%`;
                }
                
                mapContainer.appendChild(roadElement);
            });
            
            // Render intersections
            intersections.forEach(intersection => {
                // Intersection point
                const intersectionElement = document.createElement('div');
                intersectionElement.className = 'intersection';
                intersectionElement.style.left = `${intersection.x}%`;
                intersectionElement.style.top = `${intersection.y}%`;
                intersectionElement.dataset.id = intersection.id;
                
                // Intersection label
                const labelElement = document.createElement('div');
                labelElement.className = 'intersection-label';
                labelElement.textContent = intersection.name;
                labelElement.style.left = `${intersection.x}%`;
                labelElement.style.top = `${intersection.y}%`;
                
                // Traffic signal element
                const signalElement = document.createElement('div');
                signalElement.className = 'traffic-signal';
                signalElement.style.left = `${intersection.x}%`;
                signalElement.style.top = `${intersection.y - 3}%`;
                signalElement.textContent = intersection.signalId;
                
                // Signal status
                const signalStatus = document.createElement('div');
                signalStatus.className = 'signal-status';
                signalStatus.textContent = 'NORMAL';
                signalElement.appendChild(signalStatus);
                
                mapContainer.appendChild(intersectionElement);
                mapContainer.appendChild(labelElement);
                mapContainer.appendChild(signalElement);
            });
            
            // Initially mark corridor intersections
            highlightCorridorPath();
        }
        
        // Add emergency vehicle to map
        function addEmergencyVehicleToMap(vehicleId) {
            const mapContainer = document.getElementById('mapContainer');
            
            // Remove existing vehicle if any
            const existingVehicle = document.querySelector('.emergency-vehicle');
            if (existingVehicle) existingVehicle.remove();
            
            const vehicle = emergencyVehicles.find(v => v.id === vehicleId);
            
            const vehicleElement = document.createElement('div');
            vehicleElement.className = 'emergency-vehicle';
            vehicleElement.id = 'mapVehicle';
            vehicleElement.style.left = `${vehicle.coordinates.x}%`;
            vehicleElement.style.top = `${vehicle.coordinates.y}%`;
            vehicleElement.textContent = vehicle.identifier;
            
            mapContainer.appendChild(vehicleElement);
        }
        
        // Update vehicle position on map
        function updateVehicleOnMap(vehicleId) {
            const vehicle = emergencyVehicles.find(v => v.id === vehicleId);
            addEmergencyVehicleToMap(vehicleId);
        }
        
        // Calculate green corridor
        function calculateGreenCorridor() {
            // Simulate AI calculating the fastest route
            const button = document.getElementById('calculateRouteBtn');
            const originalHTML = button.innerHTML;
            button.innerHTML = '<i class="fas fa-cog fa-spin"></i><span>AI Calculating...</span>';
            button.disabled = true;
            
            // Simulate calculation delay
            setTimeout(() => {
                // Generate a random corridor path for demonstration
                corridorPath = getRandomCorridorPath();
                controlledSignals = [...corridorPath];
                
                // Highlight the corridor on map
                highlightCorridorPath();
                
                // Update corridor info
                updateCorridorInfo();
                
                // Update signal control grid
                renderSignalControlGrid();
                
                // Update system status
                updateSystemStatus();
                
                // Reset button
                button.innerHTML = originalHTML;
                button.disabled = false;
                
                // Show success message
                showSystemMessage("AI has calculated the optimal green corridor! Path identified with minimum traffic disruption.");
                
                // Add animation to the button
                button.style.background = 'linear-gradient(135deg, #60a5fa, #3b82f6)';
                setTimeout(() => {
                    button.style.background = '';
                }, 1000);
                
                // Update stats
                document.getElementById('corridorsActive').textContent = '1';
            }, 2000);
        }
        
        // Activate green corridor
        function activateGreenCorridor() {
            if (corridorPath.length === 0) {
                showSystemMessage("Please calculate a green corridor first!");
                return;
            }
            
            isCorridorActive = true;
            
            const button = document.getElementById('activateCorridorBtn');
            const originalHTML = button.innerHTML;
            button.innerHTML = '<i class="fas fa-cog fa-spin"></i><span>Activating...</span>';
            button.disabled = true;
            
            // Show emergency alert
            showEmergencyAlert();
            
            // Simulate activation delay
            setTimeout(() => {
                // Update corridor intersections to active state
                corridorPath.forEach(intersectionId => {
                    const intersection = document.querySelector(`.intersection[data-id="${intersectionId}"]`);
                    if (intersection) {
                        intersection.classList.add('active');
                    }
                });
                
                // Create green corridor visualization
                createGreenCorridorVisualization();
                
                // Send MQTT commands to traffic signals
                sendMQTTCorridorCommands();
                
                // Update system status
                updateSystemStatus();
                
                // Reset button
                button.innerHTML = '<i class="fas fa-check-circle"></i><span>Corridor Active</span>';
                
                // Show success message
                showSystemMessage("Green corridor activated! All traffic signals along the route set to priority mode.");
                
                // Update signal control grid
                renderSignalControlGrid();
                
                // Update map stats
                document.getElementById('clearanceTime').textContent = '4.1 min';
                
                // Re-enable button after a delay
                setTimeout(() => {
                    button.innerHTML = originalHTML;
                    button.disabled = false;
                    isCorridorActive = false;
                }, 15000);
            }, 2500);
        }
        
        // Show emergency alert
        function showEmergencyAlert() {
            const alert = document.getElementById('emergencyAlert');
            const overlay = document.getElementById('emergencyOverlay');
            
            // Show alert
            alert.style.display = 'block';
            overlay.style.opacity = '1';
            
            // Hide after 3 seconds
            setTimeout(() => {
                alert.style.transform = 'translate(-50%, -50%) scale(0)';
                overlay.style.opacity = '0';
                
                setTimeout(() => {
                    alert.style.display = 'none';
                    alert.style.transform = 'translate(-50%, -50%) scale(1)';
                }, 500);
            }, 3000);
        }
        
        // Simulate vehicle movement through corridor
        function simulateVehicleMovement() {
            if (corridorPath.length === 0) {
                showSystemMessage("Please calculate and activate a green corridor first!");
                return;
            }
            
            const button = document.getElementById('simulateVehicleBtn');
            
            if (isVehicleMoving) {
                stopVehicleMovement();
                button.innerHTML = '<i class="fas fa-car-side"></i><span>Simulate Movement</span>';
                return;
            }
            
            isVehicleMoving = true;
            button.innerHTML = '<i class="fas fa-stop-circle"></i><span>Stop Simulation</span>';
            
            // Get the vehicle element
            const vehicleElement = document.getElementById('mapVehicle');
            
            // Move vehicle along corridor path
            let currentStep = 0;
            const stepDuration = 1200; 
            
            function moveVehicle() {
                if (currentStep >= corridorPath.length) {
                    stopVehicleMovement();
                    showSystemMessage("Emergency vehicle has reached its destination safely!");
                    button.innerHTML = '<i class="fas fa-car-side"></i><span>Simulate Movement</span>';
                    return;
                }
                
                const intersectionId = corridorPath[currentStep];
                const intersection = intersections.find(i => i.id === intersectionId);
                
                // Animate vehicle to intersection
                vehicleElement.style.left = `${intersection.x}%`;
                vehicleElement.style.top = `${intersection.y}%`;
                
                // Highlight current intersection
                highlightCurrentIntersection(intersectionId);
                
                currentStep++;
                
                // Continue movement
                if (isVehicleMoving) {
                    setTimeout(moveVehicle, stepDuration);
                }
            }
            
            // Start movement
            moveVehicle();
        }
        
        // Stop vehicle movement
        function stopVehicleMovement() {
            isVehicleMoving = false;
            
            // Reset all intersections
            document.querySelectorAll('.intersection').forEach(intersection => {
                intersection.classList.remove('current');
            });
        }
        
        // Highlight current intersection
        function highlightCurrentIntersection(intersectionId) {
            // Reset all intersections
            document.querySelectorAll('.intersection').forEach(intersection => {
                intersection.classList.remove('current');
            });
            
            // Highlight current intersection
            const intersection = document.querySelector(`.intersection[data-id="${intersectionId}"]`);
            if (intersection) {
                intersection.classList.add('current');
                
                // Add special animation
                intersection.style.animation = 'pulseIntersection 0.5s ease';
                setTimeout(() => {
                    intersection.style.animation = '';
                }, 500);
            }
        }
        
        // Highlight corridor path on map
        function highlightCorridorPath() {
            // Reset all intersections
            document.querySelectorAll('.intersection').forEach(intersection => {
                intersection.classList.remove('active', 'corridor-active');
            });
            
            // Highlight corridor intersections
            corridorPath.forEach(intersectionId => {
                const intersection = document.querySelector(`.intersection[data-id="${intersectionId}"]`);
                if (intersection) {
                    if (isCorridorActive) {
                        intersection.classList.add('corridor-active');
                    } else {
                        intersection.classList.add('active');
                    }
                }
            });
        }
        
        // Create green corridor visualization
        function createGreenCorridorVisualization() {
            // Remove existing corridor visualization
            document.querySelectorAll('.green-corridor').forEach(el => el.remove());
            
            // Create corridor visualization for each road segment in the path
            for (let i = 0; i < corridorPath.length - 1; i++) {
                const fromId = corridorPath[i];
                const toId = corridorPath[i + 1];
                
                const fromIntersection = intersections.find(i => i.id === fromId);
                const toIntersection = intersections.find(i => i.id === toId);
                
                // Determine direction
                const direction = fromIntersection.x === toIntersection.x ? "vertical" : "horizontal";
                
                const corridorElement = document.createElement('div');
                corridorElement.className = `green-corridor ${direction}`;
                
                if (direction === "horizontal") {
                    corridorElement.style.left = `${fromIntersection.x}%`;
                    corridorElement.style.top = `${fromIntersection.y}%`;
                    corridorElement.style.width = `${toIntersection.x - fromIntersection.x}%`;
                } else {
                    corridorElement.style.left = `${fromIntersection.x}%`;
                    corridorElement.style.top = `${fromIntersection.y}%`;
                    corridorElement.style.height = `${toIntersection.y - fromIntersection.y}%`;
                }
                
                document.getElementById('mapContainer').appendChild(corridorElement);
            }
        }
        
        // Update corridor information
        function updateCorridorInfo() {
            // Calculate corridor length (simulated)
            const corridorLength = (corridorPath.length * 0.8).toFixed(1);
            document.getElementById('corridorLength').textContent = `${corridorLength} km`;
            
            // Calculate estimated time (simulated)
            const estimatedTime = (corridorPath.length * 1.2).toFixed(1);
            document.getElementById('estimatedTime').textContent = `${estimatedTime} min`;
            
            // Update signals controlled
            document.getElementById('signalsControlled').textContent = controlledSignals.length;
            document.getElementById('prioritySignals').textContent = controlledSignals.length;
            
            // Calculate time saved (simulated)
            const timeSaved = Math.floor(60 + Math.random() * 15);
            document.getElementById('timeSaved').textContent = `${timeSaved}%`;
            
            // Update progress bars
            document.querySelectorAll('.info-progress-bar').forEach((bar, index) => {
                if (index === 0) bar.style.width = `${(estimatedTime / 10) * 100}%`;
                if (index === 1) bar.style.width = `${timeSaved}%`;
                if (index === 2) bar.style.width = `${(controlledSignals.length / 9) * 100}%`;
                if (index === 3) bar.style.width = `${90 + Math.random() * 8}%`;
            });
        }
        
        // Render signal control grid
        function renderSignalControlGrid() {
            const signalControlGrid = document.getElementById('signalControlGrid');
            signalControlGrid.innerHTML = '';
            
            intersections.forEach(intersection => {
                const isControlled = controlledSignals.includes(intersection.id);
                const isInCorridor = corridorPath.includes(intersection.id);
                const isActive = isCorridorActive && isInCorridor;
                
                const signalItem = document.createElement('div');
                signalItem.className = `signal-control-item ${isControlled ? 'active' : ''} ${isActive ? 'corridor-active' : ''}`;
                signalItem.dataset.id = intersection.id;
                
                // Determine signal state
                let state = "normal";
                let stateClass = "green";
                let stateText = "Normal";
                
                if (isActive) {
                    state = "corridor";
                    stateClass = "green";
                    stateText = "Green Corridor";
                } else if (isControlled) {
                    state = "controlled";
                    stateClass = "yellow";
                    stateText = "Ready";
                }
                
                signalItem.innerHTML = `
                    <div class="signal-id">${intersection.signalId}</div>
                    <div style="color: #94a3b8; font-size: 0.9rem; margin-bottom: 10px;">${intersection.name}</div>
                    <div class="signal-state ${stateClass}">${stateText}</div>
                `;
                
                signalControlGrid.appendChild(signalItem);
            });
        }
        
        // Update system status
        function updateSystemStatus() {
            const vehicle = emergencyVehicles.find(v => v.id === activeVehicleId);
            const mqttStatus = document.getElementById('mqttStatus');
            const corridorStatus = document.getElementById('corridorStatus');
            const vehicleStatus = document.getElementById('vehicleStatus');
            
            mqttStatus.textContent = "Connected";
            mqttStatus.style.background = "rgba(59, 130, 246, 0.2)";
            mqttStatus.style.color = "#93c5fd";
            
            if (isCorridorActive) {
                corridorStatus.textContent = "Active";
                corridorStatus.style.background = "rgba(16, 185, 129, 0.2)";
                corridorStatus.style.color = "#a7f3d0";
            } else if (corridorPath.length > 0) {
                corridorStatus.textContent = "Calculated";
                corridorStatus.style.background = "rgba(245, 158, 11, 0.2)";
                corridorStatus.style.color = "#fde68a";
            } else {
                corridorStatus.textContent = "Inactive";
                corridorStatus.style.background = "rgba(59, 130, 246, 0.2)";
                corridorStatus.style.color = "#93c5fd";
            }
            
            if (isVehicleMoving) {
                vehicleStatus.textContent = "Moving";
                vehicleStatus.style.background = "rgba(59, 130, 246, 0.2)";
                vehicleStatus.style.color = "#93c5fd";
            } else {
                vehicleStatus.textContent = "Ready";
                vehicleStatus.style.background = "rgba(59, 130, 246, 0.2)";
                vehicleStatus.style.color = "#93c5fd";
            }
        }
        
        // Send MQTT corridor commands (simulated)
        function sendMQTTCorridorCommands() {
            console.log(`MQTT Commands sent to traffic signals: SET_PRIORITY_CORRIDOR for intersections ${controlledSignals.join(', ')}`);
            
            // Update system status with MQTT confirmation
            setTimeout(() => {
                showSystemMessage(`MQTT commands confirmed: ${controlledSignals.length} traffic signals now in GREEN CORRIDOR priority mode`);
            }, 500);
        }
        
        // Show system message
        function showSystemMessage(message) {
            // Create notification element
            const notification = document.createElement('div');
            notification.className = 'system-status-bar';
            notification.style.background = 'linear-gradient(145deg, rgba(16, 185, 129, 0.3), rgba(52, 211, 153, 0.3))';
            notification.style.marginTop = '15px';
            notification.style.animation = 'fadeIn 0.5s ease';
            
            notification.innerHTML = `
                <div class="status-indicator">
                    <div class="status-dot" style="background: #10b981;"></div>
                    <div class="status-text">${message}</div>
                </div>
            `;
            
            // Insert after control panel
            const controlPanel = document.querySelector('.control-panel');
            controlPanel.appendChild(notification);
            
            // Remove after 5 seconds
            setTimeout(() => {
                notification.style.opacity = '0';
                notification.style.transform = 'translateY(-10px)';
                notification.style.transition = 'all 0.5s ease';
                
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.parentNode.removeChild(notification);
                    }
                }, 500);
            }, 5000);
        }
        
        // Update time display
        function updateTimeDisplay() {
            const now = new Date();
            const timeString = now.toLocaleTimeString('en-US', { 
                hour: '2-digit', 
                minute: '2-digit', 
                second: '2-digit',
                hour12: true 
            });
            
            document.getElementById('currentTime').textContent = timeString;
            
            // Update time saved today periodically
            if (Math.random() > 0.7) {
                const timeSaved = parseInt(document.getElementById('timeSavedToday').textContent);
                document.getElementById('timeSavedToday').textContent = `${timeSaved + 1} min`;
            }
        }
        
        // Generate a random corridor path for demonstration
        function getRandomCorridorPath() {
            const startPoints = ["I1", "I4", "I7"];
            const endPoints = ["I3", "I6", "I9"];
            
            const start = startPoints[Math.floor(Math.random() * startPoints.length)];
            const end = endPoints[Math.floor(Math.random() * endPoints.length)];
            
            // Simple path algorithm for demo
            if (start === "I1" && end === "I9") return ["I1", "I2", "I5", "I8", "I9"];
            if (start === "I1" && end === "I6") return ["I1", "I2", "I5", "I6"];
            if (start === "I4" && end === "I9") return ["I4", "I5", "I8", "I9"];
            if (start === "I4" && end === "I3") return ["I4", "I5", "I2", "I3"];
            if (start === "I7" && end === "I3") return ["I7", "I8", "I5", "I2", "I3"];
            
            return ["I1", "I2", "I5", "I8", "I9"]; 
        }
        
        // Initialize the system when page loads
        document.addEventListener('DOMContentLoaded', initializeSystem);