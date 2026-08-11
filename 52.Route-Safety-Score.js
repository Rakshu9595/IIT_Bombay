  document.addEventListener('DOMContentLoaded', function() {
            // Set today's date as default for travel date
            const today = new Date().toISOString().split('T')[0];
            document.getElementById('travelDate').value = today;
            
            // Form submission
            document.getElementById('ratingForm').addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Get form values
                const routeName = document.getElementById('routeName').value;
                const travelDate = document.getElementById('travelDate').value;
                const rating = document.querySelector('input[name="rating"]:checked');
                const comments = document.getElementById('comments').value;
                
                // Validate rating
                if (!rating) {
                    alert('Please provide a safety rating');
                    return;
                }
                
                // Show success message
                alert(`Thank you for rating "${routeName}"! Your safety rating of ${rating.value} stars has been submitted.`);
                
                // Reset form
                document.getElementById('ratingForm').reset();
                document.getElementById('travelDate').value = today;
                
                // Update analytics (simulated)
                updateAnalytics();
                
                // Add some visual feedback
                const submitBtn = document.querySelector('.submit-btn');
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fas fa-check"></i> Rating Submitted!';
                submitBtn.style.background = 'linear-gradient(135deg, var(--success), #2ecc71)';
                
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.style.background = 'linear-gradient(135deg, var(--primary), var(--primary-dark))';
                }, 2000);
            });
            
            // Initialize chart
            createChart();
            
            // Animate analytics numbers
            animateNumbers();
        });
        
        function updateAnalytics() {
            // Simulate updating analytics numbers
            const totalRoutes = document.getElementById('totalRoutes');
            const avgRating = document.getElementById('avgRating');
            const safeRoutes = document.getElementById('safeRoutes');
            const activeUsers = document.getElementById('activeUsers');
            
            // Increment values
            totalRoutes.textContent = (parseInt(totalRoutes.textContent.replace(',', '')) + 1).toLocaleString();
            
            // Slightly adjust average rating (simulated)
            const currentAvg = parseFloat(avgRating.textContent);
            const newAvg = (currentAvg + 0.01).toFixed(2);
            avgRating.textContent = newAvg;
            
            // Animate the changes
            animateValue(totalRoutes, parseInt(totalRoutes.textContent.replace(',', '')) - 1, parseInt(totalRoutes.textContent.replace(',', '')), 800);
            animateValue(avgRating, currentAvg, newAvg, 800);
        }
        
        function animateValue(element, start, end, duration) {
            let startTimestamp = null;
            const step = (timestamp) => {
                if (!startTimestamp) startTimestamp = timestamp;
                const progress = Math.min((timestamp - startTimestamp) / duration, 1);
                const value = progress * (end - start) + start;
                element.textContent = typeof end === 'string' ? value.toFixed(2) : Math.floor(value).toLocaleString();
                if (progress < 1) {
                    window.requestAnimationFrame(step);
                }
            };
            window.requestAnimationFrame(step);
        }
        
        function animateNumbers() {
            // Animate the initial numbers
            const totalRoutes = document.getElementById('totalRoutes');
            const avgRating = document.getElementById('avgRating');
            const safeRoutes = document.getElementById('safeRoutes');
            const activeUsers = document.getElementById('activeUsers');
            
            animateValue(totalRoutes, 0, 1247, 1500);
            animateValue(avgRating, 0, 4.2, 1500);
            animateValue(activeUsers, 0, 892, 1500);
        }
        
        function createChart() {
            const chartContainer = document.querySelector('.chart-container');
            const chartData = [65, 80, 75, 60, 45, 85]; // percentages
            
            // Clear placeholder
            const placeholder = document.querySelector('.chart-placeholder');
            placeholder.style.display = 'none';
            
            // Create chart bars
            for (let i = 0; i < chartData.length; i++) {
                const bar = document.createElement('div');
                bar.className = 'chart-bar';
                
                // Set bar height with delay for animation
                setTimeout(() => {
                    bar.style.height = `${chartData[i]}%`;
                }, i * 200);
                
                // Create label
                const label = document.createElement('div');
                label.className = 'chart-label';
                label.textContent = `${i+1} star${i === 0 ? '' : 's'}`;
                
                // Position bars
                const leftPosition = 15 + (i * 15);
                bar.style.left = `${leftPosition}%`;
                
                // Append to chart
                chartContainer.appendChild(bar);
                bar.appendChild(label);
            }
        }
        
        // Add hover effect to cards
        document.querySelectorAll('.card').forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-10px)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
            });
        });