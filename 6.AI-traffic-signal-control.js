  // System state
        let currentMode = 'ai'; // 'ai' or 'manual'
        let currentSignal = 'green'; // 'red', 'yellow', 'green'
        let aiInterval;
        let vehicleInterval;
        
        // DOM Elements
        const modeToggle = document.getElementById('modeToggle');
        const toggleSlider = document.getElementById('toggleSlider');
        const aiModeOption = document.getElementById('aiModeOption');
        const manualModeOption = document.getElementById('manualModeOption');
        const modeDescription = document.getElementById('modeDescription');
        const mqttStatus = document.getElementById('mqttStatus');
        
        const redLight = document.getElementById('redLight');
        const yellowLight = document.getElementById('yellowLight');
        const greenLight = document.getElementById('greenLight');
        
        const redBtn = document.getElementById('redBtn');
        const yellowBtn = document.getElementById('yellowBtn');
        const greenBtn = document.getElementById('greenBtn');
        
        const currentSignalEl = document.getElementById('currentSignal');
        const signalDurationEl = document.getElementById('signalDuration');
        const vehiclesWaitingEl = document.getElementById('vehiclesWaiting');
        const congestionLevelEl = document.getElementById('congestionLevel');
        
        // Initialize the system
        function initializeSystem() {
            // Set initial state
            setMode('ai');
            activateSignal('green');
            updateVehiclePositions();
            
            // Add event listeners
            aiModeOption.addEventListener('click', () => setMode('ai'));
            manualModeOption.addEventListener('click', () => setMode('manual'));
            
            redBtn.addEventListener('click', () => manualSignalControl('red'));
            yellowBtn.addEventListener('click', () => manualSignalControl('yellow'));
            greenBtn.addEventListener('click', () => manualSignalControl('green'));
            
            // Start AI mode simulation
            startAIMode();
            
            // Start vehicle animation
            startVehicleMovement();
            
            // Update MQTT status
            updateMQTTStatus();
        }
        
        // Set control mode (AI or Manual)
        function setMode(mode) {
            currentMode = mode;
            
            // Update UI
            if (mode === 'ai') {
                toggleSlider.classList.add('ai-active');
                toggleSlider.classList.remove('manual-active');
                aiModeOption.classList.add('active');
                manualModeOption.classList.remove('active');
                
                modeDescription.innerHTML = `
                    <h3>AI Mode Active</h3>
                    <p>The system is automatically adjusting traffic signal timing based on real-time traffic flow analysis, vehicle detection sensors, and historical pattern recognition to optimize traffic throughput and reduce congestion.</p>
                `;
                modeDescription.classList.add('ai-active');
                modeDescription.classList.remove('manual-active');
                
                // Enable AI mode
                startAIMode();
                
                // Update button states
                redBtn.disabled = true;
                yellowBtn.disabled = true;
                greenBtn.disabled = true;
                redBtn.classList.add('btn-disabled');
                yellowBtn.classList.add('btn-disabled');
                greenBtn.classList.add('btn-disabled');
            } else {
                toggleSlider.classList.remove('ai-active');
                toggleSlider.classList.add('manual-active');
                aiModeOption.classList.remove('active');
                manualModeOption.classList.add('active');
                
                modeDescription.innerHTML = `
                    <h3>Manual Mode Active</h3>
                    <p>You are in direct control of the traffic signals. Use the control buttons to change signal states. MQTT commands will be sent instantly to the traffic signal hardware for immediate changes.</p>
                `;
                modeDescription.classList.remove('ai-active');
                modeDescription.classList.add('manual-active');
                
                // Stop AI mode
                stopAIMode();
                
                // Update button states
                redBtn.disabled = false;
                yellowBtn.disabled = false;
                greenBtn.disabled = false;
                redBtn.classList.remove('btn-disabled');
                yellowBtn.classList.remove('btn-disabled');
                greenBtn.classList.remove('btn-disabled');
            }
            
            // Animate mode change
            modeDescription.style.animation = 'none';
            setTimeout(() => {
                modeDescription.style.animation = 'slideIn 0.5s ease';
            }, 10);
            
            updateMQTTStatus();
        }
        
        // Start AI mode simulation
        function startAIMode() {
            // Clear any existing interval
            if (aiInterval) clearInterval(aiInterval);
            
            // AI will automatically cycle through signals
            let signalIndex = 0;
            const signals = ['green', 'yellow', 'red'];
            const durations = [45, 5, 30]; // in seconds
            
            function aiSignalCycle() {
                const signal = signals[signalIndex];
                const duration = durations[signalIndex];
                
                // Activate the signal
                activateSignal(signal);
                
                // Update UI
                currentSignalEl.textContent = signal.charAt(0).toUpperCase() + signal.slice(1);
                signalDurationEl.textContent = duration + 's';
                
                // Simulate traffic changes
                simulateTrafficChanges(signal);
                
                // Move to next signal
                signalIndex = (signalIndex + 1) % signals.length;
            }
            
            // Run immediately
            aiSignalCycle();
            
            // Set interval for AI cycle (speed up for demo)
            aiInterval = setInterval(aiSignalCycle, 5000);
        }
        
        // Stop AI mode
        function stopAIMode() {
            if (aiInterval) {
                clearInterval(aiInterval);
                aiInterval = null;
            }
        }
        
        // Manual signal control
        function manualSignalControl(signal) {
            if (currentMode !== 'manual') return;
            
            // Activate the selected signal
            activateSignal(signal);
            
            // Send MQTT command
            sendMQTTCommand(signal);
            
            // Update UI
            currentSignalEl.textContent = signal.charAt(0).toUpperCase() + signal.slice(1);
            
            // Set appropriate duration for manual mode
            let duration = 30;
            if (signal === 'green') duration = 45;
            else if (signal === 'yellow') duration = 5;
            
            signalDurationEl.textContent = duration + 's';
            
            // Simulate traffic changes
            simulateTrafficChanges(signal);
            
            // Add button press animation
            const button = document.getElementById(signal + 'Btn');
            button.style.transform = 'scale(0.95)';
            setTimeout(() => {
                button.style.transform = '';
            }, 150);
        }
        
        // Activate a traffic signal
        function activateSignal(signal) {
            currentSignal = signal;
            
            // Reset all lights
            redLight.classList.remove('active', 'pulsing');
            yellowLight.classList.remove('active', 'pulsing');
            greenLight.classList.remove('active', 'pulsing');
            
            // Activate the selected light
            const activeLight = document.getElementById(signal + 'Light');
            activeLight.classList.add('active', 'pulsing');
            
            // Add animation to traffic light
            const trafficLight = document.getElementById('trafficLight');
            trafficLight.style.transform = 'scale(1.05)';
            setTimeout(() => {
                trafficLight.style.transform = '';
            }, 300);
        }
        
        // Simulate traffic changes based on signal
        function simulateTrafficChanges(signal) {
            // Update vehicles waiting count
            let vehiclesWaiting = 12;
            
            if (signal === 'green') {
                vehiclesWaiting = Math.floor(Math.random() * 5);
                congestionLevelEl.textContent = 'Low';
                congestionLevelEl.style.color = '#2ecc71';
            } else if (signal === 'yellow') {
                vehiclesWaiting = 8 + Math.floor(Math.random() * 10);
                congestionLevelEl.textContent = 'Medium';
                congestionLevelEl.style.color = '#f1c40f';
            } else { // red
                vehiclesWaiting = 15 + Math.floor(Math.random() * 20);
                congestionLevelEl.textContent = 'High';
                congestionLevelEl.style.color = '#e74c3c';
            }
            
            vehiclesWaitingEl.textContent = vehiclesWaiting;
            
            // Add animation to status update
            vehiclesWaitingEl.style.transform = 'scale(1.2)';
            setTimeout(() => {
                vehiclesWaitingEl.style.transform = '';
            }, 300);
        }
        
        // Send MQTT command (simulated)
        function sendMQTTCommand(signal) {
            // In a real system, this would send an MQTT message to the traffic signal hardware
            const mqttText = mqttStatus.querySelector('.mqtt-text');
            mqttText.innerHTML = `MQTT Command Sent: <span class="mqtt-command">SET_SIGNAL_${signal.toUpperCase()}</span> - Signal hardware updated`;
            
            // Add visual feedback
            mqttStatus.style.background = 'rgba(46, 204, 113, 0.3)';
            setTimeout(() => {
                mqttStatus.style.background = '';
            }, 1000);
            
            // Log to console (for demo)
            console.log(`MQTT Command: SET_SIGNAL_${signal.toUpperCase()} sent to traffic signal hardware`);
        }
        
        // Update MQTT status display
        function updateMQTTStatus() {
            const mqttText = mqttStatus.querySelector('.mqtt-text');
            
            if (currentMode === 'ai') {
                mqttText.innerHTML = `MQTT Connection: <span class="mqtt-command">Active</span> - AI commands being sent to signal hardware`;
            } else {
                mqttText.innerHTML = `MQTT Connection: <span class="mqtt-command">Active</span> - Ready for manual commands`;
            }
        }
        
        // Start vehicle movement animation
        function startVehicleMovement() {
            // Set initial positions
            updateVehiclePositions();
            
            // Update vehicle positions periodically
            vehicleInterval = setInterval(updateVehiclePositions, 100);
        }
        
        // Update vehicle positions based on current signal
        function updateVehiclePositions() {
            const vehicles = [
                'car1', 'car2', 'truck1', 'truck2', 'motorcycle1', 'motorcycle2'
            ];
            
            vehicles.forEach(vehicleId => {
                const vehicle = document.getElementById(vehicleId);
                
                // Get current position
                let currentLeft = parseInt(vehicle.style.left) || 0;
                
                // Move vehicle based on signal
                if (currentSignal === 'green') {
                    // Vehicles move forward
                    currentLeft += Math.random() * 3 + 2;
                    
                    // Reset if off screen
                    if (currentLeft > 100) {
                        currentLeft = -30;
                    }
                } else if (currentSignal === 'yellow') {
                    // Vehicles slow down
                    currentLeft += Math.random() * 2;
                    
                    // Reset if off screen
                    if (currentLeft > 100) {
                        currentLeft = -30;
                    }
                } else {
                    // Vehicles stop (red light)
                    // Some randomness to simulate different stopping points
                    if (currentLeft < 30 || currentLeft > 80) {
                        currentLeft += Math.random() * 0.5;
                    }
                    
                    // Reset if off screen
                    if (currentLeft > 100) {
                        currentLeft = -30;
                    }
                }
                
                // Update position
                vehicle.style.left = currentLeft + '%';
            });
        }
        
        // Initialize the system when page loads
        document.addEventListener('DOMContentLoaded', initializeSystem);