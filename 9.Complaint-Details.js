      // DOM Elements
        const forwardBtn = document.getElementById('forwardBtn');
        const resolveBtn = document.getElementById('resolveBtn');
        const rejectBtn = document.getElementById('rejectBtn');
        const modalOverlay = document.getElementById('modalOverlay');
        const modal = document.getElementById('modal');
        const modalTitle = document.getElementById('modalTitle');
        const modalMessage = document.getElementById('modalMessage');
        const modalIcon = document.getElementById('modalIcon');
        const confirmBtn = document.getElementById('confirmBtn');
        const cancelBtn = document.getElementById('cancelBtn');
        const departmentSelect = document.getElementById('department');
        const notesTextarea = document.getElementById('notes');
        const notificationList = document.getElementById('notificationList');
        const statusBadge = document.querySelector('.status-badge');
        const currentStatus = document.querySelector('.current-status');

        // Action configurations
        const actions = {
            forward: {
                title: 'Forward Complaint',
                icon: 'fa-share-alt',
                message: 'This complaint will be forwarded to another department for further investigation. Please select the department below.',
                color: '#4361ee',
                requireDepartment: true
            },
            resolve: {
                title: 'Resolve Complaint',
                icon: 'fa-check-circle',
                message: 'Mark this complaint as resolved. The passenger will receive a resolution notification with compensation details.',
                color: '#4cc9f0',
                requireDepartment: false
            },
            reject: {
                title: 'Reject Complaint',
                icon: 'fa-times-circle',
                message: 'Reject this complaint. You must provide a reason for rejection which will be shared with the passenger.',
                color: '#f72585',
                requireDepartment: false
            }
        };

        let currentAction = null;

        // Initialize
        document.addEventListener('DOMContentLoaded', function() {
            setupEventListeners();
            setupEvidenceItems();
        });

        // Setup event listeners
        function setupEventListeners() {
            // Action buttons
            forwardBtn.addEventListener('click', () => showModal('forward'));
            resolveBtn.addEventListener('click', () => showModal('resolve'));
            rejectBtn.addEventListener('click', () => showModal('reject'));

            // Modal buttons
            confirmBtn.addEventListener('click', confirmAction);
            cancelBtn.addEventListener('click', closeModal);

            // Close modal when clicking overlay
            modalOverlay.addEventListener('click', function(e) {
                if (e.target === modalOverlay) closeModal();
            });
        }

        // Setup evidence items
        function setupEvidenceItems() {
            const evidenceItems = document.querySelectorAll('.evidence-item');
            evidenceItems.forEach(item => {
                item.addEventListener('click', function() {
                    this.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        this.style.transform = '';
                    }, 200);
                    
                    showNotification('Evidence opened in full screen viewer');
                });
            });
        }

        // Show modal
        function showModal(action) {
            currentAction = action;
            const actionConfig = actions[action];

            // Update modal content
            modalTitle.textContent = actionConfig.title;
            modalIcon.className = `fas ${actionConfig.icon}`;
            modalMessage.textContent = actionConfig.message;
            
            // Update button color
            confirmBtn.style.background = actionConfig.color;
            
            // Show/hide department field based on action
            departmentSelect.parentElement.style.display = 
                actionConfig.requireDepartment ? 'block' : 'none';
            
            // Show modal
            modalOverlay.classList.add('active');
        }

        // Close modal
        function closeModal() {
            modalOverlay.classList.remove('active');
            currentAction = null;
            
            // Reset form
            departmentSelect.value = '';
            notesTextarea.value = '';
        }

        // Confirm action
        function confirmAction() {
            if (!currentAction) return;

            const actionConfig = actions[currentAction];
            
            // Validate department selection for forward action
            if (currentAction === 'forward' && !departmentSelect.value) {
                alert('Please select a department to forward the complaint to.');
                departmentSelect.focus();
                return;
            }

            // Update status
            updateStatus(currentAction);
            
            // Add notification
            addNotification(currentAction);
            
            // Close modal
            closeModal();
            
            // Show success message
            showNotification(`Complaint ${currentAction}ed successfully`);
        }

        // Update status
        function updateStatus(action) {
            let statusText, statusColor, statusIcon;
            
            switch(action) {
                case 'forward':
                    statusText = 'FORWARDED';
                    statusColor = '#4361ee';
                    statusIcon = 'fa-share-alt';
                    break;
                case 'resolve':
                    statusText = 'RESOLVED';
                    statusColor = '#4cc9f0';
                    statusIcon = 'fa-check-circle';
                    break;
                case 'reject':
                    statusText = 'REJECTED';
                    statusColor = '#f72585';
                    statusIcon = 'fa-times-circle';
                    break;
            }

            // Update status badge
            statusBadge.innerHTML = `
                <i class="fas ${statusIcon}"></i>
                <span>${statusText}</span>
            `;
            statusBadge.style.background = statusColor;
            statusBadge.style.color = 'white';

            // Update current status
            currentStatus.innerHTML = `
                <i class="fas ${statusIcon}"></i>
                <span>CURRENT STATUS: ${statusText}</span>
            `;
            currentStatus.style.background = `linear-gradient(135deg, ${statusColor}, ${statusColor}dd)`;
            
            // Add animation
            currentStatus.style.animation = 'pulse 1s';
            setTimeout(() => {
                currentStatus.style.animation = 'pulse 2s infinite';
            }, 1000);
        }

        // Add notification
        function addNotification(action) {
            const now = new Date();
            const timeString = now.toLocaleDateString('en-US', { 
                month: 'short', 
                day: 'numeric', 
                year: 'numeric' 
            }) + ' - ' + now.toLocaleTimeString('en-US', { 
                hour: '2-digit', 
                minute: '2-digit' 
            });

            let actionText = '';
            switch(action) {
                case 'forward':
                    actionText = `Complaint forwarded to ${departmentSelect.options[departmentSelect.selectedIndex].text}`;
                    break;
                case 'resolve':
                    actionText = 'Complaint marked as resolved. Passenger notified.';
                    break;
                case 'reject':
                    actionText = 'Complaint rejected. Passenger notified with reason.';
                    break;
            }

            const notificationItem = document.createElement('div');
            notificationItem.className = 'notification-item';
            notificationItem.innerHTML = `
                <div class="notification-time">${timeString}</div>
                <div class="notification-text">${actionText}</div>
            `;
            
            notificationList.prepend(notificationItem);
            
            // Add animation
            notificationItem.style.animation = 'slideInRight 0.5s ease';
        }

        // Show temporary notification
        function showNotification(message) {
            const notification = document.createElement('div');
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: var(--primary);
                color: white;
                padding: 15px 25px;
                border-radius: 10px;
                box-shadow: var(--shadow-heavy);
                z-index: 1001;
                animation: slideInRight 0.5s ease;
                display: flex;
                align-items: center;
                gap: 10px;
            `;
            
            notification.innerHTML = `
                <i class="fas fa-check-circle"></i>
                <span>${message}</span>
            `;
            
            document.body.appendChild(notification);
            
            // Remove after 3 seconds
            setTimeout(() => {
                notification.style.animation = 'slideInRight 0.5s ease reverse';
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 500);
            }, 3000);
        }