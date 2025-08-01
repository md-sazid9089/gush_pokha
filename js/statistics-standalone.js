// Enhanced Standalone Statistics functionality with sample data
class StatisticsStandalone {
    constructor() {
        this.reports = [];
        this.sampleReports = [];
        this.init();
    }

    init() {
        this.generateSampleData();
        this.loadLocalData();
        this.updateMetrics();
        this.displayCategoryBreakdown();
        this.displayTimeline();
        this.displayLocationStats();
        this.displayTrendAnalysis();
        this.setupButtons();
    }

    generateSampleData() {
        // Generate comprehensive sample data for statistics
        const categories = ['bribery', 'embezzlement', 'fraud', 'nepotism', 'abuse-of-power'];
        const locations = [
            'Springfield Municipal Building',
            'Metro Transit Authority',
            'County Administration',
            'State Environmental Agency',
            'Downtown Business District',
            'Riverside School District',
            'City Police Department',
            'Public Works Department',
            'Health Department',
            'Housing Authority'
        ];

        const sampleData = [];
        
        // Generate reports over the last 6 months
        for (let i = 0; i < 25; i++) {
            const daysAgo = Math.floor(Math.random() * 180); // Random day in last 6 months
            const category = categories[Math.floor(Math.random() * categories.length)];
            const location = locations[Math.floor(Math.random() * locations.length)];
            
            const timestamp = new Date();
            timestamp.setDate(timestamp.getDate() - daysAgo);
            
            sampleData.push({
                id: `BR-2024-${String(100000 + i).padStart(6, '0')}`,
                title: this.generateTitle(category),
                description: this.generateDescription(category, location),
                category: category,
                location: location,
                organization: this.generateOrganization(location),
                timestamp: timestamp.toISOString(),
                status: 'submitted',
                isSample: true
            });
        }

        // Encode sample data
        this.sampleReports = sampleData.map(report => ({
            encrypted: btoa(JSON.stringify(report)),
            created: report.timestamp,
            id: report.id
        }));
    }

    generateTitle(category) {
        const titles = {
            bribery: [
                'Improper Payment Requested for Permit',
                'Official Demanding Unofficial Fees',
                'Kickback Scheme in Contract Awards',
                'Under-the-table Payments for Services'
            ],
            embezzlement: [
                'Misuse of Public Funds',
                'Unauthorized Personal Expenses',
                'Budget Manipulation for Personal Gain',
                'Theft of Public Resources'
            ],
            fraud: [
                'Fraudulent Contract Awards',
                'False Documentation Submitted',
                'Misrepresentation in Bidding Process',
                'Fake Vendor Invoices'
            ],
            nepotism: [
                'Family Member Hired Without Qualifications',
                'Favoritism in Promotion Decisions',
                'Unqualified Friend Given Contract',
                'Biased Hiring Practices'
            ],
            'abuse-of-power': [
                'Excessive Use of Authority',
                'Intimidation of Citizens',
                'Misuse of Official Position',
                'Unauthorized Use of Resources'
            ]
        };
        
        const categoryTitles = titles[category] || titles.bribery;
        return categoryTitles[Math.floor(Math.random() * categoryTitles.length)];
    }

    generateDescription(category, location) {
        const descriptions = {
            bribery: `Official at ${location} requesting additional unofficial payment to expedite standard procedures.`,
            embezzlement: `Misappropriation of funds discovered at ${location} through expense report analysis.`,
            fraud: `Fraudulent practices identified in procurement process at ${location}.`,
            nepotism: `Hiring irregularities observed at ${location} favoring personal connections over qualifications.`,
            'abuse-of-power': `Misuse of official authority reported at ${location} affecting multiple citizens.`
        };
        
        return descriptions[category] || descriptions.bribery;
    }

    generateOrganization(location) {
        const orgMap = {
            'Springfield Municipal Building': 'City Planning Department',
            'Metro Transit Authority': 'Metropolitan Transit Authority',
            'County Administration': 'County Procurement Office',
            'State Environmental Agency': 'Environmental Protection Department',
            'Downtown Business District': 'City Police Department',
            'Riverside School District': 'Riverside Unified School District',
            'City Police Department': 'Police Administration',
            'Public Works Department': 'Municipal Public Works',
            'Health Department': 'County Health Services',
            'Housing Authority': 'Municipal Housing Authority'
        };
        
        return orgMap[location] || 'Government Agency';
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
    }

