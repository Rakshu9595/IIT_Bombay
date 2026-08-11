   // Sample complaints data
        const complaints = [
            {
                id: "ZC-2023-001",
                title: "Garbage Accumulation in Park",
                zone: "Zone A - Residential",
                status: "pending",
                priority: "high",
                assignedDate: "2023-10-15",
                description: "Large amounts of garbage have been accumulating in Central Park for the past week. This is causing foul smell and attracting pests.",
                fullDescription: "Residents have reported that garbage has not been collected from Central Park for over a week. The situation is worsening with each passing day, creating health hazards for nearby residents and park visitors. Multiple complaints have been received from different residents in the area.",
                location: "Central Park, Block 5, Zone A",
                reportedBy: "Michael Chen",
                reportedDate: "2023-10-10",
                contact: "michael.chen@email.com | (555) 123-4567",
                images: [
                    "https://images.unsplash.com/photo-1586281380349-632531db7ed4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                    "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                ]
            },
            {
                id: "ZC-2023-002",
                title: "Street Light Not Working",
                zone: "Zone B - Commercial",
                status: "in-progress",
                priority: "medium",
                assignedDate: "2023-10-14",
                description: "Street light pole #23 on Maple Street has been non-functional for 3 days.",
                fullDescription: "The street light at pole #23 on Maple Street stopped working three days ago. This has created a safety concern for pedestrians and vehicles during nighttime. The issue appears to be electrical, possibly a faulty connection or broken bulb.",
                location: "Maple Street, Near Commercial Complex, Zone B",
                reportedBy: "Sarah Williams",
                reportedDate: "2023-10-12",
                contact: "sarahw@email.com | (555) 987-6543",
                images: [
                    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                ]
            },
            {
                id: "ZC-2023-003",
                title: "Water Pipeline Leakage",
                zone: "Zone C - Residential",
                status: "pending",
                priority: "high",
                assignedDate: "2023-10-16",
                description: "Continuous water leakage from main pipeline on Oak Avenue.",
                fullDescription: "A major water pipeline on Oak Avenue has been leaking for two days. Significant water wastage is occurring, and the area has become slippery, posing a risk to pedestrians. Immediate attention is required to prevent further water loss and potential damage to the road structure.",
                location: "Oak Avenue, Between 5th and 6th Street, Zone C",
                reportedBy: "Robert Garcia",
                reportedDate: "2023-10-14",
                contact: "robert.g@email.com | (555) 456-7890",
                images: [
                    "https://images.unsplash.com/photo-1621451537084-482c73073a0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                ]
            },
            {
                id: "ZC-2023-004",
                title: "Pothole on Main Road",
                zone: "Zone D - Mixed Use",
                status: "resolved",
                priority: "medium",
                assignedDate: "2023-10-10",
                description: "Large pothole causing traffic disruption on Main Road.",
                fullDescription: "A significant pothole has developed on Main Road near the intersection with 3rd Street. It's causing traffic disruptions and potential damage to vehicles. The pothole measures approximately 2 feet in diameter and 6 inches in depth.",
                location: "Main Road, Intersection with 3rd Street, Zone D",
                reportedBy: "Jennifer Lee",
                reportedDate: "2023-10-08",
                contact: "jlee@email.com | (555) 234-5678",
                images: [
                    "https://images.unsplash.com/photo-1542223762-4b4b1a6a4b6a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                ]
            },
            {
                id: "ZC-2023-005",
                title: "Illegal Parking Issue",
                zone: "Zone A - Residential",
                status: "in-progress",
                priority: "low",
                assignedDate: "2023-10-13",
                description: "Vehicles parked illegally blocking emergency access.",
                fullDescription: "Several vehicles are regularly parked illegally on Birch Street, blocking emergency vehicle access. This has been an ongoing issue for several weeks, with residents complaining about safety concerns.",
                location: "Birch Street, Near Fire Station, Zone A",
                reportedBy: "David Miller",
                reportedDate: "2023-10-10",
                contact: "davidm@email.com | (555) 876-5432",
                images: [
                    "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                ]
            },
            {
                id: "ZC-2023-006",
                title: "Drainage Blockage",
                zone: "Zone B - Commercial",
                status: "pending",
                priority: "medium",
                assignedDate: "2023-10-17",
                description: "Severe drainage blockage causing waterlogging.",
                fullDescription: "A major drainage blockage on Pine Street is causing waterlogging during rains. The blockage appears to be due to plastic waste and debris accumulation. This needs to be cleared before the next rainfall to prevent flooding.",
                location: "Pine Street, Commercial Area, Zone B",
                reportedBy: "Amanda Taylor",
                reportedDate: "2023-10-15",
                contact: "ataylor@email.com | (555) 345-6789",
                images: [
                    "https://images.unsplash.com/photo-1560493676-04071c5f467b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                ]
            }
        ];

        // DOM elements
        const complaintsTable = document.querySelector('tbody');
        const filterButtons = document.querySelectorAll('.filter-btn');
        const searchInput = document.querySelector('.search-box input');
        const complaintModal = document.getElementById('complaintModal');
        const closeModalBtn = document.getElementById('closeModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalBody = document.getElementById('modalBody');

        // Initialize the table with complaints
        function renderComplaints(complaintsArray = complaints) {
            complaintsTable.innerHTML = '';
            
            complaintsArray.forEach(complaint => {
                const row = document.createElement('tr');
                row.classList.add('complaint-row');
                row.setAttribute('data-id', complaint.id);
                
                // Format status badge
                let statusClass = '';
                let statusText = '';
                switch(complaint.status) {
                    case 'pending':
                        statusClass = 'status-pending';
                        statusText = 'Pending';
                        break;
                    case 'in-progress':
                        statusClass = 'status-in-progress';
                        statusText = 'In Progress';
                        break;
                    case 'resolved':
                        statusClass = 'status-resolved';
                        statusText = 'Resolved';
                        break;
                }
                
                // Format priority
                let priorityClass = '';
                let priorityText = '';
                switch(complaint.priority) {
                    case 'high':
                        priorityClass = 'priority-high';
                        priorityText = 'High';
                        break;
                    case 'medium':
                        priorityClass = 'priority-medium';
                        priorityText = 'Medium';
                        break;
                    case 'low':
                        priorityClass = 'priority-low';
                        priorityText = 'Low';
                        break;
                }
                
                // Format date
                const formattedDate = new Date(complaint.assignedDate).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                });
                
                row.innerHTML = `
                    <td class="complaint-id">${complaint.id}</td>
                    <td>${complaint.title}</td>
                    <td>${complaint.zone}</td>
                    <td><span class="status-badge ${statusClass}">${statusText}</span></td>
                    <td class="${priorityClass}">${priorityText}</td>
                    <td>${formattedDate}</td>
                    <td><button class="view-btn" data-id="${complaint.id}">View Details</button></td>
                `;
                
                complaintsTable.appendChild(row);
            });
            
            // Add event listeners to view buttons
            document.querySelectorAll('.view-btn').forEach(button => {
                button.addEventListener('click', function() {
                    const complaintId = this.getAttribute('data-id');
                    openComplaintDetails(complaintId);
                });
            });
        }

        // Open complaint details modal
        function openComplaintDetails(complaintId) {
            const complaint = complaints.find(c => c.id === complaintId);
            if (!complaint) return;
            
            // Set modal title
            modalTitle.textContent = `Complaint: ${complaint.id}`;
            
            // Format status and priority
            let statusText = '';
            switch(complaint.status) {
                case 'pending': statusText = 'Pending'; break;
                case 'in-progress': statusText = 'In Progress'; break;
                case 'resolved': statusText = 'Resolved'; break;
            }
            
            let priorityText = '';
            switch(complaint.priority) {
                case 'high': priorityText = 'High'; break;
                case 'medium': priorityText = 'Medium'; break;
                case 'low': priorityText = 'Low'; break;
            }
            
            // Format dates
            const assignedDate = new Date(complaint.assignedDate).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            
            const reportedDate = new Date(complaint.reportedDate).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            
            // Create images HTML
            let imagesHTML = '';
            if (complaint.images && complaint.images.length > 0) {
                imagesHTML = `
                    <div class="detail-item">
                        <h3>Attached Images</h3>
                        <div class="detail-images">
                            ${complaint.images.map(img => `<img src="${img}" alt="Complaint Image">`).join('')}
                        </div>
                    </div>
                `;
            }
            
            // Set modal body content
            modalBody.innerHTML = `
                <div class="detail-item">
                    <h3>Complaint Title</h3>
                    <p>${complaint.title}</p>
                </div>
                <div class="detail-item">
                    <h3>Description</h3>
                    <p>${complaint.fullDescription}</p>
                </div>
                <div class="detail-item">
                    <h3>Zone</h3>
                    <p>${complaint.zone}</p>
                </div>
                <div class="detail-item">
                    <h3>Location Details</h3>
                    <p>${complaint.location}</p>
                </div>
                <div class="detail-item">
                    <h3>Status</h3>
                    <p><span class="status-badge ${complaint.status === 'pending' ? 'status-pending' : complaint.status === 'in-progress' ? 'status-in-progress' : 'status-resolved'}">${statusText}</span></p>
                </div>
                <div class="detail-item">
                    <h3>Priority</h3>
                    <p class="${complaint.priority === 'high' ? 'priority-high' : complaint.priority === 'medium' ? 'priority-medium' : 'priority-low'}">${priorityText}</p>
                </div>
                <div class="detail-item">
                    <h3>Reported By</h3>
                    <p>${complaint.reportedBy}</p>
                </div>
                <div class="detail-item">
                    <h3>Contact Information</h3>
                    <p>${complaint.contact}</p>
                </div>
                <div class="detail-item">
                    <h3>Reported Date</h3>
                    <p>${reportedDate}</p>
                </div>
                <div class="detail-item">
                    <h3>Assigned Date</h3>
                    <p>${assignedDate}</p>
                </div>
                ${imagesHTML}
                <div class="action-buttons">
                    <button class="action-btn accept">Accept Complaint</button>
                    <button class="action-btn reject">Request More Info</button>
                </div>
            `;
            
            // Open modal
            complaintModal.classList.add('active');
            document.body.style.overflow = 'hidden';
            
            // Add event listeners to action buttons in modal
            document.querySelector('.action-btn.accept').addEventListener('click', function() {
                alert(`Complaint ${complaint.id} has been accepted. You are now responsible for resolving it.`);
                complaintModal.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
            
            document.querySelector('.action-btn.reject').addEventListener('click', function() {
                alert(`Request for more information has been sent to admin regarding complaint ${complaint.id}.`);
                complaintModal.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        }

        // Filter complaints by status
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                
                // Add active class to clicked button
                this.classList.add('active');
                
                const filter = this.textContent.toLowerCase();
                
                if (filter === 'all complaints') {
                    renderComplaints();
                    return;
                }
                
                let filteredComplaints = [];
                
                switch(filter) {
                    case 'pending':
                        filteredComplaints = complaints.filter(c => c.status === 'pending');
                        break;
                    case 'in progress':
                        filteredComplaints = complaints.filter(c => c.status === 'in-progress');
                        break;
                    case 'resolved':
                        filteredComplaints = complaints.filter(c => c.status === 'resolved');
                        break;
                    case 'high priority':
                        filteredComplaints = complaints.filter(c => c.priority === 'high');
                        break;
                    default:
                        filteredComplaints = complaints;
                }
                
                renderComplaints(filteredComplaints);
            });
        });

        // Search functionality
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase().trim();
            
            if (searchTerm === '') {
                renderComplaints();
                return;
            }
            
            const filteredComplaints = complaints.filter(complaint => {
                return (
                    complaint.id.toLowerCase().includes(searchTerm) ||
                    complaint.title.toLowerCase().includes(searchTerm) ||
                    complaint.zone.toLowerCase().includes(searchTerm) ||
                    complaint.description.toLowerCase().includes(searchTerm)
                );
            });
            
            renderComplaints(filteredComplaints);
        });

        // Close modal
        closeModalBtn.addEventListener('click', function() {
            complaintModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });

        // Close modal when clicking outside
        complaintModal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });

        // Initialize the table
        renderComplaints();
        
        // Add some animation to stat cards on load
        document.querySelectorAll('.stat-card').forEach((card, index) => {
            card.style.animationDelay = `${index * 0.1}s`;
        });