  // Initialize animated background
        function createFloatingElements() {
            const bgAnimation = document.querySelector('.bg-animation');
            for (let i = 0; i < 8; i++) {
                const circle = document.createElement('div');
                circle.className = 'bg-circle';
                circle.style.width = `${Math.random() * 100 + 50}px`;
                circle.style.height = circle.style.width;
                circle.style.left = `${Math.random() * 100}%`;
                circle.style.top = `${Math.random() * 100}%`;
                circle.style.opacity = `${Math.random() * 0.1 + 0.05}`;
                circle.style.animationDuration = `${Math.random() * 30 + 20}s`;
                circle.style.animationDelay = `${Math.random() * 20}s`;
                bgAnimation.appendChild(circle);
            }
        }

        // Initialize emergency level selector
        document.querySelectorAll('.level-option').forEach(option => {
            option.addEventListener('click', function() {
                const level = this.getAttribute('data-level');
                
                // Remove selected class from all options
                document.querySelectorAll('.level-option').forEach(opt => {
                    opt.classList.remove('selected');
                });
                
                // Add selected class to clicked option
                this.classList.add('selected');
                
                // Add special effect
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 200);
                
                // Update form data attribute
                document.getElementById('emergencyForm').setAttribute('data-level', level);
            });
        });

        // Sample incident log data
        const incidentLogs = [
            {
                id: 1,
                time: "14:30:22",
                date: "2023-10-15",
                type: "Medical Emergency",
                level: "high",
                location: "SECTOR A - FLOOR 3",
                message: "Cardiac arrest reported in main corridor",
                details: {
                    agent: "Agent Carter",
                    status: "Response team dispatched",
                    eta: "1.2 minutes"
                },
                isActive: true
            },
            {
                id: 2,
                time: "13:15:47",
                date: "2023-10-15",
                type: "Fire Detection",
                level: "high",
                location: "CAFETERIA - KITCHEN AREA",
                message: "Smoke detected by thermal sensors",
                details: {
                    agent: "Auto-Sensor #42",
                    status: "Fire suppression activated",
                    eta: "0.8 minutes"
                },
                isActive: false
            },
            {
                id: 3,
                time: "11:45:12",
                date: "2023-10-15",
                type: "Security Breach",
                level: "medium",
                location: "MAIN GATE - PERIMETER",
                message: "Unauthorized access attempt",
                details: {
                    agent: "Security System",
                    status: "Under surveillance",
                    eta: "2.1 minutes"
                },
                isActive: true
            },
            {
                id: 4,
                time: "09:20:33",
                date: "2023-10-15",
                type: "Structural Integrity",
                level: "medium",
                location: "WEST WING - SUPPORT BEAM 12",
                message: "Abnormal stress levels detected",
                details: {
                    agent: "Structural Monitor",
                    status: "Engineers en route",
                    eta: "3.5 minutes"
                },
                isActive: true
            },
            {
                id: 5,
                time: "16:55:18",
                date: "2023-10-14",
                type: "Cyber Attack",
                level: "high",
                location: "DATA CENTER - SERVER ROOM 4",
                message: "Unauthorized encryption detected",
                details: {
                    agent: "Cyber Defense AI",
                    status: "Containment in progress",
                    eta: "0.5 minutes"
                },
                isActive: false
            }
        ];

        // Render incident logs
        function renderIncidentLogs() {
            const logList = document.getElementById('logList');
            logList.innerHTML = '';
            
            // Update stats
            const activeIncidents = incidentLogs.filter(log => log.isActive).length;
            document.getElementById('activeIncidents').textContent = activeIncidents;
            document.getElementById('totalIncidents').textContent = incidentLogs.length;
            
            // Render each log
            incidentLogs.forEach((log, index) => {
                const logItem = document.createElement('div');
                logItem.className = `log-item ${log.level}`;
                logItem.style.animationDelay = `${index * 0.1}s`;
                
                // Determine status color
                let statusColor = 'var(--secondary)';
                if (log.level === 'high') statusColor = 'var(--danger)';
                if (log.level === 'medium') statusColor = 'var(--warning)';
                if (log.level === 'low') statusColor = 'var(--success)';
                
                logItem.innerHTML = `
                    <div class="log-header">
                        <div class="log-time">${log.date} | ${log.time}</div>
                        <div class="log-type" style="background: ${statusColor}20; color: ${statusColor}">${log.type.toUpperCase()}</div>
                    </div>
                    <div class="log-message">${log.message}</div>
                    <div class="log-details">
                        <div class="log-detail-item">
                            <i class="fas fa-map-pin"></i>
                            <span>${log.location}</span>
                        </div>
                        <div class="log-detail-item">
                            <i class="fas fa-user"></i>
                            <span>${log.details.agent}</span>
                        </div>
                        <div class="log-detail-item">
                            <i class="fas fa-bullhorn"></i>
                            <span>${log.details.status}</span>
                        </div>
                        <div class="log-detail-item">
                            <i class="fas fa-clock"></i>
                            <span>ETA: ${log.details.eta}</span>
                        </div>
                    </div>
                `;
                
                // Add click effect
                logItem.addEventListener('click', function() {
                    this.style.transform = 'scale(0.98)';
                    setTimeout(() => {
                        this.style.transform = '';
                    }, 200);
                    
                    // In a real app, this would show detailed view
                    console.log('Viewing incident details:', log);
                });
                
                logList.appendChild(logItem);
            });
        }

        // Form submission
        document.getElementById('emergencyForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const emergencyType = document.getElementById('emergencyType').value;
            const location = document.getElementById('location').value;
            const description = document.getElementById('description').value;
            const emergencyLevel = document.querySelector('.level-option.selected')?.getAttribute('data-level') || 'medium';
            const reporterName = document.getElementById('reporterName').value || 'Anonymous Agent';
            const contact = document.getElementById('contact').value || 'Secure Channel';
            
            // Validate
            if (!emergencyType || !location || !description) {
                alert('Please fill all required fields!');
                return;
            }
            
            // Create new incident
            const now = new Date();
            const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
            const date = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
            
            const typeText = document.querySelector(`#emergencyType option[value="${emergencyType}"]`).textContent.trim();
            
            const newIncident = {
                id: incidentLogs.length + 1,
                time: time,
                date: date,
                type: typeText.split(' ').slice(1).join(' '),
                level: emergencyLevel,
                location: location.toUpperCase(),
                message: description.substring(0, 80) + (description.length > 80 ? '...' : ''),
                details: {
                    agent: reporterName,
                    status: 'Alert sent to response team',
                    eta: 'Calculating...'
                },
                isActive: true
            };
            
            // Add to logs
            incidentLogs.unshift(newIncident);
            renderIncidentLogs();
            
            // Show confirmation with special effects
            showEmergencyBroadcastEffect(newIncident);
            
            // Reset form
            document.getElementById('emergencyForm').reset();
            document.querySelectorAll('.level-option').forEach(opt => {
                opt.classList.remove('selected');
            });
            
            // Log to console (in real app, this would be API call)
            console.log('EMERGENCY BROADCAST SENT:', {
                type: emergencyType,
                location,
                level: emergencyLevel,
                reporter: reporterName,
                timestamp: `${date} ${time}`
            });
            
            // Simulate admin response
            setTimeout(() => {
                simulateAdminResponse(newIncident);
            }, 2000);
        });

        // Show broadcast effect
        function showEmergencyBroadcastEffect(incident) {
            // Create visual effect
            const effect = document.createElement('div');
            effect.style.position = 'fixed';
            effect.style.top = '0';
            effect.style.left = '0';
            effect.style.width = '100%';
            effect.style.height = '100%';
            effect.style.background = 'radial-gradient(circle, transparent 10%, rgba(255, 46, 99, 0.3) 20%, transparent 30%)';
            effect.style.zIndex = '999';
            effect.style.pointerEvents = 'none';
            effect.style.animation = 'pulse-glow 0.5s ease-out';
            document.body.appendChild(effect);
            
            // Remove after animation
            setTimeout(() => {
                effect.remove();
            }, 500);
            
            // Show notification
            const notification = document.createElement('div');
            notification.innerHTML = `
                <div style="position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); background: rgba(13, 16, 33, 0.95); padding: 30px; border-radius: 15px; border: 2px solid var(--danger); z-index: 1000; text-align: center; max-width: 500px; width: 90%; box-shadow: 0 0 50px rgba(255, 46, 99, 0.5);">
                    <i class="fas fa-satellite" style="font-size: 3rem; color: var(--danger); margin-bottom: 20px; display: block;"></i>
                    <h2 style="color: var(--text); margin-bottom: 10px;">EMERGENCY SIGNAL BROADCAST</h2>
                    <p style="color: var(--text-muted); margin-bottom: 20px;">Incident logged and dispatched to all response teams</p>
                    <div style="background: rgba(255, 46, 99, 0.1); padding: 15px; border-radius: 10px; margin-bottom: 20px;">
                        <div><strong>Type:</strong> ${incident.type}</div>
                        <div><strong>Location:</strong> ${incident.location}</div>
                        <div><strong>Threat Level:</strong> ${incident.level.toUpperCase()}</div>
                    </div>
                    <button id="closeNotification" style="background: var(--secondary); color: white; border: none; padding: 12px 30px; border-radius: 8px; cursor: pointer; font-weight: bold;">ACKNOWLEDGE</button>
                </div>
            `;
            document.body.appendChild(notification);
            
            // Close notification
            document.getElementById('closeNotification').addEventListener('click', function() {
                notification.remove();
            });
            
            // Auto close after 5 seconds
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 5000);
        }

        // Simulate admin response
        function simulateAdminResponse(incident) {
            // Update ETA
            const etaTimes = ['0.8 minutes', '1.5 minutes', '2.3 minutes', '3.1 minutes'];
            const randomEta = etaTimes[Math.floor(Math.random() * etaTimes.length)];
            
            incident.details.eta = randomEta;
            incident.details.status = 'Response team en route';
            
            // Update logs
            renderIncidentLogs();
            
            // Show admin alert
            console.log(`[ADMIN RESPONSE] Team dispatched to ${incident.location}. ETA: ${randomEta}`);
        }

        // Initialize on page load
        document.addEventListener('DOMContentLoaded', function() {
            createFloatingElements();
            renderIncidentLogs();
            
            // Auto-refresh logs every 30 seconds
            setInterval(() => {
                // In a real app, this would fetch new logs from server
                console.log('Refreshing incident logs...');
                renderIncidentLogs();
            }, 30000);
            
            // Add interactive effects to form inputs
            document.querySelectorAll('input, select, textarea').forEach(input => {
                input.addEventListener('focus', function() {
                    this.parentElement.style.transform = 'scale(1.02)';
                });
                
                input.addEventListener('blur', function() {
                    this.parentElement.style.transform = '';
                });
            });
        });