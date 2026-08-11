  // API Configuration - Update these with your actual backend endpoints
        const API_BASE_URL = 'http://localhost:3000/api';
        const DRIVER_PROFILE_ENDPOINT = '/driver/profile';
        const UPDATE_PROFILE_ENDPOINT = '/driver/update';
        
        // State management
        let driverData = null;
        let isLoading = false;
        
        // DOM Elements
        const updateForm = document.getElementById('updateProfileForm');
        const toast = document.getElementById('toast');
        const toastTitle = document.getElementById('toastTitle');
        const toastMessage = document.getElementById('toastMessage');
        
        // Initialize the page
        document.addEventListener('DOMContentLoaded', function() {
            // Fetch driver data when page loads
            fetchDriverProfile();
            
            // Set up form submission
            updateForm.addEventListener('submit', handleFormSubmit);
            
            // Set up notification bell
            document.querySelector('.notification-bell').addEventListener('click', showNotifications);
            
            // Clear error messages when user starts typing
            setupInputValidation();
        });
        
        // Fetch driver profile from backend
        async function fetchDriverProfile() {
            isLoading = true;
            
            try {
                // Show loading state
                setLoadingState(true);
                
                // This is where you would call your actual backend API
                // Example: const response = await fetchDriverFromBackend();
                
                // For demonstration, simulate API call delay
                await new Promise(resolve => setTimeout(resolve, 1000));
                
                // In a real application, uncomment this and implement your API call:
                /*
                const response = await fetch(`${API_BASE_URL}${DRIVER_PROFILE_ENDPOINT}`, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${getAuthToken()}`
                    }
                });
                
                if (!response.ok) {
                    throw new Error('Failed to fetch driver profile');
                }
                
                driverData = await response.json();
                */
                
                // Sample data structure - Replace with actual API response
                driverData = {
                    name: "Michael Rodriguez",
                    driverId: "DRV-7842",
                    licenseNumber: "DL-7894561230",
                    contactNumber: "+1 (555) 123-4567",
                    email: "michael.rodriguez@example.com",
                    yearsDriving: "8 years",
                    vehicleModel: "Toyota Camry 2022",
                    vehiclePlate: "ABC-7D89",
                    vehicleColor: "Silver",
                    vehicleCapacity: "4",
                    verificationStatus: "verified"
                };
                
                // Populate the UI with fetched data
                populateProfile(driverData);
                
                // Update notification count (sample)
                document.getElementById('notificationCount').textContent = '3';
                
            } catch (error) {
                console.error('Error fetching driver profile:', error);
                showToast('Error', 'Unable to load profile data. Please try again later.', 'error');
            } finally {
                isLoading = false;
                setLoadingState(false);
            }
        }
        
        // Handle form submission
        async function handleFormSubmit(e) {
            e.preventDefault();
            
            // Prevent multiple submissions
            if (isLoading) return;
            
            // Validate form
            if (!validateForm()) {
                return;
            }
            
            // Collect form data
            const formData = {
                name: document.getElementById('updateName').value.trim(),
                licenseNumber: document.getElementById('updateLicense').value.trim(),
                contactNumber: document.getElementById('updateContact').value.trim(),
                email: document.getElementById('updateEmail').value.trim(),
                vehicleModel: document.getElementById('updateVehicleModel').value.trim(),
                vehiclePlate: document.getElementById('updateVehiclePlate').value.trim(),
                vehicleColor: document.getElementById('updateVehicleColor').value.trim() || 'Not specified',
                vehicleCapacity: document.getElementById('updateVehicleCapacity').value.trim() || '4'
            };
            
            // Update UI state
            isLoading = true;
            const updateBtn = document.getElementById('updateBtn');
            updateBtn.innerHTML = '<span class="loading-spinner"></span> Updating...';
            updateBtn.disabled = true;
            
            try {
                // This is where you would send data to your actual backend API
                // Example: await updateDriverInBackend(formData);
                
                // Simulate API call delay
                await new Promise(resolve => setTimeout(resolve, 1500));
                
                // In a real application, uncomment this and implement your API call:
                /*
                const response = await fetch(`${API_BASE_URL}${UPDATE_PROFILE_ENDPOINT}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${getAuthToken()}`
                    },
                    body: JSON.stringify(formData)
                });
                
                if (!response.ok) {
                    const errorData = await response.json();
                    throw new Error(errorData.message || 'Update failed');
                }
                
                const updatedData = await response.json();
                driverData = updatedData;
                */
                
                // Update local data (in real app, use data from API response)
                driverData = { ...driverData, ...formData };
                
                // Update the profile display
                populateProfile(driverData);
                
                // Show success message
                showToast('Success', 'Profile updated successfully!', 'success');
                
            } catch (error) {
                console.error('Error updating profile:', error);
                showToast('Error', error.message || 'Failed to update profile. Please try again.', 'error');
            } finally {
                // Reset button state
                isLoading = false;
                updateBtn.innerHTML = '<i class="fas fa-save"></i> Update Profile';
                updateBtn.disabled = false;
            }
        }
        
        // Populate profile with data
        function populateProfile(data) {
            // Driver Info
            document.getElementById('driverName').textContent = data.name || 'Not specified';
            document.getElementById('driverName').className = '';
            document.getElementById('driverId').textContent = data.driverId || 'Not specified';
            document.getElementById('driverId').className = '';
            
            // Verification Status
            updateVerificationStatus(data.verificationStatus || 'pending');
            
            // Personal Details
            document.getElementById('licenseNumber').textContent = data.licenseNumber || 'Not specified';
            document.getElementById('licenseNumber').className = '';
            document.getElementById('contactNumber').textContent = data.contactNumber || 'Not specified';
            document.getElementById('contactNumber').className = '';
            document.getElementById('emailAddress').textContent = data.email || 'Not specified';
            document.getElementById('emailAddress').className = '';
            document.getElementById('yearsDriving').textContent = data.yearsDriving || 'Not specified';
            document.getElementById('yearsDriving').className = '';
            
            // Vehicle Details
            document.getElementById('vehicleModel').textContent = data.vehicleModel || 'Not specified';
            document.getElementById('vehicleModel').className = '';
            document.getElementById('vehiclePlate').textContent = `License Plate: ${data.vehiclePlate || 'Not specified'}`;
            document.getElementById('vehiclePlate').className = '';
            document.getElementById('vehicleColor').textContent = `Color: ${data.vehicleColor || 'Not specified'}`;
            document.getElementById('vehicleColor').className = '';
            document.getElementById('vehicleCapacity').textContent = `Capacity: ${data.vehicleCapacity || '4'} passengers`;
            document.getElementById('vehicleCapacity').className = '';
            
            // Populate form fields with current data
            document.getElementById('updateName').value = data.name || '';
            document.getElementById('updateLicense').value = data.licenseNumber || '';
            document.getElementById('updateContact').value = data.contactNumber || '';
            document.getElementById('updateEmail').value = data.email || '';
            document.getElementById('updateVehicleModel').value = data.vehicleModel || '';
            document.getElementById('updateVehiclePlate').value = data.vehiclePlate || '';
            document.getElementById('updateVehicleColor').value = data.vehicleColor || '';
            document.getElementById('updateVehicleCapacity').value = data.vehicleCapacity || '4';
        }
        
        // Update verification status display
        function updateVerificationStatus(status) {
            const container = document.getElementById('verificationStatusContainer');
            const icon = document.getElementById('verificationIcon');
            const text = document.getElementById('verificationStatusText');
            
            // Clear loading class
            text.className = '';
            
            // Reset classes
            container.className = 'verification-status';
            
            switch(status) {
                case 'verified':
                    container.classList.add('verified');
                    icon.className = 'fas fa-check-circle';
                    text.textContent = 'Verified Driver';
                    break;
                case 'pending':
                    container.classList.add('pending');
                    icon.className = 'fas fa-clock';
                    text.textContent = 'Verification Pending';
                    break;
                case 'rejected':
                    container.classList.add('not-verified');
                    icon.className = 'fas fa-times-circle';
                    text.textContent = 'Verification Rejected';
                    break;
                default:
                    container.classList.add('pending');
                    icon.className = 'fas fa-clock';
                    text.textContent = 'Verification Status Unknown';
            }
        }
        
        // Set loading state for profile data
        function setLoadingState(isLoading) {
            const loadingElements = [
                'driverName', 'driverId', 'licenseNumber', 'contactNumber', 
                'emailAddress', 'yearsDriving', 'vehicleModel', 'vehiclePlate',
                'vehicleColor', 'vehicleCapacity', 'verificationStatusText'
            ];
            
            loadingElements.forEach(id => {
                const element = document.getElementById(id);
                if (isLoading) {
                    if (!element.classList.contains('loading')) {
                        element.classList.add('loading');
                        if (!element.textContent.trim()) {
                            element.textContent = ''; // Clear text for loading animation
                        }
                    }
                } else {
                    element.classList.remove('loading');
                }
            });
        }
        
        // Validate form inputs
        function validateForm() {
            let isValid = true;
            clearAllErrors();
            
            // Validate name
            const name = document.getElementById('updateName').value.trim();
            if (!name) {
                showError('nameError', 'Full name is required');
                isValid = false;
            }
            
            // Validate license
            const license = document.getElementById('updateLicense').value.trim();
            if (!license) {
                showError('licenseError', 'License number is required');
                isValid = false;
            }
            
            // Validate contact
            const contact = document.getElementById('updateContact').value.trim();
            if (!contact) {
                showError('contactError', 'Contact number is required');
                isValid = false;
            } else if (!/^[\+]?[1-9][\d]{0,15}$/.test(contact.replace(/[\s\-\(\)]/g, ''))) {
                showError('contactError', 'Please enter a valid phone number');
                isValid = false;
            }
            
            // Validate email
            const email = document.getElementById('updateEmail').value.trim();
            if (!email) {
                showError('emailError', 'Email address is required');
                isValid = false;
            } else if (!/\S+@\S+\.\S+/.test(email)) {
                showError('emailError', 'Please enter a valid email address');
                isValid = false;
            }
            
            // Validate vehicle model
            const vehicleModel = document.getElementById('updateVehicleModel').value.trim();
            if (!vehicleModel) {
                showError('vehicleModelError', 'Vehicle model is required');
                isValid = false;
            }
            
            // Validate vehicle plate
            const vehiclePlate = document.getElementById('updateVehiclePlate').value.trim();
            if (!vehiclePlate) {
                showError('vehiclePlateError', 'License plate is required');
                isValid = false;
            }
            
            return isValid;
        }
        
        // Show error message for a specific field
        function showError(errorId, message) {
            const errorElement = document.getElementById(errorId);
            const inputElement = document.getElementById(errorId.replace('Error', ''));
            
            errorElement.textContent = message;
            errorElement.style.display = 'block';
            
            if (inputElement) {
                inputElement.classList.add('error');
            }
        }
        
        // Clear all error messages
        function clearAllErrors() {
            const errorElements = document.querySelectorAll('.error-message');
            const inputElements = document.querySelectorAll('.form-control');
            
            errorElements.forEach(element => {
                element.style.display = 'none';
                element.textContent = '';
            });
            
            inputElements.forEach(element => {
                element.classList.remove('error');
            });
        }
        
        // Setup input validation listeners
        function setupInputValidation() {
            const inputs = document.querySelectorAll('.form-control');
            
            inputs.forEach(input => {
                input.addEventListener('input', function() {
                    // Clear error for this field when user starts typing
                    const fieldName = this.id.replace('update', '').toLowerCase();
                    const errorId = fieldName + 'Error';
                    const errorElement = document.getElementById(errorId);
                    
                    if (errorElement) {
                        errorElement.style.display = 'none';
                        this.classList.remove('error');
                    }
                });
            });
        }
        
        // Show toast notification
        function showToast(title, message, type = 'info') {
            // Update toast content
            toast.className = `toast ${type}`;
            toastTitle.textContent = title;
            toastMessage.textContent = message;
            
            // Update icon based on type
            const icon = toast.querySelector('.toast-icon i');
            switch(type) {
                case 'success':
                    icon.className = 'fas fa-check-circle';
                    break;
                case 'error':
                    icon.className = 'fas fa-exclamation-circle';
                    break;
                case 'warning':
                    icon.className = 'fas fa-exclamation-triangle';
                    break;
                default:
                    icon.className = 'fas fa-info-circle';
            }
            
            // Show toast with animation
            toast.classList.add('show');
            
            // Auto-hide after 5 seconds
            setTimeout(() => {
                toast.classList.remove('show');
            }, 5000);
        }
        
        // Show notifications
        function showNotifications() {
            const count = document.getElementById('notificationCount').textContent;
            if (count === '0') {
                showToast('Notifications', 'You have no new notifications', 'info');
            } else {
                showToast('Notifications', `You have ${count} new notification${count !== '1' ? 's' : ''}`, 'info');
            }
        }
        
        // Helper function to get authentication token (implement based on your auth system)
        function getAuthToken() {
            // Example: return localStorage.getItem('authToken');
            // Implement based on your authentication system
            return null;
        }

// Replace the simulated fetch with your actual API call:
const response = await fetch(`${API_BASE_URL}${DRIVER_PROFILE_ENDPOINT}`, {
    method: 'GET',
    headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getAuthToken()}`
    }
});

if (!response.ok) {
    throw new Error('Failed to fetch driver profile');
}

driverData = await response.json();