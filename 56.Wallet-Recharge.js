  // DOM Elements
        const paymentMethods = document.querySelectorAll('.payment-method');
        const amountOptions = document.querySelectorAll('.amount-option');
        const customAmountInput = document.getElementById('customAmount');
        const proceedPaymentBtn = document.getElementById('proceedPayment');
        const rechargeBtn = document.getElementById('rechargeBtn');
        const paymentModal = document.getElementById('paymentModal');
        const closeModalBtn = document.getElementById('closeModal');
        const cancelPaymentBtn = document.getElementById('cancelPayment');
        const confirmPaymentBtn = document.getElementById('confirmPayment');
        const modalMessage = document.getElementById('modalMessage');
        const autoRechargeToggle = document.getElementById('autoRechargeToggle');
        const autoRechargeSettings = document.getElementById('autoRechargeSettings');
        
        // Current payment details
        let selectedPaymentMethod = 'upi';
        let selectedAmount = 200;
        let isUsingCustomAmount = false;
        
        // Initialize
        document.addEventListener('DOMContentLoaded', function() {
            updateProceedButton();
            
            // Add pulse animation to recharge button
            setInterval(() => {
                rechargeBtn.classList.add('pulse-animation');
                setTimeout(() => {
                    rechargeBtn.classList.remove('pulse-animation');
                }, 2000);
            }, 8000);
        });
        
        // Payment Method Selection
        paymentMethods.forEach(method => {
            method.addEventListener('click', function() {
                paymentMethods.forEach(m => m.classList.remove('active'));
                this.classList.add('active');
                selectedPaymentMethod = this.getAttribute('data-method');
                updateModalMessage();
                showNotification(`Selected ${getPaymentMethodName(selectedPaymentMethod)} for recharge`);
            });
        });
        
        // Amount Selection
        amountOptions.forEach(option => {
            option.addEventListener('click', function() {
                amountOptions.forEach(opt => opt.classList.remove('selected'));
                this.classList.add('selected');
                selectedAmount = parseInt(this.getAttribute('data-amount'));
                isUsingCustomAmount = false;
                customAmountInput.value = '';
                updateProceedButton();
                updateModalMessage();
                showNotification(`Selected recharge amount: ₹ ${selectedAmount.toLocaleString()}`);
            });
        });
        
        // Custom Amount Input
        customAmountInput.addEventListener('input', function() {
            if (this.value.trim() !== '') {
                amountOptions.forEach(opt => opt.classList.remove('selected'));
                selectedAmount = parseInt(this.value) || 0;
                isUsingCustomAmount = true;
                
                // Validate amount
                if (selectedAmount < 50) {
                    this.style.borderColor = 'var(--danger)';
                    proceedPaymentBtn.disabled = true;
                    proceedPaymentBtn.style.opacity = '0.6';
                    proceedPaymentBtn.style.cursor = 'not-allowed';
                } else if (selectedAmount > 10000) {
                    this.style.borderColor = 'var(--danger)';
                    proceedPaymentBtn.disabled = true;
                    proceedPaymentBtn.style.opacity = '0.6';
                    proceedPaymentBtn.style.cursor = 'not-allowed';
                } else {
                    this.style.borderColor = '';
                    proceedPaymentBtn.disabled = false;
                    proceedPaymentBtn.style.opacity = '1';
                    proceedPaymentBtn.style.cursor = 'pointer';
                    updateProceedButton();
                    updateModalMessage();
                }
            }
        });
        
        // Update Proceed Button Text
        function updateProceedButton() {
            proceedPaymentBtn.innerHTML = `<i class="fas fa-lock"></i> Recharge ₹ ${selectedAmount.toLocaleString()}`;
        }
        
        // Open Payment Modal
        proceedPaymentBtn.addEventListener('click', function() {
            if (selectedAmount < 50 || selectedAmount > 10000) {
                showNotification('Please enter a valid amount between ₹ 50 and ₹ 10,000');
                return;
            }
            
            updateModalMessage();
            paymentModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
        
        // Recharge Button
        rechargeBtn.addEventListener('click', function() {
            // Scroll to recharge section
            document.querySelector('.recharge-section').scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
            
            // Add visual feedback
            this.classList.add('pulse-animation');
            setTimeout(() => {
                this.classList.remove('pulse-animation');
            }, 1000);
            
            showNotification('Select payment method and amount to recharge your bus wallet');
        });
        
        // Close Modal
        function closeModal() {
            paymentModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
        
        closeModalBtn.addEventListener('click', closeModal);
        cancelPaymentBtn.addEventListener('click', closeModal);
        
        // Confirm Payment
        confirmPaymentBtn.addEventListener('click', function() {
            // Show processing state
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
            this.disabled = true;
            
            // Simulate payment processing
            setTimeout(() => {
                // Show success message
                modalMessage.innerHTML = `
                    <div style="text-align: center; padding: 20px 0;">
                        <div style="font-size: 64px; color: var(--success); margin-bottom: 20px;">
                            <i class="fas fa-check-circle"></i>
                        </div>
                        <h3 style="margin-bottom: 10px; color: var(--success);">Recharge Successful!</h3>
                        <p>₹ ${selectedAmount.toLocaleString()} added to your bus travel wallet.</p>
                        <div style="background: var(--light-gray); padding: 15px; border-radius: var(--radius-sm); margin-top: 20px;">
                            <p style="margin-bottom: 5px;"><strong>Transaction Details</strong></p>
                            <p style="font-size: 14px; color: var(--gray); margin: 5px 0;">ID: BUS${Date.now().toString().slice(-8)}</p>
                            <p style="font-size: 14px; color: var(--gray); margin: 5px 0;">Method: ${getPaymentMethodName(selectedPaymentMethod)}</p>
                            <p style="font-size: 14px; color: var(--gray); margin: 5px 0;">Time: ${new Date().toLocaleTimeString()}</p>
                        </div>
                    </div>
                `;
                
                // Update buttons
                this.style.display = 'none';
                cancelPaymentBtn.textContent = 'Done';
                cancelPaymentBtn.onclick = function() {
                    closeModal();
                    
                    // Show success notification
                    showNotification(`Bus wallet recharged with ₹ ${selectedAmount.toLocaleString()}!`);
                    
                    // Update balance
                    updateBalance(selectedAmount);
                    
                    // Add to travel history
                    addRechargeToHistory(selectedAmount);
                    
                    // Reset modal
                    setTimeout(() => {
                        this.textContent = 'Cancel';
                        this.onclick = closeModal;
                        confirmPaymentBtn.style.display = 'block';
                        confirmPaymentBtn.disabled = false;
                        confirmPaymentBtn.innerHTML = originalText;
                    }, 300);
                };
            }, 2000);
        });
        
        // Auto-recharge Toggle
        autoRechargeToggle.addEventListener('change', function() {
            if (this.checked) {
                autoRechargeSettings.classList.add('active');
                showNotification('Auto-recharge enabled for your bus wallet');
            } else {
                autoRechargeSettings.classList.remove('active');
                showNotification('Auto-recharge disabled');
            }
        });
        
        // Update Modal Message
        function updateModalMessage() {
            const paymentMethodName = getPaymentMethodName(selectedPaymentMethod);
            
            modalMessage.innerHTML = `
                <p>You are about to recharge your <strong>bus travel wallet</strong> with:</p>
                <div style="text-align: center; margin: 25px 0;">
                    <div style="font-size: 48px; font-weight: 700; color: var(--primary);">
                        ₹ ${selectedAmount.toLocaleString()}
                    </div>
                </div>
                <p style="margin-bottom: 15px;">Payment method: <strong>${paymentMethodName}</strong></p>
                <div style="background: var(--light-gray); padding: 20px; border-radius: var(--radius-sm); border: 1px solid var(--border);">
                    <p style="margin-bottom: 15px; font-weight: 600;">Recharge Summary</p>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 12px;">
                        <span>Recharge amount:</span>
                        <span>₹ ${selectedAmount.toLocaleString()}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 12px;">
                        <span>Processing fee:</span>
                        <span>₹ 0</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; font-weight: 600; padding-top: 12px; border-top: 1px solid var(--border); margin-top: 12px;">
                        <span>Total to pay:</span>
                        <span>₹ ${selectedAmount.toLocaleString()}</span>
                    </div>
                </div>
                <p style="margin-top: 20px; font-size: 14px; color: var(--gray);">
                    <i class="fas fa-bus"></i> This amount will be added to your bus travel wallet for seamless bus journeys.
                </p>
            `;
        }
        
        // Get Payment Method Name
        function getPaymentMethodName(method) {
            switch(method) {
                case 'upi': return 'UPI';
                case 'card': return 'Credit/Debit Card';
                case 'netbanking': return 'Net Banking';
                default: return 'UPI';
            }
        }
        
        // Update Balance
        function updateBalance(amount) {
            const balanceElement = document.querySelector('.pass-amount');
            const currentBalance = parseFloat(balanceElement.textContent.replace(/[^0-9.]/g, ''));
            const newBalance = currentBalance + amount;
            balanceElement.textContent = `₹ ${newBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
        }
        
        // Add Recharge to History
        function addRechargeToHistory(amount) {
            const historyList = document.querySelector('.history-list');
            const now = new Date();
            const formattedDate = now.toLocaleDateString('en-IN', { 
                weekday: 'short', 
                month: 'short', 
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
            
            const newHistoryItem = document.createElement('div');
            newHistoryItem.className = 'history-item';
            newHistoryItem.innerHTML = `
                <div class="travel-icon" style="background: rgba(0, 200, 150, 0.1); color: var(--success);">
                    <i class="fas fa-plus"></i>
                </div>
                <div class="travel-details">
                    <div class="travel-route">Wallet Recharge</div>
                    <div class="travel-info">
                        <span>${formattedDate}</span>
                        <span>•</span>
                        <span>${getPaymentMethodName(selectedPaymentMethod)}</span>
                    </div>
                </div>
                <div class="travel-amount travel-recharge">+ ₹${amount.toLocaleString()}</div>
            `;
            
            // Add to the top of the list
            historyList.insertBefore(newHistoryItem, historyList.firstChild);
            
            // Limit to 5 items
            if (historyList.children.length > 5) {
                historyList.removeChild(historyList.lastChild);
            }
        }
        
        // Route Card Click
        const routeCards = document.querySelectorAll('.route-card');
        routeCards.forEach(card => {
            card.addEventListener('click', function() {
                const routeName = this.querySelector('.route-name').textContent;
                const routeFare = this.querySelector('.route-fare').textContent;
                
                showNotification(`${routeName} • Fare: ${routeFare} • Tap 'Buy Ticket' to book this route`);
            });
        });
        
        // Quick Actions
        const quickActions = document.querySelectorAll('.quick-action');
        quickActions.forEach(action => {
            action.addEventListener('click', function() {
                const actionText = this.textContent.trim();
                
                if (actionText.includes('QR')) {
                    showNotification('Showing bus pass QR code for conductor scan');
                } else if (actionText.includes('Ticket')) {
                    showNotification('Opening bus ticket booking screen');
                } else if (actionText.includes('History')) {
                    showNotification('Showing your bus pass history');
                } else if (actionText.includes('Renew')) {
                    showNotification('Opening pass renewal options');
                }
            });
        });
        
        // Notification System
        function showNotification(message) {
            // Remove existing notification
            const existingNotification = document.querySelector('.bus-notification');
            if (existingNotification) {
                existingNotification.remove();
            }
            
            // Create notification element
            const notification = document.createElement('div');
            notification.className = 'bus-notification';
            notification.innerHTML = `
                <div style="display: flex; align-items: center; gap: 12px;">
                    <i class="fas fa-bus" style="color: var(--primary);"></i>
                    <span>${message}</span>
                </div>
            `;
            
            // Style notification
            notification.style.position = 'fixed';
            notification.style.bottom = '24px';
            notification.style.right = '24px';
            notification.style.backgroundColor = 'white';
            notification.style.color = 'var(--dark)';
            notification.style.padding = '16px 24px';
            notification.style.borderRadius = 'var(--radius-sm)';
            notification.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.1)';
            notification.style.zIndex = '2000';
            notification.style.borderLeft = '4px solid var(--primary)';
            notification.style.animation = 'fadeIn 0.3s ease';
            notification.style.maxWidth = '350px';
            notification.style.fontSize = '14px';
            
            // Add to page
            document.body.appendChild(notification);
            
            // Remove after 4 seconds
            setTimeout(() => {
                notification.style.animation = 'fadeIn 0.3s ease reverse';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.remove();
                    }
                }, 300);
            }, 4000);
        }
        
        // Initialize auto-recharge toggle
        autoRechargeToggle.checked = false;