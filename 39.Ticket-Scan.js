 // Initialize the system
        document.addEventListener('DOMContentLoaded', function() {
            // Set up time display
            updateTime();
            setInterval(updateTime, 1000);
            
            // Initialize venue heatmap
            initVenueHeatmap();
            
            // Initialize facial recognition
            initFacialRecognition();
            
            // Set up event listeners
            setupEventListeners();
            
            // Start demo data updates
            startDemoUpdates();
            
            // Show welcome notification
            setTimeout(() => {
                showNotification('Nexus Scan System initialized and ready', 'success');
            }, 1000);
        });

        // Update current time
        function updateTime() {
            const now = new Date();
            const timeString = now.toLocaleTimeString('en-US', { 
                hour12: false,
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            });
            document.getElementById('currentTime').textContent = timeString;
        }

        // Initialize venue heatmap
        function initVenueHeatmap() {
            const venueMap = document.getElementById('venueMap');
            const rows = 10;
            const cols = 20;
            
            // Clear existing content
            venueMap.innerHTML = '';
            
            // Create seats
            for (let row = 0; row < rows; row++) {
                for (let col = 0; col < cols; col++) {
                    const seat = document.createElement('div');
                    seat.className = 'seat';
                    
                    // Determine seat type and occupancy
                    const isVip = (row < 2 && col >= 8 && col <= 11);
                    const isEntry = (row === 9 && (col === 0 || col === 19));
                    const isOccupied = Math.random() > 0.3; // 70% occupied
                    
                    if (isVip) {
                        seat.classList.add('vip');
                        if (isOccupied) seat.classList.add('occupied');
                    } else if (isEntry) {
                        seat.classList.add('entry');
                    } else if (isOccupied) {
                        seat.classList.add('occupied');
                    }
                    
                    // Add tooltip on hover
                    seat.title = `Row ${row + 1}, Seat ${col + 1}`;
                    
                    // Add click interaction
                    seat.addEventListener('click', function() {
                        const seatType = isVip ? 'VIP' : isEntry ? 'Entry Point' : 'Standard';
                        const status = isOccupied ? 'Occupied' : 'Available';
                        showNotification(`${seatType} seat clicked: ${status}`, 'info');
                    });
                    
                    venueMap.appendChild(seat);
                }
            }
            
            // Calculate occupancy rate
            const totalSeats = rows * cols;
            const occupiedSeats = document.querySelectorAll('.seat.occupied').length;
            const occupancyRate = Math.round((occupiedSeats / totalSeats) * 100);
            document.getElementById('occupancyRate').textContent = `${occupancyRate}%`;
        }

        // Initialize facial recognition
        function initFacialRecognition() {
            // Create live face preview
            const liveFace = document.getElementById('liveFace');
            liveFace.style.width = '100%';
            liveFace.style.height = '100%';
            liveFace.style.background = 'linear-gradient(135deg, #4361ee, #7209b7)';
            liveFace.style.display = 'flex';
            liveFace.style.alignItems = 'center';
            liveFace.style.justifyContent = 'center';
            liveFace.style.color = 'white';
            liveFace.innerHTML = '<i class="fas fa-user" style="font-size: 48px;"></i>';
        }

        // Set up event listeners
        function setupEventListeners() {
            // Scan button
            document.getElementById('scanBtn').addEventListener('click', performTicketScan);
            
            // Batch scan
            document.getElementById('batchScan').addEventListener('click', performBatchScan);
            
            // Validate
            document.getElementById('validateScan').addEventListener('click', performValidation);
            
            // AI Analysis
            document.getElementById('aiAnalyze').addEventListener('click', performAIAnalysis);
            
            // Facial recognition simulation
            document.querySelector('.face-comparison').addEventListener('click', simulateFacialMatch);
        }

        // Perform ticket scan
        function performTicketScan() {
            const scanBtn = document.getElementById('scanBtn');
            const originalText = scanBtn.innerHTML;
            
            // Update button state
            scanBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> SCANNING...';
            scanBtn.disabled = true;
            
            // Update scanner status
            document.querySelector('.scanner-status').innerHTML = '<p style="color: var(--success);">Scanning ticket...</p>';
            
            // Simulate scanning process
            setTimeout(() => {
                // Random result (95% success rate)
                const isSuccess = Math.random() > 0.05;
                
                if (isSuccess) {
                    // Successful scan
                    updateTicketData();
                    updateStatistics('success');
                    
                    // Update scanner status
                    document.querySelector('.scanner-status').innerHTML = '<p style="color: var(--success);">✓ Ticket scanned successfully</p>';
                    
                    // Show success notification
                    showNotification('Ticket validated successfully', 'success');
                    
                    // Update validation status
                    document.getElementById('lastValidated').textContent = 'Just now';
                    
                    // Update facial recognition match
                    simulateFacialMatch();
                    
                } else {
                    // Fraud detected
                    updateStatistics('fraud');
                    
                    // Update scanner status
                    document.querySelector('.scanner-status').innerHTML = '<p style="color: var(--danger);">✗ Fraud detected</p>';
                    
                    // Show error notification
                    showNotification('Potential fraud detected! Security notified.', 'error');
                    
                    // Update validation status
                    const validationDiv = document.querySelector('.validation-status');
                    validationDiv.innerHTML = `
                        <div class="status-icon" style="background: var(--danger);">
                            <i class="fas fa-exclamation-triangle"></i>
                        </div>
                        <div>
                            <div style="font-weight: 600; margin-bottom: 5px; color: var(--danger);">FRAUD DETECTED</div>
                            <div style="font-size: 14px; color: var(--text-secondary);">Security team alerted</div>
                        </div>
                    `;
                }
                
                // Reset button
                scanBtn.innerHTML = originalText;
                scanBtn.disabled = false;
                
                // Reset scanner status after delay
                setTimeout(() => {
                    document.querySelector('.scanner-status').innerHTML = '<p>Ready to scan • Position QR code within frame</p>';
                }, 3000);
                
            }, 1500); // Simulate 1.5 second scan
        }

        // Perform batch scan
        function performBatchScan() {
            showNotification('Batch scan initiated - Processing 5 tickets...', 'info');
            
            let processed = 0;
            const total = 5;
            
            const batchInterval = setInterval(() => {
                processed++;
                
                // Update status
                document.querySelector('.scanner-status').innerHTML = 
                    `<p>Batch scanning: ${processed}/${total} tickets</p>`;
                
                if (processed >= total) {
                    clearInterval(batchInterval);
                    
                    // Update statistics
                    const totalScans = parseInt(document.getElementById('totalScans').textContent.replace(/,/g, ''));
                    document.getElementById('totalScans').textContent = (totalScans + total).toLocaleString();
                    
                    const validTickets = parseInt(document.getElementById('validTickets').textContent.replace(/,/g, ''));
                    document.getElementById('validTickets').textContent = (validTickets + total - 1).toLocaleString();
                    
                    // Show completion notification
                    setTimeout(() => {
                        showNotification(`Batch scan complete: ${total} tickets processed, 1 fraud detected`, 'success');
                        document.querySelector('.scanner-status').innerHTML = '<p>Ready to scan • Position QR code within frame</p>';
                    }, 500);
                }
            }, 800);
        }

        // Perform validation
        function performValidation() {
            showNotification('Running deep validation algorithms...', 'info');
            
            // Simulate validation process
            setTimeout(() => {
                // Random validation results
                const validationScore = (95 + Math.random() * 5).toFixed(1);
                const fraudRisk = (Math.random() * 5).toFixed(1);
                
                // Update AI analytics
                document.getElementById('fraudRisk').textContent = `${fraudRisk}%`;
                document.getElementById('aiConfidence').textContent = `${validationScore}%`;
                
                showNotification(`Validation complete: ${validationScore}% confidence, ${fraudRisk}% fraud risk`, 'success');
            }, 2000);
        }

        // Perform AI analysis
        function performAIAnalysis() {
            const aiBtn = document.getElementById('aiAnalyze');
            const originalText = aiBtn.innerHTML;
            
            aiBtn.innerHTML = '<i class="fas fa-cog fa-spin"></i> ANALYZING...';
            
            // Simulate AI analysis
            setTimeout(() => {
                // Generate random insights
                const patterns = ['Normal', 'Suspicious', 'Typical', 'Anomaly detected'];
                const randomPattern = patterns[Math.floor(Math.random() * patterns.length)];
                
                const behaviors = ['Consistent', 'Irregular', 'Predictable', 'Requires review'];
                const randomBehavior = behaviors[Math.floor(Math.random() * behaviors.length)];
                
                // Update response time
                const responseTime = Math.floor(Math.random() * 50) + 80;
                document.getElementById('responseTime').textContent = `${responseTime}ms`;
                
                // Update scan speed
                const scanSpeed = (0.5 + Math.random() * 0.5).toFixed(1);
                document.getElementById('scanSpeed').textContent = `${scanSpeed}s`;
                
                aiBtn.innerHTML = originalText;
                
                showNotification(`AI Analysis: ${randomPattern} pattern, ${randomBehavior} behavior`, 'success');
            }, 2500);
        }

        // Simulate facial match
        function simulateFacialMatch() {
            const matchIndicator = document.getElementById('matchIndicator');
            const matchProgress = document.getElementById('matchProgress');
            const matchPercent = document.getElementById('matchPercent');
            
            // Reset to loading state
            matchIndicator.innerHTML = '<i class="fas fa-random"></i>';
            matchIndicator.style.color = 'var(--text-secondary)';
            matchProgress.style.width = '0%';
            matchPercent.textContent = '0%';
            
            // Animate matching process
            let progress = 0;
            const matchInterval = setInterval(() => {
                progress += 2;
                matchProgress.style.width = `${progress}%`;
                matchPercent.textContent = `${progress}%`;
                
                if (progress >= 100) {
                    clearInterval(matchInterval);
                    
                    // Determine match result (80% match rate)
                    const isMatch = Math.random() > 0.2;
                    const finalMatch = Math.floor(85 + Math.random() * 15);
                    
                    if (isMatch) {
                        matchIndicator.innerHTML = '<i class="fas fa-check-circle"></i>';
                        matchIndicator.style.color = 'var(--success)';
                        matchProgress.style.background = 'var(--gradient-success)';
                        matchPercent.textContent = `${finalMatch}%`;
                        
                        showNotification(`Facial match confirmed: ${finalMatch}% confidence`, 'success');
                    } else {
                        matchIndicator.innerHTML = '<i class="fas fa-times-circle"></i>';
                        matchIndicator.style.color = 'var(--danger)';
                        matchProgress.style.background = 'var(--gradient-danger)';
                        matchPercent.textContent = `${finalMatch}%`;
                        
                        showNotification(`Facial mismatch: ${finalMatch}% match - Manual review required`, 'warning');
                    }
                }
            }, 20);
        }

        // Update ticket data with random values
        function updateTicketData() {
            // Sample ticket holders
            const holders = [
                'ALEXANDER CHEN',
                'SOPHIA WILLIAMS',
                'MARCUS JOHNSON',
                'EMMA GARCIA',
                'LIAM ROBINSON'
            ];
            
            // Sample seats
            const seats = ['VIP-12A', 'GA-45', 'VIP-03B', 'GA-78', 'VIP-22A'];
            
            // Sample access levels
            const accessLevels = ['PLATINUM', 'GOLD', 'VIP', 'STANDARD', 'BACKSTAGE'];
            
            // Randomly select new values
            const randomHolder = holders[Math.floor(Math.random() * holders.length)];
            const randomSeat = seats[Math.floor(Math.random() * seats.length)];
            const randomAccess = accessLevels[Math.floor(Math.random() * accessLevels.length)];
            
            // Update DOM
            document.getElementById('ticketHolder').textContent = randomHolder;
            document.getElementById('ticketSeat').textContent = randomSeat;
            document.getElementById('accessLevel').textContent = randomAccess;
            
            // Update holder face image (random from Unsplash)
            const faceImages = [
                'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
                'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
                'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
                'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80'
            ];
            
            const randomFace = faceImages[Math.floor(Math.random() * faceImages.length)];
            document.getElementById('holderFace').src = randomFace;
        }

        // Update statistics
        function updateStatistics(type) {
            // Update total scans
            const totalScans = parseInt(document.getElementById('totalScans').textContent.replace(/,/g, ''));
            document.getElementById('totalScans').textContent = (totalScans + 1).toLocaleString();
            
            if (type === 'success') {
                // Update valid tickets
                const validTickets = parseInt(document.getElementById('validTickets').textContent.replace(/,/g, ''));
                document.getElementById('validTickets').textContent = (validTickets + 1).toLocaleString();
                
                // Update scan time (slightly random)
                const currentTime = parseFloat(document.getElementById('avgScanTime').textContent);
                const newTime = (currentTime + (Math.random() * 0.1 - 0.05)).toFixed(1);
                document.getElementById('avgScanTime').textContent = `${Math.max(0.5, newTime)}s`;
            } else if (type === 'fraud') {
                // Update fraud prevented
                const fraudPrevented = parseInt(document.getElementById('fraudPrevented').textContent.replace(/,/g, ''));
                document.getElementById('fraudPrevented').textContent = (fraudPrevented + 1).toLocaleString();
            }
            
            // Update occupancy
            updateOccupancy();
        }

        // Update occupancy heatmap
        function updateOccupancy() {
            const seats = document.querySelectorAll('.seat');
            const totalSeats = seats.length;
            let occupiedCount = 0;
            
            // Randomly change some seats
            seats.forEach(seat => {
                // 5% chance to change state
                if (Math.random() < 0.05) {
                    if (seat.classList.contains('occupied')) {
                        seat.classList.remove('occupied');
                    } else {
                        // Don't occupy entry points
                        if (!seat.classList.contains('entry')) {
                            seat.classList.add('occupied');
                        }
                    }
                }
                
                if (seat.classList.contains('occupied')) {
                    occupiedCount++;
                }
            });
            
            // Update occupancy rate
            const occupancyRate = Math.round((occupiedCount / totalSeats) * 100);
            document.getElementById('occupancyRate').textContent = `${occupancyRate}%`;
        }

        // Show notification
        function showNotification(message, type = 'info') {
            const container = document.getElementById('notificationContainer');
            const notification = document.createElement('div');
            
            // Determine icon and colors based on type
            let icon, bgColor;
            switch(type) {
                case 'success':
                    icon = 'check-circle';
                    bgColor = 'var(--success)';
                    break;
                case 'error':
                    icon = 'exclamation-triangle';
                    bgColor = 'var(--danger)';
                    break;
                case 'warning':
                    icon = 'exclamation-circle';
                    bgColor = 'var(--warning)';
                    break;
                default:
                    icon = 'info-circle';
                    bgColor = 'var(--primary)';
            }
            
            notification.className = `notification notification-${type}`;
            notification.innerHTML = `
                <div class="notification-icon" style="background: ${bgColor};">
                    <i class="fas fa-${icon}"></i>
                </div>
                <div style="flex: 1;">
                    <div style="font-weight: 600; margin-bottom: 5px;">${type.toUpperCase()}</div>
                    <div style="font-size: 14px; color: var(--text-secondary);">${message}</div>
                </div>
            `;
            
            container.appendChild(notification);
            
            // Animate in
            setTimeout(() => {
                notification.classList.add('show');
            }, 10);
            
            // Remove after 5 seconds
            setTimeout(() => {
                notification.classList.remove('show');
                setTimeout(() => {
                    if (container.contains(notification)) {
                        container.removeChild(notification);
                    }
                }, 500);
            }, 5000);
        }

        // Start demo updates
        function startDemoUpdates() {
            // Update AI analytics periodically
            setInterval(() => {
                // Update fraud risk
                const fraudRisk = (Math.random() * 5).toFixed(1);
                document.getElementById('fraudRisk').textContent = `${fraudRisk}%`;
                
                // Update AI confidence
                const aiConfidence = (95 + Math.random() * 5).toFixed(1);
                document.getElementById('aiConfidence').textContent = `${aiConfidence}%`;
                
                // Update response time
                const responseTime = Math.floor(Math.random() * 50) + 80;
                document.getElementById('responseTime').textContent = `${responseTime}ms`;
            }, 10000);
            
            // Update predicted peak time
            setInterval(() => {
                const hour = 19;
                const minute = 30 + Math.floor(Math.random() * 30);
                const formattedMinute = minute.toString().padStart(2, '0');
                document.getElementById('predictedPeak').textContent = `${hour}:${formattedMinute}`;
            }, 15000);
        }