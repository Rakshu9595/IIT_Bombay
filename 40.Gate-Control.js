 document.addEventListener('DOMContentLoaded', function() {
            // Elements
            const gate3d = document.getElementById('gate3d');
            const gateLeft3d = document.getElementById('gateLeft3d');
            const gateRight3d = document.getElementById('gateRight3d');
            const voiceBtn = document.getElementById('voiceControl');
            const voiceFeedback = document.getElementById('voiceFeedback');
            const modeButtons = document.querySelectorAll('.mode-btn');
            const controlButtons = document.querySelectorAll('.control-btn');
            
            // Gate state
            let gateOpen = true;
            let aiMode = false;
            let voiceListening = false;
            
            // Initialize 3D gate
            updateGate3D();
            
            // Mode toggle functionality
            modeButtons.forEach(btn => {
                btn.addEventListener('click', function() {
                    modeButtons.forEach(b => b.classList.remove('active'));
                    this.classList.add('active');
                    
                    const mode = this.dataset.mode;
                    if (mode === 'ai') {
                        activateAIMode();
                    } else if (mode === 'auto') {
                        activateAutoMode();
                    }
                    
                    voiceFeedback.innerHTML += `<br>> Mode switched to: ${mode.toUpperCase()}`;
                    voiceFeedback.scrollTop = voiceFeedback.scrollHeight;
                });
            });
            
            // Control buttons
            controlButtons.forEach(btn => {
                btn.addEventListener('click', function() {
                    const action = this.dataset.action;
                    executeCommand(action);
                });
            });
            
            // Voice control
            voiceBtn.addEventListener('click', function() {
                if (!voiceListening) {
                    startVoiceRecognition();
                } else {
                    stopVoiceRecognition();
                }
            });
            
            // Simulate AI predictions updates
            setInterval(updatePredictions, 5000);
            
            // Simulate drone movement
            setInterval(updateDroneFeed, 3000);
            
            // Functions
            function updateGate3D() {
                if (gateOpen) {
                    gate3d.style.transform = 'rotateY(0deg)';
                    gateLeft3d.innerHTML = '<i class="fas fa-bus"></i><div style="position: absolute; bottom: 10px; font-size: 0.8rem;">ENTRY</div>';
                    gateRight3d.innerHTML = '<i class="fas fa-truck-moving"></i><div style="position: absolute; bottom: 10px; font-size: 0.8rem;">EXIT</div>';
                } else {
                    gate3d.style.transform = 'rotateY(25deg)';
                    gateLeft3d.innerHTML = '<i class="fas fa-lock"></i><div style="position: absolute; bottom: 10px; font-size: 0.8rem;">SECURED</div>';
                    gateRight3d.innerHTML = '<i class="fas fa-lock"></i><div style="position: absolute; bottom: 10px; font-size: 0.8rem;">SECURED</div>';
                }
            }
            
            function executeCommand(action) {
                switch(action) {
                    case 'open':
                        gateOpen = true;
                        voiceFeedback.innerHTML += `<br>> Command: OPEN GATE - Executing`;
                        break;
                    case 'close':
                        gateOpen = false;
                        voiceFeedback.innerHTML += `<br>> Command: CLOSE GATE - Executing`;
                        break;
                    case 'emergency':
                        gateOpen = false;
                        voiceFeedback.innerHTML += `<br>> EMERGENCY STOP - All gates secured`;
                        // Flash emergency animation
                        document.body.style.animation = 'none';
                        document.body.offsetHeight; // Trigger reflow
                        document.body.style.animation = 'emergencyFlash 0.5s 3';
                        break;
                }
                
                updateGate3D();
                voiceFeedback.scrollTop = voiceFeedback.scrollHeight;
            }
            
            function startVoiceRecognition() {
                voiceListening = true;
                voiceBtn.classList.add('listening');
                voiceBtn.innerHTML = '<i class="fas fa-microphone"></i>';
                voiceFeedback.innerHTML += `<br>> Listening for voice commands...`;
                
                // Simulate voice command after 2 seconds
                setTimeout(() => {
                    if (voiceListening) {
                        const commands = ['open gate', 'close gate', 'emergency stop'];
                        const randomCommand = commands[Math.floor(Math.random() * commands.length)];
                        processVoiceCommand(randomCommand);
                    }
                }, 2000);
            }
            
            function stopVoiceRecognition() {
                voiceListening = false;
                voiceBtn.classList.remove('listening');
                voiceBtn.innerHTML = '<i class="fas fa-microphone"></i>';
                voiceFeedback.innerHTML += `<br>> Voice recognition stopped`;
                voiceFeedback.scrollTop = voiceFeedback.scrollHeight;
            }
            
            function processVoiceCommand(command) {
                voiceFeedback.innerHTML += `<br>> Voice detected: "${command}"`;
                
                if (command.includes('open')) {
                    executeCommand('open');
                } else if (command.includes('close')) {
                    executeCommand('close');
                } else if (command.includes('emergency')) {
                    executeCommand('emergency');
                }
                
                stopVoiceRecognition();
            }
            
            function activateAIMode() {
                aiMode = true;
                voiceFeedback.innerHTML += `<br>> AI Mode Activated - Autonomous operation enabled`;
                
                // Simulate AI making decisions
                setInterval(() => {
                    if (aiMode) {
                        const hour = new Date().getHours();
                        // AI decides to open during "business hours"
                        if (hour >= 6 && hour <= 20 && !gateOpen) {
                            executeCommand('open');
                        } else if ((hour < 6 || hour > 20) && gateOpen) {
                            executeCommand('close');
                        }
                    }
                }, 10000);
            }
            
            function activateAutoMode() {
                aiMode = false;
                voiceFeedback.innerHTML += `<br>> Auto Mode - Scheduled operations active`;
            }
            
            function updatePredictions() {
                const probabilities = document.querySelectorAll('.prediction-probability');
                probabilities.forEach(p => {
                    // Randomly fluctuate probability for realism
                    let current = parseInt(p.textContent);
                    let change = Math.floor(Math.random() * 10) - 5;
                    let newValue = Math.max(50, Math.min(99, current + change));
                    p.textContent = newValue + '%';
                });
            }
            
            function updateDroneFeed() {
                const feed = document.querySelector('.drone-feed div:last-child');
                const statuses = [
                    "> Perimeter Scan: Clear",
                    "> Thermal Imaging: Normal",
                    "> Motion Detection: Active",
                    "> Weather Conditions: Favorable",
                    "> Returning to charging station"
                ];
                
                const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
                feed.innerHTML = feed.innerHTML.replace(/^>.*$/m, randomStatus);
            }
            
            // Add emergency flash animation
            const style = document.createElement('style');
            style.textContent = `
                @keyframes emergencyFlash {
                    0%, 100% { background-color: var(--dark); }
                    50% { background-color: rgba(255, 55, 95, 0.3); }
                }
            `;
            document.head.appendChild(style);
            
            // Initialize with some random events
            setTimeout(() => {
                voiceFeedback.innerHTML += `<br>> System initialized successfully`;
                voiceFeedback.innerHTML += `<br>> All IoT motors connected (12 devices)`;
                voiceFeedback.innerHTML += `<br>> Predictive AI model loaded`;
                voiceFeedback.scrollTop = voiceFeedback.scrollHeight;
            }, 1000);
        });