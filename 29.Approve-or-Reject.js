 // Global state
        let currentStatus = 'pending';
        let smsEnabled = true;
        let notificationCount = 5;
        let notifications = [];
        let activeDropdown = null;

        // Sample notifications data
        const sampleNotifications = [
            {
                id: 1,
                type: 'success',
                title: 'Vehicle Approved',
                message: 'Vehicle DL-01-AB-1234 has been approved successfully.',
                time: '10 minutes ago',
                read: false,
                icon: 'check-circle'
            },
            {
                id: 2,
                type: 'warning',
                title: 'Inspection Due',
                message: '3 vehicles are due for inspection this week.',
                time: '1 hour ago',
                read: false,
                icon: 'exclamation-triangle'
            },
            {
                id: 3,
                type: 'info',
                title: 'New Application',
                message: 'New vehicle application received for DL-02-CD-5678.',
                time: '2 hours ago',
                read: true,
                icon: 'info-circle'
            },
            {
                id: 4,
                type: 'error',
                title: 'System Maintenance',
                message: 'System maintenance scheduled for tonight 12 AM - 2 AM.',
                time: '5 hours ago',
                read: true,
                icon: 'tools'
            },
            {
                id: 5,
                type: 'success',
                title: 'SMS Sent Successfully',
                message: 'SMS notifications sent for vehicle DL-03-EF-9012.',
                time: '1 day ago',
                read: true,
                icon: 'paper-plane'
            }
        ];

        // Initialize the page
        document.addEventListener('DOMContentLoaded', function() {
            // Load notifications
            notifications = [...sampleNotifications];
            updateNotificationBadge();
            loadNotifications();
            
            // Update SMS preview
            updateSMSPreview();
            
            // Initialize dropdowns
            initializeDropdowns();
            
            // Add test notification after 3 seconds
            setTimeout(() => {
                addNewNotification('Vehicle Status Updated', 'Vehicle DL-01-AB-7890 status changed to PENDING APPROVAL', 'info');
            }, 3000);
        });

        // Initialize dropdown toggles
        function initializeDropdowns() {
            const notificationBtn = document.getElementById('notificationBtn');
            const notificationDropdown = document.getElementById('notificationDropdown');
            const profileBtn = document.getElementById('profileBtn');
            const profileDropdown = document.getElementById('profileDropdown');
            
            // Notification dropdown toggle
            notificationBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                toggleDropdown(notificationDropdown);
                if (notificationDropdown.classList.contains('active')) {
                    closeDropdown(profileDropdown);
                }
            });
            
            // Profile dropdown toggle
            profileBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                toggleDropdown(profileDropdown);
                if (profileDropdown.classList.contains('active')) {
                    closeDropdown(notificationDropdown);
                }
            });
            
            // Close dropdowns when clicking outside
            document.addEventListener('click', function(e) {
                if (!notificationBtn.contains(e.target) && !notificationDropdown.contains(e.target)) {
                    closeDropdown(notificationDropdown);
                }
                if (!profileBtn.contains(e.target) && !profileDropdown.contains(e.target)) {
                    closeDropdown(profileDropdown);
                }
            });
            
            // Mark all as read
            document.getElementById('markAllRead').addEventListener('click', markAllAsRead);
            
            // Logout button
            document.getElementById('logoutBtn').addEventListener('click', logout);
        }

        // Toggle dropdown
        function toggleDropdown(dropdown) {
            if (dropdown.classList.contains('active')) {
                dropdown.classList.remove('active');
            } else {
                dropdown.classList.add('active');
            }
        }

        // Close dropdown
        function closeDropdown(dropdown) {
            dropdown.classList.remove('active');
        }

        // Load notifications
        function loadNotifications() {
            const notificationList = document.getElementById('notificationList');
            notificationList.innerHTML = '';
            
            notifications.forEach(notification => {
                const notificationItem = document.createElement('div');
                notificationItem.className = `notification-item ${notification.read ? '' : 'unread'}`;
                notificationItem.dataset.id = notification.id;
                
                let iconClass = '';
                switch(notification.type) {
                    case 'success': iconClass = 'icon-success'; break;
                    case 'warning': iconClass = 'icon-warning'; break;
                    case 'error': iconClass = 'icon-error'; break;
                    default: iconClass = 'icon-info';
                }
                
                notificationItem.innerHTML = `
                    <div class="notification-icon ${iconClass}">
                        <i class="fas fa-${notification.icon}"></i>
                    </div>
                    <div class="notification-content">
                        <div class="notification-title">${notification.title}</div>
                        <div class="notification-message">${notification.message}</div>
                        <div class="notification-time">
                            <i class="far fa-clock"></i> ${notification.time}
                        </div>
                    </div>
                `;
                
                notificationItem.addEventListener('click', function() {
                    markAsRead(notification.id);
                });
                
                notificationList.appendChild(notificationItem);
            });
            
            // Update notification count
            updateNotificationBadge();
        }

        // Mark notification as read
        function markAsRead(id) {
            const notification = notifications.find(n => n.id === id);
            if (notification && !notification.read) {
                notification.read = true;
                updateNotificationBadge();
                loadNotifications();
            }
        }

        // Mark all notifications as read
        function markAllAsRead() {
            notifications.forEach(notification => {
                notification.read = true;
            });
            updateNotificationBadge();
            loadNotifications();
            showNotification('All notifications marked as read', 'success');
        }

        // Add new notification
        function addNewNotification(title, message, type = 'info') {
            const newNotification = {
                id: notifications.length + 1,
                type: type,
                title: title,
                message: message,
                time: 'Just now',
                read: false,
                icon: getIconForType(type)
            };
            
            notifications.unshift(newNotification);
            updateNotificationBadge();
            loadNotifications();
            
            // Show toast notification
            showNotification(title, type);
        }

        // Get icon for notification type
        function getIconForType(type) {
            switch(type) {
                case 'success': return 'check-circle';
                case 'warning': return 'exclamation-triangle';
                case 'error': return 'times-circle';
                default: return 'info-circle';
            }
        }

        // Update notification badge
        function updateNotificationBadge() {
            const unreadCount = notifications.filter(n => !n.read).length;
            const badge = document.getElementById('notificationCount');
            badge.textContent = unreadCount;
            
            if (unreadCount > 0) {
                badge.style.display = 'flex';
                // Add animation for new notifications
                if (unreadCount > parseInt(badge.textContent)) {
                    badge.style.animation = 'bounce 0.5s ease';
                    setTimeout(() => {
                        badge.style.animation = '';
                    }, 500);
                }
            } else {
                badge.style.display = 'none';
            }
        }

        // Show confirmation modal
        function showConfirmationModal(action) {
            const modal = document.getElementById('confirmationModal');
            const modalContent = document.getElementById('modalContent');
            
            let modalHTML = '';
            
            if (action === 'approve') {
                modalHTML = `
                    <div class="modal-header">
                        <div class="modal-icon">
                            <i class="fas fa-check-circle"></i>
                        </div>
                        <h3>Approve Vehicle</h3>
                    </div>
                    <div class="modal-body">
                        <p>You are about to <strong>APPROVE</strong> vehicle <strong>DL-01-AB-7890</strong>.</p>
                        <p style="margin-top: 1rem;">This will:</p>
                        <ul style="margin-left: 1.5rem; margin-top: 0.5rem;">
                            <li>Update vehicle status to <strong style="color: var(--accent-green);">APPROVED</strong></li>
                            <li>Send SMS notification to driver and admin</li>
                            <li>Generate approval certificate</li>
                            <li>Log this action in the system</li>
                        </ul>
                        <p style="margin-top: 1rem;">Are you sure you want to proceed?</p>
                    </div>
                    <div class="modal-actions">
                        <button class="modal-btn cancel" onclick="closeModal()">Cancel</button>
                        <button class="modal-btn confirm" onclick="updateVehicleStatus('approved')">Approve Vehicle</button>
                    </div>
                `;
                modalContent.className = 'modal-container modal-approve';
            } 
            else if (action === 'reject') {
                modalHTML = `
                    <div class="modal-header">
                        <div class="modal-icon">
                            <i class="fas fa-times-circle"></i>
                        </div>
                        <h3>Reject Application</h3>
                    </div>
                    <div class="modal-body">
                        <p>You are about to <strong>REJECT</strong> vehicle <strong>DL-01-AB-7890</strong> application.</p>
                        <p style="margin-top: 1rem;">This will:</p>
                        <ul style="margin-left: 1.5rem; margin-top: 0.5rem;">
                            <li>Update vehicle status to <strong style="color: var(--accent-red);">REJECTED</strong></li>
                            <li>Send rejection SMS to driver and admin</li>
                            <li>Require the applicant to reapply</li>
                            <li>Log this action in the system</li>
                        </ul>
                        <div style="margin-top: 1.5rem; padding: 1rem; background: #fff5f5; border-radius: 8px;">
                            <label for="rejectReason" style="font-weight: 600; color: var(--accent-red);">
                                <i class="fas fa-exclamation-triangle"></i> Reason for Rejection
                            </label>
                            <select id="rejectReason" style="width: 100%; padding: 0.8rem; margin-top: 0.5rem; border: 1px solid var(--medium-gray); border-radius: 6px;">
                                <option value="">Select a reason</option>
                                <option value="documents">Incomplete Documents</option>
                                <option value="verification">Failed Verification</option>
                                <option value="safety">Safety Standards Not Met</option>
                                <option value="insurance">Insurance Invalid/Expired</option>
                                <option value="other">Other</option>
                            </select>
                            <textarea id="otherReason" placeholder="Please provide details..." style="width: 100%; padding: 0.8rem; margin-top: 0.5rem; border: 1px solid var(--medium-gray); border-radius: 6px; display: none; min-height: 80px;"></textarea>
                        </div>
                        <p style="margin-top: 1rem;">Are you sure you want to proceed?</p>
                    </div>
                    <div class="modal-actions">
                        <button class="modal-btn cancel" onclick="closeModal()">Cancel</button>
                        <button class="modal-btn confirm" onclick="updateVehicleStatus('rejected')" style="background: var(--accent-red);">Reject Application</button>
                    </div>
                `;
                modalContent.className = 'modal-container modal-reject';
            }
            else if (action === 'suspend') {
                modalHTML = `
                    <div class="modal-header">
                        <div class="modal-icon">
                            <i class="fas fa-pause-circle"></i>
                        </div>
                        <h3>Suspend Vehicle</h3>
                    </div>
                    <div class="modal-body">
                        <p>You are about to <strong>SUSPEND</strong> vehicle <strong>DL-01-AB-7890</strong> temporarily.</p>
                        <p style="margin-top: 1rem;">This will:</p>
                        <ul style="margin-left: 1.5rem; margin-top: 0.5rem;">
                            <li>Update vehicle status to <strong style="color: var(--accent-purple);">SUSPENDED</strong></li>
                            <li>Send suspension SMS to driver and admin</li>
                            <li>Temporarily disable vehicle operations</li>
                            <li>Require review before reactivation</li>
                        </ul>
                        <div style="margin-top: 1.5rem; padding: 1rem; background: #faf5ff; border-radius: 8px;">
                            <label for="suspensionPeriod" style="font-weight: 600; color: var(--accent-purple);">
                                <i class="fas fa-calendar-alt"></i> Suspension Period
                            </label>
                            <select id="suspensionPeriod" style="width: 100%; padding: 0.8rem; margin-top: 0.5rem; border: 1px solid var(--medium-gray); border-radius: 6px;">
                                <option value="7">7 Days</option>
                                <option value="15">15 Days</option>
                                <option value="30">30 Days</option>
                                <option value="60">60 Days</option>
                                <option value="indefinite">Indefinite (Until Review)</option>
                            </select>
                        </div>
                        <p style="margin-top: 1rem;">Are you sure you want to proceed?</p>
                    </div>
                    <div class="modal-actions">
                        <button class="modal-btn cancel" onclick="closeModal()">Cancel</button>
                        <button class="modal-btn confirm" onclick="updateVehicleStatus('suspended')" style="background: var(--accent-purple);">Suspend Vehicle</button>
                    </div>
                `;
                modalContent.className = 'modal-container modal-reject';
            }
            
            modalContent.innerHTML = modalHTML;
            modal.classList.add('active');
            
            // Add event listener for reject reason dropdown
            if (action === 'reject') {
                document.getElementById('rejectReason').addEventListener('change', function() {
                    const otherReason = document.getElementById('otherReason');
                    otherReason.style.display = this.value === 'other' ? 'block' : 'none';
                });
            }
            
            // Prevent body scrolling
            document.body.style.overflow = 'hidden';
        }

        // Close modal
        function closeModal() {
            const modal = document.getElementById('confirmationModal');
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }

        // Update vehicle status
        function updateVehicleStatus(newStatus) {
            const previousStatus = currentStatus;
            currentStatus = newStatus;
            
            // Update status badge
            const statusBadge = document.querySelector('.status-badge');
            statusBadge.className = `status-badge status-${newStatus}`;
            
            let statusText = '';
            let icon = '';
            
            switch(newStatus) {
                case 'approved':
                    statusText = 'APPROVED';
                    icon = 'fas fa-check-circle';
                    break;
                case 'rejected':
                    statusText = 'REJECTED';
                    icon = 'fas fa-times-circle';
                    break;
                case 'suspended':
                    statusText = 'SUSPENDED';
                    icon = 'fas fa-pause-circle';
                    break;
                default:
                    statusText = 'PENDING';
                    icon = 'fas fa-clock';
            }
            
            statusBadge.innerHTML = `<i class="${icon}"></i> ${statusText}`;
            
            // Add animation to status badge
            statusBadge.style.animation = 'bounce 0.5s ease';
            setTimeout(() => {
                statusBadge.style.animation = '';
            }, 500);
            
            // Update SMS preview
            updateSMSPreview();
            
            // Send SMS notifications if enabled
            if (smsEnabled) {
                sendSMSNotifications(newStatus);
            }
            
            // Add to history timeline
            addToTimeline(newStatus, previousStatus);
            
            // Update stats
            updateStats(previousStatus, newStatus);
            
            // Add notification
            let notificationTitle = '';
            let notificationType = '';
            
            switch(newStatus) {
                case 'approved':
                    notificationTitle = 'Vehicle Approved';
                    notificationType = 'success';
                    break;
                case 'rejected':
                    notificationTitle = 'Vehicle Rejected';
                    notificationType = 'error';
                    break;
                case 'suspended':
                    notificationTitle = 'Vehicle Suspended';
                    notificationType = 'warning';
                    break;
            }
            
            addNewNotification(
                notificationTitle,
                `Vehicle DL-01-AB-7890 has been ${newStatus.toUpperCase()}. SMS notifications sent to driver and admin.`,
                notificationType
            );
            
            // Close modal
            closeModal();
        }

        // Toggle SMS notifications
        function toggleSMS() {
            const toggle = document.getElementById('smsToggle');
            smsEnabled = !smsEnabled;
            toggle.classList.toggle('active');
            
            // Update button state
            const testBtn = document.getElementById('testSmsBtn');
            if (!smsEnabled) {
                testBtn.disabled = true;
                testBtn.innerHTML = '<i class="fas fa-ban"></i> SMS Disabled';
                showNotification('🔕 SMS notifications disabled. No messages will be sent.', 'warning');
            } else {
                testBtn.disabled = false;
                testBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Test SMS';
                showNotification('🔔 SMS notifications enabled. Messages will be sent automatically.', 'success');
            }
        }

        // Update SMS preview
        function updateSMSPreview() {
            const preview = document.getElementById('smsStatusPreview');
            let statusText = '';
            let color = '';
            
            switch(currentStatus) {
                case 'approved':
                    statusText = 'APPROVED';
                    color = 'var(--accent-green)';
                    break;
                case 'rejected':
                    statusText = 'REJECTED';
                    color = 'var(--accent-red)';
                    break;
                case 'suspended':
                    statusText = 'SUSPENDED';
                    color = 'var(--accent-purple)';
                    break;
                default:
                    statusText = 'PENDING APPROVAL';
                    color = 'var(--accent-orange)';
            }
            
            preview.innerHTML = statusText;
            preview.style.color = color;
            
            // Update SMS content based on status
            const smsContent = document.querySelector('.sms-content');
            let smsMessage = '';
            
            if (currentStatus === 'approved') {
                smsMessage = `<strong>Police Dept:</strong> Congratulations! Your vehicle DL-01-AB-7890 has been <strong style="color: ${color};">APPROVED</strong>. You can now use your vehicle legally. Registration certificate will be mailed to your address.`;
            } else if (currentStatus === 'rejected') {
                smsMessage = `<strong>Police Dept:</strong> Your vehicle DL-01-AB-7890 application has been <strong style="color: ${color};">REJECTED</strong>. Please visit RTO office with required documents for clarification.`;
            } else if (currentStatus === 'suspended') {
                smsMessage = `<strong>Police Dept:</strong> Your vehicle DL-01-AB-7890 has been <strong style="color: ${color};">SUSPENDED</strong> temporarily. Please contact RTO office immediately for resolution.`;
            } else {
                smsMessage = `<strong>Police Dept:</strong> Your vehicle DL-01-AB-7890 status is <strong style="color: ${color};">PENDING APPROVAL</strong>. Please check the RTO portal for details.`;
            }
            
            smsMessage += `<div style="margin-top: 0.8rem; font-size: 0.9rem; color: var(--text-light);">
                <i class="fas fa-info-circle"></i> This is an automated message. Do not reply.
            </div>`;
            
            smsContent.innerHTML = smsMessage;
        }

        // Send SMS notifications
        function sendSMSNotifications(status) {
            const recipients = document.querySelectorAll('.sms-status');
            
            // Update SMS statuses
            recipients.forEach(recipient => {
                recipient.innerHTML = '<i class="fas fa-check-circle"></i> Sent';
                recipient.className = 'sms-status status-sent';
                
                // Add sending animation
                recipient.style.animation = 'pulse 1s ease';
                setTimeout(() => {
                    recipient.style.animation = '';
                }, 1000);
            });
            
            // Show SMS sent notification
            showNotification(`📱 SMS notifications sent to driver and admin`, 'success');
            
            // Log SMS sending
            console.log(`SMS notifications sent for status: ${status}`);
            console.log(`Recipients: Driver (+91 98765 43210), Admin (+91 11 2345 6789)`);
            console.log(`Timestamp: ${new Date().toISOString()}`);
        }

        // Send test SMS
        function sendTestSMS() {
            if (!smsEnabled) {
                showNotification('Please enable SMS notifications first', 'warning');
                return;
            }
            
            showNotification('📱 Test SMS sent to your registered number', 'info');
            
            // Simulate SMS sending
            const testBtn = document.getElementById('testSmsBtn');
            const originalText = testBtn.innerHTML;
            testBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            testBtn.disabled = true;
            
            setTimeout(() => {
                testBtn.innerHTML = originalText;
                testBtn.disabled = false;
                showNotification('✅ Test SMS delivered successfully', 'success');
            }, 1500);
        }

        // Add to timeline
        function addToTimeline(newStatus, previousStatus) {
            const timeline = document.querySelector('.history-timeline');
            
            let actionText = '';
            let icon = '';
            let color = '';
            
            switch(newStatus) {
                case 'approved':
                    actionText = 'Vehicle Approved';
                    icon = 'fas fa-check-circle';
                    color = 'var(--accent-green)';
                    break;
                case 'rejected':
                    actionText = 'Application Rejected';
                    icon = 'fas fa-times-circle';
                    color = 'var(--accent-red)';
                    break;
                case 'suspended':
                    actionText = 'Vehicle Suspended';
                    icon = 'fas fa-pause-circle';
                    color = 'var(--accent-purple)';
                    break;
            }
            
            const now = new Date();
            const timeString = now.toLocaleDateString('en-IN') + ', ' + now.toLocaleTimeString('en-IN', {hour: '2-digit', minute: '2-digit'});
            
            const timelineItem = document.createElement('div');
            timelineItem.className = 'timeline-item';
            timelineItem.innerHTML = `
                <div class="timeline-header">
                    <div class="timeline-title">
                        <i class="${icon}" style="color: ${color};"></i>
                        ${actionText}
                    </div>
                    <div class="timeline-time">${timeString}</div>
                </div>
                <div class="timeline-content">
                    Status changed from <strong>${previousStatus.toUpperCase()}</strong> to <strong>${newStatus.toUpperCase()}</strong>. 
                    Action performed by <strong>Insp. Rajesh Kumar</strong>. ${smsEnabled ? 'SMS notifications sent.' : ''}
                </div>
            `;
            
            // Add animation
            timelineItem.style.opacity = '0';
            timelineItem.style.transform = 'translateX(-20px)';
            
            timeline.insertBefore(timelineItem, timeline.firstChild);
            
            // Animate in
            setTimeout(() => {
                timelineItem.style.transition = 'all 0.5s ease';
                timelineItem.style.opacity = '1';
                timelineItem.style.transform = 'translateX(0)';
            }, 10);
        }

        // Update stats
        function updateStats(previousStatus, newStatus) {
            // Update pending count
            const pendingStat = document.querySelector('.stat-badge:nth-child(1) .number');
            const approvedStat = document.querySelector('.stat-badge:nth-child(2) .number');
            const rejectedStat = document.querySelector('.stat-badge:nth-child(3) .number');
            const suspendedStat = document.querySelector('.stat-badge:nth-child(4) .number');
            
            if (previousStatus === 'pending') {
                pendingStat.textContent = parseInt(pendingStat.textContent) - 1;
            }
            
            switch(newStatus) {
                case 'approved':
                    approvedStat.textContent = parseInt(approvedStat.textContent) + 1;
                    break;
                case 'rejected':
                    rejectedStat.textContent = parseInt(rejectedStat.textContent) + 1;
                    break;
                case 'suspended':
                    suspendedStat.textContent = parseInt(suspendedStat.textContent) + 1;
                    break;
            }
            
            // Add animation to updated stat
            const statToUpdate = document.querySelector(`.stat-badge:nth-child(${newStatus === 'approved' ? 2 : newStatus === 'rejected' ? 3 : 4})`);
            statToUpdate.style.animation = 'bounce 0.5s ease';
            setTimeout(() => {
                statToUpdate.style.animation = '';
            }, 500);
        }

        // Show notification toast
        function showNotification(message, type) {
            // Remove existing notifications
            const existingNotifications = document.querySelectorAll('.notification-toast');
            existingNotifications.forEach(notification => {
                notification.remove();
            });
            
            // Create notification element
            const notification = document.createElement('div');
            notification.className = 'notification-toast';
            
            // Set style based on type
            if (type === 'success') {
                notification.style.backgroundColor = 'rgba(56, 161, 105, 0.95)';
                notification.style.borderLeftColor = '#2f855a';
            } else if (type === 'error') {
                notification.style.backgroundColor = 'rgba(229, 62, 62, 0.95)';
                notification.style.borderLeftColor = '#c53030';
                notification.style.animation = 'slideInRight 0.4s ease, shake 0.5s ease 0.4s, fadeOut 0.4s ease 3.6s';
            } else if (type === 'warning') {
                notification.style.backgroundColor = 'rgba(221, 107, 32, 0.95)';
                notification.style.borderLeftColor = '#c05621';
            } else {
                notification.style.backgroundColor = 'rgba(49, 130, 206, 0.95)';
                notification.style.borderLeftColor = '#2b6cb0';
            }
            
            // Add icon
            let icon = '';
            if (type === 'success') icon = 'fas fa-check-circle';
            else if (type === 'error') icon = 'fas fa-exclamation-circle';
            else if (type === 'warning') icon = 'fas fa-exclamation-triangle';
            else icon = 'fas fa-info-circle';
            
            notification.innerHTML = `
                <i class="${icon}" style="font-size: 1.5rem;"></i>
                <div>${message}</div>
            `;
            
            document.body.appendChild(notification);
            
            // Remove notification after 4 seconds
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 4000);
        }

        // Logout function
        function logout() {
            if (confirm('Are you sure you want to logout?')) {
                showNotification('Logging out...', 'info');
                setTimeout(() => {
                    showNotification('Successfully logged out', 'success');
                    // In a real app, this would redirect to login page
                    console.log('User logged out');
                }, 1000);
            }
        }

        // Close modal on overlay click
        document.getElementById('confirmationModal').addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal();
            }
        });

        // Close modal on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeModal();
            }
        });