 // Configuration
        const config = {
            totalSeats: 36,
            accessibleSeats: [1, 2, 17, 18],
            maxStanding: 10,
            overcrowdingThreshold: 0.85,
            updateInterval: 5000
        };
        
        // State
        const state = {
            occupiedSeats: new Set(),
            reservedSeats: new Set([5, 6, 23, 24]),
            selectedSeat: null,
            standingPassengers: 0,
            passengerQueue: [],
            isOvercrowded: false,
            currentView: 'front',
            isAutoRotating: false,
            rotationInterval: null,
            rotationX: 15,
            rotationY: -10
        };
        
        // Initialize
        function init() {
            create3DSeats();
            populateInitialData();
            setupViewControls();
            setupEventListeners();
            startUpdates();
            updateTime();
            updateBusRotation();
        }
        
        // Create 3D seats
        function create3DSeats() {
            const container = document.getElementById('seats3DGrid');
            container.innerHTML = '';
            
            for (let i = 1; i <= config.totalSeats; i++) {
                const seat = document.createElement('div');
                seat.className = 'seat-3d-item available';
                seat.dataset.number = i;
                
                // Set special seat types
                if (config.accessibleSeats.includes(i)) {
                    seat.classList.add('accessible');
                }
                
                if (state.reservedSeats.has(i)) {
                    seat.classList.remove('available');
                    seat.classList.add('reserved');
                }
                
                if (state.occupiedSeats.has(i)) {
                    seat.classList.remove('available');
                    seat.classList.add('occupied');
                }
                
                const seatNumber = document.createElement('div');
                seatNumber.className = 'seat-number-3d';
                seatNumber.textContent = i;
                seat.appendChild(seatNumber);
                
                seat.addEventListener('click', () => selectSeat3D(i));
                container.appendChild(seat);
            }
        }
        
        // Populate initial data
        function populateInitialData() {
            // Occupy some random seats
            for (let i = 0; i < 12; i++) {
                let seatNum;
                do {
                    seatNum = Math.floor(Math.random() * config.totalSeats) + 1;
                } while (state.occupiedSeats.has(seatNum) || state.reservedSeats.has(seatNum));
                state.occupiedSeats.add(seatNum);
            }
            
            updateAllDisplays();
        }
        
        // Enhanced View Controls Setup
        function setupViewControls() {
            const busContainer = document.getElementById('bus3DContainer');
            
            // Main view buttons
            document.getElementById('viewFront').addEventListener('click', () => {
                setActiveView('viewFront');
                state.rotationX = 15;
                state.rotationY = -10;
                updateBusRotation();
            });
            
            document.getElementById('viewTop').addEventListener('click', () => {
                setActiveView('viewTop');
                state.rotationX = 60;
                state.rotationY = 0;
                updateBusRotation();
            });
            
            document.getElementById('viewSide').addEventListener('click', () => {
                setActiveView('viewSide');
                state.rotationX = 15;
                state.rotationY = -70;
                updateBusRotation();
            });
            
            document.getElementById('viewRear').addEventListener('click', () => {
                setActiveView('viewRear');
                state.rotationX = 15;
                state.rotationY = 170;
                updateBusRotation();
            });
            
            document.getElementById('viewDiagonal').addEventListener('click', () => {
                setActiveView('viewDiagonal');
                state.rotationX = 30;
                state.rotationY = 45;
                updateBusRotation();
            });
            
            // Preset buttons
            document.getElementById('presetDriver').addEventListener('click', () => {
                setActivePreset('presetDriver');
                state.rotationX = 10;
                state.rotationY = -5;
                updateBusRotation();
            });
            
            document.getElementById('presetPassenger').addEventListener('click', () => {
                setActivePreset('presetPassenger');
                state.rotationX = 20;
                state.rotationY = 30;
                updateBusRotation();
            });
            
            document.getElementById('presetIsometric').addEventListener('click', () => {
                setActivePreset('presetIsometric');
                state.rotationX = 35;
                state.rotationY = 45;
                updateBusRotation();
            });
            
            // Rotation sliders
            const rotateXSlider = document.getElementById('rotateXSlider');
            const rotateYSlider = document.getElementById('rotateYSlider');
            
            rotateXSlider.addEventListener('input', (e) => {
                state.rotationX = parseInt(e.target.value);
                document.getElementById('rotateXValue').textContent = `${state.rotationX}°`;
                updateBusRotation();
            });
            
            rotateYSlider.addEventListener('input', (e) => {
                state.rotationY = parseInt(e.target.value);
                document.getElementById('rotateYValue').textContent = `${state.rotationY}°`;
                updateBusRotation();
            });
            
            // Auto rotate button
            document.getElementById('autoRotateBtn').addEventListener('click', toggleAutoRotate);
            
            // Reset view button
            document.getElementById('resetViewBtn').addEventListener('click', resetView);
        }
        
        // Set active view button
        function setActiveView(activeId) {
            const buttons = document.querySelectorAll('.view-btn');
            buttons.forEach(btn => btn.classList.remove('active'));
            document.getElementById(activeId).classList.add('active');
            
            // Clear preset selection
            const presets = document.querySelectorAll('.preset-btn');
            presets.forEach(preset => preset.classList.remove('active'));
        }
        
        // Set active preset
        function setActivePreset(activeId) {
            const presets = document.querySelectorAll('.preset-btn');
            presets.forEach(preset => preset.classList.remove('active'));
            document.getElementById(activeId).classList.add('active');
            
            // Clear main view selection
            const buttons = document.querySelectorAll('.view-btn');
            buttons.forEach(btn => btn.classList.remove('active'));
        }
        
        // Update bus rotation
        function updateBusRotation() {
            const busContainer = document.getElementById('bus3DContainer');
            busContainer.style.transform = `rotateX(${state.rotationX}deg) rotateY(${state.rotationY}deg)`;
            
            // Update sliders
            document.getElementById('rotateXSlider').value = state.rotationX;
            document.getElementById('rotateYSlider').value = state.rotationY;
            document.getElementById('rotateXValue').textContent = `${state.rotationX}°`;
            document.getElementById('rotateYValue').textContent = `${state.rotationY}°`;
        }
        
        // Toggle auto rotation
        function toggleAutoRotate() {
            state.isAutoRotating = !state.isAutoRotating;
            const button = document.getElementById('autoRotateBtn');
            
            if (state.isAutoRotating) {
                button.innerHTML = '<i class="fas fa-pause"></i> Stop Rotation';
                button.style.background = 'rgba(230, 57, 70, 0.2)';
                button.style.borderColor = 'rgba(230, 57, 70, 0.5)';
                startAutoRotation();
            } else {
                button.innerHTML = '<i class="fas fa-play"></i> Auto Rotate';
                button.style.background = '';
                button.style.borderColor = '';
                stopAutoRotation();
            }
        }
        
        // Start auto rotation
        function startAutoRotation() {
            if (state.rotationInterval) clearInterval(state.rotationInterval);
            
            state.rotationInterval = setInterval(() => {
                state.rotationY = (state.rotationY + 1) % 360;
                updateBusRotation();
            }, 50);
        }
        
        // Stop auto rotation
        function stopAutoRotation() {
            if (state.rotationInterval) {
                clearInterval(state.rotationInterval);
                state.rotationInterval = null;
            }
        }
        
        // Reset to default view
        function resetView() {
            state.rotationX = 15;
            state.rotationY = -10;
            updateBusRotation();
            setActiveView('viewFront');
            
            // Stop auto rotation if active
            if (state.isAutoRotating) {
                toggleAutoRotate();
            }
            
            showNotification('View reset to default', 'info');
        }
        
        // Select seat in 3D view
        function selectSeat3D(seatNumber) {
            const seat = document.querySelector(`.seat-3d-item[data-number="${seatNumber}"]`);
            
            // Don't select occupied or reserved seats
            if (seat.classList.contains('occupied') || seat.classList.contains('reserved')) {
                return;
            }
            
            // Deselect previous seat
            if (state.selectedSeat) {
                const prevSeat = document.querySelector(`.seat-3d-item[data-number="${state.selectedSeat}"]`);
                prevSeat.classList.remove('selected');
                if (!prevSeat.classList.contains('occupied') && !prevSeat.classList.contains('reserved')) {
                    prevSeat.classList.add('available');
                }
            }
            
            // Select new seat
            seat.classList.remove('available');
            seat.classList.add('selected');
            state.selectedSeat = seatNumber;
            
            // Show selected seat info
            const infoPanel = document.getElementById('selectedSeatInfo');
            const seatNumberDisplay = document.getElementById('selectedSeatNumber');
            
            infoPanel.style.display = 'block';
            seatNumberDisplay.textContent = seatNumber;
            
            // Animate the seat
            seat.style.transform = 'translateZ(30px) scale(1.1)';
            setTimeout(() => {
                if (seat.classList.contains('selected')) {
                    seat.style.transform = 'translateZ(25px)';
                }
            }, 300);
            
            updateButtonStates();
        }
        
        // Board passenger
        function boardPassenger() {
            if (!state.selectedSeat) {
                showNotification('Please select a seat first', 'warning');
                return;
            }
            
            if (state.isOvercrowded) {
                showNotification('Cannot board: Bus is at capacity', 'error');
                return;
            }
            
            const seat = document.querySelector(`.seat-3d-item[data-number="${state.selectedSeat}"]`);
            
            // Mark seat as occupied
            seat.classList.remove('selected');
            seat.classList.add('occupied');
            state.occupiedSeats.add(state.selectedSeat);
            
            // Show success
            showNotification(`Passenger boarded in seat ${state.selectedSeat}`, 'success');
            
            // Animate boarding
            seat.style.transform = 'translateZ(40px) scale(1.2)';
            setTimeout(() => {
                seat.style.transform = 'translateZ(0)';
            }, 500);
            
            // Clear selection
            state.selectedSeat = null;
            document.getElementById('selectedSeatInfo').style.display = 'none';
            
            updateAllDisplays();
            checkOvercrowding();
        }
        
        // Alight passenger
        function alightPassenger() {
            if (state.occupiedSeats.size === 0) {
                showNotification('No passengers to alight', 'warning');
                return;
            }
            
            // Find an occupied seat
            const occupiedArray = Array.from(state.occupiedSeats);
            const seatToAlight = occupiedArray[Math.floor(Math.random() * occupiedArray.length)];
            
            // Alight passenger
            state.occupiedSeats.delete(seatToAlight);
            const seat = document.querySelector(`.seat-3d-item[data-number="${seatToAlight}"]`);
            seat.classList.remove('occupied');
            
            // Mark as available if not reserved
            if (!state.reservedSeats.has(seatToAlight)) {
                seat.classList.add('available');
            }
            
            // Animate alighting
            seat.style.transform = 'translateZ(-15px)';
            setTimeout(() => {
                seat.style.transform = 'translateZ(0)';
            }, 300);
            
            showNotification(`Passenger alighted from seat ${seatToAlight}`, 'success');
            
            updateAllDisplays();
            checkOvercrowding();
        }
        
        // Update all displays
        function updateAllDisplays() {
            // Update occupancy
            const occupiedCount = state.occupiedSeats.size;
            const occupancyPercent = Math.round((occupiedCount / config.totalSeats) * 100);
            
            document.getElementById('occupancyPercent').textContent = `${occupancyPercent}%`;
            document.getElementById('occupiedSeats').textContent = occupiedCount;
            document.getElementById('meterFill').style.width = `${occupancyPercent}%`;
            document.getElementById('totalPassengers').textContent = occupiedCount + state.standingPassengers;
            
            // Update status
            const statusElement = document.getElementById('occupancyStatus');
            if (occupancyPercent < 30) {
                statusElement.textContent = 'Comfortable';
                statusElement.style.color = '#4cc9f0';
                document.getElementById('meterFill').style.background = 'linear-gradient(90deg, #4cc9f0, var(--primary))';
            } else if (occupancyPercent < 60) {
                statusElement.textContent = 'Moderate';
                statusElement.style.color = '#f8961e';
                document.getElementById('meterFill').style.background = 'linear-gradient(90deg, #f8961e, #ff9e00)';
            } else if (occupancyPercent < 85) {
                statusElement.textContent = 'Busy';
                statusElement.style.color = '#f8961e';
                document.getElementById('meterFill').style.background = 'linear-gradient(90deg, #f8961e, #ff9e00)';
            } else {
                statusElement.textContent = 'Full';
                statusElement.style.color = '#e63946';
                document.getElementById('meterFill').style.background = 'linear-gradient(90deg, #e63946, #ff6b6b)';
            }
            
            // Update stats
            const availableCount = config.totalSeats - occupiedCount - state.reservedSeats.size;
            document.getElementById('availableCount').textContent = availableCount;
            document.getElementById('statAvailable').textContent = availableCount;
            document.getElementById('statOccupied').textContent = occupiedCount;
            document.getElementById('statReserved').textContent = state.reservedSeats.size;
            document.getElementById('standingCount').textContent = state.standingPassengers;
            document.getElementById('queueCount').textContent = state.passengerQueue.length;
            
            // Update last update time
            const now = new Date();
            const timeString = now.toLocaleTimeString('en-US', { 
                hour: '2-digit', 
                minute: '2-digit'
            });
            
            document.getElementById('lastUpdate').textContent = timeString;
        }
        
        // Check for overcrowding
        function checkOvercrowding() {
            const occupiedCount = state.occupiedSeats.size;
            const totalCapacity = config.totalSeats + config.maxStanding;
            const currentLoad = occupiedCount + state.standingPassengers;
            const loadPercentage = currentLoad / totalCapacity;
            
            if (loadPercentage >= config.overcrowdingThreshold) {
                state.isOvercrowded = true;
                showNotification('Bus capacity reached! Boarding suspended.', 'error');
                document.getElementById('boardBtn').disabled = true;
            } else {
                state.isOvercrowded = false;
                document.getElementById('boardBtn').disabled = false;
            }
        }
        
        // Update button states
        function updateButtonStates() {
            const boardBtn = document.getElementById('boardBtn');
            
            if (state.selectedSeat && !state.isOvercrowded) {
                boardBtn.disabled = false;
            } else {
                boardBtn.disabled = true;
            }
        }
        
        // Show notification
        function showNotification(message, type) {
            // Create notification
            const notification = document.createElement('div');
            notification.style.position = 'fixed';
            notification.style.bottom = '30px';
            notification.style.left = '50%';
            notification.style.transform = 'translateX(-50%)';
            notification.style.background = type === 'success' ? 'rgba(16, 185, 129, 0.9)' : 
                                           type === 'warning' ? 'rgba(245, 158, 11, 0.9)' : 
                                           type === 'error' ? 'rgba(239, 68, 68, 0.9)' : 'rgba(59, 130, 246, 0.9)';
            notification.style.color = 'white';
            notification.style.padding = '14px 24px';
            notification.style.borderRadius = '12px';
            notification.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
            notification.style.zIndex = '1000';
            notification.style.display = 'flex';
            notification.style.alignItems = 'center';
            notification.style.gap = '12px';
            notification.style.animation = 'fadeIn 0.3s ease';
            notification.style.backdropFilter = 'blur(10px)';
            notification.style.border = '1px solid rgba(255, 255, 255, 0.1)';
            notification.style.maxWidth = '400px';
            notification.style.textAlign = 'center';
            
            // Add icon
            let icon = 'info-circle';
            if (type === 'success') icon = 'check-circle';
            if (type === 'warning') icon = 'exclamation-triangle';
            if (type === 'error') icon = 'times-circle';
            
            notification.innerHTML = `
                <i class="fas fa-${icon}" style="font-size: 1.2rem;"></i>
                <div>${message}</div>
            `;
            
            document.body.appendChild(notification);
            
            // Remove after 3 seconds
            setTimeout(() => {
                notification.style.animation = 'fadeIn 0.3s ease reverse';
                setTimeout(() => {
                    if (notification.parentNode) {
                        document.body.removeChild(notification);
                    }
                }, 300);
            }, 3000);
        }
        
        // Update time
        function updateTime() {
            const now = new Date();
            const timeString = now.toLocaleTimeString('en-US', { 
                hour: '2-digit', 
                minute: '2-digit' 
            });
            
            // You can update any time display elements here
        }
        
        // Setup event listeners
        function setupEventListeners() {
            document.getElementById('boardBtn').addEventListener('click', boardPassenger);
            document.getElementById('alightBtn').addEventListener('click', alightPassenger);
            document.getElementById('reserveBtn').addEventListener('click', toggleReservation);
            document.getElementById('emergencyBtn').addEventListener('click', emergencyHandler);
        }
        
        // Toggle reservation
        function toggleReservation() {
            if (!state.selectedSeat) {
                showNotification('Please select a seat first', 'warning');
                return;
            }
            
            const seat = document.querySelector(`.seat-3d-item[data-number="${state.selectedSeat}"]`);
            
            if (state.reservedSeats.has(state.selectedSeat)) {
                // Remove reservation
                state.reservedSeats.delete(state.selectedSeat);
                seat.classList.remove('reserved');
                seat.classList.add('available');
                showNotification(`Seat ${state.selectedSeat} reservation removed`, 'info');
            } else {
                // Add reservation
                state.reservedSeats.add(state.selectedSeat);
                seat.classList.remove('selected', 'available');
                seat.classList.add('reserved');
                showNotification(`Seat ${state.selectedSeat} reserved`, 'success');
                
                // Clear selection
                state.selectedSeat = null;
                document.getElementById('selectedSeatInfo').style.display = 'none';
            }
            
            updateAllDisplays();
        }
        
        // Emergency handler
        function emergencyHandler() {
            showNotification('Emergency protocol activated!', 'error');
            
            // Flash the bus
            const busContainer = document.getElementById('bus3DContainer');
            busContainer.style.boxShadow = '0 0 60px rgba(230, 57, 70, 0.8)';
            setTimeout(() => {
                busContainer.style.boxShadow = 'none';
            }, 1000);
        }
        
        // Start updates
        function startUpdates() {
            // Simulate occasional updates
            setInterval(() => {
                // Occasionally change standing passenger count
                if (Math.random() > 0.5) {
                    const change = Math.random() > 0.5 ? 1 : -1;
                    const newCount = state.standingPassengers + change;
                    
                    if (newCount >= 0 && newCount <= config.maxStanding) {
                        state.standingPassengers = newCount;
                    }
                }
                
                updateAllDisplays();
            }, config.updateInterval);
        }
        
        // Initialize on load
        window.addEventListener('load', init);