    updateMetrics() {
        // Total reports
        this.animateCounter('totalReports', this.reports.length);
        
        // Categories used
        const uniqueCategories = [...new Set(this.reports.map(r => r.category))];
        this.animateCounter('categoriesCount', uniqueCategories.length);
        
        // Storage used (approximate)
        const storageSize = this.calculateStorageSize();
        this.animateCounter('storageUsed', Math.round(storageSize / 1024));
        
        // Calculate resolution rate (simulated)
        const resolutionRate = Math.min(95, Math.round((this.reports.length * 0.75) + Math.random() * 20));
        this.animateCounter('resolutionRate', resolutionRate);
    }

    calculateStorageSize() {
        let totalSize = 0;
        
        // Calculate size of all localStorage items
        for (let key in localStorage) {
            if (key.startsWith('bribebuster_')) {
                totalSize += localStorage[key].length;
            }
        }
        
        return totalSize;
    }

    animateCounter(elementId, target) {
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
            element.textContent = Math.floor(current);
        }, 16);
    }

    displayCategoryBreakdown() {
        const container = document.getElementById('categoryBreakdown');
        
        if (this.reports.length === 0) {
            container.innerHTML = `
                <div style="text-align: center; color: var(--text-secondary); padding: 2rem;">
                    <i class="fas fa-chart-pie" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                    <p>No reports to analyze yet. Submit your first report to see category breakdown.</p>
                </div>
            `;
            return;
        }

        // Count reports by category
        const categoryCounts = {};
        this.reports.forEach(report => {
            categoryCounts[report.category] = (categoryCounts[report.category] || 0) + 1;
        });

        // Create category bars with enhanced styling
        const total = this.reports.length;
        const categories = Object.entries(categoryCounts).sort((a, b) => b[1] - a[1]);
        
        container.innerHTML = '';
        
        categories.forEach(([category, count], index) => {
            const percentage = (count / total) * 100;
            const categoryDiv = document.createElement('div');
            categoryDiv.style.cssText = 'margin-bottom: 1.5rem;';
            
            const color = this.getCategoryColor(category);
            
            categoryDiv.innerHTML = `
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                    <div style="display: flex; align-items: center; gap: 0.5rem;">
                        <div style="width: 12px; height: 12px; background: ${color}; border-radius: 50%;"></div>
                        <span style="font-weight: 500;">${this.formatCategory(category)}</span>
                    </div>
                    <span style="color: var(--text-secondary); font-weight: bold;">${count} (${percentage.toFixed(1)}%)</span>
                </div>
                <div style="background: var(--bg-secondary); height: 12px; border-radius: 6px; overflow: hidden;">
                    <div style="background: ${color}; height: 100%; width: 0%; transition: width 1.5s ease ${index * 0.2}s; border-radius: 6px;" class="progress-bar" data-width="${percentage}"></div>
                </div>
            `;
            
            container.appendChild(categoryDiv);
        });

        // Animate progress bars
        setTimeout(() => {
            container.querySelectorAll('.progress-bar').forEach(bar => {
                bar.style.width = bar.dataset.width + '%';
            });
        }, 100);
    }

    getCategoryColor(category) {
        const colors = {
            'bribery': '#ef4444',
            'embezzlement': '#f97316',
            'fraud': '#eab308',
            'nepotism': '#8b5cf6',
            'abuse-of-power': '#ec4899',
            'other': '#6b7280'
        };
        return colors[category] || colors.other;
    }

    displayTimeline() {
        const container = document.getElementById('timelineChart');
        
        if (this.reports.length === 0) {
            container.innerHTML = `
                <div style="text-align: center; color: var(--text-secondary); padding: 2rem;">
                    <i class="fas fa-chart-line" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                    <p>No timeline data available. Submit reports to see submission patterns.</p>
                </div>
            `;
            return;
        }

        // Group reports by month
        const monthlyData = {};
        this.reports.forEach(report => {
            const date = new Date(report.timestamp);
            const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
            monthlyData[monthKey] = (monthlyData[monthKey] || 0) + 1;
        });

        // Sort by date and get last 6 months
        const sortedMonths = Object.entries(monthlyData)
            .sort((a, b) => a[0].localeCompare(b[0]))
            .slice(-6);
        
        if (sortedMonths.length === 0) return;

        const maxCount = Math.max(...sortedMonths.map(([, count]) => count));
        
        container.innerHTML = '';
        
        sortedMonths.forEach(([month, count], index) => {
            const percentage = (count / maxCount) * 100;
            const monthDiv = document.createElement('div');
            monthDiv.style.cssText = 'margin-bottom: 1.5rem;';
            
            const [year, monthNum] = month.split('-');
            const monthName = new Date(year, monthNum - 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
            
            monthDiv.innerHTML = `
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                    <span style="font-weight: 500;">${monthName}</span>
                    <span style="color: var(--text-secondary); font-weight: bold;">${count} report${count !== 1 ? 's' : ''}</span>
                </div>
                <div style="background: var(--bg-secondary); height: 16px; border-radius: 8px; overflow: hidden;">
                    <div style="background: linear-gradient(90deg, var(--success-color), var(--primary-color)); height: 100%; width: 0%; transition: width 1.5s ease ${index * 0.2}s; border-radius: 8px;" class="timeline-bar" data-width="${percentage}"></div>
                </div>
            `;
            
            container.appendChild(monthDiv);
        });

        // Animate timeline bars
        setTimeout(() => {
            container.querySelectorAll('.timeline-bar').forEach(bar => {
                bar.style.width = bar.dataset.width + '%';
            });
        }, 100);
    }

    displayLocationStats() {
        // Add location statistics section
        const timelineContainer = document.getElementById('timelineChart').parentNode;
        
        // Check if location stats already exist
        if (document.getElementById('locationStats')) return;
        
        const locationSection = document.createElement('div');
        locationSection.style.cssText = `
            background: white;
            padding: 2rem;
            border-radius: 1rem;
            box-shadow: var(--shadow-lg);
            margin-bottom: 3rem;
        `;
        
        locationSection.innerHTML = `
            <h2 style="margin-bottom: 2rem;">Reports by Location</h2>
            <div id="locationStats"></div>
        `;
        
        timelineContainer.parentNode.insertBefore(locationSection, timelineContainer.parentNode.lastElementChild);
        
        // Generate location statistics
        const locationCounts = {};
        this.reports.forEach(report => {
            if (report.location) {
                // Extract city/area from location
                const location = report.location.split(',')[0].trim();
                locationCounts[location] = (locationCounts[location] || 0) + 1;
            }
        });
        
        const locationContainer = document.getElementById('locationStats');
        const locations = Object.entries(locationCounts)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 8); // Top 8 locations
        
        if (locations.length === 0) {
            locationContainer.innerHTML = `
                <div style="text-align: center; color: var(--text-secondary); padding: 2rem;">
                    <i class="fas fa-map-marker-alt" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                    <p>No location data available.</p>
                </div>
            `;
            return;
        }
        
        const maxLocationCount = Math.max(...locations.map(([, count]) => count));
        
        locations.forEach(([location, count], index) => {
            const percentage = (count / maxLocationCount) * 100;
            const locationDiv = document.createElement('div');
            locationDiv.style.cssText = 'margin-bottom: 1.5rem;';
            
            locationDiv.innerHTML = `
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                    <div style="display: flex; align-items: center; gap: 0.5rem;">
                        <i class="fas fa-map-marker-alt" style="color: var(--primary-color);"></i>
                        <span style="font-weight: 500;">${location}</span>
                    </div>
                    <span style="color: var(--text-secondary); font-weight: bold;">${count} report${count !== 1 ? 's' : ''}</span>
                </div>
                <div style="background: var(--bg-secondary); height: 10px; border-radius: 5px; overflow: hidden;">
                    <div style="background: var(--primary-color); height: 100%; width: 0%; transition: width 1.5s ease ${index * 0.1}s; border-radius: 5px;" class="location-bar" data-width="${percentage}"></div>
                </div>
            `;
            
            locationContainer.appendChild(locationDiv);
        });
        
        // Animate location bars
        setTimeout(() => {
            locationContainer.querySelectorAll('.location-bar').forEach(bar => {
                bar.style.width = bar.dataset.width + '%';
            });
        }, 100);
    }

    displayTrendAnalysis() {
        // Add trend analysis section
        const container = document.querySelector('.container');
        
        // Check if trend analysis already exists
        if (document.getElementById('trendAnalysis')) return;
        
        const trendSection = document.createElement('div');
        trendSection.style.cssText = `
            background: white;
            padding: 2rem;
            border-radius: 1rem;
            box-shadow: var(--shadow-lg);
            margin-bottom: 3rem;
        `;
        
        trendSection.innerHTML = `
            <h2 style="margin-bottom: 2rem;">Trend Analysis</h2>
            <div id="trendAnalysis"></div>
        `;
        
        // Insert before data management section
        const dataManagementSection = container.lastElementChild;
        container.insertBefore(trendSection, dataManagementSection);
        
        const trendContainer = document.getElementById('trendAnalysis');
        
        if (this.reports.length < 2) {
            trendContainer.innerHTML = `
                <div style="text-align: center; color: var(--text-secondary); padding: 2rem;">
                    <i class="fas fa-chart-area" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                    <p>Need more reports to show trend analysis.</p>
                </div>
            `;
            return;
        }
        
        // Calculate trends
        const now = new Date();
        const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        
        const lastMonthReports = this.reports.filter(r => {
            const date = new Date(r.timestamp);
            return date >= lastMonth && date < thisMonth;
        }).length;
        
        const thisMonthReports = this.reports.filter(r => {
            const date = new Date(r.timestamp);
            return date >= thisMonth;
        }).length;
        
        const trend = thisMonthReports - lastMonthReports;
        const trendPercentage = lastMonthReports > 0 ? ((trend / lastMonthReports) * 100).toFixed(1) : 0;
        
        // Most common category
        const categoryCounts = {};
        this.reports.forEach(report => {
            categoryCounts[report.category] = (categoryCounts[report.category] || 0) + 1;
        });
        const mostCommonCategory = Object.entries(categoryCounts)
            .sort((a, b) => b[1] - a[1])[0];
        
        trendContainer.innerHTML = `
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 2rem;">
                <div style="text-align: center; padding: 1.5rem; background: var(--bg-secondary); border-radius: 0.5rem;">
                    <div style="font-size: 2rem; margin-bottom: 0.5rem;">
                        <i class="fas fa-calendar-alt" style="color: var(--primary-color);"></i>
                    </div>
                    <div style="font-size: 1.5rem; font-weight: bold; color: var(--text-primary);">${thisMonthReports}</div>
                    <div style="color: var(--text-secondary);">Reports This Month</div>
                    ${trend !== 0 ? `
                        <div style="margin-top: 0.5rem; color: ${trend > 0 ? 'var(--error-color)' : 'var(--success-color)'};">
                            <i class="fas fa-arrow-${trend > 0 ? 'up' : 'down'}"></i>
                            ${Math.abs(trendPercentage)}% from last month
                        </div>
                    ` : ''}
                </div>
                
                <div style="text-align: center; padding: 1.5rem; background: var(--bg-secondary); border-radius: 0.5rem;">
                    <div style="font-size: 2rem; margin-bottom: 0.5rem;">
                        <i class="fas fa-exclamation-triangle" style="color: var(--warning-color);"></i>
                    </div>
                    <div style="font-size: 1.5rem; font-weight: bold; color: var(--text-primary);">${this.formatCategory(mostCommonCategory[0])}</div>
                    <div style="color: var(--text-secondary);">Most Common Issue</div>
                    <div style="margin-top: 0.5rem; color: var(--text-secondary);">
                        ${mostCommonCategory[1]} reports (${((mostCommonCategory[1] / this.reports.length) * 100).toFixed(1)}%)
                    </div>
                </div>
                
                <div style="text-align: center; padding: 1.5rem; background: var(--bg-secondary); border-radius: 0.5rem;">
                    <div style="font-size: 2rem; margin-bottom: 0.5rem;">
                        <i class="fas fa-clock" style="color: var(--success-color);"></i>
                    </div>
                    <div style="font-size: 1.5rem; font-weight: bold; color: var(--text-primary);">${this.getAverageResponseTime()}</div>
                    <div style="color: var(--text-secondary);">Avg. Response Time</div>
                    <div style="margin-top: 0.5rem; color: var(--text-secondary);">
                        Estimated processing time
                    </div>
                </div>
            </div>
        `;
    }

    getAverageResponseTime() {
        // Simulate response time based on report count
        const baseTime = 3; // Base 3 days
        const variableTime = Math.floor(this.reports.length / 5); // +1 day per 5 reports
        const totalDays = Math.min(baseTime + variableTime, 14); // Max 14 days
        
        return `${totalDays} days`;
    }

    formatCategory(category) {
        return category.split('-').map(word => 
            word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' ');
    }

    setupButtons() {
        // Clear all data
        const clearBtn = document.getElementById('clearDataBtn');
        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                this.clearAllData();
            });
        }

        // Refresh statistics
        const refreshBtn = document.getElementById('refreshStatsBtn');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', () => {
                this.refreshStatistics();
            });
        }

        // Export data
        const exportBtn = document.getElementById('exportDataBtn');
        if (exportBtn) {
            exportBtn.addEventListener('click', () => {
                this.exportAllData();
            });
        }
    }

    clearAllData() {
        const realReportsCount = this.reports.filter(r => !r.isSample).length;
        
        const confirmMessage = `Are you sure you want to clear ALL your personal data?\n\nThis will permanently delete:\n- ${realReportsCount} personal report(s)\n- All tracked report IDs\n- All settings\n\nSample data will remain for demonstration.\n\nThis action cannot be undone!`;
        
        if (!confirm(confirmMessage)) {
            return;
        }

        // Second confirmation
        if (!confirm('This is your final warning. Your personal data will be permanently deleted. Continue?')) {
            return;
        }

        try {
            // Clear only personal data from localStorage, keep sample data
            const keysToRemove = [];
            for (let key in localStorage) {
                if (key.startsWith('bribebuster_')) {
                    keysToRemove.push(key);
                }
            }
            
            keysToRemove.forEach(key => {
                localStorage.removeItem(key);
            });

            window.bribeBuster.showNotification('Personal data cleared successfully. Sample data retained for demonstration.', 'success');
            
            // Refresh the page to show updated state
            setTimeout(() => {
                window.location.reload();
            }, 1000);
            
        } catch (error) {
            console.error('Clear data error:', error);
            window.bribeBuster.showNotification('Failed to clear data', 'error');
        }
    }

    refreshStatistics() {
        const refreshBtn = document.getElementById('refreshStatsBtn');
        const originalText = refreshBtn.innerHTML;
        
        refreshBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Refreshing...';
        refreshBtn.disabled = true;
        
        setTimeout(() => {
            // Remove existing dynamic sections
            const existingSections = ['locationStats', 'trendAnalysis'];
            existingSections.forEach(id => {
                const element = document.getElementById(id);
                if (element) {
                    element.parentNode.remove();
                }
            });
            
            this.loadLocalData();
            this.updateMetrics();
            this.displayCategoryBreakdown();
            this.displayTimeline();
            this.displayLocationStats();
            this.displayTrendAnalysis();
            
            refreshBtn.innerHTML = originalText;
            refreshBtn.disabled = false;
            
            window.bribeBuster.showNotification('Statistics refreshed!', 'success');
        }, 1000);
    }

    exportAllData() {
        try {
            const personalReports = this.reports.filter(r => !r.isSample);
            
            if (personalReports.length === 0) {
                window.bribeBuster.showNotification('No personal data to export. Only sample data is available.', 'warning');
                return;
            }

            const exportData = {
                reports: personalReports,
                exportDate: new Date().toISOString(),
                totalReports: personalReports.length,
                categories: [...new Set(personalReports.map(r => r.category))],
                platform: 'BribeBuster Standalone',
                version: '1.0'
            };

            const dataStr = JSON.stringify(exportData, null, 2);
            const dataBlob = new Blob([dataStr], { type: 'application/json' });
            
            const link = document.createElement('a');
            link.href = URL.createObjectURL(dataBlob);
            link.download = `bribebuster-all-data-${new Date().toISOString().split('T')[0]}.json`;
            
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            window.bribeBuster.showNotification(`Exported ${personalReports.length} personal reports successfully!`, 'success');
            
        } catch (error) {
            console.error('Export error:', error);
            window.bribeBuster.showNotification('Failed to export data', 'error');
        }
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('totalReports')) {
        window.statisticsStandalone = new StatisticsStandalone();
    }
});