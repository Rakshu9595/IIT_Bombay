 // DOM Elements and Global Variables
        // ============================================
        const sosButton = document.getElementById('sosButton');
        const alertModal = document.getElementById('alertModal');
        const cancelAlert = document.getElementById('cancelAlert');
        const confirmAlert = document.getElementById('confirmAlert');
        const emergencyMessage = document.getElementById('emergencyMessage');
        const charCount = document.getElementById('charCount');
        const refreshLocationBtn = document.getElementById('refreshLocation');
        const currentAddress = document.getElementById('currentAddress');
        const gpsCoordinates = document.getElementById('gpsCoordinates');
        const addressUpdate = document.getElementById('addressUpdate');
        const locationStatus = document.getElementById('locationStatus');
        const locationAccuracy = document.getElementById('locationAccuracy');
        const contactsList = document.getElementById('contactsList');
        const alertServices = document.getElementById('alertServices');
        const addContactBtn = document.getElementById('addContactBtn');
        const modalMessagePreview = document.getElementById('modalMessagePreview');
        const modalLocationPreview = document.getElementById('modalLocationPreview');
        const modalContactsCount = document.getElementById('modalContactsCount');
        const modalServicesStatus = document.getElementById('modalServicesStatus');
        const progressBar = document.getElementById('progressBar');
        const alertHistory = document.getElementById('alertHistory');
        const voiceInputBtn = document.getElementById('voiceInputBtn');
        const presetButtons = document.querySelectorAll('.preset-btn');
        const notificationContainer = document.getElementById('notificationContainer');

        // Sample emergency contacts with more details
        let emergencyContacts = [
            { 
                id: 1, 
                name: "John Smith", 
                relation: "Spouse", 
                phone: "+1 (555) 123-4567", 
                email: "john.smith@email.com",
                color: "#1d3557",
                alertEnabled: true,
                lastAlerted: null
            },
            { 
                id: 2, 
                name: "Sarah Johnson", 
                relation: "Sibling", 
                phone: "+1 (555) 987-6543", 
                email: "sarah.j@email.com",
                color: "#457b9d",
                alertEnabled: true,
                lastAlerted: null
            },
            { 
                id: 3, 
                name: "Dr. Michael Chen", 
                relation: "Doctor", 
                phone: "+1 (555) 456-7890", 
                email: "dr.chen@clinic.com",
                color: "#e63946",
                alertEnabled: true,
                lastAlerted: null
            },
            { 
                id: 4, 
                name: "Emergency Services", 
                relation: "Admin", 
                phone: "911", 
                email: "admin@emergencyservices.gov",
                color: "#2a9d8f",
                alertEnabled: true,
                lastAlerted: null
            }
        ];

        // Alert history data
        let alertHistoryData = [
            {
                id: 1,
                type: "Test",
                message: "System test alert",
                date: "2023-10-15 14:30:22",
                status: "sent",
                location: "New York, NY"
            },
            {
                id: 2,
                type: "Emergency",
                message: "Medical emergency test",
                date: "2023-10-10 09:15:47",
                status: "sent",
                location: "Los Angeles, CA"
            },
            {
                id: 3,
                type: "Test",
                message: "GPS location test",
                date: "2023-10-05 16:45:12",
                status: "failed",
                location: "Chicago, IL"
            }
        ];

        // Current user location data
        let userLocation = {
            address: "Fetching your location...",
            latitude: null,
            longitude: null,
            accuracy: null,
            lastUpdated: null,
            city: "",
            country: ""
        };

        // SOS button state
        let isSOSActive = false;
        let holdTimer = null;
        let isHolding = false;

        // ============================================
        // Initialization Function
        // ============================================
        function initPage() {
            console.log("Initializing Emergency SOS System...");
            
            // Load initial data
            loadContacts();
            loadAlertHistory();
            updateLocation();
            
            // Set up event listeners
            setupEventListeners();
            
            // Initialize character counter
            updateCharCount();
            
            // Show welcome notification
            setTimeout(() => {
                showNotification("System Ready", "Emergency SOS system is active and ready. GPS is connected.", "success");
            }, 1000);
            
            console.log("Emergency SOS System initialized successfully.");
        }

        // ============================================
        // Event Listeners Setup
        // ============================================
        function setupEventListeners() {
            // SOS button events
            sosButton.addEventListener('click', activateSOS);
            sosButton.addEventListener('mousedown', startSOSHold);
            sosButton.addEventListener('mouseup', cancelSOSHold);
            sosButton.addEventListener('mouseleave', cancelSOSHold);
            sosButton.addEventListener('touchstart', startSOSHold);
            sosButton.addEventListener('touchend', cancelSOSHold);
            
            // Modal events
            cancelAlert.addEventListener('click', closeModal);
            confirmAlert.addEventListener('click', sendEmergencyAlert);
            
            // Location events
            refreshLocationBtn.addEventListener('click', updateLocation);
            
            // Message events
            emergencyMessage.addEventListener('input', updateCharCount);
            voiceInputBtn.addEventListener('click', startVoiceInput);
            
            // Preset message buttons
            presetButtons.forEach(btn => {
                btn.addEventListener('click', function() {
                    emergencyMessage.value = this.getAttribute('data-message');
                    updateCharCount();
                    showNotification("Message Added", "Preset message added to emergency message field.", "success");
                });
            });
            
            // Add contact button
            addContactBtn.addEventListener('click', addNewContact);
            
            // Alert services toggle
            alertServices.addEventListener('change', function() {
                const status = this.checked ? "enabled" : "disabled";
                showNotification("Alert Services", `Nearby emergency services alert ${status}.`, "success");
            });
            
            // Click outside modal to close
            alertModal.addEventListener('click', (e) => {
                if (e.target === alertModal) closeModal();
            });
            
            // Keyboard shortcuts
            document.addEventListener('keydown', handleKeyboardShortcuts);
        }

        // ============================================
        // Contact Management
        // ============================================
        function loadContacts() {
            contactsList.innerHTML = '';
            
            emergencyContacts.forEach(contact => {
                const contactElement = createContactElement(contact);
                contactsList.appendChild(contactElement);
            });
            
            // Update modal contacts count
            updateModalContactsCount();
        }

        function createContactElement(contact) {
            const div = document.createElement('div');
            div.className = 'contact-item';
            div.setAttribute('data-id', contact.id);
            
            // Determine alert status
            let alertStatus = "Ready";
            let statusClass = "";
            if (contact.lastAlerted) {
                const lastAlerted = new Date(contact.lastAlerted);
                const now = new Date();
                const diffMinutes = Math.floor((now - lastAlerted) / (1000 * 60));
                
                if (diffMinutes < 5) {
                    alertStatus = "Alerted " + diffMinutes + " min ago";
                    statusClass = "pending";
                }
            }
            
            div.innerHTML = `
                <div class="contact-avatar" style="background: linear-gradient(135deg, ${contact.color} 0%, ${adjustColor(contact.color, 20)} 100%)">
                    ${contact.name.charAt(0)}
                </div>
                <div class="contact-info">
                    <div class="contact-name">${contact.name}</div>
                    <div class="contact-relation">${contact.relation}</div>
                    <div class="contact-phone">
                        <i class="fas fa-phone-alt"></i>
                        ${contact.phone}
                    </div>
                </div>
                <div class="contact-alert">
                    <span class="alert-status ${statusClass}">${alertStatus}</span>
                    <label class="switch">
                        <input type="checkbox" class="contact-toggle" ${contact.alertEnabled ? 'checked' : ''}>
                        <span class="slider"></span>
                    </label>
                </div>
            `;
            
            // Add toggle event listener
            const toggle = div.querySelector('.contact-toggle');
            toggle.addEventListener('change', function() {
                contact.alertEnabled = this.checked;
                showNotification(
                    "Contact Updated", 
                    `${contact.name} will ${this.checked ? 'receive' : 'NOT receive'} emergency alerts.`,
                    this.checked ? "success" : "warning"
                );
                updateModalContactsCount();
            });
            
            // Add click event to show contact details
            div.addEventListener('click', function(e) {
                if (!e.target.closest('.switch') && !e.target.closest('.contact-toggle')) {
                    showContactDetails(contact);
                }
            });
            
            return div;
        }

        function addNewContact() {
            showNotification("Add Contact", "This feature would open a form to add new emergency contacts.", "info");
            // In a real application, this would open a modal/form to add a new contact
        }

        function showContactDetails(contact) {
            const modalHtml = `
                <div class="modal-content" style="max-width: 500px;">
                    <div class="section-header">
                        <div class="section-icon">
                            <i class="fas fa-user"></i>
                        </div>
                        <div>
                            <h2 class="section-title">${contact.name}</h2>
                            <p class="section-subtitle">${contact.relation}</p>
                        </div>
                    </div>
                    
                    <div class="location-details" style="margin-top: 20px;">
                        <div class="location-item">
                            <div class="location-icon">
                                <i class="fas fa-phone-alt"></i>
                            </div>
                            <div class="location-text">
                                <div class="location-title">Phone Number</div>
                                <div class="location-value">${contact.phone}</div>
                            </div>
                        </div>
                        
                        <div class="location-item">
                            <div class="location-icon">
                                <i class="fas fa-envelope"></i>
                            </div>
                            <div class="location-text">
                                <div class="location-title">Email Address</div>
                                <div class="location-value">${contact.email}</div>
                            </div>
                        </div>
                        
                        <div class="location-item">
                            <div class="location-icon">
                                <i class="fas fa-bell"></i>
                            </div>
                            <div class="location-text">
                                <div class="location-title">Alert Status</div>
                                <div class="location-value">${contact.alertEnabled ? 'Will receive emergency alerts' : 'Will NOT receive alerts'}</div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="modal-buttons" style="margin-top: 30px;">
                        <button class="modal-btn cancel-btn" id="closeContactModal">
                            <i class="fas fa-times"></i>
                            Close
                        </button>
                        <button class="modal-btn confirm-btn" id="testAlertContact">
                            <i class="fas fa-paper-plane"></i>
                            Test Alert
                        </button>
                    </div>
                </div>
            `;
            
            // Create and show modal
            const modal = document.createElement('div');
            modal.className = 'alert-modal';
            modal.style.display = 'flex';
            modal.innerHTML = modalHtml;
            document.body.appendChild(modal);
            
            // Add event listeners
            modal.querySelector('#closeContactModal').addEventListener('click', () => {
                document.body.removeChild(modal);
            });
            
            modal.querySelector('#testAlertContact').addEventListener('click', () => {
                testAlertContact(contact);
                document.body.removeChild(modal);
            });
            
            // Close when clicking outside
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    document.body.removeChild(modal);
                }
            });
        }

        function testAlertContact(contact) {
            showNotification("Test Alert", `Sending test alert to ${contact.name}...`, "info");
            
            // Simulate sending test alert
            setTimeout(() => {
                contact.lastAlerted = new Date().toISOString();
                loadContacts(); // Refresh contacts list
                showNotification("Test Alert Sent", `Test alert sent to ${contact.name} successfully.`, "success");
                
                // Add to history
                addToHistory({
                    type: "Test",
                    message: `Test alert to ${contact.name}`,
                    status: "sent"
                });
            }, 1500);
        }

        function updateModalContactsCount() {
            const enabledCount = emergencyContacts.filter(c => c.alertEnabled).length;
            modalContactsCount.textContent = `${enabledCount} contact${enabledCount !== 1 ? 's' : ''}`;
        }

        // ============================================
        // Location Management
        // ============================================
        function updateLocation() {
            // Show loading state
            refreshLocationBtn.classList.add('rotating');
            currentAddress.textContent = "Acquiring location...";
            gpsCoordinates.textContent = "Latitude: --, Longitude: --";
            locationStatus.textContent = "Getting GPS signal...";
            
            // In a real application, this would use the Geolocation API
            // For this demo, we'll simulate location data
            setTimeout(() => {
                const cities = [
                    { 
                        name: "New York, NY, USA", 
                        lat: 40.7128, 
                        lng: -74.0060,
                        address: "123 Main Street, Manhattan, New York, NY 10001"
                    },
                    { 
                        name: "Los Angeles, CA, USA", 
                        lat: 34.0522, 
                        lng: -118.2437,
                        address: "456 Sunset Boulevard, Los Angeles, CA 90028"
                    },
                    { 
                        name: "Chicago, IL, USA", 
                        lat: 41.8781, 
                        lng: -87.6298,
                        address: "789 Michigan Avenue, Chicago, IL 60611"
                    },
                    { 
                        name: "Houston, TX, USA", 
                        lat: 29.7604, 
                        lng: -95.3698,
                        address: "101 Texas Avenue, Houston, TX 77002"
                    },
                    { 
                        name: "Phoenix, AZ, USA", 
                        lat: 33.4484, 
                        lng: -112.0740,
                        address: "202 Desert Road, Phoenix, AZ 85004"
                    }
                ];
                
                const randomCity = cities[Math.floor(Math.random() * cities.length)];
                const accuracy = (Math.random() * 50 + 10).toFixed(1); // 10-60 meters
                const timestamp = new Date().toLocaleTimeString([], { 
                    hour: '2-digit', 
                    minute: '2-digit',
                    second: '2-digit'
                });
                
                // Update user location object
                userLocation = {
                    address: randomCity.address,
                    latitude: randomCity.lat,
                    longitude: randomCity.lng,
                    accuracy: accuracy,
                    lastUpdated: new Date(),
                    city: randomCity.name,
                    country: "USA"
                };
                
                // Update the display
                currentAddress.textContent = randomCity.address;
                gpsCoordinates.textContent = `Latitude: ${randomCity.lat.toFixed(6)}, Longitude: ${randomCity.lng.toFixed(6)}`;
                addressUpdate.textContent = timestamp;
                locationStatus.textContent = "Location acquired";
                locationAccuracy.textContent = `${accuracy} meters accuracy`;
                
                // Update modal location preview
                updateModalLocationPreview();
                
                // Remove loading state
                refreshLocationBtn.classList.remove('rotating');
                
                // Show notification
                showNotification("Location Updated", "Your location has been updated successfully.", "success");
                
                // Update backend status indicator
                updateBackendStatus();
                
            }, 1500); // Simulate GPS acquisition time
        }

        function updateModalLocationPreview() {
            if (userLocation.latitude) {
                modalLocationPreview.textContent = `${userLocation.city} (${userLocation.latitude.toFixed(4)}, ${userLocation.longitude.toFixed(4)})`;
            } else {
                modalLocationPreview.textContent = "Location not available";
            }
        }

        // ============================================
        // SOS Button Functionality
        // ============================================
        function startSOSHold() {
            if (isSOSActive) return;
            
            isHolding = true;
            holdTimer = setTimeout(() => {
                if (isHolding) {
                    showAlertModal();
                }
            }, 3000); // 3 second hold
            
            // Visual feedback for holding
            sosButton.style.transform = "scale(0.95)";
        }

        function cancelSOSHold() {
            if (isSOSActive) return;
            
            isHolding = false;
            clearTimeout(holdTimer);
            
            // Reset button scale
            sosButton.style.transform = "";
        }

        function activateSOS() {
            // If not already holding, show modal immediately
            if (!isHolding && !isSOSActive) {
                showAlertModal();
            }
        }

        function showAlertModal() {
            // Update modal content with current data
            const message = emergencyMessage.value.trim();
            modalMessagePreview.textContent = message || "No message provided";
            
            updateModalLocationPreview();
            updateModalContactsCount();
            
            modalServicesStatus.textContent = alertServices.checked ? "Will be alerted" : "Will NOT be alerted";
            
            // Reset progress bar
            progressBar.style.width = "0%";
            
            // Show modal
            alertModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
            
            // Add active class to SOS button
            sosButton.classList.add('active');
            isSOSActive = true;
        }

        function closeModal() {
            alertModal.style.display = 'none';
            document.body.style.overflow = 'auto';
            
            // Remove active class from SOS button
            sosButton.classList.remove('active');
            sosButton.style.transform = "";
            isSOSActive = false;
            isHolding = false;
        }

        // ============================================
        // Emergency Alert Functionality
        // ============================================
        function sendEmergencyAlert() {
            // Get emergency message
            const message = emergencyMessage.value.trim();
            
            // Get enabled contacts
            const enabledContacts = emergencyContacts.filter(c => c.alertEnabled);
            
            // Update button state
            confirmAlert.disabled = true;
            confirmAlert.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending Alert...';
            
            // Simulate sending process with progress bar
            let progress = 0;
            const progressInterval = setInterval(() => {
                progress += 5;
                progressBar.style.width = `${progress}%`;
                
                if (progress >= 100) {
                    clearInterval(progressInterval);
                    completeAlertSending(message, enabledContacts);
                }
            }, 50);
        }

        function completeAlertSending(message, enabledContacts) {
            // Prepare alert data for backend
            const alertData = {
                type: "EMERGENCY",
                message: message || "Emergency alert triggered",
                location: {
                    address: userLocation.address,
                    coordinates: {
                        lat: userLocation.latitude,
                        lng: userLocation.longitude
                    },
                    accuracy: userLocation.accuracy
                },
                contacts: enabledContacts.map(c => ({
                    id: c.id,
                    name: c.name,
                    phone: c.phone,
                    email: c.email
                })),
                alertServices: alertServices.checked,
                timestamp: new Date().toISOString(),
                status: "sent"
            };
            
            // Log to console (simulating backend API call)
            console.log("SENDING TO BACKEND - POST /api/emergency/alert");
            console.log("Route: routes/emergencySOS.route.js");
            console.log("Controller: controllers/emergencySOS.controller.js");
            console.log("Data:", JSON.stringify(alertData, null, 2));
            
            // Simulate backend processing delay
            setTimeout(() => {
                // Update contacts with last alerted time
                enabledContacts.forEach(contact => {
                    contact.lastAlerted = new Date().toISOString();
                });
                
                // Update UI
                confirmAlert.innerHTML = '<i class="fas fa-check"></i> Alert Sent!';
                confirmAlert.style.background = "linear-gradient(135deg, #2a9d8f 0%, #21867a 100%)";
                
                // Add to history
                addToHistory({
                    type: "Emergency",
                    message: message || "Emergency alert",
                    status: "sent",
                    location: userLocation.city
                });
                
                // Show success message
                setTimeout(() => {
                    closeModal();
                    
                    // Reset confirm button
                    confirmAlert.disabled = false;
                    confirmAlert.innerHTML = '<i class="fas fa-paper-plane"></i> Send Emergency Alert';
                    confirmAlert.style.background = "linear-gradient(135deg, var(--primary-red) 0%, var(--dark-red) 100%)";
                    
                    // Show success notification
                    showNotification(
                        "Emergency Alert Sent", 
                        `Alert sent to ${enabledContacts.length} contact${enabledContacts.length !== 1 ? 's' : ''}${alertServices.checked ? ' and emergency services' : ''}.`,
                        "success"
                    );
                    
                    // Clear message field
                    emergencyMessage.value = '';
                    updateCharCount();
                    
                    // Refresh contacts list to show updated last alerted times
                    loadContacts();
                    
                }, 1000);
                
            }, 1000);
        }

        // ============================================
        // Alert History Management
        // ============================================
        function loadAlertHistory() {
            alertHistory.innerHTML = '';
            
            alertHistoryData.forEach(item => {
                const historyElement = createHistoryElement(item);
                alertHistory.appendChild(historyElement);
            });
        }

        function createHistoryElement(item) {
            const div = document.createElement('div');
            div.className = 'history-item';
            
            div.innerHTML = `
                <div class="history-icon ${item.type.toLowerCase()}">
                    <i class="fas fa-${item.type === 'Emergency' ? 'exclamation-triangle' : 'bell'}"></i>
                </div>
                <div class="history-details">
                    <div class="history-type">${item.type} Alert</div>
                    <div class="history-date">${item.date} • ${item.location}</div>
                    <div>${item.message}</div>
                </div>
                <div class="history-status status-${item.status}">
                    ${item.status === 'sent' ? 'Sent' : 'Failed'}
                </div>
            `;
            
            return div;
        }

        function addToHistory(alert) {
            const newItem = {
                id: alertHistoryData.length + 1,
                type: alert.type,
                message: alert.message,
                date: new Date().toLocaleString('en-US', {
                    year: 'numeric',
                    month: '2-digit',
                    day: '2-digit',
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit'
                }),
                status: alert.status,
                location: alert.location || userLocation.city || "Unknown"
            };
            
            alertHistoryData.unshift(newItem); // Add to beginning
            if (alertHistoryData.length > 10) {
                alertHistoryData.pop(); // Keep only last 10 items
            }
            
            loadAlertHistory();
        }

        // ============================================
        // Voice Input Functionality
        // ============================================
        function startVoiceInput() {
            showNotification("Voice Input", "Voice input would be enabled in a production environment.", "info");
            
            // In a real application, this would use the Web Speech API
            // For this demo, we'll simulate voice input
            setTimeout(() => {
                const messages = [
                    "I need an ambulance immediately.",
                    "There's been a car accident on Main Street.",
                    "Medical emergency, having chest pains.",
                    "Fire in the building, need firefighters.",
                    "I feel unsafe, need police assistance."
                ];
                
                const randomMessage = messages[Math.floor(Math.random() * messages.length)];
                emergencyMessage.value = randomMessage;
                updateCharCount();
                
                showNotification("Voice Input", "Message added via voice input.", "success");
            }, 1000);
        }

        // ============================================
        // Notification System
        // ============================================
        function showNotification(title, message, type = "info") {
            const notification = document.createElement('div');
            notification.className = `notification ${type}`;
            
            let icon = "info-circle";
            if (type === "success") icon = "check-circle";
            if (type === "warning") icon = "exclamation-triangle";
            if (type === "error") icon = "times-circle";
            
            notification.innerHTML = `
                <div class="notification-icon">
                    <i class="fas fa-${icon}"></i>
                </div>
                <div class="notification-content">
                    <div class="notification-title">${title}</div>
                    <div class="notification-message">${message}</div>
                </div>
                <button class="notification-close">
                    <i class="fas fa-times"></i>
                </button>
            `;
            
            notificationContainer.appendChild(notification);
            
            // Add event listener to close button
            notification.querySelector('.notification-close').addEventListener('click', () => {
                notification.style.animation = 'slideInRight 0.5s ease-out reverse';
                setTimeout(() => {
                    notificationContainer.removeChild(notification);
                }, 300);
            });
            
            // Auto-remove after 5 seconds
            setTimeout(() => {
                if (notification.parentNode === notificationContainer) {
                    notification.style.animation = 'slideInRight 0.5s ease-out reverse';
                    setTimeout(() => {
                        if (notification.parentNode === notificationContainer) {
                            notificationContainer.removeChild(notification);
                        }
                    }, 300);
                }
            }, 5000);
        }

        // ============================================
        // System Status Updates
        // ============================================
        function updateBackendStatus() {
            // Simulate backend connection check
            const isConnected = Math.random() > 0.1; // 90% chance of being connected
            
            const backendDot = document.querySelector('.backend-status');
            if (isConnected) {
                backendDot.style.backgroundColor = "#4ade80";
                backendDot.style.animation = "pulse 2s infinite";
            } else {
                backendDot.style.backgroundColor = "#ef4444";
                backendDot.style.animation = "pulse 1s infinite";
                
                showNotification(
                    "Backend Connection", 
                    "Connection to emergency services backend is unstable. Alerts may be delayed.",
                    "warning"
                );
            }
        }

        // ============================================
        // Utility Functions
        // ============================================
        function updateCharCount() {
            const length = emergencyMessage.value.length;
            const maxLength = 500;
            
            charCount.textContent = `${length}/${maxLength} characters`;
            charCount.className = length > maxLength ? 'char-count warning' : 'char-count';
            
            if (length > maxLength) {
                charCount.innerHTML += ' <i class="fas fa-exclamation-triangle"></i>';
            }
        }

        function adjustColor(color, amount) {
            // Simple function to adjust color brightness
            const hex = color.replace('#', '');
            const num = parseInt(hex, 16);
            const r = (num >> 16) + amount;
            const g = ((num >> 8) & 0x00FF) + amount;
            const b = (num & 0x0000FF) + amount;
            
            return `#${(
                0x1000000 +
                (r < 255 ? (r < 1 ? 0 : r) : 255) * 0x10000 +
                (g < 255 ? (g < 1 ? 0 : g) : 255) * 0x100 +
                (b < 255 ? (b < 1 ? 0 : b) : 255)
            )
                .toString(16)
                .slice(1)}`;
        }

        function handleKeyboardShortcuts(e) {
            // Escape key closes modal
            if (e.key === 'Escape' && alertModal.style.display === 'flex') {
                closeModal();
            }
            
            // Ctrl+Shift+S activates SOS (but only if not already active)
            if (e.ctrlKey && e.shiftKey && e.key === 'S' && !isSOSActive) {
                e.preventDefault();
                showAlertModal();
            }
            
            // Ctrl+L refreshes location
            if (e.ctrlKey && e.key === 'L') {
                e.preventDefault();
                updateLocation();
            }
        }

        // Initialize the Application
        
        document.addEventListener('DOMContentLoaded', initPage);

        // Simulate periodic location updates
        setInterval(() => {
            // Only update if we're not in the middle of an alert
            if (!isSOSActive) {
                // Small chance to update location automatically
                if (Math.random() > 0.7) {
                    // Update just the timestamp to show it's active
                    const timestamp = new Date().toLocaleTimeString([], { 
                        hour: '2-digit', 
                        minute: '2-digit',
                        second: '2-digit'
                    });
                    addressUpdate.textContent = `${timestamp} (auto)`;
                }
            }
        }, 30000); 