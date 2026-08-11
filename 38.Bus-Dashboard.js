  // COMPLETE STATE MANAGEMENT
        const state = {
            // 3D Transformations
            rotationX: 0,
            rotationY: 0,
            rotationZ: 0,
            zoom: 1,
            busScale: 0.8,
            seatScale: 1,
            
            // Interaction State
            isDragging: false,
            lastX: 0,
            lastY: 0,
            rotationSpeed: 0.5,
            autoRotate: false,
            momentum: { x: 0, y: 0 },
            
            // Data State
            selectedSeat: null,
            seats: [],
            totalSeats: 40,
            occupiedSeats: 24,
            
            // AI State
            currentView: 'standard',
            aiMessages: [],
            
            // Statistics
            stats: {
                speed: 42,
                temperature: 22,
                humidity: 45,
                airQuality: 98,
                noise: 65,
                light: 85,
                cameras: 12,
                gps: 8,
                battery: 89,
                connectivity: 98
            }
        };

        // INITIALIZE EVERYTHING
        document.addEventListener('DOMContentLoaded', function() {
            // Create particle system
            createParticles();
            
            // Generate 3D seats
            generate3DSeats();
            
            // Setup all event listeners
            setupEventListeners();
            
            // Initialize controls
            initializeControls();
            
            // Initialize AI assistant
            initializeAI();
            
            // Initialize navigation buttons
            initializeNavButtons();
            
            // Start animation loop
            requestAnimationFrame(animate);
            
            // Start real-time updates
            startRealTimeUpdates();
            
            // Set initial view
            applyViewPreset('standard');
        });

        // PARTICLE SYSTEM
        function createParticles() {
            const particlesContainer = document.getElementById('particles');
            const particleCount = 30;
            
            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                
                particle.style.left = `${Math.random() * 100}%`;
                particle.style.top = `${Math.random() * 100}%`;
                
                const duration = 10 + Math.random() * 20;
                const delay = Math.random() * 5;
                particle.style.animationDuration = `${duration}s`;
                particle.style.animationDelay = `${delay}s`;
                
                const size = 1 + Math.random() * 2;
                particle.style.width = `${size}px`;
                particle.style.height = `${size}px`;
                
                particle.style.opacity = 0.3 + Math.random() * 0.7;
                
                particlesContainer.appendChild(particle);
            }
        }

        // GENERATE 3D SEATS WITH CONSTANT SIZE
        function generate3DSeats() {
            const seatGrid = document.getElementById('seatGrid3D');
            seatGrid.innerHTML = '';
            
            const rows = 10;
            const seatsPerRow = 4;
            const rowSpacing = 30;
            const seatSpacing = 70;
            
            for (let row = 0; row < rows; row++) {
                const seatRow = document.createElement('div');
                seatRow.className = 'seat-row-3d';
                seatRow.style.transform = `translateZ(${(row - rows/2) * rowSpacing}px)`;
                
                for (let seat = 0; seat < seatsPerRow; seat++) {
                    const seatNumber = row * seatsPerRow + seat + 1;
                    const seatElement = createSeat(seatNumber, row, seat);
                    seatRow.appendChild(seatElement);
                    state.seats.push(seatElement);
                    
                    // Position seats (2 left, 2 right)
                    const xPos = (seat < 2) ? 
                        -seatSpacing + (seat * 25) : 
                        seatSpacing + ((seat - 2) * 25);
                    
                    seatElement.style.transform = `translateX(${xPos}px)`;
                }
                
                seatGrid.appendChild(seatRow);
            }
        }

        // CREATE INDIVIDUAL SEAT
        function createSeat(seatNumber, row, position) {
            const seat = document.createElement('div');
            seat.className = 'seat-3d';
            seat.dataset.seatNumber = seatNumber;
            seat.dataset.row = row + 1;
            seat.dataset.position = position + 1;
            seat.dataset.side = position < 2 ? 'left' : 'right';
            seat.dataset.type = (position === 0 || position === 3) ? 'window' : 'aisle';
            
            // Determine initial status
            const isOccupied = seatNumber <= state.occupiedSeats;
            const isReserved = seatNumber > state.occupiedSeats && seatNumber <= state.occupiedSeats + 4;
            const isPriority = [1, 2, 5, 6, 9, 10].includes(seatNumber);
            
            if (isOccupied) {
                seat.classList.add('occupied');
            } else if (isReserved) {
                seat.classList.add('reserved');
            } else if (isPriority) {
                seat.classList.add('priority');
            } else {
                seat.classList.add('available');
            }
            
            // Create cube
            const cube = document.createElement('div');
            cube.className = 'seat-cube';
            
            // Create all 6 faces
            const faces = ['front', 'back', 'right', 'left', 'top', 'bottom'];
            faces.forEach(face => {
                const faceDiv = document.createElement('div');
                faceDiv.className = `seat-face seat-${face}`;
                if (face === 'front') {
                    faceDiv.textContent = seatNumber;
                }
                cube.appendChild(faceDiv);
            });
            
            seat.appendChild(cube);
            
            // Add interactive events
            seat.addEventListener('click', function(e) {
                e.stopPropagation();
                selectSeat(seat);
            });
            
            return seat;
        }

        // SELECT SEAT
        function selectSeat(seatElement) {
            // Deselect previous
            if (state.selectedSeat) {
                state.selectedSeat.classList.remove('selected');
            }
            
            // Select new
            seatElement.classList.add('selected');
            state.selectedSeat = seatElement;
            
            // Update seat info
            updateSeatInfo(seatElement);
            
            // Add AI message
            addAIMessage(`You selected seat ${seatElement.dataset.seatNumber}. It is currently ${seatElement.classList.contains('available') ? 'available' : 'occupied'}.`, 'ai');
        }

        // UPDATE SEAT INFO
        function updateSeatInfo(seatElement) {
            const seatNumber = seatElement.dataset.seatNumber;
            const row = seatElement.dataset.row;
            const position = seatElement.dataset.position;
            const side = seatElement.dataset.side;
            const type = seatElement.dataset.type;
            const isAvailable = seatElement.classList.contains('available');
            const isOccupied = seatElement.classList.contains('occupied');
            const isReserved = seatElement.classList.contains('reserved');
            const isPriority = seatElement.classList.contains('priority');
            
            // Update display
            document.getElementById('seatNumber').textContent = seatNumber;
            
            const statusDisplay = document.getElementById('seatStatus');
            statusDisplay.className = 'seat-status ';
            
            if (isAvailable) {
                statusDisplay.textContent = 'Available';
                statusDisplay.classList.add('status-available');
            } else if (isOccupied) {
                statusDisplay.textContent = 'Occupied';
                statusDisplay.classList.add('status-occupied');
            } else if (isReserved) {
                statusDisplay.textContent = 'Reserved';
                statusDisplay.classList.add('status-reserved');
            } else if (isPriority) {
                statusDisplay.textContent = 'Priority';
                statusDisplay.classList.add('status-priority');
            }
            
            // Update details
            document.getElementById('detailRow').textContent = row;
            document.getElementById('detailPosition').textContent = `${side.charAt(0).toUpperCase() + side.slice(1)} ${position}`;
            document.getElementById('detailType').textContent = type === 'window' ? 'Window Seat' : 'Aisle Seat';
            document.getElementById('detailStatus').textContent = 
                isAvailable ? 'Available' : 
                isOccupied ? 'Occupied' : 
                isReserved ? 'Reserved' : 'Priority Seat';
        }

        // INITIALIZE NAVIGATION BUTTONS
        function initializeNavButtons() {
            // Mobile menu toggle
            const mobileMenuBtn = document.getElementById('mobileMenuBtn');
            const navMenu = document.getElementById('navMenu');
            
            mobileMenuBtn.addEventListener('click', function() {
                navMenu.classList.toggle('active');
                this.querySelector('i').classList.toggle('fa-bars');
                this.querySelector('i').classList.toggle('fa-times');
            });
            
            // Ticket Scan
            document.getElementById('ticketScanBtn').addEventListener('click', function() {
                showModal('Ticket Scan', 'Activating ticket scanner. Please point camera at QR code.');
                addAIMessage('Ticket scanner activated. Ready to scan boarding passes.', 'ai');
            });
            
            // Gate Control
            document.getElementById('gateControlBtn').addEventListener('click', function() {
                showModal('Gate Control', 'Gate control panel opened. You can now control boarding gates.');
                addAIMessage('Gate control system online. All gates are currently operational.', 'ai');
            });
            
            // Emergency Reporting
            document.getElementById('emergencyReportBtn').addEventListener('click', function() {
                showModal('Emergency Reporting', 'Emergency reporting system activated. Please state the nature of the emergency.', 'warning');
                addAIMessage('Emergency reporting system activated. Authorities have been notified.', 'ai');
            });
            
            // Emergency Door Release
            document.getElementById('emergencyDoorBtn').addEventListener('click', function() {
                showModal('Emergency Door Release', 'WARNING: This will release all emergency doors. Confirm emergency situation.', 'danger');
                addAIMessage('Emergency door release system accessed. Please confirm emergency status.', 'ai');
            });
            
            // Occupancy Indicator
            document.getElementById('occupancyBtn').addEventListener('click', function() {
                const occupied = document.querySelectorAll('.seat-3d.occupied').length;
                const available = state.totalSeats - occupied;
                const percentage = Math.round((occupied / state.totalSeats) * 100);
                
                showModal('Occupancy Indicator', `Current occupancy: ${percentage}% (${occupied} occupied, ${available} available)`);
                addAIMessage(`Current occupancy is ${percentage}% with ${available} seats available.`, 'ai');
            });
            
            // Trip History
            document.getElementById('tripHistoryBtn').addEventListener('click', function() {
                showModal('Trip History', 'Loading trip history data...');
                addAIMessage('Trip history accessed. Displaying last 10 trips with passenger statistics.', 'ai');
            });
            
            // Driver Profile
            document.getElementById('driverProfileBtn').addEventListener('click', function() {
                showModal('Driver Profile', 'Driver: John Smith<br>License: BUS-2023-8492<br>Hours Driven: 245<br>Safety Rating: 98.7%');
                addAIMessage('Driver profile accessed. John Smith is currently on duty with excellent safety ratings.', 'ai');
            });
        }

        // SHOW MODAL FOR NAV BUTTONS
        function showModal(title, content, type = 'info') {
            // Remove existing modal if any
            const existingModal = document.querySelector('.nav-modal');
            if (existingModal) existingModal.remove();
            
            // Create modal
            const modal = document.createElement('div');
            modal.className = 'nav-modal';
            modal.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: rgba(15, 20, 40, 0.98);
                backdrop-filter: blur(20px);
                border: 2px solid ${type === 'danger' ? 'var(--danger)' : type === 'warning' ? 'var(--warning)' : 'var(--primary)'};
                border-radius: 15px;
                padding: 30px;
                z-index: 2000;
                min-width: 300px;
                max-width: 500px;
                color: white;
                font-family: 'Exo 2', sans-serif;
                box-shadow: 0 20px 50px rgba(0, 0, 0, 0.7);
                animation: fadeInUp 0.3s ease;
            `;
            
            modal.innerHTML = `
                <h3 style="margin-bottom: 20px; color: ${type === 'danger' ? 'var(--danger)' : type === 'warning' ? 'var(--warning)' : 'var(--primary)'}; font-family: 'Orbitron', sans-serif;">
                    <i class="fas fa-${type === 'danger' ? 'exclamation-circle' : type === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
                    ${title}
                </h3>
                <div style="margin-bottom: 25px; line-height: 1.6;">${content}</div>
                <div style="text-align: right;">
                    <button id="closeModal" style="
                        background: ${type === 'danger' ? 'var(--danger)' : type === 'warning' ? 'var(--warning)' : 'var(--primary)'};
                        border: none;
                        color: white;
                        padding: 10px 25px;
                        border-radius: 8px;
                        cursor: pointer;
                        font-family: 'Exo 2', sans-serif;
                        font-weight: 600;
                        transition: transform 0.3s ease;
                    ">
                        OK
                    </button>
                </div>
            `;
            
            document.body.appendChild(modal);
            
            // Add overlay
            const overlay = document.createElement('div');
            overlay.className = 'modal-overlay';
            overlay.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.7);
                z-index: 1999;
                backdrop-filter: blur(5px);
            `;
            
            document.body.appendChild(overlay);
            
            // Close modal functionality
            document.getElementById('closeModal').addEventListener('click', function() {
                modal.remove();
                overlay.remove();
            });
            
            overlay.addEventListener('click', function() {
                modal.remove();
                overlay.remove();
            });
        }

        // SETUP EVENT LISTENERS
        function setupEventListeners() {
            const scene = document.getElementById('scene');
            
            // Mouse drag for rotation
            scene.addEventListener('mousedown', startDrag);
            scene.addEventListener('mousemove', drag);
            scene.addEventListener('mouseup', stopDrag);
            scene.addEventListener('mouseleave', stopDrag);
            
            // Touch events
            scene.addEventListener('touchstart', startDragTouch);
            scene.addEventListener('touchmove', dragTouch);
            scene.addEventListener('touchend', stopDrag);
            
            // Mouse wheel for zoom
            scene.addEventListener('wheel', handleZoom);
            
            // Close seat info
            document.getElementById('closeInfo').addEventListener('click', function() {
                if (state.selectedSeat) {
                    state.selectedSeat.classList.remove('selected');
                    state.selectedSeat = null;
                }
                updateSeatInfo({dataset: {}});
            });
        }

        // DRAG HANDLERS
        function startDrag(e) {
            state.isDragging = true;
            state.lastX = e.clientX;
            state.lastY = e.clientY;
        }

        function drag(e) {
            if (!state.isDragging) return;
            
            const deltaX = e.clientX - state.lastX;
            const deltaY = e.clientY - state.lastY;
            
            // Update momentum for smooth stopping
            state.momentum.x = deltaX * 0.1;
            state.momentum.y = deltaY * 0.1;
            
            state.rotationY += deltaX * state.rotationSpeed;
            state.rotationX -= deltaY * state.rotationSpeed;
            
            state.lastX = e.clientX;
            state.lastY = e.clientY;
            
            update3DTransform();
            updateRotationSliders();
        }

        function stopDrag() {
            state.isDragging = false;
            
            // Apply momentum
            if (Math.abs(state.momentum.x) > 0.1 || Math.abs(state.momentum.y) > 0.1) {
                applyMomentum();
            }
        }

        // TOUCH HANDLERS
        function startDragTouch(e) {
            if (e.touches.length === 1) {
                state.isDragging = true;
                state.lastX = e.touches[0].clientX;
                state.lastY = e.touches[0].clientY;
            }
        }

        function dragTouch(e) {
            if (!state.isDragging || e.touches.length !== 1) return;
            
            const deltaX = e.touches[0].clientX - state.lastX;
            const deltaY = e.touches[0].clientY - state.lastY;
            
            state.rotationY += deltaX * state.rotationSpeed;
            state.rotationX -= deltaY * state.rotationSpeed;
            
            state.lastX = e.touches[0].clientX;
            state.lastY = e.touches[0].clientY;
            
            update3DTransform();
            updateRotationSliders();
        }

        // ZOOM HANDLER
        function handleZoom(e) {
            e.preventDefault();
            const zoomFactor = e.deltaY > 0 ? 0.9 : 1.1;
            state.zoom = Math.max(0.2, Math.min(5, state.zoom * zoomFactor));
            update3DTransform();
            updateZoomSlider();
            updateZoomIndicator();
        }

        // APPLY MOMENTUM
        function applyMomentum() {
            const decay = 0.95;
            
            function animateMomentum() {
                state.rotationY += state.momentum.x;
                state.rotationX -= state.momentum.y;
                
                state.momentum.x *= decay;
                state.momentum.y *= decay;
                
                update3DTransform();
                updateRotationSliders();
                
                if (Math.abs(state.momentum.x) > 0.1 || Math.abs(state.momentum.y) > 0.1) {
                    requestAnimationFrame(animateMomentum);
                }
            }
            
            animateMomentum();
        }

        // UPDATE 3D TRANSFORM
        function update3DTransform() {
            const container = document.getElementById('bus3DContainer');
            
            container.style.transform = `
                rotateX(${state.rotationX}deg)
                rotateY(${state.rotationY}deg)
                rotateZ(${state.rotationZ}deg)
                scale(${state.zoom})
            `;
            
            document.querySelector('.bus-structure').style.transform = `scale(${state.busScale})`;
            
            state.seats.forEach(seat => {
                const cube = seat.querySelector('.seat-cube');
                cube.style.transform = `scale(${state.seatScale})`;
            });
            
            updateRotationIndicator();
        }

        // INITIALIZE CONTROLS
        function initializeControls() {
            // Rotation sliders
            document.getElementById('xRotation').addEventListener('input', function() {
                state.rotationX = parseInt(this.value);
                document.getElementById('xRotationValue').textContent = `${this.value}°`;
                update3DTransform();
            });
            
            document.getElementById('yRotation').addEventListener('input', function() {
                state.rotationY = parseInt(this.value);
                document.getElementById('yRotationValue').textContent = `${this.value}°`;
                update3DTransform();
            });
            
            document.getElementById('zRotation').addEventListener('input', function() {
                state.rotationZ = parseInt(this.value);
                document.getElementById('zRotationValue').textContent = `${this.value}°`;
                update3DTransform();
            });
            
            // Zoom slider
            document.getElementById('zoomSlider').addEventListener('input', function() {
                state.zoom = parseInt(this.value) / 100;
                document.getElementById('zoomValue').textContent = `${this.value}%`;
                update3DTransform();
                updateZoomIndicator();
            });
            
            // Scale sliders
            document.getElementById('busScale').addEventListener('input', function() {
                state.busScale = parseInt(this.value) / 100;
                document.getElementById('busScaleValue').textContent = `${this.value}%`;
                update3DTransform();
            });
            
            document.getElementById('seatScale').addEventListener('input', function() {
                state.seatScale = parseInt(this.value) / 100;
                document.getElementById('seatScaleValue').textContent = `${this.value}%`;
                update3DTransform();
            });
            
            // Floating buttons
            document.getElementById('zoomInBtn').addEventListener('click', () => {
                state.zoom = Math.min(5, state.zoom * 1.2);
                update3DTransform();
                updateZoomSlider();
                updateZoomIndicator();
            });
            
            document.getElementById('zoomOutBtn').addEventListener('click', () => {
                state.zoom = Math.max(0.2, state.zoom * 0.8);
                update3DTransform();
                updateZoomSlider();
                updateZoomIndicator();
            });
            
            document.getElementById('rotateBtn').addEventListener('click', function() {
                state.autoRotate = !state.autoRotate;
                this.classList.toggle('active');
            });
            
            document.getElementById('resetBtn').addEventListener('click', () => {
                resetView();
            });
            
            // View presets
            document.querySelectorAll('.preset-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
                    this.classList.add('active');
                    
                    const preset = this.dataset.preset;
                    applyViewPreset(preset);
                });
            });
        }

        // APPLY VIEW PRESET
        function applyViewPreset(preset) {
            state.currentView = preset;
            
            switch(preset) {
                case 'standard':
                    state.rotationX = 0;
                    state.rotationY = 0;
                    state.rotationZ = 0;
                    state.zoom = 1;
                    state.busScale = 0.8;
                    state.seatScale = 1;
                    break;
                case 'topView':
                    state.rotationX = 90;
                    state.rotationY = 0;
                    state.rotationZ = 0;
                    state.zoom = 0.8;
                    state.busScale = 0.7;
                    state.seatScale = 1.2;
                    break;
                case 'sideView':
                    state.rotationX = 0;
                    state.rotationY = 90;
                    state.rotationZ = 0;
                    state.zoom = 0.9;
                    state.busScale = 0.8;
                    state.seatScale = 1;
                    break;
                case 'frontView':
                    state.rotationX = 10;
                    state.rotationY = 0;
                    state.rotationZ = 0;
                    state.zoom = 1.2;
                    state.busScale = 0.9;
                    state.seatScale = 1.1;
                    break;
                case 'seatView':
                    state.rotationX = 15;
                    state.rotationY = 25;
                    state.rotationZ = 0;
                    state.zoom = 2.5;
                    state.busScale = 1;
                    state.seatScale = 1.5;
                    break;
                case 'reset':
                    state.rotationX = 0;
                    state.rotationY = 0;
                    state.rotationZ = 0;
                    state.zoom = 1;
                    state.busScale = 0.8;
                    state.seatScale = 1;
                    preset = 'standard';
                    break;
            }
            
            update3DTransform();
            updateRotationSliders();
            updateZoomSlider();
            updateScaleSliders();
            updateViewIndicator(preset);
        }

        // RESET VIEW
        function resetView() {
            state.rotationX = 0;
            state.rotationY = 0;
            state.rotationZ = 0;
            state.zoom = 1;
            state.busScale = 0.8;
            state.seatScale = 1;
            
            update3DTransform();
            updateRotationSliders();
            updateZoomSlider();
            updateScaleSliders();
            updateViewIndicator('standard');
            
            document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
            document.querySelector('[data-preset="standard"]').classList.add('active');
        }

        // UPDATE SLIDERS AND INDICATORS
        function updateRotationSliders() {
            document.getElementById('xRotation').value = Math.round(state.rotationX);
            document.getElementById('xRotationValue').textContent = `${Math.round(state.rotationX)}°`;
            
            document.getElementById('yRotation').value = Math.round(state.rotationY);
            document.getElementById('yRotationValue').textContent = `${Math.round(state.rotationY)}°`;
            
            document.getElementById('zRotation').value = Math.round(state.rotationZ);
            document.getElementById('zRotationValue').textContent = `${Math.round(state.rotationZ)}°`;
        }

        function updateZoomSlider() {
            const zoomPercentage = Math.round(state.zoom * 100);
            document.getElementById('zoomSlider').value = zoomPercentage;
            document.getElementById('zoomValue').textContent = `${zoomPercentage}%`;
        }

        function updateScaleSliders() {
            document.getElementById('busScale').value = Math.round(state.busScale * 100);
            document.getElementById('busScaleValue').textContent = `${Math.round(state.busScale * 100)}%`;
            
            document.getElementById('seatScale').value = Math.round(state.seatScale * 100);
            document.getElementById('seatScaleValue').textContent = `${Math.round(state.seatScale * 100)}%`;
        }

        function updateZoomIndicator() {
            const zoomLevel = Math.round(state.zoom * 100);
            document.getElementById('zoomLevelValue').textContent = `${zoomLevel}%`;
        }

        function updateRotationIndicator() {
            const rotation = Math.round(Math.sqrt(state.rotationX**2 + state.rotationY**2 + state.rotationZ**2));
            document.getElementById('rotationValue').textContent = `${rotation}°`;
        }

        function updateViewIndicator(view) {
            const viewNames = {
                'standard': 'Standard',
                'topView': 'Top View',
                'sideView': 'Side View',
                'frontView': 'Front View',
                'seatView': 'Seat View'
            };
            document.getElementById('viewModeValue').textContent = viewNames[view] || 'Standard';
        }

        // INITIALIZE AI ASSISTANT
        function initializeAI() {
            const aiInput = document.getElementById('aiInput');
            const sendButton = document.getElementById('sendMessage');
            
            // Predefined responses
            const aiResponses = {
                'hello': 'Hello! I\'m your Bus AI assistant. I can help you monitor seat occupancy, temperature, and other bus systems.',
                'occupancy': `Current occupancy is ${Math.round((state.occupiedSeats / state.totalSeats) * 100)}% with ${state.totalSeats - state.occupiedSeats} seats available.`,
                'temperature': `Internal temperature is ${state.stats.temperature}°C, which is optimal for passenger comfort.`,
                'help': 'I can help with: seat information, occupancy status, temperature control, route information, and system diagnostics.',
                'seats': `There are ${state.totalSeats} total seats. ${state.occupiedSeats} are occupied, ${state.totalSeats - state.occupiedSeats} are available. Click any seat for details.`,
                'zoom': 'You can zoom in/out using the mouse wheel or the zoom buttons. Seats maintain their size regardless of zoom level.',
                'rotate': 'Click and drag to rotate the bus view. Use the control panel for precise rotation control.',
                'status': 'All systems are operational. GPS is connected to 8 satellites. Environmental controls are active.',
                'reset': 'Click the home button or use the reset preset to return to the standard view.',
                'thanks': 'You\'re welcome! Is there anything else I can help you with?'
            };
            
            // Send message
            function sendMessage() {
                const message = aiInput.value.trim().toLowerCase();
                if (!message) return;
                
                addAIMessage(message, 'user');
                aiInput.value = '';
                
                // Simulate AI thinking
                setTimeout(() => {
                    let response = 'I\'m not sure I understand. Try asking about occupancy, temperature, seats, or system status.';
                    
                    for (const [key, value] of Object.entries(aiResponses)) {
                        if (message.includes(key)) {
                            response = value;
                            break;
                        }
                    }
                    
                    addAIMessage(response, 'ai');
                    
                    // Special actions
                    if (message.includes('zoom')) {
                        document.getElementById('zoomInBtn').classList.add('active');
                        setTimeout(() => document.getElementById('zoomInBtn').classList.remove('active'), 1000);
                    }
                    
                    if (message.includes('reset')) {
                        resetView();
                    }
                }, 1000);
            }
            
            // Event listeners
            sendButton.addEventListener('click', sendMessage);
            aiInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') sendMessage();
            });
        }

        // ADD AI MESSAGE
        function addAIMessage(text, sender) {
            const aiChat = document.getElementById('aiChat');
            const messageDiv = document.createElement('div');
            messageDiv.className = `message ${sender}`;
            messageDiv.innerHTML = `<strong>${sender === 'ai' ? 'BUS AI' : 'YOU'}:</strong> ${text}`;
            
            aiChat.appendChild(messageDiv);
            aiChat.scrollTop = aiChat.scrollHeight;
        }

        // UPDATE STATISTICS
        function updateStats() {
            // Update occupancy
            const occupiedSeats = document.querySelectorAll('.seat-3d.occupied').length;
            const occupancyPercentage = Math.round((occupiedSeats / state.totalSeats) * 100);
            
            document.getElementById('occupancyValue').textContent = `${occupancyPercentage}%`;
            document.getElementById('availableSeats').textContent = state.totalSeats - occupiedSeats;
            document.getElementById('totalPassengers').textContent = occupiedSeats;
            
            // Update progress bars
            document.querySelector('#totalPassengers + .stat-progress .stat-progress-bar').style.width = `${occupancyPercentage}%`;
            document.querySelector('#speedDisplay + .stat-progress .stat-progress-bar').style.width = `${(state.stats.speed / 80 * 100).toFixed(0)}%`;
            document.querySelector('#temperatureValue + .stat-progress .stat-progress-bar').style.width = `${((state.stats.temperature - 15) / 10 * 100).toFixed(0)}%`;
            document.querySelector('#connectivityValue + .stat-progress .stat-progress-bar').style.width = `${state.stats.connectivity}%`;
            
            // Update sensor values
            document.getElementById('speedDisplay').textContent = `${state.stats.speed} km/h`;
            document.getElementById('temperatureValue').textContent = `${state.stats.temperature}°C`;
            document.getElementById('connectivityValue').textContent = `${state.stats.connectivity}%`;
            document.getElementById('tempValue').textContent = `${state.stats.temperature}°C`;
            document.getElementById('humidityValue').textContent = `${state.stats.humidity}%`;
            document.getElementById('airQuality').textContent = `${state.stats.airQuality}%`;
            document.getElementById('noiseLevel').textContent = `${state.stats.noise}dB`;
            document.getElementById('lightLevel').textContent = `${state.stats.light}%`;
            document.getElementById('cameraStatus').textContent = `${state.stats.cameras}/12`;
            document.getElementById('gpsStatus').textContent = state.stats.gps;
            document.getElementById('batteryStatus').textContent = `${state.stats.battery}%`;
        }

        // START REAL-TIME UPDATES
        function startRealTimeUpdates() {
            // Update stats every 3 seconds
            setInterval(updateStats, 3000);
            
            // Simulate sensor changes
            setInterval(() => {
                // Randomly change seat status
                if (Math.random() < 0.1) {
                    const seats = document.querySelectorAll('.seat-3d');
                    const randomIndex = Math.floor(Math.random() * seats.length);
                    const seat = seats[randomIndex];
                    
                    if (seat.classList.contains('occupied') && Math.random() < 0.3) {
                        seat.classList.remove('occupied');
                        seat.classList.add('available');
                        state.occupiedSeats--;
                    } else if (seat.classList.contains('available') && Math.random() < 0.2) {
                        seat.classList.remove('available');
                        seat.classList.add('occupied');
                        state.occupiedSeats++;
                    }
                }
                
                // Update sensor values
                state.stats.speed = 35 + Math.random() * 15;
                state.stats.temperature = 20 + Math.random() * 5;
                state.stats.humidity = 40 + Math.random() * 10;
                state.stats.airQuality = 95 + Math.random() * 4;
                state.stats.noise = 60 + Math.random() * 10;
                state.stats.light = 80 + Math.random() * 15;
                state.stats.battery = 85 + Math.random() * 10;
                state.stats.connectivity = 95 + Math.random() * 4;
            }, 5000);
        }

        // ANIMATION LOOP
        function animate() {
            if (state.autoRotate) {
                state.rotationY += 0.5;
                update3DTransform();
                updateRotationSliders();
                updateRotationIndicator();
            }
            
            requestAnimationFrame(animate);
        }

        // SET STANDARD VIEW AS ACTIVE ON LOAD
        document.addEventListener('DOMContentLoaded', function() {
            setTimeout(() => {
                document.querySelector('[data-preset="standard"]').classList.add('active');
            }, 100);
        });