// Enhanced Statistics Dashboard with Chart.js
class StatisticsCharts {
    constructor() {
        this.charts = {};
        this.reports = [];
        this.sampleReports = [];
        this.timeRange = 'all';
        this.colors = {
            primary: '#2563eb',
            secondary: '#10b981',
            accent: '#f59e0b',
            error: '#ef4444',
            warning: '#f97316',
            success: '#22c55e',
            purple: '#8b5cf6',
            pink: '#ec4899',
            gray: '#6b7280'
        };
        this.init();
    }

    init() {
        this.generateSampleData();
        this.loadLocalData();
        this.updateMetrics();
        this.createCharts();
        this.setupEventListeners();
        this.updateDataSummary();
    }

    generateSampleData() {
        const categories = ['bribery', 'embezzlement', 'fraud', 'nepotism', 'abuse-of-power'];
        const locations = [
            'Law Enforcement', 'Judiciary', 'Healthcare', 'Education', 
            'Public Banks', 'Riverside', 'transport', 'Municipal Center',
            'projects', 'Desco'
        ];
        const statuses = ['submitted', 'under-review', 'investigation', 'resolved', 'closed'];

        const sampleData = [];
        
        // Generate reports over the last 12 months
        for (let i = 0; i < 50; i++) {
            const daysAgo = Math.floor(Math.random() * 365);
            const category = categories[Math.floor(Math.random() * categories.length)];
            const location = locations[Math.floor(Math.random() * locations.length)];
            const status = statuses[Math.floor(Math.random() * statuses.length)];
            
            const timestamp = new Date();
            timestamp.setDate(timestamp.getDate() - daysAgo);
            
            sampleData.push({
                id: `BR-2024-${String(100000 + i).padStart(6, '0')}`,
                title: this.generateTitle(category),
                description: this.generateDescription(category, location),
                category: category,
                location: location,
                status: status,
                timestamp: timestamp.toISOString(),
                resolutionTime: status === 'resolved' || status === 'closed' ? 
                    Math.floor(Math.random() * 90) + 10 : null, // 10-100 days
                isSample: true
            });
        }

        this.sampleReports = sampleData.map(report => ({
            encrypted: btoa(JSON.stringify(report)),
            created: report.timestamp,
            id: report.id
        }));
    }

    generateTitle(category) {
        const titles = {
            bribery: ['Improper Payment Request', 'Kickback Scheme', 'Under-table Payment'],
            embezzlement: ['Fund Misappropriation', 'Budget Manipulation', 'Resource Theft'],
            fraud: ['Contract Fraud', 'Document Falsification', 'Bidding Irregularities'],
            nepotism: ['Unqualified Hiring', 'Favoritism in Promotion', 'Biased Selection'],
            'abuse-of-power': ['Authority Misuse', 'Position Exploitation', 'Power Abuse']
        };
        
        const categoryTitles = titles[category] || titles.bribery;
        return categoryTitles[Math.floor(Math.random() * categoryTitles.length)];
    }

    generateDescription(category, location) {
        return `${category.charAt(0).toUpperCase() + category.slice(1)} incident reported at ${location}. Investigation ongoing.`;
    }

    loadLocalData() {
        const storedReports = JSON.parse(localStorage.getItem('bribebuster_reports') || '[]');
        this.reports = [];
        
        // Combine real reports with sample data
        const allReports = [...storedReports, ...this.sampleReports];
        
        allReports.forEach(report => {
            try {
                const decryptedData = JSON.parse(atob(report.encrypted));
                this.reports.push({
                    ...decryptedData,
                    created: report.created
                });
            } catch (e) {
                console.warn('Skipping corrupted report data');
            }
        });

        // Sort by timestamp
        this.reports.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    }

    updateMetrics() {
        const filteredReports = this.getFilteredReports();
        
        // Calculate metrics
        const totalReports = filteredReports.length;
        const resolvedReports = filteredReports.filter(r => r.status === 'resolved').length;
        const activeInvestigations = filteredReports.filter(r => 
            r.status === 'investigation' || r.status === 'under-review'
        ).length;
        const successRate = totalReports > 0 ? Math.round((resolvedReports / totalReports) * 100) : 0;

        // Animate counters
        this.animateCounter('totalReports', totalReports);
        this.animateCounter('resolvedReports', resolvedReports);
        this.animateCounter('activeInvestigations', activeInvestigations);
        this.animateCounter('successRate', successRate, '%');
    }

