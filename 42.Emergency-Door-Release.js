  document.addEventListener('DOMContentLoaded', function() {
            // System state
            const systemState = {
                stepsCompleted: 0,
                crisisVerified: false,
                releaseInProgress: false,
                logs: []
            };
            
            // DOM elements
            const steps = document.querySelectorAll('.verification-step');
            const emergencyReleaseBtn = document.getElementById('emergencyReleaseBtn');
            const verificationStatus = document.getElementById('verificationStatus');
            const releaseStatus = document.getElementById('releaseStatus');
            const releaseCountdown = document.getElementById('releaseCountdown');
            const countdownValue = document.getElementById('countdownValue');
            const alertNotification = document.getElementById('alertNotification');
            const alertMessage = document.getElementById('alertMessage');
            const logsContainer = document.getElementById('logsContainer');
            const finalAuthorization = document.getElementById('finalAuthorization');
            const authorizeReleaseBtn = document.getElementById('authorizeRelease');
            
            // Initialize steps
            steps.forEach(step => {
                const header = step.querySelector('.step-header');
                header.addEventListener('click', () => {
                    // Close other steps
                    steps.forEach(s => {
                        if (s !== step) s.classList.remove('active');
                    });
                    // Toggle current step
                    step.classList.toggle('active');
                });
            });
            
            // Step 1: Alert system simulation
            document.querySelectorAll('[data-alert]').forEach(btn => {
                btn.addEventListener('click', function() {
                    const alertType = this.getAttribute('data-alert');
                    simulateAlert(alertType);
                });
            });
            
            // Step 2: Biometric scan
            document.getElementById('scanFingerprint').addEventListener('click', function() {
                simulateBiometricScan();
            });
            
            // Step 3: Audio recording
            let recordingInterval;
            document.getElementById('recordAudio').addEventListener('click', function() {
                simulateAudioRecording();
            });
            
            // Step 4: Final authorization
            finalAuthorization.addEventListener('change', function() {
                authorizeReleaseBtn.disabled = !this.checked;
            });
            
            authorizeReleaseBtn.addEventListener('click', function() {
                completeStep(4);
                this.disabled = true;
                finalAuthorization.disabled = true;
                
                // Enable emergency release button
                emergencyReleaseBtn.disabled = false;
                releaseStatus.innerHTML = '<i class="fas fa-unlock"></i><span>SYSTEM ARMED</span>';
                releaseStatus.classList.add('active');
                
                // Log the authorization
                addLog('Final authorization granted. Emergency release system armed.', 'critical');
            });
            
            // Emergency release button
            emergencyReleaseBtn.addEventListener('click', function() {
                if (systemState.releaseInProgress) return;
                
                // Start countdown
                systemState.releaseInProgress = true;
                this.disabled = true;
                releaseCountdown.classList.add('active');
                
                let countdown = 5;
                countdownValue.textContent = countdown;
                
                // Visual feedback
                this.style.animation = 'shake 0.5s';
                
                const countdownInterval = setInterval(() => {
                    countdown--;
                    countdownValue.textContent = countdown;
                    
                    // Visual feedback during countdown
                    if (countdown <= 3) {
                        this.style.boxShadow = `0 0 80px rgba(255, 59, 48, 0.9)`;
                    }
                    
                    if (countdown <= 0) {
                        clearInterval(countdownInterval);
                        releaseDoors();
                    }
                }, 1000);
            });
            
            // Alert dismissal
            document.getElementById('dismissAlert').addEventListener('click', function() {
                alertNotification.classList.remove('active');
            });
            
            // Clear logs
            document.getElementById('clearLogs').addEventListener('click', function() {
                logsContainer.innerHTML = '';
                addLog('Logs cleared by operator.', 'normal');
            });
            
            // Helper functions
            function completeStep(stepNumber) {
                const step = document.getElementById(`step${stepNumber}`);
                step.classList.add('completed');
                step.classList.remove('active');
                
                // Update system state
                systemState.stepsCompleted = Math.max(systemState.stepsCompleted, stepNumber);
                
                // Update verification status
                verificationStatus.innerHTML = `<i class="fas fa-check-circle"></i><span>Verification: ${systemState.stepsCompleted}/4 Complete</span>`;
                
                // Log completion
                addLog(`Verification step ${stepNumber} completed.`, 'normal');
                
                // If all steps completed, update crisis status
                if (systemState.stepsCompleted === 4) {
                    systemState.crisisVerified = true;
                    addLog('Crisis verification complete. Emergency release authorized.', 'critical');
                }
            }
            
            function simulateAlert(alertType) {
                const alertCards = {
                    fire: document.getElementById('fireAlert'),
                    seismic: document.getElementById('seismicAlert'),
                    security: document.getElementById('securityAlert')
                };
                
                const alertDetails = {
                    fire: { 
                        title: 'FIRE DETECTED', 
                        message: 'Fire alarm triggered in Sector 4. Evacuation recommended.',
                        status: 'CRITICAL'
                    },
                    seismic: { 
                        title: 'SEISMIC ACTIVITY', 
                        message: 'Earthquake detected. Structural integrity may be compromised.',
                        status: 'WARNING'
                    },
                    security: { 
                        title: 'SECURITY BREACH', 
                        message: 'Unauthorized access detected in restricted area.',
                        status: 'ALERT'
                    }
                };
                
                const card = alertCards[alertType];
                const detail = alertDetails[alertType];
                
                // Update alert card
                card.classList.add('critical');
                card.querySelector('.alert-status').textContent = detail.status;
                card.querySelector('.alert-status').style.color = 'var(--danger)';
                
                // Show notification
                alertMessage.textContent = detail.message;
                alertNotification.querySelector('h4').innerHTML = `<i class="fas fa-exclamation-triangle"></i> ${detail.title}`;
                alertNotification.classList.add('active');
                
                // Complete step 1 if not already
                if (systemState.stepsCompleted < 1) {
                    completeStep(1);
                }
                
                // Log the alert
                addLog(`${detail.title}: ${detail.message}`, 'critical');
                
                // Auto-dismiss notification after 5 seconds
                setTimeout(() => {
                    alertNotification.classList.remove('active');
                }, 5000);
            }
            
            function simulateBiometricScan() {
                const scanner = document.querySelector('.biometric-scanner');
                const placeholder = document.querySelector('.scanner-placeholder');
                
                // Visual feedback
                placeholder.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Scanning...';
                scanner.style.background = 'rgba(0, 255, 157, 0.1)';
                
                // Simulate scan delay
                setTimeout(() => {
                    placeholder.innerHTML = '<i class="fas fa-check-circle"></i> Identity Verified: Authorized Personnel';
                    scanner.style.background = 'rgba(76, 217, 100, 0.1)';
                    
                    // Complete step 2
                    if (systemState.stepsCompleted < 2) {
                        completeStep(2);
                    }
                    
                    // Revert after 3 seconds
                    setTimeout(() => {
                        placeholder.textContent = 'Place hand on scanner';
                        scanner.style.background = 'rgba(0, 0, 0, 0.3)';
                    }, 3000);
                }, 2000);
            }
            
            function simulateAudioRecording() {
                const recordBtn = document.getElementById('recordAudio');
                const recordingStatus = document.getElementById('recordingStatus');
                const visualizer = document.getElementById('audioVisualizer');
                const visualizerBar = visualizer.querySelector('div');
                
                recordBtn.disabled = true;
                recordBtn.innerHTML = '<i class="fas fa-stop-circle"></i> Recording...';
                recordingStatus.textContent = 'Recording...';
                recordingStatus.style.color = 'var(--danger)';
                visualizer.style.display = 'block';
                
                // Simulate recording with visualizer
                let progress = 0;
                recordingInterval = setInterval(() => {
                    progress += Math.random() * 10;
                    visualizerBar.style.width = `${Math.min(progress, 100)}%`;
                    
                    if (progress >= 100) {
                        clearInterval(recordingInterval);
                        
                        // Recording complete
                        recordBtn.disabled = false;
                        recordBtn.innerHTML = '<i class="fas fa-microphone"></i> Start Recording';
                        recordingStatus.innerHTML = '<i class="fas fa-check-circle"></i> Recording verified';
                        recordingStatus.style.color = 'var(--success)';
                        
                        // Complete step 3
                        if (systemState.stepsCompleted < 3) {
                            completeStep(3);
                        }
                        
                        // Hide visualizer after 2 seconds
                        setTimeout(() => {
                            visualizer.style.display = 'none';
                            visualizerBar.style.width = '0%';
                        }, 2000);
                    }
                }, 100);
            }
            
            function releaseDoors() {
                // Visual feedback
                emergencyReleaseBtn.innerHTML = '<i class="fas fa-check-circle"></i> DOORS RELEASED';
                emergencyReleaseBtn.style.background = 'radial-gradient(circle, var(--success) 0%, #2e7d32 100%)';
                emergencyReleaseBtn.style.boxShadow = '0 0 80px rgba(76, 217, 100, 0.9)';
                releaseCountdown.style.display = 'none';
                
                // Update status
                releaseStatus.innerHTML = '<i class="fas fa-door-open"></i><span>ALL DOORS UNLOCKED</span>';
                releaseStatus.style.background = 'rgba(76, 217, 100, 0.3)';
                releaseStatus.style.color = 'var(--success)';
                
                // Send IoT command simulation
                sendIoTCommand();
                
                // Show success notification
                alertMessage.textContent = 'Emergency doors released. All security locks disengaged.';
                alertNotification.querySelector('h4').innerHTML = '<i class="fas fa-check-circle"></i> RELEASE CONFIRMED';
                alertNotification.style.borderLeftColor = 'var(--success)';
                alertNotification.classList.add('active');
                
                // Log the release
                addLog('EMERGENCY RELEASE ACTIVATED: All security doors unlocked.', 'critical');
                
                // Auto-dismiss after 5 seconds
                setTimeout(() => {
                    alertNotification.classList.remove('active');
                }, 5000);
                
                // Reset after 30 seconds (simulated)
                setTimeout(() => {
                    resetSystem();
                }, 30000);
            }
            
            function sendIoTCommand() {
                // Simulate IoT communication
                addLog('Sending IoT command: UNLOCK_ALL_SECURITY_DOORS', 'normal');
                
                setTimeout(() => {
                    addLog('IoT Command confirmed: All emergency doors unlocked successfully.', 'critical');
                    addLog('Facility alarms activated. Emergency services notified.', 'critical');
                    addLog('Building evacuation protocol initiated.', 'critical');
                }, 1000);
            }
            
            function resetSystem() {
                // Reset all steps
                steps.forEach(step => {
                    step.classList.remove('completed', 'active');
                });
                
                // Reset buttons and status
                emergencyReleaseBtn.disabled = true;
                emergencyReleaseBtn.innerHTML = '<i class="fas fa-door-open"></i> EMERGENCY<br>RELEASE';
                emergencyReleaseBtn.style.background = 'radial-gradient(circle, var(--primary) 0%, var(--primary-dark) 100%)';
                emergencyReleaseBtn.style.boxShadow = '0 0 60px rgba(255, 59, 48, 0.7)';
                emergencyReleaseBtn.style.animation = '';
                
                // Reset status indicators
                verificationStatus.innerHTML = '<i class="fas fa-times-circle"></i><span>Verification: 0/4 Complete</span>';
                releaseStatus.innerHTML = '<i class="fas fa-lock"></i><span>SYSTEM LOCKED</span>';
                releaseStatus.classList.remove('active');
                releaseStatus.style.background = '';
                releaseStatus.style.color = '';
                
                // Reset alerts
                document.querySelectorAll('.alert-card').forEach(card => {
                    card.classList.remove('critical');
                    card.querySelector('.alert-status').textContent = card.id.includes('security') ? 'Level 1 - Normal' : 'Normal';
                    card.querySelector('.alert-status').style.color = '';
                });
                
                // Reset authorization
                finalAuthorization.checked = false;
                finalAuthorization.disabled = false;
                authorizeReleaseBtn.disabled = true;
                
                // Reset system state
                systemState.stepsCompleted = 0;
                systemState.crisisVerified = false;
                systemState.releaseInProgress = false;
                
                // Log reset
                addLog('System reset completed. Emergency release system re-locked.', 'normal');
                
                // Show reset notification
                alertMessage.textContent = 'System reset completed. Emergency release system re-locked and ready.';
                alertNotification.querySelector('h4').innerHTML = '<i class="fas fa-sync-alt"></i> SYSTEM RESET';
                alertNotification.style.borderLeftColor = 'var(--accent-alt)';
                alertNotification.classList.add('active');
                
                setTimeout(() => {
                    alertNotification.classList.remove('active');
                }, 5000);
            }
            
            function addLog(message, type) {
                const now = new Date();
                const timeString = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
                
                const logEntry = document.createElement('div');
                logEntry.className = 'log-entry';
                logEntry.innerHTML = `
                    <div class="log-time">${timeString}</div>
                    <div class="log-message ${type === 'critical' ? 'log-critical' : ''}">${message}</div>
                `;
                
                logsContainer.appendChild(logEntry);
                logsContainer.scrollTop = logsContainer.scrollHeight;
                
                // Store in system state
                systemState.logs.push({ time: timeString, message, type });
            }
            
            // Initialize logs with some entries
            setTimeout(() => {
                addLog('Quantum Secure Egress System online. All modules initialized.', 'normal');
                addLog('Multi-factor authentication protocols loaded.', 'normal');
                addLog('IoT door controllers connected and responding.', 'normal');
            }, 1000);
            
            // Auto-simulate an alert after 3 seconds for demo purposes
            setTimeout(() => {
                // Uncomment to auto-simulate an alert on load
                // simulateAlert('fire');
            }, 3000);
        });