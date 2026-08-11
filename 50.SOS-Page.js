  // DOM Elements
        const sosButton = document.getElementById('sosButton');
        const alertModal = document.getElementById('alertModal');
        const cancelSosBtn = document.getElementById('cancelSos');
        const closeModalBtn = document.getElementById('closeModal');
        const gpsStatus = document.getElementById('gpsStatus');
        const latitude = document.getElementById('latitude');
        const longitude = document.getElementById('longitude');
        const accuracy = document.getElementById('accuracy');
        const timestamp = document.getElementById('timestamp');
        
        // Simulated passenger ID
        const passengerId = "PAX-" + Math.floor(100000 + Math.random() * 900000);
        document.getElementById('passengerId').textContent = passengerId;
        
        // Update timestamp
        function updateTimestamp() {
            const now = new Date();
            const timeString = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', second:'2-digit'});
            timestamp.textContent = timeString;
        }
        
        // Initialize timestamp
        updateTimestamp();
        setInterval(updateTimestamp, 1000);
        
        // Simulate GPS data
        function simulateGPS() {
            // In a real application, this would use the Geolocation API
            // For demo purposes, we're using random coordinates
            const lat = (Math.random() * 0.05 + 40.7128).toFixed(6);
            const lon = (Math.random() * 0.05 - 74.0060).toFixed(6);
            const acc = Math.floor(Math.random() * 50) + 10;
            
            latitude.textContent = lat;
            longitude.textContent = lon;
            accuracy.textContent = `${acc} meters`;
        }
        
        // Initialize GPS simulation
        simulateGPS();
        setInterval(simulateGPS, 5000);
        
        // SOS Button Click Handler
        sosButton.addEventListener('click', function() {
            // Add active class for animation
            sosButton.classList.add('active');
            
            // Update status to sending
            gpsStatus.textContent = "Sending...";
            gpsStatus.className = "status-value sending";
            
            // Simulate sending data with a delay
            setTimeout(() => {
                // Show the alert modal
                alertModal.classList.add('active');
                
                // Update status to sent
                gpsStatus.textContent = "Sent";
                gpsStatus.className = "status-value active";
                
                // Log the action (in a real app, this would be an API call)
                console.log("SOS Alert Sent!");
                console.log("Passenger ID:", passengerId);
                console.log("GPS Coordinates:", latitude.textContent, longitude.textContent);
                console.log("Timestamp:", new Date().toISOString());
            }, 2000);
        });
        
        // Cancel SOS Handler
        cancelSosBtn.addEventListener('click', function() {
            // Remove active class from SOS button
            sosButton.classList.remove('active');
            
            // Close the modal
            alertModal.classList.remove('active');
            
            // Reset status
            gpsStatus.textContent = "Active";
            gpsStatus.className = "status-value active";
            
            // Log cancellation
            console.log("SOS Alert Cancelled");
            
            // Show a confirmation message
            alert("SOS alert has been cancelled. Please only use the emergency button in actual emergencies.");
        });
        
        // Close Modal Handler
        closeModalBtn.addEventListener('click', function() {
            // Close the modal
            alertModal.classList.remove('active');
        });
        
        // Close modal if clicked outside
        alertModal.addEventListener('click', function(e) {
            if (e.target === alertModal) {
                alertModal.classList.remove('active');
            }
        });
        
        // Prevent accidental triggering on mobile with touch
        let touchStartTime;
        sosButton.addEventListener('touchstart', function() {
            touchStartTime = Date.now();
        });
        
        sosButton.addEventListener('touchend', function(e) {
            const touchDuration = Date.now() - touchStartTime;
            // Require a 500ms touch to activate (to prevent accidental triggers)
            if (touchDuration < 500) {
                e.preventDefault();
            }
        });