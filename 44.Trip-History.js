 // Initialize Charts
        function initializeCharts() {
            const ctx = document.getElementById('performanceChart').getContext('2d');
            
            // Performance Chart
            new Chart(ctx, {
                type: 'radar',
                data: {
                    labels: ['Efficiency', 'Safety', 'Punctuality', 'Fuel Economy', 'Route Optimization', 'Compliance'],
                    datasets: [{
                        label: 'Current Month',
                        data: [94, 88, 96, 92, 90, 99],
                        backgroundColor: 'rgba(0, 243, 255, 0.2)',
                        borderColor: 'rgb(0, 243, 255)',
                        borderWidth: 2,
                        pointBackgroundColor: 'rgb(0, 243, 255)',
                        pointBorderColor: '#fff',
                        pointHoverBackgroundColor: '#fff',
                        pointHoverBorderColor: 'rgb(0, 243, 255)'
                    }, {
                        label: 'Previous Month',
                        data: [87, 82, 89, 85, 83, 92],
                        backgroundColor: 'rgba(157, 78, 221, 0.2)',
                        borderColor: 'rgb(157, 78, 221)',
                        borderWidth: 2,
                        pointBackgroundColor: 'rgb(157, 78, 221)',
                        pointBorderColor: '#fff',
                        pointHoverBackgroundColor: '#fff',
                        pointHoverBorderColor: 'rgb(157, 78, 221)'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        r: {
                            angleLines: {
                                color: 'rgba(255, 255, 255, 0.1)'
                            },
                            grid: {
                                color: 'rgba(255, 255, 255, 0.1)'
                            },
                            pointLabels: {
                                color: '#e6e6ff',
                                font: {
                                    size: 12
                                }
                            },
                            ticks: {
                                backdropColor: 'transparent',
                                color: '#a0a0cc'
                            },
                            suggestedMin: 50,
                            suggestedMax: 100
                        }
                    },
                    plugins: {
                        legend: {
                            labels: {
                                color: '#e6e6ff',
                                font: {
                                    size: 12
                                }
                            }
                        }
                    }
                }
            });
        }

        // Generate Heatmap
        function generateHeatmap() {
            const heatmapGrid = document.getElementById('heatmapGrid');
            const days = 31;
            
            for (let i = 0; i < days; i++) {
                const cell = document.createElement('div');
                const intensity = Math.floor(Math.random() * 5) + 1;
                cell.className = `heatmap-cell heatmap-intensity-${intensity}`;
                cell.title = `Day ${i+1}: ${intensity * 20} trips`;
                
                cell.addEventListener('click', function() {
                    alert(`Day ${i+1} Details:\nTrips: ${intensity * 20}\nDistance: ${(intensity * 150).toFixed(0)} km\nEfficiency: ${(85 + intensity * 3).toFixed(0)}%`);
                });
                
                heatmapGrid.appendChild(cell);
            }
        }

        // AI Assistant Interactions
        function setupAIInteractions() {
            const aiMessage = document.getElementById('aiMessage');
            const messages = [
                "Analyzing driver patterns... Found 3 opportunities for training improvement.",
                "Weather alert: Rain expected tomorrow. Suggest alternate routes for 5 trips.",
                "Fuel efficiency anomaly detected in Sector 7. Investigating...",
                "Predictive maintenance alert: Vehicle #VH-782 needs service in 3 days.",
                "Optimization complete! New routes can save 42L fuel weekly.",
                "Compliance audit passed with 99.8% score. No violations found."
            ];
            
            // Cycle through AI messages
            let messageIndex = 0;
            setInterval(() => {
                aiMessage.style.opacity = '0';
                setTimeout(() => {
                    messageIndex = (messageIndex + 1) % messages.length;
                    aiMessage.textContent = messages[messageIndex];
                    aiMessage.style.opacity = '1';
                }, 500);
            }, 8000);
            
            // AI Button Actions
            document.getElementById('aiOptimize').addEventListener('click', function() {
                showAIAction("Optimizing routes...", "Found 8.7% efficiency improvement potential across all active trips.");
            });
            
            document.getElementById('aiPredict').addEventListener('click', function() {
                showAIAction("Running predictions...", "Next week: 12% higher demand expected. 15% probability of delays due to weather.");
            });
            
            document.getElementById('aiAudit').addEventListener('click', function() {
                showAIAction("Initiating auto-audit...", "Scanning 247 trips... 3 minor anomalies found. No critical issues detected.");
            });
            
            document.getElementById('aiReport').addEventListener('click', function() {
                showAIAction("Generating report...", "Comprehensive audit report generated. Downloading PDF...");
            });
        }
        
        function showAIAction(title, message) {
            const originalMessage = document.getElementById('aiMessage').textContent;
            document.getElementById('aiMessage').innerHTML = `<strong>${title}</strong><br>${message}`;
            
            setTimeout(() => {
                document.getElementById('aiMessage').textContent = originalMessage;
            }, 5000);
        }

        // Trip Explorer Interactions
        function setupTripExplorer() {
            const nodes = document.querySelectorAll('.trip-node');
            
            nodes.forEach(node => {
                node.addEventListener('click', function() {
                    const messages = [
                        "Main Warehouse: Inventory verified, 98% accuracy",
                        "Checkpoint Alpha: All deliveries on schedule",
                        "Vehicle #VH-782: Efficiency 94%, fuel level 65%",
                        "Destination: Early arrival by 12 minutes"
                    ];
                    
                    const index = Array.from(nodes).indexOf(this);
                    alert(messages[index]);
                    
                    // Visual feedback
                    this.style.transform = 'scale(1.5)';
                    this.style.boxShadow = '0 0 40px var(--cyber-green)';
                    
                    setTimeout(() => {
                        this.style.transform = '';
                        this.style.boxShadow = '';
                    }, 1000);
                });
            });
            
            // Draw connections between nodes
            const explorer = document.getElementById('tripExplorer');
            const nodePositions = [];
            
            nodes.forEach(node => {
                const rect = node.getBoundingClientRect();
                const explorerRect = explorer.getBoundingClientRect();
                
                nodePositions.push({
                    x: rect.left - explorerRect.left + rect.width / 2,
                    y: rect.top - explorerRect.top + rect.height / 2
                });
            });
            
            // Draw lines between consecutive nodes
            for (let i = 0; i < nodePositions.length - 1; i++) {
                const start = nodePositions[i];
                const end = nodePositions[i + 1];
                
                const line = document.createElement('div');
                line.className = 'node-connection';
                
                // Calculate line length and angle
                const dx = end.x - start.x;
                const dy = end.y - start.y;
                const length = Math.sqrt(dx * dx + dy * dy);
                const angle = Math.atan2(dy, dx) * 180 / Math.PI;
                
                line.style.width = `${length}px`;
                line.style.left = `${start.x}px`;
                line.style.top = `${start.y}px`;
                line.style.transform = `rotate(${angle}deg)`;
                
                explorer.appendChild(line);
            }
        }

        // Initialize everything when page loads
        document.addEventListener('DOMContentLoaded', function() {
            initializeCharts();
            generateHeatmap();
            setupAIInteractions();
            setupTripExplorer();
            
            // Add floating animation to stats cards on hover
            const statCards = document.querySelectorAll('.stat-card');
            statCards.forEach(card => {
                card.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-15px) rotateX(5deg)';
                });
                
                card.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0) rotateX(0)';
                });
            });
            
            // Add click effect to audit items
            const auditItems = document.querySelectorAll('.audit-item');
            auditItems.forEach(item => {
                item.addEventListener('click', function() {
                    this.style.transform = 'translateX(10px) scale(1.02)';
                    setTimeout(() => {
                        this.style.transform = '';
                    }, 300);
                });
            });
            
            // Simulate live updates
            setInterval(() => {
                // Randomly update a stat
                const statValues = document.querySelectorAll('.stat-value');
                const randomStat = Math.floor(Math.random() * statValues.length);
                const currentValue = parseFloat(statValues[randomStat].textContent);
                
                if (randomStat === 0 || randomStat === 2) {
                    // Integer stats
                    const change = Math.random() > 0.5 ? 1 : -1;
                    statValues[randomStat].textContent = Math.max(1, currentValue + change);
                } else {
                    // Percentage stats
                    const change = (Math.random() - 0.5) * 0.2;
                    const newValue = Math.max(80, Math.min(100, currentValue + change));
                    statValues[randomStat].textContent = newValue.toFixed(1) + '%';
                }
            }, 10000);
        });