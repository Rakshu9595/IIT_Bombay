 // Comprehensive complaint data
        const complaintsData = [
            { id: "SOS-2023-0012", time: "10:15 AM", type: "Emergency", description: "Road accident with injuries on Highway 12", severity: "critical", status: "Unassigned", assignedTo: "-", isSOS: true, zone: "Zone A", complainant: "Anonymous", phone: "N/A", email: "N/A", createdAt: "2023-11-15 10:15", updatedAt: "2023-11-15 10:15" },
            { id: "COMP-2023-0456", time: "10:05 AM", type: "Infrastructure", description: "Major pothole on Main Street causing traffic", severity: "high", status: "Pending", assignedTo: "-", isSOS: false, zone: "Zone B", complainant: "Robert Chen", phone: "+1-555-1234", email: "robert@email.com", createdAt: "2023-11-15 10:05", updatedAt: "2023-11-15 10:05" },
            { id: "COMP-2023-0455", time: "09:45 AM", type: "Sanitation", description: "Garbage not collected for 4 days in apartment complex", severity: "medium", status: "Assigned", assignedTo: "John Smith", isSOS: false, zone: "Zone C", complainant: "Maria Gonzalez", phone: "+1-555-5678", email: "maria@email.com", createdAt: "2023-11-15 09:45", updatedAt: "2023-11-15 09:50" },
            { id: "COMP-2023-0454", time: "09:30 AM", type: "Service", description: "Water supply interruption in Sector 7", severity: "high", status: "In Progress", assignedTo: "Sarah Johnson", isSOS: false, zone: "Zone D", complainant: "James Wilson", phone: "+1-555-9012", email: "james@email.com", createdAt: "2023-11-15 09:30", updatedAt: "2023-11-15 09:40" },
            { id: "SOS-2023-0011", time: "09:15 AM", type: "Emergency", description: "Fire breakout in old warehouse, no injuries reported", severity: "critical", status: "In Progress", assignedTo: "David Lee", isSOS: true, zone: "Zone A", complainant: "Fire Dept.", phone: "+1-555-0000", email: "fire@dept.gov", createdAt: "2023-11-15 09:15", updatedAt: "2023-11-15 09:20" },
            { id: "COMP-2023-0453", time: "09:00 AM", type: "Security", description: "Street lights not working in park area", severity: "medium", status: "Resolved", assignedTo: "Maria Garcia", isSOS: false, zone: "Zone B", complainant: "Park Visitors", phone: "Multiple", email: "N/A", createdAt: "2023-11-15 09:00", updatedAt: "2023-11-15 11:00" },
            { id: "COMP-2023-0452", time: "08:45 AM", type: "Infrastructure", description: "Broken sidewalk near school entrance", severity: "medium", status: "Assigned", assignedTo: "John Smith", isSOS: false, zone: "Zone C", complainant: "School Principal", phone: "+1-555-3456", email: "principal@school.edu", createdAt: "2023-11-15 08:45", updatedAt: "2023-11-15 08:50" },
            { id: "COMP-2023-0451", time: "08:30 AM", type: "Service", description: "Power outage in several houses on Maple Street", severity: "high", status: "In Progress", assignedTo: "David Lee", isSOS: false, zone: "Zone D", complainant: "Residents Association", phone: "+1-555-7890", email: "association@residents.org", createdAt: "2023-11-15 08:30", updatedAt: "2023-11-15 08:35" },
            { id: "COMP-2023-0450", time: "08:15 AM", type: "Sanitation", description: "Sewage overflow on 5th Avenue", severity: "high", status: "Pending", assignedTo: "-", isSOS: false, zone: "Zone A", complainant: "Local Business", phone: "+1-555-2345", email: "business@local.com", createdAt: "2023-11-15 08:15", updatedAt: "2023-11-15 08:15" },
            { id: "SOS-2023-0010", time: "08:00 AM", type: "Emergency", description: "Medical emergency in city park, elderly person fell", severity: "critical", status: "Resolved", assignedTo: "Sarah Johnson", isSOS: true, zone: "Zone B", complainant: "Park Visitor", phone: "+1-555-1122", email: "visitor@email.com", createdAt: "2023-11-15 08:00", updatedAt: "2023-11-15 08:45" }
        ];

        let currentFilter = "all";
        let sosAlertActive = false;
        let currentComplaintId = null;

        // Initialize the dashboard
        document.addEventListener('DOMContentLoaded', function() {
            renderComplaintTable();
            updateDashboardCounts();
            setupEventListeners();
            setupNavigation();
            
            // Simulate real-time updates
            simulateRealTimeUpdates();
            
            // Initialize animations
            initializeAnimations();
        });

        // Setup navigation
        function setupNavigation() {
            const navItems = document.querySelectorAll('.nav-item');
            const menuToggle = document.getElementById('menuToggle');
            const sidebar = document.querySelector('.sidebar');
            
            navItems.forEach(item => {
                item.addEventListener('click', function() {
                    // Remove active class from all items
                    navItems.forEach(nav => nav.classList.remove('active'));
                    
                    // Add active class to clicked item
                    this.classList.add('active');
                    
                    // Show corresponding section
                    const section = this.getAttribute('data-section');
                    showSection(section);
                    
                    // Close sidebar on mobile
                    if (window.innerWidth <= 1200) {
                        sidebar.classList.remove('active');
                    }
                });
            });
            
            // Menu toggle for mobile
            menuToggle.addEventListener('click', function() {
                sidebar.classList.toggle('active');
            });
            
            // Close sidebar when clicking outside on mobile
            document.addEventListener('click', function(event) {
                if (window.innerWidth <= 1200 && 
                    !sidebar.contains(event.target) && 
                    !menuToggle.contains(event.target)) {
                    sidebar.classList.remove('active');
                }
            });
        }

        // Show specific section
        function showSection(section) {
            const pageTitle = document.getElementById('pageTitle');
            const analyticsSection = document.getElementById('analyticsSection');
            const dashboardCards = document.getElementById('dashboardCards');
            
            // Hide all sections first
            analyticsSection.style.display = 'none';
            
            // Show the selected section
            switch(section) {
                case 'dashboard':
                    pageTitle.textContent = 'Dashboard Overview';
                    dashboardCards.style.display = 'grid';
                    analyticsSection.style.display = 'none';
                    break;
                case 'complaints':
                    pageTitle.textContent = 'All Complaints';
                    dashboardCards.style.display = 'grid';
                    analyticsSection.style.display = 'none';
                    break;
                case 'sos':
                    pageTitle.textContent = 'SOS Alerts';
                    dashboardCards.style.display = 'grid';
                    analyticsSection.style.display = 'none';
                    break;
                case 'analytics':
                    pageTitle.textContent = 'Analytics & Reports';
                    dashboardCards.style.display = 'none';
                    analyticsSection.style.display = 'grid';
                    break;
                case 'managers':
                    pageTitle.textContent = 'Zonal Managers';
                    dashboardCards.style.display = 'none';
                    // In a real app, you would show manager management interface
                    alert('Zonal Managers section would open here in a full application.');
                    break;
                case 'settings':
                    pageTitle.textContent = 'Settings';
                    dashboardCards.style.display = 'none';
                    // In a real app, you would show settings interface
                    alert('Settings section would open here in a full application.');
                    break;
            }
        }

        // Render complaint table
        function renderComplaintTable() {
            const tableBody = document.getElementById('complaintTableBody');
            tableBody.innerHTML = '';
            
            // Filter complaints based on severity
            let filteredComplaints = complaintsData;
            
            if (currentFilter !== "all") {
                filteredComplaints = complaintsData.filter(complaint => complaint.severity === currentFilter);
            }
            
            // Apply search filter if any
            const searchInput = document.getElementById('tableSearch');
            if (searchInput && searchInput.value) {
                const searchTerm = searchInput.value.toLowerCase();
                filteredComplaints = filteredComplaints.filter(complaint => 
                    complaint.id.toLowerCase().includes(searchTerm) ||
                    complaint.description.toLowerCase().includes(searchTerm) ||
                    complaint.type.toLowerCase().includes(searchTerm) ||
                    complaint.zone.toLowerCase().includes(searchTerm)
                );
            }
            
            filteredComplaints.forEach(complaint => {
                const row = document.createElement('tr');
                if (complaint.isSOS) row.classList.add('sos');
                
                // Determine severity class
                let severityClass = `severity-${complaint.severity}`;
                
                // Determine status class
                let statusClass = '';
                if (complaint.status === 'Pending') statusClass = 'status-pending';
                else if (complaint.status === 'Assigned') statusClass = 'status-assigned';
                else if (complaint.status === 'In Progress') statusClass = 'status-in-progress';
                else if (complaint.status === 'Resolved') statusClass = 'status-resolved';
                
                row.innerHTML = `
                    <td><strong>${complaint.id}</strong></td>
                    <td>${complaint.time}</td>
                    <td>${complaint.type}</td>
                    <td>${complaint.description}</td>
                    <td><span class="severity-badge ${severityClass}">${complaint.severity.toUpperCase()}</span></td>
                    <td><span class="status-badge ${statusClass}">${complaint.status}</span></td>
                    <td>${complaint.assignedTo}</td>
                    <td>
                        <div class="action-buttons-cell">
                            <button class="action-btn-small assign" onclick="openManagerModal('${complaint.id}')" title="Assign">
                                <i class="fas fa-user-tie"></i>
                            </button>
                            <button class="action-btn-small view" onclick="viewComplaintDetails('${complaint.id}')" title="View Details">
                                <i class="fas fa-eye"></i>
                            </button>
                            ${complaint.status !== 'Resolved' ? 
                                `<button class="action-btn-small resolve" onclick="resolveComplaint('${complaint.id}')" title="Mark as Resolved">
                                    <i class="fas fa-check"></i>
                                </button>` : ''
                            }
                            ${complaint.severity !== 'critical' ? 
                                `<button class="action-btn-small escalate" onclick="escalateComplaint('${complaint.id}')" title="Escalate to SOS">
                                    <i class="fas fa-exclamation-triangle"></i>
                                </button>` : ''
                            }
                        </div>
                    </td>
                `;
                
                tableBody.appendChild(row);
            });
        }

        // Update dashboard counts
        function updateDashboardCounts() {
            const totalComplaints = complaintsData.length;
            const sosCount = complaintsData.filter(c => c.isSOS).length;
            const pendingCount = complaintsData.filter(c => c.status === "Pending" || c.status === "Unassigned").length;
            const resolvedCount = complaintsData.filter(c => c.status === "Resolved").length;
            
            document.getElementById('totalComplaints').textContent = totalComplaints;
            document.getElementById('sosCount').textContent = sosCount;
            document.getElementById('pendingCount').textContent = pendingCount;
            document.getElementById('resolvedCount').textContent = resolvedCount;
        }

        // Setup event listeners
        function setupEventListeners() {
            // Severity filter buttons
            const filterButtons = document.querySelectorAll('.filter-btn');
            filterButtons.forEach(button => {
                button.addEventListener('click', function() {
                    // Remove active class from all buttons
                    filterButtons.forEach(btn => btn.classList.remove('active'));
                    
                    // Add active class to clicked button
                    this.classList.add('active');
                    
                    // Update current filter and render table
                    currentFilter = this.getAttribute('data-severity');
                    renderComplaintTable();
                });
            });
            
            // Search inputs
            const searchInputs = document.querySelectorAll('#searchComplaints, #tableSearch');
            searchInputs.forEach(input => {
                input.addEventListener('input', function() {
                    renderComplaintTable();
                });
            });
            
            // New complaint button
            const newComplaintBtn = document.getElementById('newComplaintBtn');
            newComplaintBtn.addEventListener('click', function() {
                document.getElementById('newComplaintForm').classList.add('active');
                document.getElementById('newComplaintForm').scrollIntoView({ behavior: 'smooth' });
            });
            
            // Complaint form submission
            const complaintForm = document.getElementById('complaintForm');
            complaintForm.addEventListener('submit', function(e) {
                e.preventDefault();
                submitNewComplaint();
            });
            
            // Notification bell
            const notificationBell = document.getElementById('notificationBell');
            notificationBell.addEventListener('click', function() {
                alert('You have 3 unread notifications:\n1. New SOS Alert\n2. Complaint #COMP-2023-0456 requires attention\n3. Weekly report is ready');
            });
        }

        // Initialize animations
        function initializeAnimations() {
            // Add animation classes to cards
            const cards = document.querySelectorAll('.card');
            cards.forEach((card, index) => {
                card.style.animationDelay = `${index * 0.1}s`;
            });
        }

        // Open manager assignment modal
        function openManagerModal(complaintId) {
            currentComplaintId = complaintId;
            document.getElementById('managerModal').classList.add('active');
        }

        // Open complaint details modal
        function viewComplaintDetails(complaintId) {
            currentComplaintId = complaintId;
            const complaint = complaintsData.find(c => c.id === complaintId);
            
            if (!complaint) return;
            
            const modalBody = document.getElementById('modalBody');
            modalBody.innerHTML = `
                <div class="complaint-detail">
                    <div class="detail-item">
                        <h4>Complaint ID</h4>
                        <p>${complaint.id}</p>
                    </div>
                    <div class="detail-item">
                        <h4>Type</h4>
                        <p>${complaint.type}</p>
                    </div>
                    <div class="detail-item">
                        <h4>Severity</h4>
                        <p><span class="severity-badge severity-${complaint.severity}">${complaint.severity.toUpperCase()}</span></p>
                    </div>
                    <div class="detail-item">
                        <h4>Status</h4>
                        <p><span class="status-badge status-${complaint.status.toLowerCase().replace(' ', '-')}">${complaint.status}</span></p>
                    </div>
                    <div class="detail-item">
                        <h4>Zone</h4>
                        <p>${complaint.zone}</p>
                    </div>
                    <div class="detail-item">
                        <h4>Assigned To</h4>
                        <p>${complaint.assignedTo}</p>
                    </div>
                    <div class="detail-item">
                        <h4>Complainant</h4>
                        <p>${complaint.complainant}</p>
                    </div>
                    <div class="detail-item">
                        <h4>Phone</h4>
                        <p>${complaint.phone}</p>
                    </div>
                    <div class="detail-item">
                        <h4>Email</h4>
                        <p>${complaint.email}</p>
                    </div>
                    <div class="detail-item">
                        <h4>Created At</h4>
                        <p>${complaint.createdAt}</p>
                    </div>
                    <div class="detail-item">
                        <h4>Last Updated</h4>
                        <p>${complaint.updatedAt}</p>
                    </div>
                </div>
                
                <div class="detail-item">
                    <h4>Description</h4>
                    <p>${complaint.description}</p>
                </div>
                
                <div class="action-buttons" style="margin-top: 30px;">
                    <button class="action-btn" onclick="openManagerModal('${complaint.id}')">
                        <i class="fas fa-user-tie"></i> Assign to Manager
                    </button>
                    ${complaint.status !== 'Resolved' ? 
                        `<button class="action-btn new-complaint" onclick="resolveComplaint('${complaint.id}')">
                            <i class="fas fa-check"></i> Mark as Resolved
                        </button>` : ''
                    }
                    <button class="action-btn" onclick="closeModal()">
                        <i class="fas fa-times"></i> Close
                    </button>
                </div>
            `;
            
            document.getElementById('modalTitle').textContent = `Complaint Details: ${complaint.id}`;
            document.getElementById('complaintModal').classList.add('active');
        }

        // Close any modal
        function closeModal() {
            const modals = document.querySelectorAll('.modal');
            modals.forEach(modal => modal.classList.remove('active'));
        }

        // Close new complaint form
        function closeNewComplaintForm() {
            document.getElementById('newComplaintForm').classList.remove('active');
            document.getElementById('complaintForm').reset();
        }

        // Submit new complaint
        function submitNewComplaint() {
            const type = document.getElementById('complaintType').value;
            const severity = document.getElementById('complaintSeverity').value;
            const zone = document.getElementById('complaintZone').value;
            const name = document.getElementById('complainantName').value;
            const phone = document.getElementById('complainantPhone').value;
            const email = document.getElementById('complainantEmail').value;
            const description = document.getElementById('complaintDescription').value;
            
            // Generate new ID
            const isSOS = severity === 'critical';
            const prefix = isSOS ? 'SOS' : 'COMP';
            const newId = `${prefix}-2023-${String(complaintsData.length + 1).padStart(4, '0')}`;
            
            // Current time
            const now = new Date();
            const timeString = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
            const dateString = now.toISOString().split('T')[0] + ' ' + timeString;
            
            // Create new complaint
            const newComplaint = {
                id: newId,
                time: timeString,
                type: type.charAt(0).toUpperCase() + type.slice(1),
                description: description,
                severity: severity,
                status: 'Unassigned',
                assignedTo: '-',
                isSOS: isSOS,
                zone: zone.toUpperCase(),
                complainant: name,
                phone: phone,
                email: email,
                createdAt: dateString,
                updatedAt: dateString
            };
            
            // Add to data
            complaintsData.unshift(newComplaint);
            
            // Update UI
            renderComplaintTable();
            updateDashboardCounts();
            
            // Show success message
            alert(`Complaint ${newId} has been registered successfully!`);
            
            // Close form
            closeNewComplaintForm();
            
            // If it's an SOS, trigger alert
            if (isSOS) {
                triggerSOSAlert(newComplaint);
            }
        }

        // Assign complaint to manager
        function assignToManager(managerName, zone) {
            if (!currentComplaintId) return;
            
            const complaint = complaintsData.find(c => c.id === currentComplaintId);
            if (complaint) {
                complaint.assignedTo = managerName;
                complaint.status = 'Assigned';
                complaint.updatedAt = new Date().toLocaleString();
                
                // Update UI
                renderComplaintTable();
                
                // Show confirmation
                alert(`Complaint ${currentComplaintId} assigned to ${managerName} (${zone}) successfully!`);
            }
            
            closeModal();
        }

        // Resolve complaint
        function resolveComplaint(complaintId) {
            const complaint = complaintsData.find(c => c.id === complaintId);
            if (complaint) {
                complaint.status = 'Resolved';
                complaint.updatedAt = new Date().toLocaleString();
                
                // Update UI
                renderComplaintTable();
                updateDashboardCounts();
                
                // Show confirmation
                alert(`Complaint ${complaintId} marked as resolved!`);
                
                // Close modal if open
                closeModal();
            }
        }

        // Escalate complaint to SOS
        function escalateComplaint(complaintId) {
            const complaint = complaintsData.find(c => c.id === complaintId);
            if (complaint) {
                complaint.severity = 'critical';
                complaint.isSOS = true;
                complaint.id = complaintId.replace('COMP', 'SOS');
                complaint.updatedAt = new Date().toLocaleString();
                
                // Update UI
                renderComplaintTable();
                updateDashboardCounts();
                
                // Trigger SOS alert
                triggerSOSAlert(complaint);
                
                // Show confirmation
                alert(`Complaint escalated to SOS status!`);
            }
        }

        // Open bulk assign modal
        function openBulkAssignModal() {
            alert('Bulk assignment feature would open here. You could select multiple complaints and assign them to a manager at once.');
        }

        // Simulate real-time updates
        function simulateRealTimeUpdates() {
            let updateCount = 0;
            
            // Add new complaints periodically
            setInterval(() => {
                if (updateCount < 8) {
                    // Add a new complaint
                    const types = ["Service", "Infrastructure", "Sanitation", "Security", "Noise Complaint", "Traffic"];
                    const severities = ["low", "medium", "high"];
                    const zones = ["Zone A", "Zone B", "Zone C", "Zone D"];
                    const statuses = ["Pending", "Unassigned"];
                    const descriptions = [
                        "Noise pollution from construction site after hours",
                        "Public transport delay reported by multiple commuters",
                        "Park maintenance required - broken benches and playground equipment",
                        "Traffic signal malfunction at busy intersection",
                        "Public WiFi not working in library area",
                        "Illegal dumping of construction materials",
                        "Stray animals causing nuisance in residential area",
                        "Waterlogging after rain in low-lying areas"
                    ];
                    
                    const newId = `COMP-2023-${String(complaintsData.length + 1).padStart(4, '0')}`;
                    const now = new Date();
                    const timeString = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
                    const dateString = now.toISOString().split('T')[0] + ' ' + timeString;
                    
                    const newComplaint = {
                        id: newId,
                        time: timeString,
                        type: types[Math.floor(Math.random() * types.length)],
                        description: descriptions[Math.floor(Math.random() * descriptions.length)],
                        severity: severities[Math.floor(Math.random() * severities.length)],
                        status: statuses[Math.floor(Math.random() * statuses.length)],
                        assignedTo: '-',
                        isSOS: false,
                        zone: zones[Math.floor(Math.random() * zones.length)],
                        complainant: 'Citizen',
                        phone: 'N/A',
                        email: 'N/A',
                        createdAt: dateString,
                        updatedAt: dateString
                    };
                    
                    complaintsData.unshift(newComplaint);
                    renderComplaintTable();
                    updateDashboardCounts();
                    
                    // Animate the new row
                    const newRow = document.querySelector('#complaintTableBody tr:first-child');
                    newRow.style.animation = 'fadeInRow 0.5s ease';
                    
                    updateCount++;
                }
            }, 15000); // Every 15 seconds
            
            // Simulate SOS alert every 45 seconds
            setInterval(() => {
                if (!sosAlertActive && Math.random() > 0.5) {
                    triggerRandomSOSAlert();
                }
            }, 45000);
        }

        // Trigger SOS alert
        function triggerSOSAlert(complaint) {
            sosAlertActive = true;
            
            // Update SOS banner
            const sosAlert = document.getElementById('sosAlert');
            const sosInfo = sosAlert.querySelector('.sos-info');
            const sosId = sosAlert.querySelector('.sos-id');
            
            sosInfo.innerHTML = `
                <h3>SOS ALERT - HIGH PRIORITY</h3>
                <p>${complaint.description}</p>
            `;
            sosId.textContent = `ID: ${complaint.id}`;
            
            // Show SOS banner
            sosAlert.classList.add('active');
            
            // Play SOS sound
            const sosSound = document.getElementById('sosSound');
            sosSound.currentTime = 0;
            sosSound.play().catch(e => console.log("Audio play failed:", e));
            
            // Auto-hide SOS banner after 20 seconds
            setTimeout(() => {
                sosAlert.classList.remove('active');
                sosAlertActive = false;
            }, 20000);
        }

        // Trigger random SOS alert
        function triggerRandomSOSAlert() {
            const sosTypes = [
                "Medical emergency in public space",
                "Major road accident with injuries",
                "Building collapse reported",
                "Gas leak in residential area",
                "Flooding in low-lying areas after heavy rain",
                "Civil disturbance in downtown area",
                "Major fire breakout in commercial building"
            ];
            
            const zones = ["Zone A", "Zone B", "Zone C", "Zone D"];
            const newId = `SOS-2023-${String(complaintsData.filter(c => c.isSOS).length + 13).padStart(4, '0')}`;
            const now = new Date();
            const timeString = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
            const dateString = now.toISOString().split('T')[0] + ' ' + timeString;
            
            const newSOS = {
                id: newId,
                time: timeString,
                type: "Emergency",
                description: sosTypes[Math.floor(Math.random() * sosTypes.length)],
                severity: "critical",
                status: "Unassigned",
                assignedTo: '-',
                isSOS: true,
                zone: zones[Math.floor(Math.random() * zones.length)],
                complainant: 'Anonymous',
                phone: 'N/A',
                email: 'N/A',
                createdAt: dateString,
                updatedAt: dateString
            };
            
            complaintsData.unshift(newSOS);
            renderComplaintTable();
            updateDashboardCounts();
            
            // Trigger alert
            triggerSOSAlert(newSOS);
        }

        // Close SOS alert manually
        window.closeSOSAlert = function() {
            document.getElementById('sosAlert').classList.remove('active');
            sosAlertActive = false;
        };