  // Initialize
        document.addEventListener('DOMContentLoaded', function() {
            createDataStream();
            initializeCharts();
            generateHeatmap();
            loadRouteStats();
            loadAIInsights();
            setupEventListeners();
            simulateLiveUpdates();
            animateKPIValues();
        });

        // Create animated data stream background
        function createDataStream() {
            const stream = document.getElementById('dataStream');
            for (let i = 0; i < 20; i++) {
                const line = document.createElement('div');
                line.className = 'stream-line';
                
                const top = Math.random() * 100;
                const delay = Math.random() * 5;
                const duration = Math.random() * 5 + 2;
                const width = Math.random() * 200 + 100;
                
                line.style.top = `${top}%`;
                line.style.width = `${width}px`;
                line.style.animationDelay = `${delay}s`;
                line.style.animationDuration = `${duration}s`;
                
                stream.appendChild(line);
            }
        }

        // Initialize Charts
        function initializeCharts() {
            // Passenger Volume Chart
            const passengerCtx = document.getElementById('passengerChart').getContext('2d');
            window.passengerChart = new Chart(passengerCtx, {
                type: 'line',
                data: {
                    labels: ['6AM', '9AM', '12PM', '3PM', '6PM', '9PM', '12AM'],
                    datasets: [{
                        label: 'Passenger Volume',
                        data: [4500, 12500, 9800, 14200, 18900, 7600, 3200],
                        borderColor: '#6C63FF',
                        backgroundColor: 'rgba(108, 99, 255, 0.1)',
                        borderWidth: 4,
                        fill: true,
                        tension: 0.4,
                        pointBackgroundColor: '#6C63FF',
                        pointBorderColor: '#ffffff',
                        pointBorderWidth: 3,
                        pointRadius: 8,
                        pointHoverRadius: 12
                    }, {
                        label: 'Previous Day',
                        data: [3800, 11200, 8500, 12800, 16500, 6800, 2800],
                        borderColor: 'rgba(255, 255, 255, 0.3)',
                        borderWidth: 2,
                        borderDash: [5, 5],
                        fill: false,
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            labels: {
                                color: 'white',
                                font: {
                                    size: 12,
                                    weight: '600'
                                }
                            }
                        },
                        tooltip: {
                            backgroundColor: 'rgba(0, 0, 0, 0.8)',
                            titleColor: '#ffffff',
                            bodyColor: '#ffffff',
                            borderColor: '#6C63FF',
                            borderWidth: 1,
                            cornerRadius: 8,
                            callbacks: {
                                label: function(context) {
                                    return `${context.dataset.label}: ${context.parsed.y.toLocaleString()} passengers`;
                                }
                            }
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            grid: {
                                color: 'rgba(255, 255, 255, 0.05)'
                            },
                            ticks: {
                                color: 'rgba(255, 255, 255, 0.7)',
                                callback: function(value) {
                                    return value >= 1000 ? (value/1000).toFixed(0) + 'k' : value;
                                }
                            }
                        },
                        x: {
                            grid: {
                                color: 'rgba(255, 255, 255, 0.05)'
                            },
                            ticks: {
                                color: 'rgba(255, 255, 255, 0.7)'
                            }
                        }
                    },
                    animation: {
                        duration: 2000,
                        easing: 'easeOutQuart'
                    }
                }
            });
        }

        // Generate Heatmap
        function generateHeatmap() {
            const grid = document.getElementById('heatmapGrid');
            grid.innerHTML = '';
            
            const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
            const colors = [
                'rgba(108, 99, 255, 0.2)',
                'rgba(108, 99, 255, 0.4)',
                'rgba(108, 99, 255, 0.6)',
                'rgba(108, 99, 255, 0.8)',
                '#6C63FF'
            ];
            
            // Create day labels
            days.forEach((day, dayIndex) => {
                const dayLabel = document.createElement('div');
                dayLabel.style.gridColumn = '1';
                dayLabel.style.gridRow = dayIndex + 2;
                dayLabel.style.display = 'flex';
                dayLabel.style.alignItems = 'center';
                dayLabel.style.justifyContent = 'center';
                dayLabel.style.fontWeight = '600';
                dayLabel.style.color = 'rgba(255, 255, 255, 0.9)';
                dayLabel.textContent = day;
                grid.appendChild(dayLabel);
            });
            
            // Create hour labels
            for (let hour = 0; hour < 24; hour++) {
                const hourLabel = document.createElement('div');
                hourLabel.style.gridColumn = hour + 2;
                hourLabel.style.gridRow = '1';
                hourLabel.style.display = 'flex';
                hourLabel.style.alignItems = 'center';
                hourLabel.style.justifyContent = 'center';
                hourLabel.style.fontSize = '10px';
                hourLabel.style.color = 'rgba(255, 255, 255, 0.6)';
                hourLabel.textContent = `${hour}h`;
                grid.appendChild(hourLabel);
            }
            
            // Create heatmap cells
            for (let day = 0; day < 7; day++) {
                for (let hour = 0; hour < 24; hour++) {
                    const cell = document.createElement('div');
                    cell.className = 'heatmap-cell';
                    
                    // Generate density with some pattern (higher during rush hours)
                    let density;
                    if ((hour >= 7 && hour <= 9) || (hour >= 16 && hour <= 18)) {
                        density = Math.floor(Math.random() * 40) + 60; // 60-100%
                    } else if (hour >= 10 && hour <= 15) {
                        density = Math.floor(Math.random() * 30) + 40; // 40-70%
                    } else {
                        density = Math.floor(Math.random() * 40); // 0-40%
                    }
                    
                    cell.setAttribute('data-density', density);
                    
                    // Determine color
                    let colorIndex;
                    if (density < 20) colorIndex = 0;
                    else if (density < 40) colorIndex = 1;
                    else if (density < 60) colorIndex = 2;
                    else if (density < 80) colorIndex = 3;
                    else colorIndex = 4;
                    
                    cell.style.backgroundColor = colors[colorIndex];
                    
                    // Position in grid
                    cell.style.gridRow = day + 2;
                    cell.style.gridColumn = hour + 2;
                    
                    // Add hover tooltip
                    cell.addEventListener('mouseenter', function() {
                        const tooltip = document.createElement('div');
                        tooltip.style.position = 'absolute';
                        tooltip.style.background = 'rgba(0, 0, 0, 0.9)';
                        tooltip.style.color = 'white';
                        tooltip.style.padding = '10px 15px';
                        tooltip.style.borderRadius = '8px';
                        tooltip.style.fontSize = '12px';
                        tooltip.style.zIndex = '1000';
                        tooltip.style.border = '1px solid #6C63FF';
                        tooltip.innerHTML = `
                            <div style="font-weight: 700; margin-bottom: 5px;">Traffic Density</div>
                            <div>Day: ${days[day]}</div>
                            <div>Time: ${hour}:00</div>
                            <div>Density: ${density}%</div>
                        `;
                        
                        const rect = this.getBoundingClientRect();
                        tooltip.style.top = `${rect.top - 100}px`;
                        tooltip.style.left = `${rect.left + rect.width/2 - 75}px`;
                        
                        document.body.appendChild(tooltip);
                        this.tooltip = tooltip;
                    });
                    
                    cell.addEventListener('mouseleave', function() {
                        if (this.tooltip) {
                            document.body.removeChild(this.tooltip);
                            this.tooltip = null;
                        }
                    });
                    
                    grid.appendChild(cell);
                }
            }
        }

        // Load Route Statistics
        function loadRouteStats() {
            const routes = [
                { id: 'R42', name: 'Downtown Express', passengers: '12.5k', efficiency: 98.7, delay: '2.1min', rating: 4.8 },
                { id: 'R18', name: 'Airport Shuttle', passengers: '8.9k', efficiency: 97.2, delay: '3.4min', rating: 4.6 },
                { id: 'R07', name: 'University Line', passengers: '15.2k', efficiency: 96.8, delay: '4.2min', rating: 4.7 },
                { id: 'R23', name: 'Medical Center', passengers: '6.8k', efficiency: 95.5, delay: '1.8min', rating: 4.9 },
                { id: 'R31', name: 'Shopping District', passengers: '9.7k', efficiency: 94.3, delay: '5.1min', rating: 4.5 },
                { id: 'R15', name: 'Industrial Zone', passengers: '5.4k', efficiency: 93.8, delay: '6.2min', rating: 4.3 }
            ];
            
            const container = document.getElementById('routeStatsGrid');
            container.innerHTML = '';
            
            routes.forEach(route => {
                const card = document.createElement('div');
                card.className = 'route-stat-card';
                card.innerHTML = `
                    <div class="route-name">
                        <i class="fas fa-bus"></i>
                        ${route.id} - ${route.name}
                    </div>
                    <div style="font-size: 14px; color: rgba(255, 255, 255, 0.7); margin-bottom: 15px;">
                        <i class="fas fa-users" style="margin-right: 8px;"></i>
                        ${route.passengers} daily passengers
                    </div>
                    <div class="route-metrics">
                        <div class="metric">
                            <div class="metric-value">${route.efficiency}%</div>
                            <div class="metric-label">Efficiency</div>
                        </div>
                        <div class="metric">
                            <div class="metric-value">${route.delay}</div>
                            <div class="metric-label">Avg Delay</div>
                        </div>
                        <div class="metric">
                            <div class="metric-value">${route.rating}★</div>
                            <div class="metric-label">Rating</div>
                        </div>
                    </div>
                `;
                
                container.appendChild(card);
            });
        }

        // Load AI Insights
        function loadAIInsights() {
            const insights = [
                {
                    icon: 'fa-lightbulb',
                    color: '#FFD166',
                    title: 'Optimization Opportunity',
                    text: 'Route R31 shows 22% lower efficiency during weekends. Consider adjusted scheduling.',
                    time: 'Just now'
                },
                {
                    icon: 'fa-chart-line',
                    color: '#36D1DC',
                    title: 'Revenue Growth',
                    text: 'Cross-town routes show 18% higher demand than capacity. Potential for 15% revenue increase.',
                    time: '2 hours ago'
                },
                {
                    icon: 'fa-exclamation-triangle',
                    color: '#FF6584',
                    title: 'Peak Hours Alert',
                    text: '8-10 AM & 5-7 PM show 45% higher passenger volume. Add extra vehicles during these periods.',
                    time: '4 hours ago'
                },
                {
                    icon: 'fa-cogs',
                    color: '#6C63FF',
                    title: 'Maintenance Schedule',
                    text: 'Predictive maintenance suggests servicing for 3 buses next week based on usage patterns.',
                    time: '1 day ago'
                }
            ];
            
            const container = document.getElementById('insightsList');
            container.innerHTML = '';
            
            insights.forEach(insight => {
                const item = document.createElement('div');
                item.className = 'insight-item';
                item.innerHTML = `
                    <div style="display: flex; align-items: center; gap: 15px; margin-bottom: 10px;">
                        <div style="width: 40px; height: 40px; background: ${insight.color}20; border-radius: 10px; display: flex; align-items: center; justify-content: center;">
                            <i class="fas ${insight.icon}" style="color: ${insight.color};"></i>
                        </div>
                        <div style="flex: 1;">
                            <div style="font-weight: 700; font-size: 16px;">${insight.title}</div>
                            <div style="font-size: 12px; color: rgba(255, 255, 255, 0.7);">${insight.time}</div>
                        </div>
                    </div>
                    <div style="font-size: 14px; color: rgba(255, 255, 255, 0.9);">
                        ${insight.text}
                    </div>
                `;
                container.appendChild(item);
            });
        }

        // Setup Event Listeners
        function setupEventListeners() {
            // Export button
            document.getElementById('exportBtn').addEventListener('click', () => {
                document.getElementById('exportModal').classList.add('active');
            });
            
            // Cancel export
            document.getElementById('cancelExport').addEventListener('click', () => {
                document.getElementById('exportModal').classList.remove('active');
            });
            
            // Confirm export
            document.getElementById('confirmExport').addEventListener('click', exportReport);
            
            // Export options selection
            document.querySelectorAll('.export-option').forEach(option => {
                option.addEventListener('click', function() {
                    document.querySelectorAll('.export-option').forEach(opt => {
                        opt.style.borderColor = 'transparent';
                        opt.style.background = 'rgba(255, 255, 255, 0.05)';
                    });
                    this.style.borderColor = '#6C63FF';
                    this.style.background = 'rgba(108, 99, 255, 0.15)';
                    this.dataset.selected = 'true';
                });
            });
            
            // Time filter buttons
            document.querySelectorAll('.time-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    document.querySelectorAll('.time-btn').forEach(b => b.classList.remove('active'));
                    this.classList.add('active');
                    updateDataForPeriod(this.dataset.period);
                });
            });
            
            // Chart controls
            document.querySelectorAll('.control-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    const action = this.dataset.action;
                    const chart = this.dataset.chart;
                    
                    if (action === 'refresh' || action === 'refreshHeatmap') {
                        refreshData();
                    } else if (action === 'download') {
                        downloadChart(chart || 'dashboard');
                    } else if (action === 'zoom') {
                        zoomChart(chart);
                    } else if (action === 'fullscreen') {
                        toggleFullscreen(chart);
                    }
                });
            });
        }

        // Update data for selected period
        function updateDataForPeriod(period) {
            let multiplier;
            switch(period) {
                case '7d': multiplier = 1; break;
                case '30d': multiplier = 4.3; break;
                case '90d': multiplier = 13; break;
                case '1y': multiplier = 52; break;
                default: multiplier = 1;
            }
            
            // Update passenger chart
            const newData = Array.from({length: 7}, () => 
                Math.floor(Math.random() * 5000 * multiplier) + 10000 * multiplier
            );
            passengerChart.data.datasets[0].data = newData;
            passengerChart.update();
            
            // Update KPI values
            const kpis = {
                totalPassengers: Math.floor(245892 * multiplier).toLocaleString(),
                avgDelay: (4.2 / Math.sqrt(multiplier)).toFixed(1) + 'm',
                onTimeRate: (96.8 + Math.random() * 2).toFixed(1) + '%',
                revenue: '$' + (2.4 * multiplier).toFixed(1) + 'M'
            };
            
            Object.keys(kpis).forEach(kpi => {
                const element = document.getElementById(kpi);
                if (element) {
                    animateValue(element, kpis[kpi]);
                }
            });
            
            showNotification(`Data updated for ${period} period`, 'info');
        }

        // Export Report
        function exportReport() {
            const selectedFormat = document.querySelector('.export-option[data-selected="true"]');
            
            if (!selectedFormat) {
                showNotification('Please select an export format', 'error');
                return;
            }
            
            const format = selectedFormat.dataset.format;
            const exportBtn = document.getElementById('confirmExport');
            const originalText = exportBtn.innerHTML;
            
            // Show loading state
            exportBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> EXPORTING...';
            exportBtn.disabled = true;
            
            // Simulate export process
            setTimeout(() => {
                switch(format) {
                    case 'pdf':
                        generatePDFReport();
                        break;
                    case 'excel':
                        generateExcelReport();
                        break;
                    case 'csv':
                        generateCSVReport();
                        break;
                    case 'json':
                        generateJSONReport();
                        break;
                }
                
                // Reset button
                exportBtn.innerHTML = originalText;
                exportBtn.disabled = false;
                
                // Close modal
                document.getElementById('exportModal').classList.remove('active');
                
                // Show success notification
                showNotification(`Report exported successfully as ${format.toUpperCase()}`, 'success');
                
                // Reset selection
                document.querySelectorAll('.export-option').forEach(opt => {
                    opt.style.borderColor = 'transparent';
                    opt.style.background = 'rgba(255, 255, 255, 0.05)';
                    delete opt.dataset.selected;
                });
            }, 2000);
        }

        // Generate PDF Report
        function generatePDFReport() {
            // Simulate PDF generation
            const link = document.createElement('a');
            link.href = '#';
            link.download = 'analytics-report.pdf';
            link.click();
        }

        // Generate Excel Report
        function generateExcelReport() {
            const data = [
                ['Route', 'Passengers', 'Efficiency %', 'Avg Delay', 'Rating'],
                ['R42 - Downtown Express', 12500, 98.7, '2.1min', 4.8],
                ['R18 - Airport Shuttle', 8900, 97.2, '3.4min', 4.6],
                ['R07 - University Line', 15200, 96.8, '4.2min', 4.7],
                ['R23 - Medical Center', 6800, 95.5, '1.8min', 4.9],
                ['R31 - Shopping District', 9700, 94.3, '5.1min', 4.5]
            ];
            
            const ws = XLSX.utils.aoa_to_sheet(data);
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, 'Route Analytics');
            XLSX.writeFile(wb, 'transport-analytics.xlsx');
        }

        // Generate CSV Report
        function generateCSVReport() {
            const csv = 'Route,Passengers,Efficiency,Avg Delay,Rating\n' +
                       'R42 - Downtown Express,12500,98.7%,2.1min,4.8\n' +
                       'R18 - Airport Shuttle,8900,97.2%,3.4min,4.6\n' +
                       'R07 - University Line,15200,96.8%,4.2min,4.7\n' +
                       'R23 - Medical Center,6800,95.5%,1.8min,4.9\n' +
                       'R31 - Shopping District,9700,94.3%,5.1min,4.5';
            
            const blob = new Blob([csv], { type: 'text/csv' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = 'analytics-report.csv';
            link.click();
        }

        // Generate JSON Report
        function generateJSONReport() {
            const report = {
                generated: new Date().toISOString(),
                period: document.querySelector('.time-btn.active').textContent,
                summary: {
                    totalPassengers: 245892,
                    averageDelay: '4.2min',
                    onTimeRate: '96.8%',
                    totalRevenue: '$2.4M'
                },
                topRoutes: [
                    { route: 'R42', name: 'Downtown Express', passengers: 12500, efficiency: 98.7 },
                    { route: 'R07', name: 'University Line', passengers: 15200, efficiency: 96.8 },
                    { route: 'R18', name: 'Airport Shuttle', passengers: 8900, efficiency: 97.2 }
                ],
                insights: [
                    'Peak hours: 8-10 AM & 5-7 PM show 45% higher passenger volume',
                    'Route R31 shows 22% lower efficiency during weekends',
                    'Cross-town routes show 18% higher demand than capacity'
                ]
            };
            
            const json = JSON.stringify(report, null, 2);
            const blob = new Blob([json], { type: 'application/json' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = 'analytics-report.json';
            link.click();
        }

        // Download Chart
        function downloadChart(chartName) {
            if (chartName === 'dashboard') {
                // Take screenshot of the whole page
                html2canvas(document.querySelector('.main-content')).then(canvas => {
                    const link = document.createElement('a');
                    link.href = canvas.toDataURL('image/png');
                    link.download = 'analytics-dashboard.png';
                    link.click();
                });
            } else if (chartName === 'passenger') {
                const link = document.createElement('a');
                link.href = passengerChart.canvas.toDataURL('image/png');
                link.download = 'passenger-analytics.png';
                link.click();
            }
        }

        // Zoom Chart
        function zoomChart(chartName) {
            // Implement chart zoom functionality
            showNotification('Use mouse wheel to zoom, drag to pan', 'info');
        }

        // Toggle Fullscreen
        function toggleFullscreen(chartName) {
            const chartElement = chartName === 'passenger' ? passengerChart.canvas : document.documentElement;
            
            if (!document.fullscreenElement) {
                if (chartElement.requestFullscreen) {
                    chartElement.requestFullscreen();
                }
            } else {
                if (document.exitFullscreen) {
                    document.exitFullscreen();
                }
            }
        }

        // Refresh Data
        function refreshData() {
            showNotification('Fetching latest data from database...', 'info');
            
            // Animate KPI values
            animateKPIValues();
            
            // Update charts with new data
            setTimeout(() => {
                // Update passenger chart with random data
                const newData = Array.from({length: 7}, () => Math.floor(Math.random() * 8000) + 10000);
                passengerChart.data.datasets[0].data = newData;
                passengerChart.update();
                
                // Refresh heatmap
                generateHeatmap();
                
                // Refresh route stats
                loadRouteStats();
                
                // Refresh insights
                loadAIInsights();
                
                showNotification('Data refreshed successfully', 'success');
            }, 1500);
        }

        // Animate KPI Values
        function animateKPIValues() {
            const kpis = [
                { id: 'totalPassengers', min: 200000, max: 300000 },
                { id: 'avgDelay', min: 3.0, max: 6.0, suffix: 'm' },
                { id: 'onTimeRate', min: 94.0, max: 99.0, suffix: '%' },
                { id: 'revenue', min: 1.8, max: 3.0, prefix: '$', suffix: 'M' }
            ];
            
            kpis.forEach(kpi => {
                const element = document.getElementById(kpi.id);
                const current = parseFloat(element.textContent.replace(/[^0-9.]/g, ''));
                const target = kpi.min + Math.random() * (kpi.max - kpi.min);
                
                animateValue(element, (kpi.prefix || '') + target.toFixed(1) + (kpi.suffix || ''));
            });
        }

        // Animate value change
        function animateValue(element, newValue) {
            const current = element.textContent;
            element.style.transform = 'scale(1.2)';
            element.style.color = '#36D1DC';
            
            setTimeout(() => {
                element.textContent = newValue;
                element.style.transform = 'scale(1)';
                element.style.color = '';
            }, 300);
        }

        // Show Notification
        function showNotification(message, type = 'info') {
            const notification = document.createElement('div');
            notification.style.cssText = `
                position: fixed;
                top: 100px;
                right: 30px;
                background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#F44336' : '#6C63FF'};
                color: white;
                padding: 20px 25px;
                border-radius: 15px;
                box-shadow: var(--shadow-heavy);
                z-index: 1000;
                animation: slideInRight 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                max-width: 400px;
                display: flex;
                align-items: center;
                gap: 15px;
                backdrop-filter: blur(10px);
            `;
            
            notification.innerHTML = `
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
                <div style="font-weight: 600;">${message}</div>
            `;
            
            document.body.appendChild(notification);
            
            // Remove after 4 seconds
            setTimeout(() => {
                notification.style.animation = 'slideInRight 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) reverse';
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 500);
            }, 4000);
        }

        // Simulate Live Updates
        function simulateLiveUpdates() {
            // Update KPI values every 30 seconds
            setInterval(() => {
                animateKPIValues();
            }, 30000);
            
            // Update heatmap every 2 minutes
            setInterval(() => {
                generateHeatmap();
                showNotification('Heatmap updated with latest traffic data', 'info');
            }, 120000);
            
            // Add new insights every 5 minutes
            setInterval(() => {
                const newInsights = [
                    'Detected new passenger pattern: Evening commute starts 15 minutes earlier',
                    'Weather impact: Rain reduces ridership by 12% on affected routes',
                    'Special event detected: Increased demand expected near convention center',
                    'Road construction alert: Route R15 experiencing 25% longer delays'
                ];
                
                const randomInsight = newInsights[Math.floor(Math.random() * newInsights.length)];
                const insightElement = document.createElement('div');
                insightElement.className = 'insight-item';
                insightElement.innerHTML = `
                    <div style="display: flex; align-items: center; gap: 15px; margin-bottom: 10px;">
                        <div style="width: 40px; height: 40px; background: rgba(108, 99, 255, 0.2); border-radius: 10px; display: flex; align-items: center; justify-content: center;">
                            <i class="fas fa-bolt" style="color: #6C63FF;"></i>
                        </div>
                        <div style="flex: 1;">
                            <div style="font-weight: 700; font-size: 16px;">Live Update</div>
                            <div style="font-size: 12px; color: rgba(255, 255, 255, 0.7);">Just now</div>
                        </div>
                    </div>
                    <div style="font-size: 14px; color: rgba(255, 255, 255, 0.9);">
                        ${randomInsight}
                    </div>
                `;
                
                const insightsList = document.getElementById('insightsList');
                if (insightsList.firstChild) {
                    insightsList.insertBefore(insightElement, insightsList.firstChild);
                    if (insightsList.children.length > 4) {
                        insightsList.removeChild(insightsList.lastChild);
                    }
                }
            }, 300000);
        }

        // Add missing animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideInRight {
                from { 
                    opacity: 0;
                    transform: translateX(100px);
                }
                to { 
                    opacity: 1;
                    transform: translateX(0);
                }
            }
            
            @keyframes slideInLeft {
                from { 
                    opacity: 0;
                    transform: translateX(-100px);
                }
                to { 
                    opacity: 1;
                    transform: translateX(0);
                }
            }
            
            .fa-ai:before {
                content: "🤖";
            }
        `;
        document.head.appendChild(style);