  // Zone data
        const zoneData = {
            zone1: {
                name: "Zone 1 - Downtown",
                busCount: 47,
                complaintCount: 12,
                congestionLevel: 68,
                buses: [
                    { id: "BZ-1024", route: "Route 12", status: "On Time", nextStop: "Central Station", delay: 0 },
                    { id: "BZ-1025", route: "Route 8", status: "Delayed", nextStop: "Eastside Mall", delay: 12 },
                    { id: "BZ-1026", route: "Route 15", status: "On Time", nextStop: "Westside Park", delay: 0 },
                    { id: "BZ-1027", route: "Route 22", status: "Breakdown", nextStop: "North Bridge", delay: 45 },
                    { id: "BZ-1028", route: "Route 5", status: "On Time", nextStop: "South Terminal", delay: 0 }
                ],
                complaints: [
                    { id: "#C-1256", type: "Bus Delay", location: "Main St & 5th Ave", status: "In Progress", time: "2 hours ago" },
                    { id: "#C-1255", type: "Overcrowding", location: "Central Station", status: "Urgent", time: "3 hours ago" },
                    { id: "#C-1254", type: "Route Change", location: "Eastside Terminal", status: "Resolved", time: "5 hours ago" },
                    { id: "#C-1253", type: "Bus Maintenance", location: "Westside Depot", status: "In Progress", time: "1 day ago" },
                    { id: "#C-1252", type: "Schedule Issue", location: "North District Hub", status: "Resolved", time: "2 days ago" }
                ]
            },
            zone2: {
                name: "Zone 2 - Uptown",
                busCount: 32,
                complaintCount: 8,
                congestionLevel: 45,
                buses: [
                    { id: "BZ-2021", route: "Route 10", status: "On Time", nextStop: "Uptown Center", delay: 0 },
                    { id: "BZ-2022", route: "Route 14", status: "Delayed", nextStop: "Hilltop Mall", delay: 8 },
                    { id: "BZ-2023", route: "Route 7", status: "On Time", nextStop: "University Ave", delay: 0 }
                ],
                complaints: [
                    { id: "#C-2251", type: "Bus Delay", location: "Uptown Center", status: "In Progress", time: "4 hours ago" },
                    { id: "#C-2250", type: "Overcrowding", location: "University Station", status: "Resolved", time: "1 day ago" }
                ]
            },
            zone3: {
                name: "Zone 3 - Eastside",
                busCount: 41,
                complaintCount: 15,
                congestionLevel: 72,
                buses: [
                    { id: "BZ-3021", route: "Route 18", status: "Delayed", nextStop: "East Mall", delay: 15 },
                    { id: "BZ-3022", route: "Route 22", status: "On Time", nextStop: "Riverfront", delay: 0 }
                ],
                complaints: [
                    { id: "#C-3253", type: "Route Change", location: "Eastside Terminal", status: "Urgent", time: "1 hour ago" },
                    { id: "#C-3252", type: "Bus Maintenance", location: "East Depot", status: "In Progress", time: "3 hours ago" }
                ]
            },
            all: {
                name: "All Zones Overview",
                busCount: 223,
                complaintCount: 60,
                congestionLevel: 55,
                buses: [],
                complaints: []
            }
        };

        // DOM Elements
        const zoneSelect = document.getElementById('zoneSelect');
        const busCountElement = document.getElementById('busCount');
        const complaintCountElement = document.getElementById('complaintCount');
        const congestionLevelElement = document.getElementById('congestionLevel');
        
        // Initialize dashboard with default zone
        document.addEventListener('DOMContentLoaded', function() {
            updateDashboard('zone1');
            
            // Add event listeners to period buttons
            document.querySelectorAll('.period-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    document.querySelectorAll('.period-btn').forEach(b => b.classList.remove('active'));
                    this.classList.add('active');
                });
            });
            
            // Add notification bell interaction
            const notificationBell = document.querySelector('.notification-bell');
            notificationBell.addEventListener('click', function() {
                this.style.transform = 'scale(0.9)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 200);
                
                // In a real app, this would show notifications
                alert("You have 3 new notifications:\n1. New complaint in Zone 1\n2. Bus BZ-1027 breakdown\n3. Weekly report ready");
            });
            
            // Add user profile interaction
            const userProfile = document.querySelector('.user-profile');
            userProfile.addEventListener('click', function() {
                this.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';
                setTimeout(() => {
                    this.style.boxShadow = '';
                }, 200);
                
                // In a real app, this would show a dropdown menu
                alert("User menu options:\n- Profile Settings\n- Logout\n- Help & Support");
            });
        });
        
        // Zone selection handler
        zoneSelect.addEventListener('change', function() {
            const selectedZone = this.value;
            updateDashboard(selectedZone);
            
            // Add subtle animation to stats cards
            document.querySelectorAll('.stat-card').forEach(card => {
                card.style.transform = 'translateY(-5px)';
                setTimeout(() => {
                    card.style.transform = '';
                }, 300);
            });
        });
        
        // Update dashboard with zone data
        function updateDashboard(zoneId) {
            const data = zoneData[zoneId];
            
            // Update header
            document.querySelector('.header-left h1').textContent = `${data.name} Dashboard`;
            
            // Animate value changes
            animateValue(busCountElement, parseInt(busCountElement.textContent), data.busCount);
            animateValue(complaintCountElement, parseInt(complaintCountElement.textContent), data.complaintCount);
            animatePercentage(congestionLevelElement, parseInt(congestionLevelElement.textContent), data.congestionLevel);
            
            // Update tables if data exists
            if (data.complaints.length > 0) {
                updateComplaintsTable(data.complaints);
            }
            
            if (data.buses.length > 0) {
                updateBusTable(data.buses);
            }
            
            // Update insights based on zone
            updateZoneInsights(zoneId, data);
        }
        
        // Animate numeric values
        function animateValue(element, start, end) {
            let current = start;
            const increment = end > start ? 1 : -1;
            const stepTime = 20;
            const steps = Math.abs(end - start);
            
            const timer = setInterval(() => {
                current += increment;
                element.textContent = current;
                
                if (current === end) {
                    clearInterval(timer);
                }
            }, stepTime);
        }
        
        // Animate percentage values
        function animatePercentage(element, start, end) {
            let current = start;
            const increment = end > start ? 1 : -1;
            const stepTime = 20;
            const steps = Math.abs(end - start);
            
            const timer = setInterval(() => {
                current += increment;
                element.textContent = current + "%";
                
                if (current === end) {
                    clearInterval(timer);
                }
            }, stepTime);
        }
        
        // Update complaints table
        function updateComplaintsTable(complaints) {
            const tableBody = document.querySelector('.data-table:first-of-type tbody');
            tableBody.innerHTML = '';
            
            complaints.forEach(complaint => {
                let statusClass = 'badge-warning';
                if (complaint.status === 'Resolved') statusClass = 'badge-success';
                if (complaint.status === 'Urgent') statusClass = 'badge-danger';
                
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${complaint.id}</td>
                    <td>${complaint.type}</td>
                    <td>${complaint.location}</td>
                    <td><span class="badge ${statusClass}">${complaint.status}</span></td>
                    <td>${complaint.time}</td>
                `;
                tableBody.appendChild(row);
            });
        }
        
        // Update bus table
        function updateBusTable(buses) {
            const tableBody = document.querySelector('.data-table:last-of-type tbody');
            tableBody.innerHTML = '';
            
            buses.forEach(bus => {
                let statusClass = 'badge-success';
                if (bus.status === 'Delayed') statusClass = 'badge-warning';
                if (bus.status === 'Breakdown') statusClass = 'badge-danger';
                
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${bus.id}</td>
                    <td>${bus.route}</td>
                    <td><span class="badge ${statusClass}">${bus.status}</span></td>
                    <td>${bus.nextStop}</td>
                    <td>${bus.delay} min</td>
                `;
                tableBody.appendChild(row);
            });
        }
        
        // Update insights based on zone data
        function updateZoneInsights(zoneId, data) {
            const insightsList = document.querySelector('.insights-list');
            
            // Create insights based on data
            let insights = [];
            
            if (data.congestionLevel > 70) {
                insights.push({
                    title: "High Congestion Alert",
                    content: `Congestion level at ${data.congestionLevel}%. Consider implementing alternative routes during peak hours.`,
                    color: "var(--warning)"
                });
            }
            
            if (data.complaintCount > 10) {
                insights.push({
                    title: "Elevated Complaint Volume",
                    content: `${data.complaintCount} active complaints. Focus on resolving high-priority issues first.`,
                    color: "var(--danger)"
                });
            }
            
            if (data.busCount < 40 && zoneId !== 'all') {
                insights.push({
                    title: "Bus Availability",
                    content: `${data.busCount} active buses. Consider requesting additional buses for high-demand routes.`,
                    color: "var(--info)"
                });
            } else {
                insights.push({
                    title: "Good Bus Coverage",
                    content: `${data.busCount} active buses providing adequate coverage for the zone.`,
                    color: "var(--success)"
                });
            }
            
            // Update insights in the UI
            insightsList.innerHTML = '';
            insights.forEach((insight, index) => {
                const insightItem = document.createElement('li');
                insightItem.className = 'insight-item';
                insightItem.innerHTML = `
                    <div class="insight-icon" style="background-color: ${insight.color};">
                        <i class="fas fa-lightbulb"></i>
                    </div>
                    <div class="insight-content">
                        <h4>${insight.title}</h4>
                        <p>${insight.content}</p>
                    </div>
                `;
                
                // Add animation delay for each item
                insightItem.style.animationDelay = `${0.1 * index}s`;
                insightsList.appendChild(insightItem);
            });
        }