  document.addEventListener('DOMContentLoaded', function() {
            const appCards = document.querySelectorAll('.app-card');
            const payButton = document.getElementById('payButton');
            const buttonText = document.getElementById('buttonText');
            const paymentStatus = document.getElementById('paymentStatus');
            const upiRedirectOverlay = document.getElementById('upiRedirectOverlay');
            const redirectAppIcon = document.getElementById('redirectAppIcon');
            const redirectAppName = document.getElementById('redirectAppName');
            const redirectTimer = document.getElementById('redirectTimer');
            const cancelRedirectBtn = document.getElementById('cancelRedirect');
            const totalAmount = document.querySelector('.total-amount');
            const walletBalance = document.querySelector('.wallet-balance span');
            const userAvatar = document.querySelector('.user-avatar');
            
            // Sample user data (would come from backend in real app)
            const userData = {
                name: "Rahul Sharma",
                userId: "UPI2023-7890",
                upiId: "rahul.s@upi",
                walletBalance: 1245.50,
                avatarInitials: "RS"
            };
            
            // Sample bus stops data
            const busStops = [
                "Central Station", "Library Circle", "Medical College", 
                "Tech Park", "City Mall", "Sports Complex", "Airport Road"
            ];
            
            let selectedApp = null;
            let currentFromStop = 0;
            let currentToStop = 4;
            let farePerKm = 2;
            let baseFare = 12;
            let acSurcharge = 5;
            let taxRate = 0.05;
            let redirectCountdown;
            let countdownValue = 5;
            
            // Initialize user data
            updateUserInfo();
            
            // Initialize with a random journey
            updateJourney(0, 4);
            
            // UPI App selection
            appCards.forEach(card => {
                card.addEventListener('click', function() {
                    // Remove selection from all cards
                    appCards.forEach(c => c.classList.remove('selected'));
                    
                    // Add selection to clicked card
                    this.classList.add('selected');
                    selectedApp = this.getAttribute('data-app');
                    
                    // Update button
                    payButton.disabled = false;
                    buttonText.textContent = `Pay with ${getAppName(selectedApp)}`;
                    
                    // Animate selection
                    this.style.animation = 'pulse 0.5s ease';
                    setTimeout(() => {
                        this.style.animation = '';
                    }, 500);
                });
            });
            
            // Payment process simulation
            payButton.addEventListener('click', function() {
                if (!selectedApp) return;
                
                // Show UPI redirect overlay
                showUPIRedirect(selectedApp);
            });
            
            // Cancel redirect button
            cancelRedirectBtn.addEventListener('click', function() {
                hideUPIRedirect();
            });
            
            // Helper functions
            function getAppName(appCode) {
                switch(appCode) {
                    case 'gpay': return 'Google Pay';
                    case 'paytm': return 'Paytm';
                    case 'phonepe': return 'PhonePe';
                    default: return 'UPI App';
                }
            }
            
            function getAppColorClass(appCode) {
                switch(appCode) {
                    case 'gpay': return 'gpay';
                    case 'paytm': return 'paytm';
                    case 'phonepe': return 'phonepe';
                    default: return 'gpay';
                }
            }
            
            function calculateFare(fromStop, toStop) {
                const stops = Math.abs(toStop - fromStop);
                const distance = stops * 0.8; // Approx 0.8km between stops
                
                let fare = baseFare;
                if (distance > 2) {
                    const extraDistance = distance - 2;
                    fare += extraDistance * farePerKm;
                }
                
                fare += acSurcharge;
                const tax = fare * taxRate;
                const total = fare + tax;
                
                return {
                    stops: stops,
                    distance: distance.toFixed(1),
                    baseFare: baseFare,
                    extraDistance: distance > 2 ? (distance - 2).toFixed(1) : 0,
                    extraFare: distance > 2 ? ((distance - 2) * farePerKm).toFixed(2) : 0,
                    acSurcharge: acSurcharge,
                    tax: (fare * taxRate).toFixed(2),
                    total: total.toFixed(2),
                    fareBeforeTax: fare.toFixed(2)
                };
            }
            
            function updateJourney(fromIndex, toIndex) {
                const fareData = calculateFare(fromIndex, toIndex);
                
                // Update journey display
                document.querySelector('.stop-container:first-child .stop-name').textContent = busStops[fromIndex];
                document.querySelector('.stop-container:last-child .stop-name').textContent = busStops[toIndex];
                
                // Update stops count and distance
                document.querySelector('.stops-count').textContent = 
                    `${fareData.stops} Stops • ${fareData.distance} km`;
                
                // Update fare breakdown
                const fareRows = document.querySelectorAll('.fare-row');
                fareRows[0].querySelector('.fare-value').textContent = `₹${fareData.baseFare.toFixed(2)}`;
                
                if (fareData.extraDistance > 0) {
                    fareRows[1].querySelector('.fare-value').textContent = `₹${fareData.extraFare}`;
                    fareRows[1].querySelector('.fare-label').textContent = 
                        `Additional Distance (${fareData.extraDistance} km × ₹${farePerKm}/km)`;
                } else {
                    fareRows[1].querySelector('.fare-value').textContent = `₹0.00`;
                    fareRows[1].querySelector('.fare-label').textContent = `Additional Distance`;
                }
                
                fareRows[2].querySelector('.fare-value').textContent = `₹${fareData.acSurcharge.toFixed(2)}`;
                fareRows[3].querySelector('.fare-value').textContent = `₹${fareData.tax}`;
                
                // Update total amount
                totalAmount.textContent = `₹${fareData.total}`;
                
                // Animate total amount update
                totalAmount.style.transform = 'scale(1.1)';
                setTimeout(() => {
                    totalAmount.style.transform = 'scale(1)';
                }, 300);
                
                return fareData;
            }
            
            function updateUserInfo() {
                // Set user avatar initials
                userAvatar.textContent = userData.avatarInitials;
                
                // Set wallet balance
                walletBalance.textContent = `Wallet: ₹${userData.walletBalance.toFixed(2)}`;
            }
            
            function showUPIRedirect(app) {
                // Set the app details in the redirect modal
                const appName = getAppName(app);
                const appColorClass = getAppColorClass(app);
                
                redirectAppName.textContent = appName;
                redirectAppIcon.className = `redirect-app-icon ${appColorClass}`;
                
                // Set app icon
                let iconClass = 'fab fa-google';
                if (app === 'paytm') iconClass = 'fas fa-rupee-sign';
                if (app === 'phonepe') iconClass = 'fas fa-bolt';
                
                redirectAppIcon.innerHTML = `<i class="${iconClass}"></i>`;
                
                // Show overlay
                upiRedirectOverlay.style.display = 'flex';
                
                // Start countdown
                countdownValue = 5;
                redirectTimer.textContent = countdownValue;
                redirectTimer.style.animation = 'countdown 1s infinite';
                
                redirectCountdown = setInterval(() => {
                    countdownValue--;
                    redirectTimer.textContent = countdownValue;
                    
                    if (countdownValue <= 0) {
                        clearInterval(redirectCountdown);
                        
                        // Simulate payment processing after redirect
                        simulatePaymentProcessing(app);
                    }
                }, 1000);
            }
            
            function hideUPIRedirect() {
                upiRedirectOverlay.style.display = 'none';
                clearInterval(redirectCountdown);
            }
            
            function simulatePaymentProcessing(app) {
                hideUPIRedirect();
                
                // Simulate backend payment processing
                setTimeout(() => {
                    // Random success/failure (85% success rate for demo)
                    const isSuccess = Math.random() > 0.15;
                    
                    if (isSuccess) {
                        processSuccessfulPayment(app);
                    } else {
                        showPaymentStatus('failed', app);
                    }
                    
                    // Scroll to status
                    paymentStatus.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }, 2000);
            }
            
            function processSuccessfulPayment(app) {
                const fareData = calculateFare(currentFromStop, currentToStop);
                const paymentAmount = parseFloat(fareData.total);
                
                // Deduct from wallet balance (simulating backend update)
                userData.walletBalance -= paymentAmount;
                updateUserInfo();
                
                // Show success status with ticket
                showPaymentStatus('success', app, paymentAmount);
            }
            
            function showPaymentStatus(status, app, paymentAmount = 0) {
                paymentStatus.style.display = 'block';
                paymentStatus.className = 'payment-status';
                
                const fareData = calculateFare(currentFromStop, currentToStop);
                let statusHTML = '';
                let appName = getAppName(app);
                
                if (status === 'success') {
                    paymentStatus.classList.add('success');
                    
                    // Generate a random ticket number
                    const ticketNo = 'BT' + Math.floor(100000 + Math.random() * 900000);
                    const busNo = '24B';
                    const seatNo = Math.floor(1 + Math.random() * 40);
                    const transactionId = 'TXN' + Math.floor(100000000 + Math.random() * 900000000);
                    
                    statusHTML = `
                        <div class="status-icon">
                            <i class="fas fa-check"></i>
                        </div>
                        <h3 class="status-title">Payment Successful!</h3>
                        <p class="status-message">₹${paymentAmount.toFixed(2)} paid via ${appName}. Transaction ID: ${transactionId}</p>
                        
                        <div class="ticket-info">
                            <h4><i class="fas fa-ticket-alt"></i> Digital Bus Ticket</h4>
                            <div class="ticket-details">
                                <div class="ticket-item">
                                    <span>Ticket No:</span>
                                    <strong>${ticketNo}</strong>
                                </div>
                                <div class="ticket-item">
                                    <span>Bus Route:</span>
                                    <strong>${busNo} (AC Bus)</strong>
                                </div>
                                <div class="ticket-item">
                                    <span>Seat No:</span>
                                    <strong>${seatNo}</strong>
                                </div>
                                <div class="ticket-item">
                                    <span>From:</span>
                                    <strong>${busStops[currentFromStop]}</strong>
                                </div>
                                <div class="ticket-item">
                                    <span>To:</span>
                                    <strong>${busStops[currentToStop]}</strong>
                                </div>
                                <div class="ticket-item">
                                    <span>Fare Paid:</span>
                                    <strong>₹${paymentAmount.toFixed(2)}</strong>
                                </div>
                                <div class="ticket-item">
                                    <span>Payment Method:</span>
                                    <strong>${appName}</strong>
                                </div>
                                <div class="ticket-item">
                                    <span>Valid Until:</span>
                                    <strong>Today, 11:59 PM</strong>
                                </div>
                            </div>
                            <p style="margin-top: 15px; font-weight: 600; color: var(--success);">
                                <i class="fas fa-check-circle"></i> Ticket saved to your account & mobile wallet
                            </p>
                        </div>
                        
                        <div style="margin-top: 20px; padding: 15px; background: #f8f9fa; border-radius: 10px;">
                            <p style="color: var(--grey); font-size: 0.9rem;">
                                <i class="fas fa-info-circle"></i> 
                                Payment debited from your UPI-linked bank account via ${appName}. Receipt sent to your registered email.
                            </p>
                        </div>
                        
                        <button id="closeButton" class="pay-button" style="margin-top: 20px; background: var(--primary);">
                            <i class="fas fa-times"></i> Done
                        </button>
                    `;
                } else {
                    statusHTML = `
                        <div class="status-icon" style="background: #f44336;">
                            <i class="fas fa-times"></i>
                        </div>
                        <h3 class="status-title">Payment Failed</h3>
                        <p class="status-message">Your payment via ${appName} could not be completed.</p>
                        <p style="color: var(--grey); margin-bottom: 20px;">Possible reasons: Insufficient balance, UPI app error, or transaction timeout.</p>
                        
                        <button id="retryButton" class="pay-button" style="margin-top: 20px; background: #ff9800;">
                            <i class="fas fa-redo"></i> Try Again
                        </button>
                        <button id="tryOtherMethod" class="pay-button" style="margin-top: 10px; background: var(--grey);">
                            <i class="fas fa-exchange-alt"></i> Try Another UPI App
                        </button>
                    `;
                }
                
                paymentStatus.innerHTML = statusHTML;
                
                // Add event listeners to new buttons
                if (status === 'success') {
                    document.getElementById('closeButton').addEventListener('click', function() {
                        paymentStatus.style.display = 'none';
                        resetPayment();
                    });
                } else if (status === 'failed') {
                    document.getElementById('retryButton').addEventListener('click', function() {
                        paymentStatus.style.display = 'none';
                        showUPIRedirect(app);
                    });
                    
                    document.getElementById('tryOtherMethod').addEventListener('click', function() {
                        paymentStatus.style.display = 'none';
                    });
                }
            }
            
            function resetPayment() {
                appCards.forEach(c => c.classList.remove('selected'));
                selectedApp = null;
                payButton.disabled = true;
                buttonText.textContent = 'Select UPI App to Pay';
                
                // Generate a new random journey for next payment
                const newFrom = Math.floor(Math.random() * 3);
                const newTo = Math.floor(Math.random() * 3) + 4;
                currentFromStop = newFrom;
                currentToStop = newTo;
                updateJourney(newFrom, newTo);
            }
            
            // Add hover effects to journey stops
            const stopContainers = document.querySelectorAll('.stop-container');
            stopContainers.forEach(container => {
                container.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-5px)';
                    this.style.transition = 'transform 0.3s ease';
                });
                
                container.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0)';
                });
            });
        });