    getFilteredReports() {
        if (this.timeRange === 'all') return this.reports;
        
        const now = new Date();
        const cutoffDate = new Date();
        
        switch (this.timeRange) {
            case 'month':
                cutoffDate.setMonth(now.getMonth() - 1);
                break;
            case 'quarter':
                cutoffDate.setMonth(now.getMonth() - 3);
                break;
            case 'year':
                cutoffDate.setFullYear(now.getFullYear() - 1);
                break;
        }
        
        return this.reports.filter(report => 
            new Date(report.timestamp) >= cutoffDate
        );
    }

    animateCounter(elementId, target, suffix = '') {
        const element = document.getElementById(elementId);
        if (!element) return;

        const duration = 1500;
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current) + suffix;
        }, 16);
    }

    createCharts() {
        this.createCategoryChart();
        this.createTimelineChart();
        this.createStatusChart();
        this.createLocationChart();
        this.createMonthlyComparisonChart();
        this.createResolutionTimeChart();
        this.createHeatmap();
    }

    createCategoryChart() {
        const ctx = document.getElementById('categoryChart');
        if (!ctx) return;

        const filteredReports = this.getFilteredReports();
        const categoryCounts = {};
        
        filteredReports.forEach(report => {
            categoryCounts[report.category] = (categoryCounts[report.category] || 0) + 1;
        });

        const labels = Object.keys(categoryCounts).map(cat => 
            cat.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
        );
        const data = Object.values(categoryCounts);
        const backgroundColors = [
            this.colors.error,
            this.colors.warning,
            this.colors.accent,
            this.colors.purple,
            this.colors.pink,
            this.colors.gray
        ];

        this.charts.category = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: labels,
                datasets: [{
                    data: data,
                    backgroundColor: backgroundColors,
                    borderWidth: 0,
                    hoverOffset: 10
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            usePointStyle: true,
                            padding: 20
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: (context) => {
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = ((context.parsed / total) * 100).toFixed(1);
                                return `${context.label}: ${context.parsed} (${percentage}%)`;
                            }
                        }
                    }
                },
                animation: {
                    animateRotate: true,
                    duration: 1000
                }
            }
        });
    }

    createTimelineChart() {
        const ctx = document.getElementById('timelineChart');
        if (!ctx) return;

        const filteredReports = this.getFilteredReports();
        
        // Group by month
        const monthlyData = {};
        filteredReports.forEach(report => {
            const date = new Date(report.timestamp);
            const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
            monthlyData[monthKey] = (monthlyData[monthKey] || 0) + 1;
        });

        // Get last 12 months
        const months = [];
        const counts = [];
        const now = new Date();
        
        for (let i = 11; i >= 0; i--) {
            const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
            const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
            const monthLabel = date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
            
            months.push(monthLabel);
            counts.push(monthlyData[monthKey] || 0);
        }

        this.charts.timeline = new Chart(ctx, {
            type: 'line',
            data: {
                labels: months,
                datasets: [{
                    label: 'Reports Submitted',
                    data: counts,
                    borderColor: this.colors.primary,
                    backgroundColor: this.colors.primary + '20',
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: this.colors.primary,
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2,
                    pointRadius: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: '#e5e7eb'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                },
                animation: {
                    duration: 1500,
                    easing: 'easeOutQuart'
                }
            }
        });
    }

    createStatusChart() {
        const ctx = document.getElementById('statusChart');
        if (!ctx) return;

        const filteredReports = this.getFilteredReports();
        const statusCounts = {};
        
        filteredReports.forEach(report => {
            statusCounts[report.status] = (statusCounts[report.status] || 0) + 1;
        });

        const labels = Object.keys(statusCounts).map(status => 
            status.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
        );
        const data = Object.values(statusCounts);
        const backgroundColors = [
            this.colors.primary,
            this.colors.warning,
            this.colors.accent,
            this.colors.success,
            this.colors.gray
        ];

        this.charts.status = new Chart(ctx, {
            type: 'pie',
            data: {
                labels: labels,
                datasets: [{
                    data: data,
                    backgroundColor: backgroundColors,
                    borderWidth: 0,
                    hoverOffset: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            usePointStyle: true,
                            padding: 20
                        }
                    }
                },
                animation: {
                    animateRotate: true,
                    duration: 1000
                }
            }
        });
    }

    createLocationChart() {
        const ctx = document.getElementById('locationChart');
        if (!ctx) return;

        const filteredReports = this.getFilteredReports();
        const locationCounts = {};
        
        filteredReports.forEach(report => {
            if (report.location) {
                const location = report.location.split(',')[0].trim();
                locationCounts[location] = (locationCounts[location] || 0) + 1;
            }
        });

        const sortedLocations = Object.entries(locationCounts)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 8);

        const labels = sortedLocations.map(([location]) => location);
        const data = sortedLocations.map(([, count]) => count);

        this.charts.location = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Number of Reports',
                    data: data,
                    backgroundColor: this.colors.secondary,
                    borderRadius: 8,
                    borderSkipped: false
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: '#e5e7eb'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                },
                animation: {
                    duration: 1500,
                    easing: 'easeOutBounce'
                }
            }
        });
    }

    createMonthlyComparisonChart() {
        const ctx = document.getElementById('monthlyComparisonChart');
        if (!ctx) return;

        const now = new Date();
        const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        const twoMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 2, 1);

        const thisMonthReports = this.reports.filter(r => 
            new Date(r.timestamp) >= thisMonth
        );
        const lastMonthReports = this.reports.filter(r => 
            new Date(r.timestamp) >= lastMonth && new Date(r.timestamp) < thisMonth
        );
        const twoMonthsAgoReports = this.reports.filter(r => 
            new Date(r.timestamp) >= twoMonthsAgo && new Date(r.timestamp) < lastMonth
        );

        const categories = ['bribery', 'embezzlement', 'fraud', 'nepotism', 'abuse-of-power'];
        const thisMonthData = categories.map(cat => 
            thisMonthReports.filter(r => r.category === cat).length
        );
        const lastMonthData = categories.map(cat => 
            lastMonthReports.filter(r => r.category === cat).length
        );

        this.charts.monthlyComparison = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: categories.map(cat => 
                    cat.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
                ),
                datasets: [{
                    label: 'This Month',
                    data: thisMonthData,
                    backgroundColor: this.colors.primary,
                    borderRadius: 4
                }, {
                    label: 'Last Month',
                    data: lastMonthData,
                    backgroundColor: this.colors.secondary,
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: '#e5e7eb'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    createResolutionTimeChart() {
        const ctx = document.getElementById('resolutionTimeChart');
        if (!ctx) return;

        const resolvedReports = this.reports.filter(r => 
            (r.status === 'resolved' || r.status === 'closed') && r.resolutionTime
        );

        // Group by resolution time ranges
        const timeRanges = {
            '0-30 days': 0,
            '31-60 days': 0,
            '61-90 days': 0,
            '90+ days': 0
        };

        resolvedReports.forEach(report => {
            const time = report.resolutionTime;
            if (time <= 30) timeRanges['0-30 days']++;
            else if (time <= 60) timeRanges['31-60 days']++;
            else if (time <= 90) timeRanges['61-90 days']++;
            else timeRanges['90+ days']++;
        });

        this.charts.resolutionTime = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: Object.keys(timeRanges),
                datasets: [{
                    data: Object.values(timeRanges),
                    backgroundColor: [
                        this.colors.success,
                        this.colors.accent,
                        this.colors.warning,
                        this.colors.error
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            usePointStyle: true,
                            padding: 15
                        }
                    }
                }
            }
        });
    }

    createHeatmap() {
        const container = document.getElementById('heatmapContainer');
        if (!container) return;

        // Create a simple activity heatmap
        const now = new Date();
        const weeks = [];
        
        // Generate last 12 weeks
        for (let i = 11; i >= 0; i--) {
            const weekStart = new Date(now);
            weekStart.setDate(weekStart.getDate() - (i * 7));
            
            const weekReports = this.reports.filter(report => {
                const reportDate = new Date(report.timestamp);
                const weekEnd = new Date(weekStart);
                weekEnd.setDate(weekEnd.getDate() + 6);
                return reportDate >= weekStart && reportDate <= weekEnd;
            }).length;
            
            weeks.push({
                week: weekStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                count: weekReports
            });
        }

        const maxCount = Math.max(...weeks.map(w => w.count));
        
        container.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                <span style="font-weight: 500;">Weekly Activity</span>
                <div style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.875rem;">
                    <span>Less</span>
                    <div style="display: flex; gap: 2px;">
                        <div style="width: 12px; height: 12px; background: #ebedf0; border-radius: 2px;"></div>
                        <div style="width: 12px; height: 12px; background: #c6e48b; border-radius: 2px;"></div>
                        <div style="width: 12px; height: 12px; background: #7bc96f; border-radius: 2px;"></div>
                        <div style="width: 12px; height: 12px; background: #239a3b; border-radius: 2px;"></div>
                        <div style="width: 12px; height: 12px; background: #196127; border-radius: 2px;"></div>
                    </div>
                    <span>More</span>
                </div>
            </div>
            <div style="display: flex; gap: 4px; flex-wrap: wrap;">
                ${weeks.map(week => {
                    const intensity = maxCount > 0 ? week.count / maxCount : 0;
                    let color = '#ebedf0';
                    if (intensity > 0.8) color = '#196127';
                    else if (intensity > 0.6) color = '#239a3b';
                    else if (intensity > 0.4) color = '#7bc96f';
                    else if (intensity > 0.2) color = '#c6e48b';
                    
                    return `
                        <div style="
                            width: 20px; 
                            height: 20px; 
                            background: ${color}; 
                            border-radius: 3px;
                            position: relative;
                            cursor: pointer;
                        " title="${week.week}: ${week.count} reports"></div>
                    `;
                }).join('')}
            </div>
        `;
    }

    setupEventListeners() {
        // Time range filter
        const timeRangeFilter = document.getElementById('timeRangeFilter');
        if (timeRangeFilter) {
            timeRangeFilter.addEventListener('change', (e) => {
                this.timeRange = e.target.value;
                this.refreshCharts();
            });
        }

        // Refresh data button
        const refreshBtn = document.getElementById('refreshData');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', () => {
                this.refreshData();
            });
        }

        // Export charts button
        const exportChartsBtn = document.getElementById('exportCharts');
        if (exportChartsBtn) {
            exportChartsBtn.addEventListener('click', () => {
                this.exportCharts();
            });
        }

        // Data management buttons
        this.setupDataManagementButtons();
    }

    setupDataManagementButtons() {
        const clearBtn = document.getElementById('clearDataBtn');
        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                this.clearAllData();
            });
        }

        const refreshStatsBtn = document.getElementById('refreshStatsBtn');
        if (refreshStatsBtn) {
            refreshStatsBtn.addEventListener('click', () => {
                this.refreshData();
            });
        }

        const exportBtn = document.getElementById('exportDataBtn');
        if (exportBtn) {
            exportBtn.addEventListener('click', () => {
                this.exportAllData();
            });
        }

        const exportPDFBtn = document.getElementById('exportPDFBtn');
        if (exportPDFBtn) {
            exportPDFBtn.addEventListener('click', () => {
                this.exportAsPDF();
            });
        }
    }

    refreshCharts() {
        // Destroy existing charts
        Object.values(this.charts).forEach(chart => {
            if (chart && typeof chart.destroy === 'function') {
                chart.destroy();
            }
        });
        this.charts = {};

        // Update metrics and recreate charts
        this.updateMetrics();
        this.createCharts();
    }

    refreshData() {
        const refreshBtn = document.getElementById('refreshData');
        const originalText = refreshBtn.innerHTML;
        
        refreshBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Refreshing...';
        refreshBtn.disabled = true;
        
        setTimeout(() => {
            this.loadLocalData();
            this.refreshCharts();
            this.updateDataSummary();
            
            refreshBtn.innerHTML = originalText;
            refreshBtn.disabled = false;
            
            window.bribeBuster?.showNotification('Data refreshed successfully!', 'success');
        }, 1000);
    }

    exportCharts() {
        const zip = {
            charts: {},
            data: this.getFilteredReports(),
            exportDate: new Date().toISOString()
        };

        // Export chart data
        Object.keys(this.charts).forEach(chartKey => {
            const chart = this.charts[chartKey];
            if (chart) {
                zip.charts[chartKey] = {
                    type: chart.config.type,
                    data: chart.data,
                    options: chart.options
                };
            }
        });

        const dataStr = JSON.stringify(zip, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = `bribebuster-charts-${new Date().toISOString().split('T')[0]}.json`;
        
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        window.bribeBuster?.showNotification('Charts exported successfully!', 'success');
    }

    exportAsPDF() {
        // Simple PDF export simulation
        window.bribeBuster?.showNotification('PDF export feature coming soon!', 'info');
    }

    clearAllData() {
        const personalReports = this.reports.filter(r => !r.isSample);
        
        if (personalReports.length === 0) {
            window.bribeBuster?.showNotification('No personal data to clear.', 'warning');
            return;
        }

        const confirmMessage = `Clear ${personalReports.length} personal report(s)? This cannot be undone.`;
        
        if (!confirm(confirmMessage)) return;
        if (!confirm('Final confirmation: Delete all personal data?')) return;

        try {
            // Clear localStorage
            const keysToRemove = [];
            for (let key in localStorage) {
                if (key.startsWith('bribebuster_')) {
                    keysToRemove.push(key);
                }
            }
            
            keysToRemove.forEach(key => {
                localStorage.removeItem(key);
            });

            window.bribeBuster?.showNotification('Personal data cleared successfully!', 'success');
            
            setTimeout(() => {
                window.location.reload();
            }, 1000);
            
        } catch (error) {
            console.error('Clear data error:', error);
            window.bribeBuster?.showNotification('Failed to clear data', 'error');
        }
    }

    exportAllData() {
        const personalReports = this.reports.filter(r => !r.isSample);
        
        if (personalReports.length === 0) {
            window.bribeBuster?.showNotification('No personal data to export.', 'warning');
            return;
        }

        const exportData = {
            reports: personalReports,
            statistics: this.generateStatistics(),
            exportDate: new Date().toISOString(),
            totalReports: personalReports.length,
            platform: 'BribeBuster Analytics',
            version: '2.0'
        };

        const dataStr = JSON.stringify(exportData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = `bribebuster-analytics-${new Date().toISOString().split('T')[0]}.json`;
        
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        window.bribeBuster?.showNotification(`Exported ${personalReports.length} reports with analytics!`, 'success');
    }

    generateStatistics() {
        const filteredReports = this.getFilteredReports();
        
        return {
            totalReports: filteredReports.length,
            categoryCounts: this.getCategoryCounts(filteredReports),
            statusCounts: this.getStatusCounts(filteredReports),
            locationCounts: this.getLocationCounts(filteredReports),
            monthlyTrends: this.getMonthlyTrends(filteredReports),
            resolutionTimes: this.getResolutionTimes(filteredReports)
        };
    }

    getCategoryCounts(reports) {
        const counts = {};
        reports.forEach(report => {
            counts[report.category] = (counts[report.category] || 0) + 1;
        });
        return counts;
    }

    getStatusCounts(reports) {
        const counts = {};
        reports.forEach(report => {
            counts[report.status] = (counts[report.status] || 0) + 1;
        });
        return counts;
    }

    getLocationCounts(reports) {
        const counts = {};
        reports.forEach(report => {
            if (report.location) {
                const location = report.location.split(',')[0].trim();
                counts[location] = (counts[location] || 0) + 1;
            }
        });
        return counts;
    }

    getMonthlyTrends(reports) {
        const trends = {};
        reports.forEach(report => {
            const date = new Date(report.timestamp);
            const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
            trends[monthKey] = (trends[monthKey] || 0) + 1;
        });
        return trends;
    }

    getResolutionTimes(reports) {
        return reports
            .filter(r => r.resolutionTime)
            .map(r => r.resolutionTime);
    }

    updateDataSummary() {
        const personalReports = this.reports.filter(r => !r.isSample);
        const sampleReports = this.reports.filter(r => r.isSample);
        
        // Calculate storage used
        let storageUsed = 0;
        for (let key in localStorage) {
            if (key.startsWith('bribebuster_')) {
                storageUsed += localStorage[key].length;
            }
        }
        
        document.getElementById('personalReportsCount').textContent = personalReports.length;
        document.getElementById('sampleDataCount').textContent = sampleReports.length;
        document.getElementById('storageUsed').textContent = Math.round(storageUsed / 1024) + ' KB';
        document.getElementById('lastUpdated').textContent = new Date().toLocaleString();
    }
}

// Add metric card styles
const style = document.createElement('style');
style.textContent = `
    .metric-card {
        background: white;
        padding: 2rem;
        border-radius: 1rem;
        box-shadow: var(--shadow-lg);
        text-align: center;
        transition: transform 0.2s ease;
    }
    
    .metric-card:hover {
        transform: translateY(-2px);
        box-shadow: var(--shadow-xl);
    }
    
    .chart-container canvas {
        max-height: 300px;
    }
    
    @media (max-width: 768px) {
        .metric-card {
            padding: 1.5rem;
        }
        
        .chart-container {
            min-width: 300px;
        }
    }
`;
document.head.appendChild(style);

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('totalReports')) {
        window.statisticsCharts = new StatisticsCharts();
    }
});