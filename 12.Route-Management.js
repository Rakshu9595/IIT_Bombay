 // Sample Routes Data
        const routes = [
            {
                id: 1,
                code: 'R001',
                name: 'Downtown Express',
                start: 'Central Station',
                destination: 'Business District',
                distance: '12.5 km',
                duration: '45 min',
                stops: 8,
                status: 'active',
                vehicles: ['BUS-001', 'BUS-003'],
                frequency: 'Every 15 min',
                passengers: '1,200 daily'
            },
            {
                id: 2,
                code: 'R042',
                name: 'Airport Shuttle',
                start: 'City Center',
                destination: 'International Airport',
                distance: '25.3 km',
                duration: '1.5 hours',
                stops: 5,
                status: 'active',
                vehicles: ['BUS-002'],
                frequency: 'Every 30 min',
                passengers: '850 daily'
            },
            {
                id: 3,
                code: 'R015',
                name: 'University Line',
                start: 'North Campus',
                destination: 'South Campus',
                distance: '8.7 km',
                duration: '35 min',
                stops: 10,
                status: 'active',
                vehicles: ['MINI-001', 'MINI-002'],
                frequency: 'Every 20 min',
                passengers: '2,100 daily'
            },
            {
                id: 4,
                code: 'R023',
                name: 'Medical Center Route',
                start: 'Main Hospital',
                destination: 'Medical Complex',
                distance: '6.2 km',
                duration: '25 min',
                stops: 6,
                status: 'active',
                vehicles: ['BUS-004'],
                frequency: 'Every 25 min',
                passengers: '950 daily'
            },
            {
                id: 5,
                code: 'R031',
                name: 'Shopping District',
                start: 'Mall Entrance',
                destination: 'Outlet Park',
                distance: '4.8 km',
                duration: '20 min',
                stops: 4,
                status: 'inactive',
                vehicles: ['MINI-002'],
                frequency: 'Every 40 min',
                passengers: '600 daily'
            },
            {
                id: 6,
                code: 'R008',
                name: 'Industrial Zone',
                start: 'Factory Gate',
                destination: 'Warehouse Area',
                distance: '18.9 km',
                duration: '55 min',
                stops: 7,
                status: 'pending',
                vehicles: ['BUS-001'],
                frequency: 'Every 45 min',
                passengers: '1,500 daily'
            }
        ];

        // Notification Data
        const notifications = [
            {
                id: 1,
                title: 'New Route Added',
                message: 'Route R042 - Airport Shuttle has been successfully added to the system.',
                time: '5 minutes ago',
                type: 'success',
                read: false
            },
            {
                id: 2,
                title: 'Route Update Required',
                message: 'Route R015 - University Line requires schedule adjustment due to ongoing construction.',
                time: '1 hour ago',
                type: 'warning',
                read: false
            },
            {
                id: 3,
                title: 'Vehicle Maintenance Alert',
                message: 'BUS-003 assigned to Route R001 requires immediate maintenance check.',
                time: '2 hours ago',
                type: 'danger',
                read: false
            },
            {
                id: 4,
                title: 'AI Optimization Complete',
                message: 'Route R023 has been optimized by AI, saving 15% travel time.',
                time: '5 hours ago',
                type: 'info',
                read: true
            },
            {
                id: 5,
                title: 'New Driver Assigned',
                message: 'Driver John Smith has been assigned to Route R001 starting tomorrow.',
                time: '1 day ago',
                type: 'info',
                read: true
            },
            {
                id: 6,
                title: 'System Backup Complete',
                message: 'Daily route database backup has been successfully completed.',
                time: '2 days ago',
                type: 'success',
                read: true
            }
        ];

        // Filter State
        let activeFilters = {
            status: ['active', 'inactive', 'pending'],
            search: ''
        };

        let currentRouteId = null;
        let stopCounter = 2;
        let notificationDropdownOpen = false;
        let profileDropdownOpen = false;

        // Initialize
        document.addEventListener('DOMContentLoaded', function() {
            createAnimatedBackground();
            loadRoutes();
            loadNotifications();
            setupEventListeners();
            makeStopsSortable();
            populateEditSelect();
            populateDeleteSelect();
            updateActiveFiltersDisplay();
            setupDropdownCloseListeners();
        });

        // Create animated background
        function createAnimatedBackground() {
            const bg = document.getElementById('routeBg');
            for (let i = 0; i < 5; i++) {
                const path = document.createElement('div');
                path.className = 'route-path';
                
                const width = Math.random() * 300 + 100;
                const height = Math.random() * 200 + 50;
                const left = Math.random() * 90;
                const top = Math.random() * 90;
                const rotation = Math.random() * 360;
                
                path.style.width = `${width}px`;
                path.style.height = `${height}px`;
                path.style.left = `${left}%`;
                path.style.top = `${top}%`;
                path.style.transform = `rotate(${rotation}deg)`;
                path.style.animationDelay = `${i * 0.5}s`;
                
                bg.appendChild(path);
            }
        }

        // Load notifications
        function loadNotifications() {
            const notificationList = document.getElementById('notificationList');
            const badge = document.querySelector('.notification-badge .badge');
            
            notificationList.innerHTML = '';
            
            // Count unread notifications
            const unreadCount = notifications.filter(n => !n.read).length;
            badge.textContent = unreadCount;
            
            // Display notifications
            notifications.forEach(notification => {
                const item = document.createElement('div');
                item.className = `notification-item notification-${notification.type} ${notification.read ? '' : 'unread'}`;
                item.dataset.id = notification.id;
                item.innerHTML = `
                    <div class="notification-icon">
                        <i class="fas fa-${getNotificationIcon(notification.type)}"></i>
                    </div>
                    <div class="notification-content">
                        <div class="notification-title">
                            <span>${notification.title}</span>
                            ${!notification.read ? '<span style="width: 8px; height: 8px; background: var(--primary); border-radius: 50%;"></span>' : ''}
                        </div>
                        <div class="notification-message">${notification.message}</div>
                        <div class="notification-time">${notification.time}</div>
                    </div>
                `;
                
                // Add click event to mark as read
                item.addEventListener('click', function() {
                    if (!notification.read) {
                        notification.read = true;
                        loadNotifications();
                    }
                });
                
                notificationList.appendChild(item);
            });
            
            // Show no notifications message if empty
            if (notifications.length === 0) {
                const noNotifications = document.createElement('div');
                noNotifications.className = 'no-results';
                noNotifications.style.padding = '40px 20px';
                noNotifications.innerHTML = `
                    <i class="fas fa-bell-slash"></i>
                    <h3>No Notifications</h3>
                    <p>You're all caught up!</p>
                `;
                notificationList.appendChild(noNotifications);
            }
        }

        // Get notification icon based on type
        function getNotificationIcon(type) {
            switch(type) {
                case 'success': return 'check-circle';
                case 'warning': return 'exclamation-triangle';
                case 'danger': return 'exclamation-circle';
                case 'info': return 'info-circle';
                default: return 'bell';
            }
        }

        // Load routes into grid with filtering
        function loadRoutes() {
            const grid = document.getElementById('routesGrid');
            grid.innerHTML = '';
            
            // Filter routes based on active filters
            const filteredRoutes = routes.filter(route => {
                // Check search filter
                if (activeFilters.search) {
                    const searchTerm = activeFilters.search.toLowerCase();
                    const routeText = `${route.code} ${route.name} ${route.start} ${route.destination}`.toLowerCase();
                    if (!routeText.includes(searchTerm)) {
                        return false;
                    }
                }
                
                // Check status filter
                if (!activeFilters.status.includes(route.status)) {
                    return false;
                }
                
                return true;
            });
            
            // Show no results message if no routes match
            if (filteredRoutes.length === 0) {
                const noResults = document.createElement('div');
                noResults.className = 'no-results';
                noResults.innerHTML = `
                    <i class="fas fa-route"></i>
                    <h3>No Routes Found</h3>
                    <p>Try adjusting your search or filters</p>
                    <button onclick="clearFilters()" style="margin-top: 20px; padding: 12px 30px; background: var(--gradient-primary); color: white; border: none; border-radius: 10px; font-weight: 600; cursor: pointer; transition: var(--transition);">
                        <i class="fas fa-times"></i>
                        CLEAR ALL FILTERS
                    </button>
                `;
                grid.appendChild(noResults);
                return;
            }
            
            // Display filtered routes
            filteredRoutes.forEach(route => {
                const card = document.createElement('div');
                card.className = 'route-card';
                card.dataset.id = route.id;
                
                let statusClass = 'status-active';
                if (route.status === 'inactive') statusClass = 'status-inactive';
                if (route.status === 'pending') statusClass = 'status-pending';
                
                card.innerHTML = `
                    <div class="route-status ${statusClass}">
                        ${route.status.toUpperCase()}
                    </div>
                    <div class="route-code">
                        <i class="fas fa-route"></i>
                        ${route.code}
                    </div>
                    <div class="route-name">${route.name}</div>
                    <div class="route-info">
                        <div class="info-item">
                            <i class="fas fa-map-pin"></i>
                            <div>
                                <div class="info-label">FROM</div>
                                <div class="info-value">${route.start}</div>
                            </div>
                        </div>
                        <div class="info-item">
                            <i class="fas fa-map-marker-alt"></i>
                            <div>
                                <div class="info-label">TO</div>
                                <div class="info-value">${route.destination}</div>
                            </div>
                        </div>
                        <div class="info-item">
                            <i class="fas fa-road"></i>
                            <div>
                                <div class="info-label">DISTANCE</div>
                                <div class="info-value">${route.distance}</div>
                            </div>
                        </div>
                        <div class="info-item">
                            <i class="fas fa-clock"></i>
                            <div>
                                <div class="info-label">DURATION</div>
                                <div class="info-value">${route.duration}</div>
                            </div>
                        </div>
                    </div>
                    <div class="route-actions">
                        <button class="action-btn edit-btn" onclick="editRoute(${route.id})">
                            <i class="fas fa-edit"></i>
                            EDIT
                        </button>
                        <button class="action-btn delete-btn" onclick="deleteRoutePrompt(${route.id})">
                            <i class="fas fa-trash"></i>
                            DELETE
                        </button>
                    </div>
                `;
                
                grid.appendChild(card);
            });
        }

        // Setup event listeners
        function setupEventListeners() {
            // Tab switching
            document.querySelectorAll('.tab-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    const tab = this.dataset.tab;
                    
                    // Update active tab
                    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                    this.classList.add('active');
                    
                    // Show corresponding form
                    document.querySelectorAll('.form-tab').forEach(form => form.style.display = 'none');
                    document.getElementById(tab + 'RouteForm').style.display = 'block';
                });
            });
            
            // Add stop button
            document.getElementById('addStopBtn').addEventListener('click', addNewStop);
            
            // AI optimization button
            document.getElementById('optimizeBtn').addEventListener('click', optimizeRoute);
            
            // Add route form submission
            document.getElementById('addRouteForm').addEventListener('submit', function(e) {
                e.preventDefault();
                saveNewRoute();
            });
            
            // Edit route selection
            document.getElementById('editRouteSelect').addEventListener('change', function() {
                if (this.value) {
                    loadRouteForEdit(this.value);
                }
            });
            
            // Edit form submission
            document.getElementById('editRouteForm').addEventListener('submit', function(e) {
                e.preventDefault();
                updateRoute();
            });
            
            // Cancel edit
            document.getElementById('cancelEdit').addEventListener('click', function() {
                document.querySelector('.tab-btn[data-tab="add"]').click();
            });
            
            // Delete route selection
            document.getElementById('deleteRouteSelect').addEventListener('change', function() {
                if (this.value) {
                    showDeleteConfirmation(this.value);
                }
            });
            
            // Delete confirmation checkbox
            document.getElementById('confirmDelete').addEventListener('change', function() {
                document.getElementById('deleteSubmitBtn').disabled = !this.checked;
            });
            
            // Delete form submission
            document.getElementById('deleteRouteForm').addEventListener('submit', function(e) {
                e.preventDefault();
                deleteRoute();
            });
            
            // Cancel delete
            document.getElementById('cancelDelete').addEventListener('click', function() {
                document.querySelector('.tab-btn[data-tab="add"]').click();
            });
            
            // Search functionality
            document.getElementById('searchRoutes').addEventListener('input', function() {
                activeFilters.search = this.value;
                loadRoutes();
                updateActiveFiltersDisplay();
            });
            
            // Filter button
            document.getElementById('filterBtn').addEventListener('click', showFilterModal);
            
            // Close modal
            document.getElementById('closeModal').addEventListener('click', function() {
                document.getElementById('successModal').classList.remove('active');
            });
            
            // Stop actions
            document.addEventListener('click', function(e) {
                if (e.target.closest('.stop-action-btn')) {
                    const btn = e.target.closest('.stop-action-btn');
                    const action = btn.querySelector('i').className;
                    const stopItem = btn.closest('.stop-item');
                    
                    if (action.includes('fa-trash')) {
                        if (confirm('Delete this stop?')) {
                            stopItem.remove();
                        }
                    } else if (action.includes('fa-edit')) {
                        editStop(stopItem);
                    }
                }
            });
            
            // Notification bell click
            document.getElementById('notificationBell').addEventListener('click', function(e) {
                e.stopPropagation();
                toggleNotificationDropdown();
            });
            
            // Mark all as read
            document.getElementById('markAllRead').addEventListener('click', function(e) {
                e.stopPropagation();
                markAllNotificationsRead();
            });
            
            // Clear notifications
            document.getElementById('clearNotifications').addEventListener('click', function(e) {
                e.stopPropagation();
                clearAllNotifications();
            });
            
            // Profile dropdown click
            document.getElementById('profileDropdown').addEventListener('click', function(e) {
                e.stopPropagation();
                toggleProfileDropdown();
            });
        }

        // Setup dropdown close listeners
        function setupDropdownCloseListeners() {
            // Close dropdowns when clicking outside
            document.addEventListener('click', function(e) {
                if (!e.target.closest('.notification-badge') && !e.target.closest('.notification-dropdown')) {
                    closeNotificationDropdown();
                }
                if (!e.target.closest('.profile-dropdown') && !e.target.closest('.profile-menu')) {
                    closeProfileDropdown();
                }
            });
            
            // Close dropdowns with escape key
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape') {
                    closeNotificationDropdown();
                    closeProfileDropdown();
                }
            });
        }

        // Toggle notification dropdown
        function toggleNotificationDropdown() {
            const dropdown = document.getElementById('notificationDropdown');
            const backdrop = document.getElementById('dropdownBackdrop');
            
            if (notificationDropdownOpen) {
                dropdown.classList.remove('active');
                backdrop.classList.remove('active');
            } else {
                // Close profile dropdown if open
                closeProfileDropdown();
                
                dropdown.classList.add('active');
                backdrop.classList.add('active');
            }
            
            notificationDropdownOpen = !notificationDropdownOpen;
        }

        // Close notification dropdown
        function closeNotificationDropdown() {
            const dropdown = document.getElementById('notificationDropdown');
            const backdrop = document.getElementById('dropdownBackdrop');
            
            dropdown.classList.remove('active');
            backdrop.classList.remove('active');
            notificationDropdownOpen = false;
        }

        // Toggle profile dropdown
        function toggleProfileDropdown() {
            const menu = document.getElementById('profileMenu');
            const backdrop = document.getElementById('dropdownBackdrop');
            
            if (profileDropdownOpen) {
                menu.classList.remove('active');
                backdrop.classList.remove('active');
            } else {
                // Close notification dropdown if open
                closeNotificationDropdown();
                
                menu.classList.add('active');
                backdrop.classList.add('active');
            }
            
            profileDropdownOpen = !profileDropdownOpen;
        }

        // Close profile dropdown
        function closeProfileDropdown() {
            const menu = document.getElementById('profileMenu');
            const backdrop = document.getElementById('dropdownBackdrop');
            
            menu.classList.remove('active');
            backdrop.classList.remove('active');
            profileDropdownOpen = false;
        }

        // Mark all notifications as read
        function markAllNotificationsRead() {
            notifications.forEach(notification => {
                notification.read = true;
            });
            loadNotifications();
        }

        // Clear all notifications
        function clearAllNotifications() {
            if (confirm('Clear all notifications?')) {
                notifications.length = 0;
                loadNotifications();
            }
        }

        // Make stops sortable
        function makeStopsSortable() {
            const stopsList = document.getElementById('stopsList');
            new Sortable(stopsList, {
                animation: 150,
                ghostClass: 'sortable-ghost',
                onEnd: function() {
                    updateStopNumbers();
                }
            });
        }

        // Add new stop
        function addNewStop() {
            stopCounter++;
            const stopsList = document.getElementById('stopsList');
            const stopItem = document.createElement('div');
            stopItem.className = 'stop-item';
            stopItem.innerHTML = `
                <i class="fas fa-circle"></i>
                <div class="stop-info">
                    <div class="stop-name">Stop ${stopCounter}</div>
                    <div class="stop-time">Arrival: --:--</div>
                </div>
                <div class="stop-actions">
                    <button type="button" class="stop-action-btn">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button type="button" class="stop-action-btn">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            stopsList.appendChild(stopItem);
            
            // Animate new stop
            stopItem.style.opacity = '0';
            stopItem.style.transform = 'translateY(20px)';
            setTimeout(() => {
                stopItem.style.transition = 'all 0.3s ease';
                stopItem.style.opacity = '1';
                stopItem.style.transform = 'translateY(0)';
            }, 10);
        }

        // Edit stop
        function editStop(stopItem) {
            const name = prompt('Enter stop name:', stopItem.querySelector('.stop-name').textContent);
            const time = prompt('Enter arrival time (e.g., 06:15 AM):', stopItem.querySelector('.stop-time').textContent.split(': ')[1]);
            
            if (name) {
                stopItem.querySelector('.stop-name').textContent = name;
            }
            if (time) {
                stopItem.querySelector('.stop-time').textContent = `Arrival: ${time}`;
            }
        }

        // Update stop numbers
        function updateStopNumbers() {
            const stops = document.querySelectorAll('#stopsList .stop-item');
            stops.forEach((stop, index) => {
                stop.querySelector('.stop-name').textContent = `Stop ${index + 1}`;
            });
            stopCounter = stops.length;
        }

        // AI Route Optimization
        function optimizeRoute() {
            const optimizeBtn = document.getElementById('optimizeBtn');
            const originalText = optimizeBtn.innerHTML;
            
            // Show loading state
            optimizeBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> OPTIMIZING...';
            optimizeBtn.disabled = true;
            
            // Simulate AI processing
            setTimeout(() => {
                // Simulate optimization results
                const stopsList = document.getElementById('stopsList');
                const stops = Array.from(stopsList.children);
                
                // Shuffle stops to simulate reordering
                for (let i = stops.length - 1; i > 0; i--) {
                    const j = Math.floor(Math.random() * (i + 1));
                    stopsList.insertBefore(stops[j], stops[i]);
                }
                
                // Update stop numbers
                updateStopNumbers();
                
                // Add notification
                addNotification({
                    title: 'AI Optimization Complete',
                    message: 'Route has been optimized by AI, saving 15% travel time.',
                    type: 'success'
                });
                
                // Reset button
                optimizeBtn.innerHTML = originalText;
                optimizeBtn.disabled = false;
                
                // Add optimization details
                const aiSection = document.querySelector('.ai-optimization');
                const details = document.createElement('div');
                details.style.marginTop = '15px';
                details.style.padding = '15px';
                details.style.background = 'rgba(16, 185, 129, 0.1)';
                details.style.borderRadius = '8px';
                details.style.fontSize = '14px';
                details.innerHTML = `
                    <div style="font-weight: 700; color: var(--secondary); margin-bottom: 5px;">
                        <i class="fas fa-chart-line"></i> Optimization Results:
                    </div>
                    <div style="color: #374151;">
                        • 15% reduction in travel time<br>
                        • 20% fuel efficiency improvement<br>
                        • Optimized for current traffic patterns
                    </div>
                `;
                aiSection.appendChild(details);
            }, 2000);
        }

        // Add new notification
        function addNotification(notificationData) {
            const newNotification = {
                id: notifications.length + 1,
                title: notificationData.title,
                message: notificationData.message,
                time: 'Just now',
                type: notificationData.type || 'info',
                read: false
            };
            
            notifications.unshift(newNotification);
            loadNotifications();
            
            // Show notification toast
            showNotificationToast(newNotification);
        }

        // Show notification toast
        function showNotificationToast(notification) {
            const toast = document.createElement('div');
            toast.style.cssText = `
                position: fixed;
                bottom: 30px;
                right: 30px;
                background: white;
                border-radius: 12px;
                box-shadow: var(--shadow-heavy);
                padding: 20px;
                width: 350px;
                z-index: 1000;
                animation: slideIn 0.3s ease;
                display: flex;
                gap: 15px;
                align-items: flex-start;
                border-left: 4px solid ${getNotificationColor(notification.type)};
            `;
            
            toast.innerHTML = `
                <div style="width: 40px; height: 40px; background: ${getNotificationColor(notification.type)}20; border-radius: 8px; display: flex; align-items: center; justify-content: center; color: ${getNotificationColor(notification.type)};">
                    <i class="fas fa-${getNotificationIcon(notification.type)}"></i>
                </div>
                <div style="flex: 1;">
                    <div style="font-weight: 600; color: var(--dark); margin-bottom: 5px;">${notification.title}</div>
                    <div style="font-size: 14px; color: #6B7280; margin-bottom: 8px;">${notification.message}</div>
                    <div style="font-size: 12px; color: #9CA3AF;">${notification.time}</div>
                </div>
                <button style="background: none; border: none; color: #9CA3AF; cursor: pointer; padding: 5px;">
                    <i class="fas fa-times"></i>
                </button>
            `;
            
            document.body.appendChild(toast);
            
            // Close button
            toast.querySelector('button').addEventListener('click', function() {
                toast.style.animation = 'slideIn 0.3s ease reverse';
                setTimeout(() => {
                    document.body.removeChild(toast);
                }, 300);
            });
            
            // Auto remove after 5 seconds
            setTimeout(() => {
                if (document.body.contains(toast)) {
                    toast.style.animation = 'slideIn 0.3s ease reverse';
                    setTimeout(() => {
                        if (document.body.contains(toast)) {
                            document.body.removeChild(toast);
                        }
                    }, 300);
                }
            }, 5000);
        }

        // Get notification color based on type
        function getNotificationColor(type) {
            switch(type) {
                case 'success': return '#10B981';
                case 'warning': return '#F59E0B';
                case 'danger': return '#EF4444';
                case 'info': return '#3B82F6';
                default: return '#6B7280';
            }
        }

        // Save new route
        function saveNewRoute() {
            const form = document.getElementById('addRouteForm');
            const formData = new FormData(form);
            
            // Create new route object
            const newRoute = {
                id: routes.length + 1,
                code: form.querySelector('input[type="text"]').value,
                name: form.querySelectorAll('input[type="text"]')[1].value,
                start: form.querySelectorAll('input[type="text"]')[2].value,
                destination: form.querySelectorAll('input[type="text"]')[3].value,
                distance: form.querySelector('input[type="number"]').value + ' km',
                duration: form.querySelectorAll('input[type="text"]')[4].value,
                stops: document.querySelectorAll('#stopsList .stop-item').length,
                status: form.querySelector('input[name="status"]:checked').value,
                vehicles: Array.from(form.querySelector('select').selectedOptions).map(opt => opt.value),
                frequency: 'Every 15 min',
                passengers: '0 daily'
            };
            
            // Add to routes array
            routes.push(newRoute);
            
            // Update UI
            loadRoutes();
            populateEditSelect();
            populateDeleteSelect();
            
            // Add notification
            addNotification({
                title: 'New Route Added',
                message: `Route ${newRoute.code} - ${newRoute.name} has been successfully added.`,
                type: 'success'
            });
            
            // Show success modal
            showSuccessModal('Route Added Successfully', newRoute);
            
            // Reset form
            form.reset();
            document.getElementById('stopsList').innerHTML = `
                <div class="stop-item">
                    <i class="fas fa-circle"></i>
                    <div class="stop-info">
                        <div class="stop-name">Stop 1</div>
                        <div class="stop-time">Departure: 06:00 AM</div>
                    </div>
                    <div class="stop-actions">
                        <button type="button" class="stop-action-btn">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button type="button" class="stop-action-btn">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
            stopCounter = 1;
        }

        // Populate edit select
        function populateEditSelect() {
            const select = document.getElementById('editRouteSelect');
            select.innerHTML = '<option value="">Select a route to edit...</option>';
            
            routes.forEach(route => {
                const option = document.createElement('option');
                option.value = route.id;
                option.textContent = `${route.code} - ${route.name}`;
                select.appendChild(option);
            });
        }

        // Populate delete select
        function populateDeleteSelect() {
            const select = document.getElementById('deleteRouteSelect');
            select.innerHTML = '<option value="">Select a route to delete...</option>';
            
            routes.forEach(route => {
                const option = document.createElement('option');
                option.value = route.id;
                option.textContent = `${route.code} - ${route.name}`;
                select.appendChild(option);
            });
        }

        // Load route for editing
        function loadRouteForEdit(routeId) {
            const route = routes.find(r => r.id == routeId);
            if (!route) return;
            
            currentRouteId = routeId;
            
            const formContent = document.getElementById('editFormContent');
            formContent.innerHTML = `
                <div class="form-group">
                    <label>
                        <i class="fas fa-hashtag"></i>
                        ROUTE CODE
                    </label>
                    <input type="text" class="form-control" value="${route.code}" required>
                </div>
                
                <div class="form-group">
                    <label>
                        <i class="fas fa-signature"></i>
                        ROUTE NAME
                    </label>
                    <input type="text" class="form-control" value="${route.name}" required>
                </div>
                
                <div class="form-group">
                    <label>
                        <i class="fas fa-map-pin"></i>
                        STARTING POINT
                    </label>
                    <input type="text" class="form-control" value="${route.start}" required>
                </div>
                
                <div class="form-group">
                    <label>
                        <i class="fas fa-map-marker-alt"></i>
                        DESTINATION
                    </label>
                    <input type="text" class="form-control" value="${route.destination}" required>
                </div>
                
                <div class="form-group">
                    <label>
                        <i class="fas fa-road"></i>
                        TOTAL DISTANCE (KM)
                    </label>
                    <input type="text" class="form-control" value="${route.distance.replace(' km', '')}" required>
                </div>
                
                <div class="form-group">
                    <label>
                        <i class="fas fa-clock"></i>
                        ESTIMATED DURATION
                    </label>
                    <input type="text" class="form-control" value="${route.duration}" required>
                </div>
                
                <div class="form-group">
                    <label>
                        <i class="fas fa-toggle-on"></i>
                        ROUTE STATUS
                    </label>
                    <div style="display: flex; gap: 20px; margin-top: 10px;">
                        <label style="display: flex; align-items: center; gap: 10px;">
                            <input type="radio" name="editStatus" value="active" ${route.status === 'active' ? 'checked' : ''}>
                            <span>Active</span>
                        </label>
                        <label style="display: flex; align-items: center; gap: 10px;">
                            <input type="radio" name="editStatus" value="inactive" ${route.status === 'inactive' ? 'checked' : ''}>
                            <span>Inactive</span>
                        </label>
                        <label style="display: flex; align-items: center; gap: 10px;">
                            <input type="radio" name="editStatus" value="pending" ${route.status === 'pending' ? 'checked' : ''}>
                            <span>Pending</span>
                        </label>
                    </div>
                </div>
            `;
            
            formContent.style.display = 'block';
        }

        // Update route
        function updateRoute() {
            const route = routes.find(r => r.id == currentRouteId);
            if (!route) return;
            
            const formContent = document.getElementById('editFormContent');
            const inputs = formContent.querySelectorAll('input');
            
            // Update route data
            route.code = inputs[0].value;
            route.name = inputs[1].value;
            route.start = inputs[2].value;
            route.destination = inputs[3].value;
            route.distance = inputs[4].value + ' km';
            route.duration = inputs[5].value;
            route.status = formContent.querySelector('input[name="editStatus"]:checked').value;
            
            // Update UI
            loadRoutes();
            populateEditSelect();
            populateDeleteSelect();
            
            // Add notification
            addNotification({
                title: 'Route Updated',
                message: `Route ${route.code} - ${route.name} has been successfully updated.`,
                type: 'success'
            });
            
            // Show success modal
            showSuccessModal('Route Updated Successfully', route);
            
            // Switch back to add tab
            document.querySelector('.tab-btn[data-tab="add"]').click();
        }

        // Show delete confirmation
        function showDeleteConfirmation(routeId) {
            const route = routes.find(r => r.id == routeId);
            if (!route) return;
            
            currentRouteId = routeId;
            
            const details = document.getElementById('deleteRouteDetails');
            details.innerHTML = `
                <div>Code: <strong>${route.code}</strong></div>
                <div>Name: <strong>${route.name}</strong></div>
                <div>Route: <strong>${route.start} → ${route.destination}</strong></div>
                <div>Status: <strong>${route.status.toUpperCase()}</strong></div>
                <div>Daily Passengers: <strong>${route.passengers}</strong></div>
            `;
            
            document.getElementById('deleteConfirmation').style.display = 'block';
            document.getElementById('confirmDelete').checked = false;
            document.getElementById('deleteSubmitBtn').disabled = true;
        }

        // Delete route
        function deleteRoute() {
            const routeIndex = routes.findIndex(r => r.id == currentRouteId);
            if (routeIndex === -1) return;
            
            const deletedRoute = routes[routeIndex];
            
            // Remove from array
            routes.splice(routeIndex, 1);
            
            // Update UI
            loadRoutes();
            populateEditSelect();
            populateDeleteSelect();
            
            // Add notification
            addNotification({
                title: 'Route Deleted',
                message: `Route ${deletedRoute.code} - ${deletedRoute.name} has been permanently deleted.`,
                type: 'danger'
            });
            
            // Show success modal
            showSuccessModal('Route Deleted Successfully', deletedRoute);
            
            // Reset delete form
            document.getElementById('deleteRouteSelect').value = '';
            document.getElementById('deleteConfirmation').style.display = 'none';
            
            // Switch back to add tab
            document.querySelector('.tab-btn[data-tab="add"]').click();
        }

        // Edit route from card
        function editRoute(routeId) {
            document.querySelector('.tab-btn[data-tab="edit"]').click();
            document.getElementById('editRouteSelect').value = routeId;
            loadRouteForEdit(routeId);
        }

        // Delete route prompt from card
        function deleteRoutePrompt(routeId) {
            document.querySelector('.tab-btn[data-tab="delete"]').click();
            document.getElementById('deleteRouteSelect').value = routeId;
            showDeleteConfirmation(routeId);
        }

        // Show filter modal
        function showFilterModal() {
            // Create modal overlay
            const backdrop = document.createElement('div');
            backdrop.className = 'modal-backdrop';
            
            // Create filter modal
            const modal = document.createElement('div');
            modal.className = 'filter-modal';
            modal.innerHTML = `
                <div class="filter-modal-header">
                    <h3>
                        <i class="fas fa-filter"></i>
                        FILTER ROUTES
                    </h3>
                    <button class="filter-close">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="filter-group">
                    <label>STATUS FILTER</label>
                    <div class="filter-options" id="statusFilters">
                        <div class="filter-option ${activeFilters.status.includes('active') ? 'active' : ''}" data-value="active">
                            <i class="fas fa-check-circle"></i>
                            Active
                        </div>
                        <div class="filter-option ${activeFilters.status.includes('inactive') ? 'active' : ''}" data-value="inactive">
                            <i class="fas fa-times-circle"></i>
                            Inactive
                        </div>
                        <div class="filter-option ${activeFilters.status.includes('pending') ? 'active' : ''}" data-value="pending">
                            <i class="fas fa-clock"></i>
                            Pending
                        </div>
                    </div>
                </div>
                <div class="filter-actions">
                    <button class="filter-apply" id="applyFilters">
                        <i class="fas fa-check"></i>
                        APPLY FILTERS
                    </button>
                    <button class="filter-reset" id="resetFilters">
                        <i class="fas fa-redo"></i>
                        RESET
                    </button>
                </div>
            `;
            
            document.body.appendChild(backdrop);
            document.body.appendChild(modal);
            
            // Event listeners for filter modal
            const closeBtn = modal.querySelector('.filter-close');
            const applyBtn = modal.querySelector('#applyFilters');
            const resetBtn = modal.querySelector('#resetFilters');
            const filterOptions = modal.querySelectorAll('.filter-option');
            
            // Close modal
            function closeModal() {
                document.body.removeChild(backdrop);
                document.body.removeChild(modal);
            }
            
            // Toggle filter option
            filterOptions.forEach(option => {
                option.addEventListener('click', function() {
                    this.classList.toggle('active');
                });
            });
            
            // Apply filters
            applyBtn.addEventListener('click', function() {
                const selectedStatuses = Array.from(modal.querySelectorAll('.filter-option.active'))
                    .map(opt => opt.dataset.value);
                
                activeFilters.status = selectedStatuses;
                loadRoutes();
                updateActiveFiltersDisplay();
                closeModal();
            });
            
            // Reset filters
            resetBtn.addEventListener('click', function() {
                activeFilters.status = ['active', 'inactive', 'pending'];
                activeFilters.search = '';
                document.getElementById('searchRoutes').value = '';
                loadRoutes();
                updateActiveFiltersDisplay();
                closeModal();
            });
            
            // Close on backdrop click
            backdrop.addEventListener('click', closeModal);
            closeBtn.addEventListener('click', closeModal);
            
            // Close on escape key
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape') {
                    closeModal();
                }
            });
        }

        // Update active filters display
        function updateActiveFiltersDisplay() {
            const activeFiltersDiv = document.getElementById('activeFilters');
            const filterTags = document.getElementById('filterTags');
            
            filterTags.innerHTML = '';
            
            // Add search filter tag if present
            if (activeFilters.search) {
                const searchTag = document.createElement('div');
                searchTag.className = 'filter-tag';
                searchTag.innerHTML = `
                    <i class="fas fa-search"></i>
                    Search: "${activeFilters.search}"
                    <span class="remove" onclick="removeFilter('search')">
                        <i class="fas fa-times"></i>
                    </span>
                `;
                filterTags.appendChild(searchTag);
            }
            
            // Add status filter tags
            const statusLabels = {
                active: { icon: 'check-circle', label: 'Active', color: '#10B981' },
                inactive: { icon: 'times-circle', label: 'Inactive', color: '#EF4444' },
                pending: { icon: 'clock', label: 'Pending', color: '#F59E0B' }
            };
            
            activeFilters.status.forEach(status => {
                const tag = document.createElement('div');
                tag.className = 'filter-tag';
                tag.innerHTML = `
                    <i class="fas fa-${statusLabels[status].icon}"></i>
                    ${statusLabels[status].label}
                    <span class="remove" onclick="removeStatusFilter('${status}')">
                        <i class="fas fa-times"></i>
                    </span>
                `;
                tag.style.border = `1px solid ${statusLabels[status].color}40`;
                filterTags.appendChild(tag);
            });
            
            // Show/hide active filters display
            if (activeFilters.search || activeFilters.status.length < 3) {
                activeFiltersDiv.classList.add('show');
            } else {
                activeFiltersDiv.classList.remove('show');
            }
        }

        // Remove search filter
        function removeFilter(type) {
            if (type === 'search') {
                activeFilters.search = '';
                document.getElementById('searchRoutes').value = '';
                loadRoutes();
                updateActiveFiltersDisplay();
            }
        }

        // Remove status filter
        function removeStatusFilter(status) {
            activeFilters.status = activeFilters.status.filter(s => s !== status);
            loadRoutes();
            updateActiveFiltersDisplay();
        }

        // Clear all filters
        function clearFilters() {
            activeFilters = {
                status: ['active', 'inactive', 'pending'],
                search: ''
            };
            document.getElementById('searchRoutes').value = '';
            loadRoutes();
            updateActiveFiltersDisplay();
        }

        // Show success modal
        function showSuccessModal(title, route) {
            document.getElementById('modalTitle').textContent = title;
            document.getElementById('modalMessage').textContent = 
                'Route has been successfully updated in the database and changes are being pushed to bus driver dashboards.';
            
            const details = document.getElementById('modalDetails');
            details.innerHTML = `
                <div style="font-weight: 700; margin-bottom: 10px;">Route Details:</div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                    <div>Route Code: <strong>${route.code}</strong></div>
                    <div>Route Name: <strong>${route.name}</strong></div>
                    <div>From: <strong>${route.start}</strong></div>
                    <div>To: <strong>${route.destination}</strong></div>
                    <div>Distance: <strong>${route.distance}</strong></div>
                    <div>Duration: <strong>${route.duration}</strong></div>
                    <div>Status: <strong>${route.status.toUpperCase()}</strong></div>
                </div>
            `;
            
            document.getElementById('successModal').classList.add('active');
            
            // Simulate pushing to driver dashboards
            setTimeout(() => {
                const notification = document.createElement('div');
                notification.style.cssText = `
                    position: fixed;
                    bottom: 30px;
                    right: 30px;
                    background: var(--gradient-success);
                    color: white;
                    padding: 15px 25px;
                    border-radius: 12px;
                    box-shadow: var(--shadow-heavy);
                    z-index: 1000;
                    animation: slideInRight 0.5s ease;
                    display: flex;
                    align-items: center;
                    gap: 15px;
                `;
                notification.innerHTML = `
                    <i class="fas fa-broadcast-tower"></i>
                    <div>
                        <strong>Update Broadcasted!</strong>
                        <div style="font-size: 12px;">Changes pushed to 15 driver dashboards</div>
                    </div>
                `;
                document.body.appendChild(notification);
                
                setTimeout(() => {
                    notification.style.animation = 'slideInRight 0.5s ease reverse';
                    setTimeout(() => {
                        document.body.removeChild(notification);
                    }, 500);
                }, 3000);
            }, 1000);
        }

        // Navigation functions
        function navigateTo(page) {
            closeProfileDropdown();
            
            switch(page) {
                case 'profile':
                    alert('Navigating to Profile page...');
                    break;
                case 'settings':
                    alert('Navigating to Settings page...');
                    break;
                case 'dashboard':
                    alert('Navigating to Dashboard...');
                    break;
                case 'help':
                    alert('Opening Help & Support...');
                    break;
                case 'feedback':
                    alert('Opening Feedback form...');
                    break;
            }
        }

        function logout() {
            if (confirm('Are you sure you want to logout?')) {
                alert('Logging out...');
                // In a real application, you would redirect to logout page
                // window.location.href = '/logout';
            }
        }