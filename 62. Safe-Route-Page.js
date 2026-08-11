 // DOM Elements
        const sourceInput = document.getElementById('source');
        const destinationInput = document.getElementById('destination');
        const swapButton = document.getElementById('swap-locations');
        const routeOptions = document.querySelectorAll('.route-option');
        const findRouteButton = document.getElementById('find-route');
        const loadingOverlay = document.getElementById('loading-overlay');
        const advancedSettingsToggle = document.getElementById('advanced-settings');
        const settingsGrid = document.getElementById('settings-grid');
        const mapButtons = document.querySelectorAll('.map-btn');
        const safetyScore = document.querySelector('.score-value');
        const mapRoute = document.querySelector('.map-route');
        
        // Indian Cities Data
        const indianCities = [
            "New Delhi", "Mumbai", "Bangalore", "Hyderabad", "Chennai", 
            "Kolkata", "Pune", "Ahmedabad", "Jaipur", "Lucknow",
            "Chandigarh", "Dehradun", "Bhopal", "Indore", "Nagpur",
            "Visakhapatnam", "Patna", "Vadodara", "Coimbatore", "Kochi"
        ];
        
        // Delhi NCR Locations
        const delhiLocations = [
            "Connaught Place, New Delhi",
            "India Gate, New Delhi",
            "Rajiv Chowk, Delhi",
            "Chandni Chowk, Delhi",
            "Kashmere Gate, Delhi",
            "Dhaula Kuan, Delhi",
            "ITO, Delhi",
            "AIIMS, Delhi",
            "Hauz Khas, Delhi",
            "Saket, Delhi",
            "Dwarka, Delhi",
            "Rohini, Delhi",
            "Laxmi Nagar, Delhi",
            "Rajouri Garden, Delhi",
            "Gurugram, Haryana",
            "Noida, Uttar Pradesh",
            "Faridabad, Haryana",
            "Ghaziabad, Uttar Pradesh"
        ];
        
        // Initialize autocomplete for inputs
        function initAutocomplete() {
            sourceInput.addEventListener('input', function() {
                showAutocomplete(this, delhiLocations);
            });
            
            destinationInput.addEventListener('input', function() {
                showAutocomplete(this, delhiLocations);
            });
        }
        
        // Show autocomplete suggestions
        function showAutocomplete(input, locations) {
            const value = input.value.toLowerCase();
            const filtered = locations.filter(loc => loc.toLowerCase().includes(value));
            
            // In a real implementation, this would show a dropdown
            console.log("Autocomplete suggestions:", filtered);
        }
        
        // Swap locations functionality
        swapButton.addEventListener('click', function() {
            const temp = sourceInput.value;
            sourceInput.value = destinationInput.value;
            destinationInput.value = temp;
            
            // Add animation effect
            this.style.transform = 'rotate(180deg)';
            setTimeout(() => {
                this.style.transform = 'rotate(0)';
            }, 300);
            
            // Update map markers
            updateMapMarkers();
        });
        
        // Route option selection
        routeOptions.forEach(option => {
            option.addEventListener('click', function() {
                // Remove active class from all options
                routeOptions.forEach(opt => opt.classList.remove('active'));
                // Add active class to clicked option
                this.classList.add('active');
                
                // Update safety score based on selected option
                const optionType = this.getAttribute('data-option');
                updateSafetyScore(optionType);
                
                // Update route details based on option
                updateRouteDetails(optionType);
            });
        });
        
        // Update safety score based on route option
        function updateSafetyScore(optionType) {
            const scores = {
                'safest': 8.7,
                'balanced': 7.4,
                'fastest': 6.2,
                'eco': 8.1
            };
            
            const score = scores[optionType] || 7.5;
            safetyScore.textContent = score.toFixed(1);
            
            // Update score label
            const scoreLabel = document.querySelector('.score-label');
            let labelText, labelColor;
            
            if (score >= 8.5) {
                labelText = "VERY SAFE ROUTE";
                labelColor = "var(--safe)";
            } else if (score >= 7.0) {
                labelText = "SAFE ROUTE";
                labelColor = "#4CAF50";
            } else if (score >= 6.0) {
                labelText = "MODERATELY SAFE";
                labelColor = "var(--warning)";
            } else {
                labelText = "CAUTION ADVISED";
                labelColor = "var(--danger)";
            }
            
            scoreLabel.textContent = labelText;
            scoreLabel.style.color = labelColor;
            
            // Update score circle gradient
            const scoreCircle = document.querySelector('.score-circle');
            let safePercent, warningPercent;
            
            if (score >= 8.5) {
                safePercent = 85;
                warningPercent = 95;
            } else if (score >= 7.0) {
                safePercent = 70;
                warningPercent = 85;
            } else if (score >= 6.0) {
                safePercent = 55;
                warningPercent = 75;
            } else {
                safePercent = 40;
                warningPercent = 60;
            }
            
            scoreCircle.style.background = `conic-gradient(var(--safe) 0% ${safePercent}%, var(--warning) ${safePercent}% ${warningPercent}%, var(--danger) ${warningPercent}% 100%)`;
        }
        
        // Update route details based on option
        function updateRouteDetails(optionType) {
            const details = {
                'safest': {
                    distance: "14.2 km",
                    time: "38 min",
                    risk: "Low",
                    riskPercent: "2.3%",
                    traffic: "Moderate",
                    description: "Via NH 48 & Inner Ring Road"
                },
                'balanced': {
                    distance: "13.8 km",
                    time: "31 min",
                    risk: "Low-Moderate",
                    riskPercent: "4.1%",
                    traffic: "Moderate-Heavy",
                    description: "Via Ring Road & Local Roads"
                },
                'fastest': {
                    distance: "12.4 km",
                    time: "26 min",
                    risk: "Moderate",
                    riskPercent: "7.8%",
                    traffic: "Heavy",
                    description: "Via Main Roads (passes 2 hotspots)"
                },
                'eco': {
                    distance: "15.1 km",
                    time: "42 min",
                    risk: "Low",
                    riskPercent: "2.8%",
                    traffic: "Light-Moderate",
                    description: "Via Green Belt & Residential Areas"
                }
            };
            
            const detail = details[optionType] || details['safest'];
            
            // Update detail cards
            document.querySelectorAll('.detail-card')[0].querySelector('.detail-value').textContent = detail.distance;
            document.querySelectorAll('.detail-card')[0].querySelector('.detail-subtext').textContent = detail.description;
            
            document.querySelectorAll('.detail-card')[1].querySelector('.detail-value').textContent = detail.time;
            
            document.querySelectorAll('.detail-card')[2].querySelector('.detail-value').textContent = detail.risk;
            document.querySelectorAll('.detail-card')[2].querySelector('.detail-subtext').textContent = `${detail.riskPercent} probability`;
            
            document.querySelectorAll('.detail-card')[3].querySelector('.detail-value').textContent = detail.traffic;
            
            // Update safety insights based on route type
            updateSafetyInsights(optionType);
        }
        
        // Update safety insights
        function updateSafetyInsights(optionType) {
            const insightsList = document.querySelector('.insights-list');
            insightsList.innerHTML = '';
            
            const insights = {
                'safest': [
                    {icon: 'safe', text: '<strong>Well-lit roads:</strong> 92% of this route has street lighting (MoRTH Standard)'},
                    {icon: 'safe', text: '<strong>Low accident zone:</strong> This corridor reported only 3 accidents in 2022-23'},
                    {icon: 'warning', text: '<strong>Moderate pedestrian density:</strong> Use caution near 2 pedestrian crossings'},
                    {icon: 'safe', text: '<strong>Speed cameras:</strong> Route has 3 AI-enabled speed violation detection cameras'}
                ],
                'balanced': [
                    {icon: 'safe', text: '<strong>Mixed road types:</strong> Combination of highways and local roads'},
                    {icon: 'warning', text: '<strong>Moderate risk zones:</strong> Passes 1 moderate risk intersection'},
                    {icon: 'safe', text: '<strong>Police patrols:</strong> Regular police presence on 60% of route'},
                    {icon: 'warning', text: '<strong>Peak hour congestion:</strong> Expect delays during 8-10 AM'}
                ],
                'fastest': [
                    {icon: 'warning', text: '<strong>High-risk sections:</strong> Passes 2 high accident zones'},
                    {icon: 'danger', text: '<strong>Night driving caution:</strong> 30% of route has poor lighting'},
                    {icon: 'warning', text: '<strong>Heavy traffic:</strong> High vehicle density, increased risk'},
                    {icon: 'safe', text: '<strong>Emergency services:</strong> Quick response time along route'}
                ],
                'eco': [
                    {icon: 'safe', text: '<strong>Low pollution route:</strong> Passes through green areas'},
                    {icon: 'safe', text: '<strong>Residential areas:</strong> Lower speed limits, safer for families'},
                    {icon: 'warning', text: '<strong>Narrow roads:</strong> Some sections have limited width'},
                    {icon: 'safe', text: '<strong>Community surveillance:</strong> Active resident welfare associations'}
                ]
            };
            
            const optionInsights = insights[optionType] || insights['safest'];
            
            optionInsights.forEach(insight => {
                const li = document.createElement('li');
                li.className = 'insight-item';
                
                const iconClass = insight.icon === 'safe' ? 'safe-icon' : insight.icon === 'warning' ? 'warning-icon' : 'danger-icon';
                const iconSymbol = insight.icon === 'safe' ? 'fa-check' : insight.icon === 'warning' ? 'fa-exclamation' : 'fa-times';
                
                li.innerHTML = `
                    <div class="insight-icon ${iconClass}">
                        <i class="fas ${iconSymbol}"></i>
                    </div>
                    <div class="insight-text">
                        ${insight.text}
                    </div>
                `;
                
                insightsList.appendChild(li);
            });
        }
        
        // Toggle advanced settings
        advancedSettingsToggle.addEventListener('change', function() {
            if (this.checked) {
                settingsGrid.style.display = 'grid';
                setTimeout(() => {
                    settingsGrid.style.opacity = '1';
                }, 10);
            } else {
                settingsGrid.style.opacity = '0';
                setTimeout(() => {
                    settingsGrid.style.display = 'none';
                }, 300);
            }
        });
        
        // Map controls
        mapButtons.forEach(button => {
            button.addEventListener('click', function() {
                mapButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                const mapType = this.getAttribute('data-map-type');
                updateMapView(mapType);
            });
        });
        
        // Update map view based on selection
        function updateMapView(mapType) {
            const mapContainer = document.querySelector('.map-container');
            const mapPlaceholder = document.querySelector('.map-placeholder');
            
            // In a real implementation, this would change the map type
            console.log(`Switching to ${mapType} view`);
            
            // Update placeholder text based on map type
            if (mapType === 'safety') {
                mapPlaceholder.querySelector('h4').textContent = 'Safety Heatmap View';
                mapPlaceholder.querySelector('p').innerHTML = 'Showing accident density heatmap based on <strong>MoRTH 2022-23 data</strong>. Red zones indicate high accident areas.';
            } else if (mapType === 'traffic') {
                mapPlaceholder.querySelector('h4').textContent = 'Real-time Traffic View';
                mapPlaceholder.querySelector('p').innerHTML = 'Showing current traffic conditions. <strong>Green:</strong> Clear, <strong>Yellow:</strong> Moderate, <strong>Red:</strong> Heavy traffic.';
            } else if (mapType === 'satellite') {
                mapPlaceholder.querySelector('h4').textContent = 'Satellite View';
                mapPlaceholder.querySelector('p').innerHTML = 'High-resolution satellite imagery showing road conditions and infrastructure.';
            } else {
                mapPlaceholder.querySelector('h4').textContent = 'Standard Map View';
                mapPlaceholder.querySelector('p').innerHTML = 'The safest route from <strong>Connaught Place</strong> to <strong>India Gate</strong> is displayed.';
            }
        }
        
        // Update map markers based on inputs
        function updateMapMarkers() {
            const startMarker = document.querySelector('.start-marker');
            const endMarker = document.querySelector('.end-marker');
            
            // In a real implementation, this would update map marker positions
            console.log('Updating map markers for new locations');
            
            // Simple animation to indicate update
            startMarker.style.animation = 'none';
            endMarker.style.animation = 'none';
            
            setTimeout(() => {
                startMarker.style.animation = 'bounce 2s infinite';
                endMarker.style.animation = 'bounce 2s infinite 0.5s';
            }, 10);
        }
        
        // Find route button click handler
        findRouteButton.addEventListener('click', function() {
            // Validate inputs
            if (!sourceInput.value.trim() || !destinationInput.value.trim()) {
                alert("Please enter both source and destination locations.");
                return;
            }
            
            // Show loading overlay
            loadingOverlay.style.display = 'flex';
            
            // Get selected options
            const selectedOption = document.querySelector('.route-option.active').getAttribute('data-option');
            const vehicleType = document.getElementById('vehicle-type').value;
            const timeOfDay = document.getElementById('time-of-day').value;
            const roadType = document.getElementById('road-type').value;
            const weather = document.getElementById('weather').value;
            
            // Simulate API call to backend
            setTimeout(() => {
                // Hide loading overlay
                loadingOverlay.style.display = 'none';
                
                // Show success message
                const originalText = this.innerHTML;
                this.innerHTML = '<i class="fas fa-check"></i> Route Calculated!';
                this.style.background = 'linear-gradient(135deg, var(--secondary) 0%, var(--secondary-dark) 100%)';
                
                // Reset button after 2 seconds
                setTimeout(() => {
                    this.innerHTML = originalText;
                    this.style.background = 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)';
                }, 2000);
                
                // Update route visualization
                updateRouteVisualization(selectedOption);
                
                // Update map placeholder with route info
                const mapPlaceholder = document.querySelector('.map-placeholder');
                mapPlaceholder.innerHTML = `
                    <h4>Safe Route: ${sourceInput.value.split(',')[0]} to ${destinationInput.value.split(',')[0]}</h4>
                    <p>Safest route calculated using <strong>MoRTH 2022-23 accident data</strong>, <strong>real-time traffic</strong>, and <strong>safety parameters</strong>.</p>
                    <div style="margin-top: 1.5rem; display: flex; flex-wrap: wrap; gap: 1rem; justify-content: center;">
                        <div style="background-color: rgba(16, 185, 129, 0.1); padding: 8px 16px; border-radius: 20px; color: var(--safe); font-weight: 600;">
                            <i class="fas fa-shield-alt"></i> Safety Score: ${document.querySelector('.score-value').textContent}/10
                        </div>
                        <div style="background-color: rgba(37, 99, 235, 0.1); padding: 8px 16px; border-radius: 20px; color: var(--primary); font-weight: 600;">
                            <i class="fas fa-road"></i> Distance: ${document.querySelectorAll('.detail-card')[0].querySelector('.detail-value').textContent}
                        </div>
                        <div style="background-color: rgba(245, 158, 11, 0.1); padding: 8px 16px; border-radius: 20px; color: var(--warning); font-weight: 600;">
                            <i class="fas fa-clock"></i> Time: ${document.querySelectorAll('.detail-card')[1].querySelector('.detail-value').textContent}
                        </div>
                    </div>
                `;
                
                // Animate the route line
                animateRouteLine();
                
                // Log the request data (for debugging)
                console.log({
                    source: sourceInput.value,
                    destination: destinationInput.value,
                    routeOption: selectedOption,
                    vehicleType,
                    timeOfDay,
                    roadType,
                    weather
                });
                
            }, 3000); // Simulate 3 second API call
        });
        
        // Update route visualization
        function updateRouteVisualization(optionType) {
            // Reset and animate route line
            mapRoute.style.animation = 'none';
            setTimeout(() => {
                mapRoute.style.animation = 'drawRoute 2.5s ease-out';
            }, 10);
            
            // Update route color based on safety
            if (optionType === 'safest') {
                mapRoute.style.backgroundColor = 'var(--safe)';
            } else if (optionType === 'balanced') {
                mapRoute.style.backgroundColor = 'var(--warning)';
            } else if (optionType === 'fastest') {
                mapRoute.style.backgroundColor = 'var(--danger)';
            } else {
                mapRoute.style.backgroundColor = 'var(--secondary)';
            }
        }
        
        // Animate route line
        function animateRouteLine() {
            mapRoute.style.animation = 'none';
            setTimeout(() => {
                mapRoute.style.animation = 'drawRoute 2.5s ease-out';
            }, 10);
        }
        
        // Initialize the page
        function initPage() {
            // Set default values
            sourceInput.value = "Connaught Place, New Delhi";
            destinationInput.value = "India Gate, New Delhi";
            
            // Initialize autocomplete
            initAutocomplete();
            
            // Initialize safety score and details
            updateSafetyScore('safest');
            updateRouteDetails('safest');
            
            // Initialize map view
            updateMapView('standard');
            
            // Set up event listeners for real-time updates
            sourceInput.addEventListener('change', updateMapMarkers);
            destinationInput.addEventListener('change', updateMapMarkers);
            
            // Initialize vehicle type based on common Indian vehicles
            document.getElementById('vehicle-type').value = 'car';
            
            // Set time of day based on current time
            const hour = new Date().getHours();
            if (hour >= 6 && hour < 18) {
                document.getElementById('time-of-day').value = 'day';
            } else {
                document.getElementById('time-of-day').value = 'night';
            }
            
            // Display initialization message
            console.log('SafeRoute India initialized with MoRTH 2022-23 data');
        }
        
        // Initialize the page when DOM is loaded
        document.addEventListener('DOMContentLoaded', initPage);