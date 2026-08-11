 // Global Variables
        let currentParams = {
            speed: 60,
            traffic: 5,
            weather: 'clear',
            condition: 'good',
            timeOfDay: 'day',
            roadType: 'urban'
        };

        let riskHistory = [];
        let riskFactorsChart, comparisonChart;

        // Initialize the application
        document.addEventListener('DOMContentLoaded', function() {
            initializeComponents();
            initializeCharts();
            updateCurrentTime();
            loadSampleHistory();
            
            // Set initial analysis
            updateSpeedAnalysis();
            updateTrafficAnalysis();
        });

        // Initialize UI Components
        function initializeComponents() {
            // Speed Slider
            const speedSlider = document.getElementById('speed');
            const speedValue = document.getElementById('speed-value');
            
            speedSlider.addEventListener('input', function() {
                currentParams.speed = parseInt(this.value);
                speedValue.textContent = currentParams.speed;
                updateSpeedAnalysis();
            });

            // Traffic Slider
            const trafficSlider = document.getElementById('traffic');
            const trafficValue = document.getElementById('traffic-value');
            
            trafficSlider.addEventListener('input', function() {
                currentParams.traffic = parseInt(this.value);
                trafficValue.textContent = currentParams.traffic;
                updateTrafficAnalysis();
            });

            // Weather Selector
            const weatherOptions = document.querySelectorAll('.weather-option');
            weatherOptions.forEach(option => {
                option.addEventListener('click', function() {
                    weatherOptions.forEach(opt => opt.classList.remove('selected'));
                    this.classList.add('selected');
                    currentParams.weather = this.dataset.weather;
                });
            });

            // Vehicle Condition
            const conditionCards = document.querySelectorAll('.condition-card');
            conditionCards.forEach(card => {
                card.addEventListener('click', function() {
                    conditionCards.forEach(c => c.classList.remove('selected'));
                    this.classList.add('selected');
                    currentParams.condition = this.dataset.condition;
                });
            });

            // Time of Day
            const timeOptions = document.querySelectorAll('.time-option');
            timeOptions.forEach(option => {
                option.addEventListener('click', function() {
                    timeOptions.forEach(opt => opt.classList.remove('selected'));
                    this.classList.add('selected');
                    currentParams.timeOfDay = this.dataset.time;
                });
            });

            // Road Type
            const roadTypeSelect = document.getElementById('road-type');
            roadTypeSelect.addEventListener('change', function() {
                currentParams.roadType = this.value;
            });

            // Predict Button
            const predictBtn = document.getElementById('predict-btn');
            predictBtn.addEventListener('click', analyzeRisk);

            // Update current time every minute
            setInterval(updateCurrentTime, 60000);
        }

        // Initialize Charts
        function initializeCharts() {
            const riskFactorsCtx = document.getElementById('riskFactorsChart').getContext('2d');
            riskFactorsChart = new Chart(riskFactorsCtx, {
                type: 'radar',
                data: {
                    labels: ['Speed', 'Traffic', 'Weather', 'Vehicle', 'Time', 'Road'],
                    datasets: [{
                        label: 'Risk Contribution',
                        data: [30, 25, 15, 10, 12, 8],
                        backgroundColor: 'rgba(0, 172, 193, 0.2)',
                        borderColor: 'rgba(0, 172, 193, 1)',
                        borderWidth: 2,
                        pointBackgroundColor: 'rgba(0, 172, 193, 1)'
                    }]
                },
                options: {
                    responsive: true,
                    scales: {
                        r: {
                            angleLines: { color: 'rgba(0,0,0,0.1)' },
                            grid: { color: 'rgba(0,0,0,0.1)' },
                            suggestedMin: 0,
                            suggestedMax: 50
                        }
                    }
                }
            });

            const comparisonCtx = document.getElementById('comparisonChart').getContext('2d');
            comparisonChart = new Chart(comparisonCtx, {
                type: 'bar',
                data: {
                    labels: ['Your Risk', 'Avg. Urban', 'Avg. Highway', 'Safe Threshold'],
                    datasets: [{
                        label: 'Risk Score',
                        data: [0, 42, 35, 25],
                        backgroundColor: [
                            'rgba(0, 172, 193, 0.8)',
                            'rgba(158, 158, 158, 0.8)',
                            'rgba(158, 158, 158, 0.8)',
                            'rgba(76, 175, 80, 0.8)'
                        ],
                        borderColor: [
                            'rgba(0, 172, 193, 1)',
                            'rgba(158, 158, 158, 1)',
                            'rgba(158, 158, 158, 1)',
                            'rgba(76, 175, 80, 1)'
                        ],
                        borderWidth: 1
                    }]
                },
                options: {
                    responsive: true,
                    scales: {
                        y: {
                            beginAtZero: true,
                            max: 100,
                            grid: { color: 'rgba(0,0,0,0.05)' }
                        }
                    }
                }
            });
        }

        // Update speed analysis text
        function updateSpeedAnalysis() {
            const analysis = document.getElementById('speed-analysis');
            let icon, text, color;
            
            if (currentParams.speed <= 40) {
                icon = 'fa-check-circle';
                text = 'Within safe urban speed limits';
                color = 'var(--safe)';
            } else if (currentParams.speed <= 60) {
                icon = 'fa-check-circle';
                text = 'Moderate speed - maintain caution';
                color = 'var(--warning)';
            } else if (currentParams.speed <= 80) {
                icon = 'fa-exclamation-triangle';
                text = 'Above recommended speed - consider reducing';
                color = 'var(--warning)';
            } else {
                icon = 'fa-times-circle';
                text = 'High speed - significant risk increase';
                color = 'var(--danger)';
            }
            
            analysis.innerHTML = `<i class="fas ${icon}" style="color: ${color}; margin-right: 5px;"></i> ${text}`;
        }

        // Update traffic analysis text
        function updateTrafficAnalysis() {
            const analysis = document.getElementById('traffic-analysis');
            let icon, text, color;
            
            if (currentParams.traffic <= 3) {
                icon = 'fa-check-circle';
                text = 'Light traffic - optimal driving conditions';
                color = 'var(--safe)';
            } else if (currentParams.traffic <= 7) {
                icon = 'fa-exclamation-triangle';
                text = 'Moderate traffic - maintain safe following distance';
                color = 'var(--warning)';
            } else {
                icon = 'fa-times-circle';
                text = 'Heavy traffic - increased risk of collisions';
                color = 'var(--danger)';
            }
            
            analysis.innerHTML = `<i class="fas ${icon}" style="color: ${color}; margin-right: 5px;"></i> ${text}`;
        }

        // Update current time display
        function updateCurrentTime() {
            const now = new Date();
            const timeString = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
            document.getElementById('current-time').textContent = timeString;
        }

        // Load sample history
        function loadSampleHistory() {
            const sampleLogs = [
                {time: '14:20', risk: 42, details: 'Urban drive, light traffic, clear weather'},
                {time: '13:45', risk: 68, details: 'Highway, moderate rain, heavy traffic'},
                {time: '11:30', risk: 25, details: 'Residential area, clear day'},
                {time: '09:15', risk: 55, details: 'Morning commute, foggy conditions'}
            ];
            
            const logContainer = document.getElementById('log-items');
            
            sampleLogs.forEach(log => {
                const riskClass = log.risk <= 30 ? 'low-risk' : log.risk <= 70 ? 'medium-risk' : 'high-risk';
                const riskText = log.risk <= 30 ? 'Low' : log.risk <= 70 ? 'Medium' : 'High';
                
                const logItem = document.createElement('div');
                logItem.className = 'log-item';
                logItem.innerHTML = `
                    <div class="log-time">${log.time}</div>
                    <div class="log-risk ${riskClass}">${riskText}</div>
                    <div class="log-details">${log.details}</div>
                `;
                logContainer.appendChild(logItem);
            });
        }

        // Main analysis function
        async function analyzeRisk() {
            const loadingOverlay = document.getElementById('loading-overlay');
            loadingOverlay.classList.add('active');
            
            // Simulate API call delay
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Calculate risk score
            const riskScore = calculateRiskScore();
            const riskCategory = getRiskCategory(riskScore);
            
            // Update UI
            updateRiskDisplay(riskScore, riskCategory);
            updateCharts(riskScore);
            updateRecommendations(riskScore, riskCategory);
            addToHistory(riskScore);
            
            // Update last updated time
            const now = new Date();
            const timeString = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
            document.getElementById('last-updated').textContent = timeString;
            
            // Hide loading overlay
            loadingOverlay.classList.remove('active');
        }

        // Calculate risk score based on parameters
        function calculateRiskScore() {
            let score = 0;
            
            // Speed factor (0-35 points)
            if (currentParams.speed <= 40) score += 10;
            else if (currentParams.speed <= 60) score += 20;
            else if (currentParams.speed <= 80) score += 28;
            else score += 35;
            
            // Traffic factor (0-25 points)
            score += currentParams.traffic * 2.5;
            
            // Weather factor (0-20 points)
            const weatherScores = {
                'clear': 5,
                'cloudy': 8,
                'rain': 15,
                'fog': 18,
                'snow': 19,
                'storm': 20
            };
            score += weatherScores[currentParams.weather] || 10;
            
            // Vehicle condition factor (0-10 points)
            const conditionScores = {
                'excellent': 2,
                'good': 5,
                'fair': 8,
                'poor': 10
            };
            score += conditionScores[currentParams.condition] || 5;
            
            // Time of day factor (0-5 points)
            const timeScores = {
                'day': 1,
                'dusk': 3,
                'night': 5
            };
            score += timeScores[currentParams.timeOfDay] || 2;
            
            // Road type factor (0-5 points)
            const roadScores = {
                'highway': 3,
                'urban': 4,
                'rural': 3,
                'residential': 2,
                'construction': 5
            };
            score += roadScores[currentParams.roadType] || 3;
            
            // Add some randomness for realism
            score += Math.random() * 5 - 2.5;
            
            return Math.min(Math.max(Math.round(score), 0), 100);
        }

        // Get risk category from score
        function getRiskCategory(score) {
            if (score <= 30) return 'LOW RISK';
            if (score <= 70) return 'MEDIUM RISK';
            return 'HIGH RISK';
        }

        // Update risk display
        function updateRiskDisplay(score, category) {
            // Update score
            document.getElementById('risk-score').textContent = score;
            
            // Update category
            const categoryElement = document.getElementById('risk-category');
            categoryElement.textContent = category;
            categoryElement.className = 'risk-category ';
            
            if (score <= 30) {
                categoryElement.classList.add('low-risk');
                document.getElementById('risk-description').textContent = 'Safe driving conditions detected. Maintain current practices.';
            } else if (score <= 70) {
                categoryElement.classList.add('medium-risk');
                document.getElementById('risk-description').textContent = 'Moderate risk detected. Review recommendations and adjust driving behavior.';
            } else {
                categoryElement.classList.add('high-risk');
                document.getElementById('risk-description').textContent = 'High risk detected. Immediate action recommended to reduce accident probability.';
            }
            
            // Update gauge needle
            const angle = (score / 100) * 180; // 0-180 degrees
            document.getElementById('gauge-needle').style.transform = `translateX(-50%) rotate(${angle}deg)`;
        }

        // Update charts with new data
        function updateCharts(score) {
            // Update risk factors chart
            const speedFactor = Math.min(currentParams.speed / 140 * 40, 40);
            const trafficFactor = currentParams.traffic * 4;
            const weatherFactor = currentParams.weather === 'clear' ? 10 : currentParams.weather === 'rain' ? 25 : 40;
            const conditionFactor = currentParams.condition === 'excellent' ? 5 : currentParams.condition === 'good' ? 15 : currentParams.condition === 'fair' ? 25 : 35;
            const timeFactor = currentParams.timeOfDay === 'day' ? 10 : currentParams.timeOfDay === 'dusk' ? 20 : 30;
            const roadFactor = currentParams.roadType === 'residential' ? 10 : currentParams.roadType === 'urban' ? 25 : 15;
            
            riskFactorsChart.data.datasets[0].data = [
                speedFactor, trafficFactor, weatherFactor, conditionFactor, timeFactor, roadFactor
            ];
            riskFactorsChart.update();
            
            // Update comparison chart
            comparisonChart.data.datasets[0].data[0] = score;
            comparisonChart.update();
        }

        // Update recommendations based on risk
        function updateRecommendations(score, category) {
            const container = document.getElementById('recommendations-grid');
            container.innerHTML = '';
            
            let recommendations = [];
            
            // Speed recommendations
            if (currentParams.speed > 60) {
                recommendations.push({
                    icon: 'fa-tachometer-alt',
                    title: 'Reduce Speed',
                    desc: `Current speed (${currentParams.speed} km/h) increases accident risk. Reduce to 60 km/h or less.`,
                    priority: score > 70 ? 'HIGH' : 'MEDIUM'
                });
            }
            
            // Weather recommendations
            if (currentParams.weather !== 'clear') {
                recommendations.push({
                    icon: 'fa-cloud-rain',
                    title: 'Weather Adjustment',
                    desc: 'Adverse weather conditions detected. Increase following distance and reduce speed by 20-30%.',
                    priority: 'HIGH'
                });
            }
            
            // Traffic recommendations
            if (currentParams.traffic >= 7) {
                recommendations.push({
                    icon: 'fa-traffic-light',
                    title: 'Traffic Navigation',
                    desc: 'Heavy traffic detected. Stay in your lane, avoid sudden maneuvers, and be alert for braking vehicles.',
                    priority: 'MEDIUM'
                });
            }
            
            // Vehicle condition recommendations
            if (currentParams.condition === 'fair' || currentParams.condition === 'poor') {
                recommendations.push({
                    icon: 'fa-wrench',
                    title: 'Vehicle Maintenance',
                    desc: 'Schedule a maintenance check. Poor vehicle condition significantly increases mechanical failure risk.',
                    priority: 'HIGH'
                });
            }
            
            // General safety recommendations
            recommendations.push({
                icon: 'fa-car-side',
                title: 'Maintain Safe Distance',
                desc: 'Keep at least 3 seconds of following distance. Increase to 4+ seconds in current conditions.',
                priority: score > 70 ? 'HIGH' : 'MEDIUM'
            });
            
            recommendations.push({
                icon: 'fa-eye',
                title: 'Increase Visibility',
                desc: 'Ensure all lights are functional. Use headlights to increase visibility to other drivers.',
                priority: 'LOW'
            });
            
            recommendations.push({
                icon: 'fa-mobile-alt',
                title: 'Minimize Distractions',
                desc: 'Avoid phone use while driving. Pull over safely if you need to make a call or send a message.',
                priority: 'MEDIUM'
            });
            
            // Add recommendations to the grid
            recommendations.forEach(rec => {
                const card = document.createElement('div');
                card.className = 'recommendation-card';
                card.innerHTML = `
                    <div class="rec-icon"><i class="fas ${rec.icon}"></i></div>
                    <div class="rec-title">${rec.title}</div>
                    <div class="rec-desc">${rec.desc}</div>
                    <div class="rec-priority priority-${rec.priority.toLowerCase()}">${rec.priority} PRIORITY</div>
                `;
                container.appendChild(card);
            });
        }

        // Add current analysis to history
        function addToHistory(score) {
            const now = new Date();
            const timeString = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
            
            const riskClass = score <= 30 ? 'low-risk' : score <= 70 ? 'medium-risk' : 'high-risk';
            const riskText = score <= 30 ? 'Low' : score <= 70 ? 'Medium' : 'High';
            
            // Create details string
            const details = `${currentParams.roadType.charAt(0).toUpperCase() + currentParams.roadType.slice(1)} drive, 
                           ${currentParams.traffic <= 3 ? 'light' : currentParams.traffic <= 7 ? 'moderate' : 'heavy'} traffic, 
                           ${currentParams.weather} weather`;
            
            // Create log item
            const logItem = document.createElement('div');
            logItem.className = 'log-item';
            logItem.innerHTML = `
                <div class="log-time">${timeString}</div>
                <div class="log-risk ${riskClass}">${riskText}</div>
                <div class="log-details">${details}</div>
            `;
            
            // Add to top of history
            const logContainer = document.getElementById('log-items');
            logContainer.insertBefore(logItem, logContainer.firstChild);
            
            // Limit history to 10 items
            if (logContainer.children.length > 10) {
                logContainer.removeChild(logContainer.lastChild);
            }
            
            // Add to riskHistory array
            riskHistory.unshift({
                time: now,
                score: score,
                params: {...currentParams}
            });
        }