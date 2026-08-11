 // Initialize traffic zones on the map
        document.addEventListener('DOMContentLoaded', function() {
            const trafficMap = document.getElementById('trafficMap');
            const zones = [
                { id: 1, top: '15%', left: '20%', level: 'high', name: 'Zone 1' },
                { id: 2, top: '25%', left: '50%', level: 'medium', name: 'Zone 2' },
                { id: 3, top: '40%', left: '30%', level: 'low', name: 'Zone 3' },
                { id: 4, top: '60%', left: '40%', level: 'high', name: 'Zone 4' },
                { id: 5, top: '35%', left: '70%', level: 'high', name: 'Zone 5' },
                { id: 6, top: '70%', left: '20%', level: 'medium', name: 'Zone 6' },
                { id: 7, top: '50%', left: '60%', level: 'low', name: 'Zone 7' },
                { id: 8, top: '20%', left: '80%', level: 'high', name: 'Zone 8' },
                { id: 9, top: '75%', left: '50%', level: 'medium', name: 'Zone 9' },
                { id: 10, top: '45%', left: '10%', level: 'low', name: 'Zone 10' }
            ];
            
            zones.forEach(zone => {
                const zoneElement = document.createElement('div');
                zoneElement.className = `zone zone-${zone.level}`;
                zoneElement.style.top = zone.top;
                zoneElement.style.left = zone.left;
                zoneElement.innerHTML = `
                    <div class="zone-icon">
                        ${zone.level === 'high' ? '<i class="fas fa-exclamation-triangle"></i>' : 
                          zone.level === 'medium' ? '<i class="fas fa-car"></i>' : 
                          '<i class="fas fa-check-circle"></i>'}
                    </div>
                    <div>${zone.name}</div>
                    <div style="font-size:0.8rem;margin-top:3px;">
                        ${zone.level === 'high' ? 'High' : zone.level === 'medium' ? 'Moderate' : 'Clear'}
                    </div>
                `;
                
                // Add click event to highlight zone
                zoneElement.addEventListener('click', function() {
                    // Remove highlight from all zones
                    document.querySelectorAll('.zone').forEach(z => {
                        z.classList.remove('highlight');
                    });
                    
                    // Add highlight to clicked zone
                    this.classList.add('highlight');
                    
                    // Show alert for high congestion zones
                    if(zone.level === 'high') {
                        alert(`High congestion in ${zone.name}. Consider taking action to alleviate traffic.`);
                    }
                });
                
                trafficMap.appendChild(zoneElement);
            });
            
            // Refresh button functionality
            const refreshBtn = document.getElementById('refreshBtn');
            refreshBtn.addEventListener('click', function() {
                // Add loading animation
                const icon = this.querySelector('i');
                icon.classList.add('fa-spin');
                
                // Simulate data refresh
                setTimeout(() => {
                    icon.classList.remove('fa-spin');
                    
                    // Update stats with random values
                    document.getElementById('highCongestion').textContent = Math.floor(Math.random() * 6) + 2;
                    document.getElementById('moderateCongestion').textContent = Math.floor(Math.random() * 8) + 3;
                    document.getElementById('clearZones').textContent = Math.floor(Math.random() * 12) + 5;
                    
                    // Show success message
                    showNotification('Data refreshed successfully!', 'success');
                }, 1500);
            });
            
            // Action buttons functionality
            const actionButtons = document.querySelectorAll('.action-btn');
            actionButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const actionName = this.querySelector('h4').textContent;
                    showNotification(`${actionName} action initiated.`, 'info');
                    
                    // Add visual feedback
                    this.style.backgroundColor = 'var(--primary)';
                    this.style.color = 'white';
                    
                    setTimeout(() => {
                        this.style.backgroundColor = '';
                        this.style.color = '';
                    }, 1000);
                });
            });
            
            // Function to show notifications
            function showNotification(message, type) {
                // Create notification element
                const notification = document.createElement('div');
                notification.style.cssText = `
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    padding: 15px 20px;
                    background-color: ${type === 'success' ? 'var(--secondary)' : 'var(--primary)'};
                    color: white;
                    border-radius: 8px;
                    box-shadow: 0 5px 15px rgba(0,0,0,0.2);
                    z-index: 1000;
                    font-weight: 500;
                    animation: fadeInUp 0.3s ease forwards;
                `;
                notification.textContent = message;
                document.body.appendChild(notification);
                
                // Remove notification after 3 seconds
                setTimeout(() => {
                    notification.style.animation = 'fadeInUp 0.3s ease reverse forwards';
                    setTimeout(() => {
                        document.body.removeChild(notification);
                    }, 300);
                }, 3000);
            }
            
            // Auto-refresh simulation (every 30 seconds)
            setInterval(() => {
                // Randomly update one stat to simulate real-time changes
                const stats = ['highCongestion', 'moderateCongestion', 'clearZones'];
                const randomStat = stats[Math.floor(Math.random() * stats.length)];
                const statElement = document.getElementById(randomStat);
                const currentValue = parseInt(statElement.textContent);
                const change = Math.random() > 0.5 ? 1 : -1;
                const newValue = Math.max(1, currentValue + change);
                statElement.textContent = newValue;
                
                // Update trend indicator
                const trendElement = statElement.parentElement.querySelector('.stat-card-trend');
                if(change > 0) {
                    trendElement.innerHTML = '<i class="fas fa-arrow-up"></i> <span>Increased</span>';
                    trendElement.className = 'stat-card-trend trend-up';
                } else {
                    trendElement.innerHTML = '<i class="fas fa-arrow-down"></i> <span>Decreased</span>';
                    trendElement.className = 'stat-card-trend trend-down';
                }
            }, 30000);
        });