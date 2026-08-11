 // Global Variables
        let selectedDecision = null;
        let documentStatus = {
            'rc': 'pending',
            'id': 'verified',
            'hospital': 'rejected'
        };

        // Initialize the page
        document.addEventListener('DOMContentLoaded', function() {
            // Initialize character counter for remarks
            const textarea = document.querySelector('.remarks-textarea');
            const charCount = document.getElementById('charCount');
            
            textarea.addEventListener('input', function() {
                charCount.textContent = `${this.value.length}/1000 characters`;
                
                if (this.value.length > 1000) {
                    this.value = this.value.substring(0, 1000);
                    charCount.textContent = '1000/1000 characters';
                    charCount.style.color = 'var(--accent-red)';
                } else if (this.value.length > 900) {
                    charCount.style.color = 'var(--accent-orange)';
                } else {
                    charCount.style.color = 'var(--text-light)';
                }
            });
            
            // Add animation to stat cards on scroll
            const observerOptions = {
                threshold: 0.2,
                rootMargin: '0px 0px -50px 0px'
            };
            
            const observer = new IntersectionObserver(function(entries) {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.animationPlayState = 'running';
                        observer.unobserve(entry.target);
                    }
                });
            }, observerOptions);
            
            // Observe all cards for animation
            document.querySelectorAll('.stat-card, .document-card, .decision-card').forEach(card => {
                observer.observe(card);
            });
            
            // Initialize tooltips
            initializeTooltips();
        });

        // Function to handle document verification
        function verifyDocument(docType, decision) {
            const card = event.target.closest('.document-card');
            const statusBadge = card.querySelector('.doc-status');
            const statusIcon = statusBadge.querySelector('i');
            
            // Update global status
            documentStatus[docType] = decision;
            
            // Remove all status classes
            statusBadge.classList.remove('status-pending', 'status-verified', 'status-rejected');
            
            // Update status based on decision
            if (decision === 'approved') {
                statusBadge.textContent = 'Verified';
                statusBadge.classList.add('status-verified');
                statusIcon.className = 'fas fa-check-circle';
                showNotification(`✅ ${getDocName(docType)} verified successfully!`, 'success');
                
                // Add animation to the card
                card.style.border = '2px solid var(--accent-green)';
                setTimeout(() => {
                    card.style.border = '1px solid var(--medium-gray)';
                }, 2000);
                
            } else if (decision === 'rejected') {
                statusBadge.textContent = 'Rejected';
                statusBadge.classList.add('status-rejected');
                statusIcon.className = 'fas fa-times-circle';
                showNotification(`❌ ${getDocName(docType)} rejected. Requires investigation.`, 'error');
                
                // Add animation to the card
                card.style.border = '2px solid var(--accent-red)';
                setTimeout(() => {
                    card.style.border = '1px solid var(--medium-gray)';
                }, 2000);
                
            } else if (decision === 'review') {
                statusBadge.textContent = 'Under Review';
                statusBadge.classList.add('status-pending');
                statusIcon.className = 'fas fa-clock';
                showNotification(`⏳ ${getDocName(docType)} marked for review.`, 'warning');
                
                // Add animation to the card
                card.style.border = '2px solid var(--accent-orange)';
                setTimeout(() => {
                    card.style.border = '1px solid var(--medium-gray)';
                }, 2000);
            }
            
            // Update stats based on document status changes
            updateStats();
            
            // Log the action
            console.log(`${getDocName(docType)}: ${decision} by Officer John Anderson at ${new Date().toLocaleTimeString()}`);
        }

        // Function to view full document
        function viewDocument(docType) {
            showNotification(`📄 Opening ${getDocName(docType)} in document viewer...`, 'info');
            
            // Simulate document loading
            setTimeout(() => {
                showNotification(`✅ ${getDocName(docType)} loaded successfully.`, 'success');
            }, 1000);
        }

        // Function to select final decision
        function selectDecision(decision) {
            selectedDecision = decision;
            
            // Remove selected class from all decision cards
            document.querySelectorAll('.decision-card').forEach(card => {
                card.classList.remove('selected');
            });
            
            // Add selected class to clicked card
            event.currentTarget.classList.add('selected');
            
            // Show appropriate message
            let message = '';
            if (decision === 'approved') {
                message = 'All documents will be approved. This action will finalize the case.';
            } else if (decision === 'rejected') {
                message = 'Application will be rejected. Case will be flagged for investigation.';
            } else {
                message = 'Case will be marked as pending review. Requires additional information.';
            }
            
            showNotification(`Decision selected: ${decision.toUpperCase()}. ${message}`, 'info');
        }

        // Function to submit final verification
        function submitVerification() {
            const remarks = document.querySelector('.remarks-textarea').value.trim();
            
            if (!selectedDecision) {
                showNotification('⚠️ Please select a verification decision first.', 'warning');
                return;
            }
            
            if (remarks.length < 20) {
                showNotification('⚠️ Please provide detailed remarks (minimum 20 characters).', 'warning');
                return;
            }
            
            // Show confirmation dialog
            if (confirm(`Are you sure you want to submit ${selectedDecision.toUpperCase()} decision for this case? This action cannot be undone.`)) {
                // Simulate API call
                showNotification(`⏳ Submitting verification decision...`, 'info');
                
                setTimeout(() => {
                    showNotification(`✅ Verification submitted successfully! Case ID: VR-2023-7894`, 'success');
                    
                    // Reset form
                    resetForm();
                    
                    // Show success animation
                    document.querySelector('.verification-panel').style.border = '2px solid var(--accent-green)';
                    setTimeout(() => {
                        document.querySelector('.verification-panel').style.border = 'none';
                    }, 2000);
                    
                    // Log the submission
                    console.log(`Verification submitted by Officer John Anderson`);
                    console.log(`Decision: ${selectedDecision}`);
                    console.log(`Remarks: ${remarks}`);
                    console.log(`Timestamp: ${new Date().toISOString()}`);
                    
                }, 1500);
            }
        }

        // Function to reset the form
        function resetForm() {
            selectedDecision = null;
            
            // Reset decision cards
            document.querySelectorAll('.decision-card').forEach(card => {
                card.classList.remove('selected');
            });
            
            // Reset remarks
            document.querySelector('.remarks-textarea').value = '';
            document.getElementById('charCount').textContent = '0/1000 characters';
            document.getElementById('charCount').style.color = 'var(--text-light)';
            
            showNotification('Form reset successfully.', 'info');
        }

        // Helper function to get document name
        function getDocName(docType) {
            const docNames = {
                'rc': 'Registration Certificate',
                'id': 'Identity Proof',
                'hospital': 'Hospital Proof'
            };
            return docNames[docType] || 'Document';
        }

        // Function to update stats (simulated)
        function updateStats() {
            // In a real app, this would make an API call to get updated stats
            const pendingCount = Object.values(documentStatus).filter(status => status === 'pending').length;
            
            // Update pending count in UI (simulated)
            const pendingStat = document.querySelector('.stat-card:nth-child(1) h3');
            if (pendingStat) {
                const currentCount = parseInt(pendingStat.textContent);
                if (pendingCount > 0) {
                    pendingStat.textContent = currentCount + 1;
                    
                    // Add animation to stat
                    pendingStat.parentElement.parentElement.style.animation = 'bounce 0.5s ease';
                    setTimeout(() => {
                        pendingStat.parentElement.parentElement.style.animation = '';
                    }, 500);
                }
            }
        }

        // Function to show notifications
        function showNotification(message, type) {
            // Remove existing notifications
            const existingNotifications = document.querySelectorAll('.notification');
            existingNotifications.forEach(notification => {
                notification.remove();
            });
            
            // Create notification element
            const notification = document.createElement('div');
            notification.className = 'notification';
            notification.style.cssText = `
                position: fixed;
                top: 100px;
                right: 30px;
                padding: 18px 24px;
                border-radius: 10px;
                color: white;
                font-weight: 500;
                z-index: 9999;
                box-shadow: var(--shadow-lg);
                animation: slideInRight 0.4s ease, fadeOut 0.4s ease 3.6s;
                max-width: 400px;
                display: flex;
                align-items: center;
                gap: 15px;
                backdrop-filter: blur(10px);
            `;
            
            // Set background color based on type
            if (type === 'success') {
                notification.style.backgroundColor = 'rgba(56, 161, 105, 0.95)';
                notification.style.borderLeft = '5px solid #2f855a';
            } else if (type === 'error') {
                notification.style.backgroundColor = 'rgba(229, 62, 62, 0.95)';
                notification.style.borderLeft = '5px solid #c53030';
            } else if (type === 'warning') {
                notification.style.backgroundColor = 'rgba(221, 107, 32, 0.95)';
                notification.style.borderLeft = '5px solid #c05621';
            } else {
                notification.style.backgroundColor = 'rgba(49, 130, 206, 0.95)';
                notification.style.borderLeft = '5px solid #2b6cb0';
            }
            
            // Add icon based on type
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

        // Initialize tooltips
        function initializeTooltips() {
            const buttons = document.querySelectorAll('.action-btn, .btn');
            buttons.forEach(button => {
                button.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-3px)';
                });
                
                button.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0)';
                });
            });
        }

        // Add CSS for notification animations
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            @keyframes fadeOut {
                from {
                    opacity: 1;
                }
                to {
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);