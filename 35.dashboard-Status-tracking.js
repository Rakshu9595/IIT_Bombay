 // DOM Elements
        const navItems = document.querySelectorAll('.nav-item');
        const contentSections = document.querySelectorAll('.content-section');
        const statusLight = document.getElementById('statusLight');
        const statusText = document.getElementById('statusText');
        const ambulanceTrigger = document.getElementById('ambulanceTrigger');
        const openMapModal = document.getElementById('openMapModal');
        const closeMapModal = document.getElementById('closeMapModal');
        const mapModal = document.getElementById('mapModal');
        const uploadArea = document.getElementById('mainUploadArea');
        const statusProgress = document.getElementById('statusProgress');
        const statusPoints = document.querySelectorAll('.status-point');
        const currentTime = document.getElementById('currentTime');
        const ambulanceBadge = document.getElementById('ambulanceBadge');

        // Initialize current time
        function updateTime() {
            const now = new Date();
            const timeString = now.toLocaleTimeString('en-US', { 
                hour12: false,
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            });
            currentTime.textContent = timeString;
        }
        
        setInterval(updateTime, 1000);
        updateTime();

        // Navigation
        navItems.forEach(item => {
            if (item.dataset.section) {
                item.addEventListener('click', (e) => {
                    e.preventDefault();
                    
                    // Remove active class from all
                    navItems.forEach(nav => nav.classList.remove('active'));
                    contentSections.forEach(section => section.classList.remove('active'));
                    
                    // Add active class to clicked
                    item.classList.add('active');
                    
                    // Show corresponding section
                    const sectionId = `${item.dataset.section}-section`;
                    document.getElementById(sectionId).classList.add('active');
                    
                    // Add animation
                    document.getElementById(sectionId).style.animation = 'none';
                    setTimeout(() => {
                        document.getElementById(sectionId).style.animation = 'slideInUp 0.6s ease-out';
                    }, 10);
                });
            }
        });

        // Ambulance Arrival Simulation
        let isAmbulanceActive = false;
        let activeAmbulances = 3;

        ambulanceTrigger.addEventListener('click', () => {
            if (!isAmbulanceActive) {
                // Activate ambulance
                isAmbulanceActive = true;
                statusLight.classList.add('active');
                statusText.textContent = 'AMBULANCE INCOMING';
                ambulanceTrigger.innerHTML = '<i class="fas fa-check-circle"></i> Ambulance Arrived';
                ambulanceTrigger.style.background = 'linear-gradient(90deg, var(--secondary), #7BED9F)';
                
                // Update badge
                activeAmbulances++;
                ambulanceBadge.textContent = activeAmbulances;
                
                // Update status line
                statusProgress.style.width = '100%';
                
                // Update status points
                statusPoints.forEach(point => point.classList.add('active'));
                
                // Update info
                document.getElementById('currentSpeed').textContent = 'ARRIVED';
                document.getElementById('currentSpeed').style.color = 'var(--secondary)';
                document.getElementById('etaTime').textContent = '0 min';
                
                // Show notification
                showNotification('Ambulance has arrived at the emergency location!', 'success');
                
                // Simulate arrival sound
                playArrivalSound();
                
                // Reset after 10 seconds
                setTimeout(() => {
                    isAmbulanceActive = false;
                    statusLight.classList.remove('active');
                    statusText.textContent = 'Standby Mode';
                    ambulanceTrigger.innerHTML = '<i class="fas fa-ambulance"></i> Simulate Ambulance Arrival';
                    ambulanceTrigger.style.background = 'linear-gradient(90deg, var(--primary), #FF6B81)';
                    
                    // Reset status line
                    statusProgress.style.width = '65%';
                    
                    // Reset status points
                    statusPoints.forEach((point, index) => {
                        if (index < 3) {
                            point.classList.add('active');
                        } else {
                            point.classList.remove('active');
                        }
                    });
                    
                    // Reset info
                    document.getElementById('currentSpeed').textContent = '85 km/h';
                    document.getElementById('currentSpeed').style.color = 'white';
                    document.getElementById('etaTime').textContent = '8 min';
                    
                    showNotification('Ambulance has departed for hospital.', 'info');
                }, 10000);
            }
        });

        // Map Modal
        openMapModal.addEventListener('click', () => {
            mapModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });

        closeMapModal.addEventListener('click', () => {
            mapModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });

        // Close modal when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target === mapModal) {
                mapModal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });

        // Document Upload
        uploadArea.addEventListener('click', () => {
            // Create file input
            const fileInput = document.createElement('input');
            fileInput.type = 'file';
            fileInput.multiple = true;
            fileInput.accept = '.pdf,.doc,.docx,.jpg,.jpeg,.png,.dicom';
            
            fileInput.addEventListener('change', (e) => {
                const files = e.target.files;
                if (files.length > 0) {
                    // Show uploading animation
                    uploadArea.innerHTML = `
                        <div class="upload-icon">
                            <i class="fas fa-spinner fa-spin"></i>
                        </div>
                        <div class="upload-text">
                            <h3>Uploading ${files.length} file(s)...</h3>
                            <p>Processing emergency documents</p>
                        </div>
                    `;
                    
                    // Simulate upload process
                    setTimeout(() => {
                        uploadArea.innerHTML = `
                            <div class="upload-icon">
                                <i class="fas fa-check-circle" style="color: var(--secondary);"></i>
                            </div>
                            <div class="upload-text">
                                <h3>Upload Complete!</h3>
                                <p>${files.length} emergency document(s) uploaded successfully</p>
                            </div>
                        `;
                        
                        // Reset after 2 seconds
                        setTimeout(() => {
                            uploadArea.innerHTML = `
                                <div class="upload-icon">
                                    <i class="fas fa-cloud-upload-alt"></i>
                                </div>
                                <div class="upload-text">
                                    <h3>Upload Emergency Documents</h3>
                                    <p>Drag & drop medical files, reports, or images here</p>
                                    <p style="margin-top: 10px; font-size: 13px;">Supports: PDF, DOC, JPG, PNG, DICOM (Max 25MB)</p>
                                </div>
                            `;
                        }, 2000);
                        
                        showNotification(`${files.length} emergency document(s) uploaded successfully!`, 'success');
                    }, 1500);
                }
            });
            
            fileInput.click();
        });

        // Document Actions
        document.querySelectorAll('.doc-action-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.currentTarget.dataset.action;
                const docName = e.currentTarget.closest('.document-card').querySelector('.doc-name').textContent;
                
                if (action === 'preview') {
                    showNotification(`Opening preview: ${docName}`, 'info');
                } else if (action === 'download') {
                    showNotification(`Downloading: ${docName}`, 'success');
                }
            });
        });

        // New Emergency Button
        document.getElementById('newEmergencyBtn').addEventListener('click', () => {
            showNotification('New emergency alert created. Dispatching nearest ambulance...', 'warning');
            
            // Update ambulance badge
            activeAmbulances++;
            ambulanceBadge.textContent = activeAmbulances;
            
            // Update status
            statusText.textContent = 'DISPATCHING AMBULANCE';
            statusLight.style.animation = 'blink 3.5s infinite';
            
            // Reset after 3 seconds
            setTimeout(() => {
                statusText.textContent = 'Standby Mode';
                statusLight.style.animation = 'blink 3.5s infinite';
            }, 3000);
        });

        // Dispatch Button
        document.getElementById('dispatchBtn').addEventListener('click', () => {
            showNotification('Dispatching additional support team to location...', 'info');
        });

        // Refresh Status
        document.getElementById('refreshStatus')?.addEventListener('click', () => {
            showNotification('Live status refreshed', 'info');
        });

        // Upload Documents Button
        document.getElementById('uploadDocuments')?.addEventListener('click', () => {
            uploadArea.click();
        });

        // Edit Profile Button
        document.getElementById('editProfile')?.addEventListener('click', () => {
            showNotification('Profile edit mode activated', 'info');
        });

        // Simulate arrival sound
        function playArrivalSound() {
            // Create audio context for sound simulation
            try {
                const audioContext = new (window.AudioContext || window.webkitAudioContext)();
                const oscillator = audioContext.createOscillator();
                const gainNode = audioContext.createGain();
                
                oscillator.connect(gainNode);
                gainNode.connect(audioContext.destination);
                
                oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 1);
                
                gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1);
                
                oscillator.start();
                oscillator.stop(audioContext.currentTime + 1);
            } catch (e) {
                console.log('Audio context not supported');
            }
        }

        // Show notification
        function showNotification(message, type = 'info') {
            // Remove existing notification
            const existingNotification = document.querySelector('.notification');
            if (existingNotification) existingNotification.remove();
            
            // Create notification
            const notification = document.createElement('div');
            notification.className = `notification ${type}`;
            
            // Set icon based on type
            let icon = 'info-circle';
            if (type === 'success') icon = 'check-circle';
            if (type === 'warning') icon = 'exclamation-triangle';
            if (type === 'error') icon = 'times-circle';
            
            notification.innerHTML = `
                <i class="fas fa-${icon}"></i>
                <span>${message}</span>
            `;
            
            // Add styles
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: ${type === 'success' ? 'var(--secondary)' : 
                          type === 'warning' ? 'var(--warning)' : 
                          type === 'error' ? 'var(--primary)' : 'var(--accent)'};
                color: white;
                padding: 15px 25px;
                border-radius: 10px;
                display: flex;
                align-items: center;
                gap: 10px;
                box-shadow: 0 5px 15px rgba(0,0,0,0.2);
                z-index: 2000;
                animation: slideInRight 0.3s ease-out;
                font-weight: 500;
                max-width: 400px;
            `;
            
            document.body.appendChild(notification);
            
            // Auto remove after 3 seconds
            setTimeout(() => {
                notification.style.animation = 'fadeOut 0.3s ease-out';
                setTimeout(() => notification.remove(), 300);
            }, 3000);
            
            // Add fadeOut keyframes
            const style = document.createElement('style');
            if (!document.querySelector('#notificationStyles')) {
                style.id = 'notificationStyles';
                style.textContent = `
                    @keyframes fadeOut {
                        from { opacity: 1; transform: translateX(0); }
                        to { opacity: 0; transform: translateX(100px); }
                    }
                `;
                document.head.appendChild(style);
            }
        }

        // Initialize
        document.addEventListener('DOMContentLoaded', () => {
            console.log('AmbulanceTrack Dashboard initialized');
            
            // Animate status line on load
            statusProgress.style.width = '0%';
            setTimeout(() => {
                statusProgress.style.transition = 'width 5s ease-out';
                statusProgress.style.width = '65%';
            }, 500);
            
            // Animate status points
            statusPoints.forEach((point, index) => {
                point.style.opacity = '0';
                point.style.transform = 'translateY(20px)';
                
                setTimeout(() => {
                    point.style.transition = 'all 2s ease-out';
                    point.style.opacity = '1';
                    point.style.transform = 'translateY(0)';
                }, 300 + (index * 200));
            });
        });