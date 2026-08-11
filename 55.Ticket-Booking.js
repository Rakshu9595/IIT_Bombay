  // DOM Elements
        const fromSelect = document.getElementById('from');
        const toSelect = document.getElementById('to');
        const dateInput = document.getElementById('date');
        const timeSelect = document.getElementById('time');
        const passengersSelect = document.getElementById('passengers');
        const bookBtn = document.getElementById('book-btn');
        const resetBtn = document.getElementById('reset-btn');
        const balanceElement = document.getElementById('balance');
        const ticketPriceElement = document.getElementById('ticket-price');
        const fromDisplay = document.getElementById('from-display');
        const toDisplay = document.getElementById('to-display');
        const dateDisplay = document.getElementById('date-display');
        const timeDisplay = document.getElementById('time-display');
        const qrcodeDiv = document.getElementById('qrcode');
        const ticketRoute = document.getElementById('ticket-route');
        const ticketDatetime = document.getElementById('ticket-datetime');
        const ticketPassengers = document.getElementById('ticket-passengers');
        const ticketId = document.getElementById('ticket-id');
        const ticketStatus = document.getElementById('ticket-status');
        
        // Scanner elements
        const scannerVideo = document.getElementById('scanner-video');
        const scannerPlaceholder = document.getElementById('scanner-placeholder');
        const startScannerBtn = document.getElementById('start-scanner');
        const stopScannerBtn = document.getElementById('stop-scanner');
        const scannerResult = document.getElementById('scanner-result');
        const scannedId = document.getElementById('scanned-id');
        const scannedRoute = document.getElementById('scanned-route');
        const scannedDatetime = document.getElementById('scanned-datetime');
        const scannedPassengers = document.getElementById('scanned-passengers');
        const scannedValidation = document.getElementById('scanned-validation');
        const scansTodayElement = document.getElementById('scans-today');
        const validScansElement = document.getElementById('valid-scans');
        const invalidScansElement = document.getElementById('invalid-scans');
        
        // Notification elements
        const notification = document.getElementById('notification');
        const notificationTitle = document.getElementById('notification-title');
        const notificationMessage = document.getElementById('notification-message');
        const closeNotificationBtn = document.querySelector('.close-notification');

        // Initialize with today's date as minimum
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        dateInput.min = `${yyyy}-${mm}-${dd}`;
        dateInput.value = `${yyyy}-${mm}-${dd}`;

        // Scanner variables
        let scannerActive = false;
        let stream = null;
        let scansToday = 0;
        let validScans = 0;
        let invalidScans = 0;
        
        // Store booked tickets for validation
        let bookedTickets = [];

        // Set default values for display
        fromDisplay.textContent = 'NEW YORK';
        toDisplay.textContent = 'LONDON';
        dateDisplay.textContent = formatDate(dateInput.value);
        timeDisplay.textContent = '08:00 AM';
        ticketPriceElement.textContent = '120.00';

        // Generate initial QR code placeholder
        generateQRCode('TRAVEL EASE PRO\nTicket Booking System\n\nSCAN TO VALIDATE\n\nStatus: NOT BOOKED');

        // Event Listeners
        fromSelect.addEventListener('change', updateRouteSummary);
        toSelect.addEventListener('change', updateRouteSummary);
        dateInput.addEventListener('change', updateRouteSummary);
        timeSelect.addEventListener('change', updateRouteSummary);
        passengersSelect.addEventListener('change', updateTicketPrice);
        
        bookBtn.addEventListener('click', bookTicket);
        resetBtn.addEventListener('click', resetForm);
        closeNotificationBtn.addEventListener('click', hideNotification);
        
        // Scanner event listeners
        startScannerBtn.addEventListener('click', startScanner);
        stopScannerBtn.addEventListener('click', stopScanner);

        // Set default selections
        fromSelect.value = 'NEW YORK';
        toSelect.value = 'LONDON';
        timeSelect.value = '08:00 AM';

        // Update route summary and ticket price
        updateRouteSummary();
        updateTicketPrice();

        // Initialize scanner stats
        updateScannerStats();

        // Functions
        function updateRouteSummary() {
            const from = fromSelect.value || '--';
            const to = toSelect.value || '--';
            const date = dateInput.value ? formatDate(dateInput.value) : '--';
            const time = timeSelect.value || '--';

            fromDisplay.textContent = from;
            toDisplay.textContent = to;
            dateDisplay.textContent = date;
            timeDisplay.textContent = time;

            // Update ticket preview
            ticketRoute.textContent = `${from} to ${to}`;
            ticketDatetime.textContent = `${date} | ${time}`;
        }

        function updateTicketPrice() {
            const basePrice = 120.00; // Base price for one passenger
            const passengers = parseInt(passengersSelect.value) || 1;
            const totalPrice = (basePrice * passengers).toFixed(2);
            
            ticketPriceElement.textContent = totalPrice;
            ticketPassengers.textContent = `${passengers} passenger${passengers > 1 ? 's' : ''}`;
        }

        function formatDate(dateString) {
            const date = new Date(dateString);
            const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
            return date.toLocaleDateString('en-US', options);
        }

        function generateQRCode(text) {
            // Clear previous QR code
            qrcodeDiv.innerHTML = '';
            
            // Generate new QR code
            QRCode.toCanvas(qrcodeDiv, text, {
                width: 180,
                height: 180,
                margin: 1,
                color: {
                    dark: '#06d6a0',
                    light: '#ffffff'
                }
            }, function(error) {
                if (error) console.error(error);
            });
        }

        function bookTicket() {
            // Validate form
            if (!fromSelect.value || !toSelect.value || !dateInput.value || !timeSelect.value) {
                showNotification('error', 'Incomplete Form', 'Please fill all the required fields to book your ticket.');
                return;
            }

            if (fromSelect.value === toSelect.value) {
                showNotification('error', 'Invalid Route', 'Departure and destination cities cannot be the same.');
                return;
            }

            // Calculate ticket price
            const basePrice = 120.00;
            const passengers = parseInt(passengersSelect.value);
            const totalPrice = basePrice * passengers;
            
            // Check wallet balance
            const currentBalance = parseFloat(balanceElement.textContent);
            if (currentBalance < totalPrice) {
                showNotification('error', 'Insufficient Balance', `You need $${totalPrice.toFixed(2)} but your wallet has only $${currentBalance.toFixed(2)}. Please add funds.`);
                return;
            }

            // Generate ticket ID
            const ticketIdValue = 'TEP-' + Date.now().toString().substring(7) + Math.floor(Math.random() * 1000).toString().padStart(3, '0');
            
            // Create ticket object
            const ticket = {
                id: ticketIdValue,
                from: fromSelect.value,
                to: toSelect.value,
                date: dateInput.value,
                time: timeSelect.value,
                passengers: passengers,
                bookingTime: new Date().toISOString(),
                status: 'CONFIRMED'
            };
            
            // Store ticket for validation
            bookedTickets.push(ticket);
            
            // Update ticket details
            ticketId.textContent = ticketIdValue;
            ticketStatus.textContent = 'CONFIRMED';
            ticketStatus.style.color = 'var(--scanner-green)';
            
            // Generate QR code with ticket details
            const qrText = `TRAVEL EASE PRO E-TICKET\nID: ${ticketIdValue}\nROUTE: ${fromSelect.value} to ${toSelect.value}\nDATE: ${formatDate(dateInput.value)}\nTIME: ${timeSelect.value}\nPASSENGERS: ${passengers}\nSTATUS: CONFIRMED\nBOOKING TIME: ${new Date().toLocaleString()}`;
            generateQRCode(qrText);
            
            // Deduct from wallet
            const newBalance = (currentBalance - totalPrice).toFixed(2);
            balanceElement.textContent = newBalance;
            
            // Show success notification
            showNotification('success', 'Ticket Booked!', `Your ticket for ${fromSelect.value} to ${toSelect.value} has been confirmed. $${totalPrice.toFixed(2)} deducted from your wallet.`);
            
            // Disable book button temporarily
            bookBtn.disabled = true;
            bookBtn.textContent = 'TICKET CONFIRMED!';
            bookBtn.innerHTML = '<i class="fas fa-check-circle"></i> TICKET CONFIRMED!';
            
            // Re-enable after 3 seconds
            setTimeout(() => {
                bookBtn.disabled = false;
                bookBtn.textContent = 'BOOK TICKET & GENERATE QR';
                bookBtn.innerHTML = '<i class="fas fa-rocket"></i> BOOK TICKET & GENERATE QR';
            }, 3000);
        }

        function resetForm() {
            // Reset form values
            fromSelect.value = 'NEW YORK';
            toSelect.value = 'LONDON';
            dateInput.value = `${yyyy}-${mm}-${dd}`;
            timeSelect.value = '08:00 AM';
            passengersSelect.value = '1';
            
            // Reset displays
            updateRouteSummary();
            updateTicketPrice();
            
            // Reset ticket preview (but keep booked tickets)
            ticketId.textContent = '--';
            ticketStatus.textContent = 'NOT BOOKED';
            ticketStatus.style.color = 'white';
            
            // Reset QR code
            generateQRCode('TRAVEL EASE PRO\nTicket Booking System\n\nSCAN TO VALIDATE\n\nStatus: NOT BOOKED');
            
            // Show notification
            showNotification('warning', 'Form Reset', 'All fields have been reset to default values. Booked tickets remain in system.');
        }

        // Scanner Functions
        function startScanner() {
            if (scannerActive) return;
            
            // Request camera access
            navigator.mediaDevices.getUserMedia({ 
                video: { 
                    facingMode: "environment",
                    width: { ideal: 1280 },
                    height: { ideal: 720 }
                } 
            }).then(function(s) {
                stream = s;
                scannerVideo.srcObject = stream;
                scannerVideo.style.display = 'block';
                scannerPlaceholder.style.display = 'none';
                scannerActive = true;
                
                startScannerBtn.disabled = true;
                stopScannerBtn.disabled = false;
                
                // Start scanning for QR codes
                scanQRCode();
                
                showNotification('success', 'Scanner Activated', 'QR scanner is now active. Point camera at a ticket QR code.');
            }).catch(function(err) {
                console.error("Camera error: ", err);
                showNotification('error', 'Camera Access Denied', 'Please allow camera access to use the QR scanner.');
                
                // Simulate scanner for demo purposes
                simulateScanner();
            });
        }
        
        function stopScanner() {
            if (!scannerActive) return;
            
            scannerActive = false;
            
            // Stop camera stream
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
                stream = null;
            }
            
            scannerVideo.style.display = 'none';
            scannerPlaceholder.style.display = 'flex';
            
            startScannerBtn.disabled = false;
            stopScannerBtn.disabled = true;
            
            scannerResult.classList.remove('active');
            
            showNotification('warning', 'Scanner Stopped', 'QR scanner has been deactivated.');
        }
        
        function scanQRCode() {
            if (!scannerActive) return;
            
            const canvas = document.createElement('canvas');
            const context = canvas.getContext('2d');
            
            function scanFrame() {
                if (!scannerActive) return;
                
                if (scannerVideo.readyState === scannerVideo.HAVE_ENOUGH_DATA) {
                    canvas.width = scannerVideo.videoWidth;
                    canvas.height = scannerVideo.videoHeight;
                    
                    context.drawImage(scannerVideo, 0, 0, canvas.width, canvas.height);
                    
                    const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
                    const code = jsQR(imageData.data, imageData.width, imageData.height, {
                        inversionAttempts: "dontInvert",
                    });
                    
                    if (code) {
                        // QR code detected
                        processScannedQR(code.data);
                    }
                }
                
                // Continue scanning
                requestAnimationFrame(scanFrame);
            }
            
            scanFrame();
        }
        
        function processScannedQR(data) {
            // Prevent multiple scans of the same code in quick succession
            if (scannerActive) {
                scannerActive = false;
                
                // Update scan count
                scansToday++;
                updateScannerStats();
                
                // Parse QR code data
                let ticketData = parseQRData(data);
                
                // Validate ticket
                let isValid = validateTicket(ticketData);
                
                // Update scanner result display
                updateScannerResult(ticketData, isValid);
                
                // Show notification
                if (isValid) {
                    showNotification('success', 'Valid Ticket', `Ticket ${ticketData.id} is valid for travel.`);
                    validScans++;
                } else {
                    showNotification('error', 'Invalid Ticket', `Ticket ${ticketData.id} is not valid for travel.`);
                    invalidScans++;
                }
                
                updateScannerStats();
                
                // Restart scanner after delay
                setTimeout(() => {
                    scannerActive = true;
                    scannerResult.classList.remove('active');
                }, 3000);
            }
        }
        
        function parseQRData(data) {
            // Parse QR code text to extract ticket information
            // In a real system, this would parse structured data
            // For demo, we'll create a mock ticket object
            
            const lines = data.split('\n');
            const ticket = {
                id: 'UNKNOWN',
                route: 'UNKNOWN',
                datetime: 'UNKNOWN',
                passengers: 'UNKNOWN',
                status: 'UNKNOWN'
            };
            
            lines.forEach(line => {
                if (line.includes('ID:')) ticket.id = line.replace('ID:', '').trim();
                if (line.includes('ROUTE:')) ticket.route = line.replace('ROUTE:', '').trim();
                if (line.includes('DATE:') && line.includes('TIME:')) {
                    const datePart = line.substring(line.indexOf('DATE:') + 5, line.indexOf('TIME:')).trim();
                    const timePart = line.substring(line.indexOf('TIME:') + 5).trim();
                    ticket.datetime = `${datePart} | ${timePart}`;
                }
                if (line.includes('PASSENGERS:')) ticket.passengers = line.replace('PASSENGERS:', '').trim();
                if (line.includes('STATUS:')) ticket.status = line.replace('STATUS:', '').trim();
            });
            
            // If it's a demo QR code (not a real ticket), create random data
            if (ticket.id === 'UNKNOWN') {
                const cities = ['NEW YORK', 'LONDON', 'TOKYO', 'DUBAI', 'SYDNEY'];
                const randomId = 'TEP-' + Date.now().toString().substring(9) + Math.floor(Math.random() * 100).toString().padStart(2, '0');
                const randomFrom = cities[Math.floor(Math.random() * cities.length)];
                let randomTo;
                do {
                    randomTo = cities[Math.floor(Math.random() * cities.length)];
                } while (randomTo === randomFrom);
                
                ticket.id = randomId;
                ticket.route = `${randomFrom} to ${randomTo}`;
                ticket.datetime = `${formatDate(dateInput.value)} | ${timeSelect.value}`;
                ticket.passengers = `${Math.floor(Math.random() * 5) + 1} passenger${Math.floor(Math.random() * 5) + 1 > 1 ? 's' : ''}`;
                ticket.status = Math.random() > 0.3 ? 'CONFIRMED' : 'EXPIRED';
            }
            
            return ticket;
        }
        
        function validateTicket(ticket) {
            // Check if ticket exists in booked tickets
            const foundTicket = bookedTickets.find(t => t.id === ticket.id);
            
            if (foundTicket) {
                // Check if ticket is still valid (not expired)
                const ticketDate = new Date(foundTicket.date);
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                
                if (ticketDate < today) {
                    return false; // Ticket date is in the past
                }
                
                return foundTicket.status === 'CONFIRMED';
            }
            
            // For demo purposes, randomly validate some tickets
            return ticket.status === 'CONFIRMED' && Math.random() > 0.4;
        }
        
        function updateScannerResult(ticketData, isValid) {
            scannedId.textContent = ticketData.id;
            scannedRoute.textContent = ticketData.route;
            scannedDatetime.textContent = ticketData.datetime;
            scannedPassengers.textContent = ticketData.passengers;
            
            if (isValid) {
                scannedValidation.textContent = 'VALID TICKET';
                scannedValidation.className = 'validation-status status-valid';
            } else {
                scannedValidation.textContent = 'INVALID TICKET';
                scannedValidation.className = 'validation-status status-invalid';
            }
            
            scannerResult.classList.add('active');
        }
        
        function updateScannerStats() {
            scansTodayElement.textContent = scansToday;
            validScansElement.textContent = validScans;
            invalidScansElement.textContent = invalidScans;
        }
        
        function simulateScanner() {
            // For demo purposes when camera is not available
            scannerActive = true;
            scannerVideo.style.display = 'none';
            scannerPlaceholder.style.display = 'none';
            
            startScannerBtn.disabled = true;
            stopScannerBtn.disabled = false;
            
            showNotification('warning', 'Demo Mode', 'Camera not available. Scanner is running in demo mode.');
            
            // Simulate scanning after a delay
            setTimeout(() => {
                if (scannerActive) {
                    // Update scan count
                    scansToday++;
                    updateScannerStats();
                    
                    // Create a simulated ticket (sometimes from booked tickets)
                    let ticketData;
                    if (bookedTickets.length > 0 && Math.random() > 0.5) {
                        // Use a real booked ticket
                        const ticket = bookedTickets[Math.floor(Math.random() * bookedTickets.length)];
                        ticketData = {
                            id: ticket.id,
                            route: `${ticket.from} to ${ticket.to}`,
                            datetime: `${formatDate(ticket.date)} | ${ticket.time}`,
                            passengers: `${ticket.passengers} passenger${ticket.passengers > 1 ? 's' : ''}`,
                            status: ticket.status
                        };
                    } else {
                        // Create a random ticket
                        const cities = ['NEW YORK', 'LONDON', 'TOKYO', 'DUBAI', 'SYDNEY'];
                        const randomId = 'TEP-' + Date.now().toString().substring(9) + Math.floor(Math.random() * 100).toString().padStart(2, '0');
                        const randomFrom = cities[Math.floor(Math.random() * cities.length)];
                        let randomTo;
                        do {
                            randomTo = cities[Math.floor(Math.random() * cities.length)];
                        } while (randomTo === randomFrom);
                        
                        ticketData = {
                            id: randomId,
                            route: `${randomFrom} to ${randomTo}`,
                            datetime: `${formatDate(dateInput.value)} | ${timeSelect.value}`,
                            passengers: `${Math.floor(Math.random() * 5) + 1} passenger${Math.floor(Math.random() * 5) + 1 > 1 ? 's' : ''}`,
                            status: Math.random() > 0.3 ? 'CONFIRMED' : 'EXPIRED'
                        };
                    }
                    
                    // Validate ticket
                    let isValid = validateTicket(ticketData);
                    
                    // Update scanner result display
                    updateScannerResult(ticketData, isValid);
                    
                    // Show notification
                    if (isValid) {
                        showNotification('success', 'Valid Ticket', `Ticket ${ticketData.id} is valid for travel.`);
                        validScans++;
                    } else {
                        showNotification('error', 'Invalid Ticket', `Ticket ${ticketData.id} is not valid for travel.`);
                        invalidScans++;
                    }
                    
                    updateScannerStats();
                    
                    // Continue simulating scans
                    if (scannerActive) {
                        setTimeout(simulateScanner, 4000);
                    }
                }
            }, 2000);
        }

        function showNotification(type, title, message) {
            // Set notification content
            notificationTitle.textContent = title;
            notificationMessage.textContent = message;
            
            // Set notification type (success/error/warning)
            notification.className = `notification ${type}`;
            notification.classList.add('show');
            
            // Auto-hide after 5 seconds
            setTimeout(hideNotification, 5000);
        }

        function hideNotification() {
            notification.classList.remove('show');
        }

        // Add some interactivity to the form
        document.querySelectorAll('input, select').forEach(element => {
            element.addEventListener('focus', function() {
                this.parentElement.style.transform = 'scale(1.02)';
            });
            
            element.addEventListener('blur', function() {
                this.parentElement.style.transform = 'scale(1)';
            });
        });