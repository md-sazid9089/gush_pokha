// Enhanced Standalone Public Reports functionality with sample data
class PublicReportsStandalone {
    constructor() {
        this.reports = [];
        this.sampleReports = [];
        this.init();
    }

    init() {
        this.generateSampleData();
        this.loadLocalReports();
        this.displayReports();
        this.setupFilters();
    }

    generateSampleData() {
        // Generate sample reports to demonstrate the platform
        const sampleData = [
            {
                id: 'BR-2024-001234',
                title: 'Improper Payment Requested for Building Permit',
                description: 'City official requested additional unofficial payment of $500 to expedite building permit approval. The official claimed this was a "processing fee" not listed in official documentation.',
                category: 'bribery',
                location: 'Downtown Municipal Building, Springfield',
                organization: 'City Planning Department',
                timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days ago
                status: 'submitted',
                witnesses: 'Two contractors were present during the meeting',
                date: '2024-12-20',
                time: '14:30'
            },
            {
                id: 'BR-2024-002156',
                title: 'Misuse of Public Transportation Funds',
                description: 'Department head using public transit budget for personal vehicle expenses. Discovered through expense report analysis showing fuel purchases for personal vehicle charged to public transit account.',
                category: 'embezzlement',
                location: 'Metro Transit Authority, Central Office',
                organization: 'Metropolitan Transit Authority',
                timestamp: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(), // 12 days ago
                status: 'submitted',
                previousReports: 'Similar concerns raised in internal audit last year',
                date: '2024-12-13',
                time: '09:15'
            },
            {
                id: 'BR-2024-003789',
                title: 'Fraudulent Vendor Contract Awards',
                description: 'Systematic awarding of contracts to unqualified vendors with personal connections to procurement officer. Multiple contracts awarded without proper bidding process.',
                category: 'fraud',
                location: 'County Administration Building',
                organization: 'County Procurement Office',
                timestamp: new Date(Date.now() - 18 * 24 * 60 * 60 * 1000).toISOString(), // 18 days ago
                status: 'submitted',
                witnesses: 'Other vendors who were excluded from bidding process',
                date: '2024-12-07',
                time: '11:45'
            },
            {
                id: 'BR-2024-004321',
                title: 'Nepotism in Department Hiring',
                description: 'Department manager consistently hiring family members and friends for positions without following proper hiring procedures. Qualified candidates being overlooked.',
                category: 'nepotism',
                location: 'State Environmental Agency',
                organization: 'Environmental Protection Department',
                timestamp: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(), // 25 days ago
                status: 'submitted',
                previousReports: 'HR complaints filed but no action taken',
                date: '2024-11-30',
                time: '16:20'
            },
            {
                id: 'BR-2024-005678',
                title: 'Excessive Force and Authority Abuse',
                description: 'Officer using position to intimidate local business owners and demanding free services. Multiple businesses affected but afraid to report officially.',
                category: 'abuse-of-power',
                location: 'Downtown Business District',
                organization: 'City Police Department',
                timestamp: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days ago
                status: 'submitted',
                witnesses: 'Multiple business owners willing to testify anonymously',
                date: '2024-11-25',
                time: '13:10'
            },
            {
                id: 'BR-2024-006543',
                title: 'School District Fund Misappropriation',
                description: 'Superintendent diverting funds meant for student programs to personal consulting contracts with family business. Budget discrepancies discovered during routine audit.',
                category: 'embezzlement',
                location: 'Riverside School District Office',
                organization: 'Riverside Unified School District',
                timestamp: new Date(Date.now() - 35 * 24 * 60 * 60 * 1000).toISOString(), // 35 days ago
                status: 'submitted',
                date: '2024-11-20',
                time: '10:30'
            }
        ];

        // Encode sample data like real reports
        this.sampleReports = sampleData.map(report => ({
            encrypted: btoa(JSON.stringify(report)),
            created: report.timestamp,
            id: report.id
        }));
    }

    loadLocalReports() {
        const storedReports = JSON.parse(localStorage.getItem('bribebuster_reports') || '[]');
        this.reports = [];
        
        // Combine real reports with sample data
        const allReports = [...storedReports, ...this.sampleReports];
        
        allReports.forEach(report => {
            try {
                const decryptedData = JSON.parse(atob(report.encrypted));
                this.reports.push({
                    ...decryptedData,
                    created: report.created,
                    isSample: this.sampleReports.some(s => s.id === report.id)
                });
            } catch (e) {
                console.warn('Skipping corrupted report data');
            }
        });

        // Sort by creation date (newest first)
        this.reports.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    }

    setupFilters() {
        // Add filter controls
        const container = document.getElementById('reportsContainer');
        const filterSection = document.createElement('div');
        filterSection.style.cssText = `
            background: white;
            padding: 1.5rem;
            border-radius: 1rem;
            box-shadow: var(--shadow-lg);
            margin-bottom: 2rem;
        `;

        filterSection.innerHTML = `
            <h3 style="margin-bottom: 1rem;">Filter Reports</h3>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 1rem;">
                <select id="categoryFilter" style="padding: 0.5rem; border: 1px solid var(--border-color); border-radius: 0.5rem;">
                    <option value="">All Categories</option>
                    <option value="bribery">Bribery</option>
                    <option value="embezzlement">Embezzlement</option>
                    <option value="fraud">Fraud</option>
                    <option value="nepotism">Nepotism</option>
                    <option value="abuse-of-power">Abuse of Power</option>
                    <option value="other">Other</option>
                </select>
                <select id="timeFilter" style="padding: 0.5rem; border: 1px solid var(--border-color); border-radius: 0.5rem;">
                    <option value="">All Time</option>
                    <option value="week">Last Week</option>
                    <option value="month">Last Month</option>
                    <option value="quarter">Last 3 Months</option>
                </select>
                <input type="text" id="searchFilter" placeholder="Search reports..." style="padding: 0.5rem; border: 1px solid var(--border-color); border-radius: 0.5rem;">
            </div>
            <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                <button id="clearFilters" class="btn btn-secondary" style="padding: 0.5rem 1rem;">
                    <i class="fas fa-times"></i> Clear Filters
                </button>
                <span id="filterResults" style="color: var(--text-secondary); align-self: center;"></span>
            </div>
        `;

        container.insertBefore(filterSection, container.firstChild);

        // Setup filter event listeners
        document.getElementById('categoryFilter').addEventListener('change', () => this.applyFilters());
        document.getElementById('timeFilter').addEventListener('change', () => this.applyFilters());
        document.getElementById('searchFilter').addEventListener('input', () => this.applyFilters());
        document.getElementById('clearFilters').addEventListener('click', () => this.clearFilters());
    }

    applyFilters() {
        const categoryFilter = document.getElementById('categoryFilter').value;
        const timeFilter = document.getElementById('timeFilter').value;
        const searchFilter = document.getElementById('searchFilter').value.toLowerCase();

        let filteredReports = this.reports;

        // Category filter
        if (categoryFilter) {
            filteredReports = filteredReports.filter(report => report.category === categoryFilter);
        }

        // Time filter
        if (timeFilter) {
            const now = new Date();
            const cutoffDate = new Date();
            
            switch (timeFilter) {
                case 'week':
                    cutoffDate.setDate(now.getDate() - 7);
                    break;
                case 'month':
                    cutoffDate.setMonth(now.getMonth() - 1);
                    break;
                case 'quarter':
                    cutoffDate.setMonth(now.getMonth() - 3);
                    break;
            }
            
            filteredReports = filteredReports.filter(report => 
                new Date(report.timestamp) >= cutoffDate
            );
        }

        // Search filter
        if (searchFilter) {
            filteredReports = filteredReports.filter(report => 
                report.title.toLowerCase().includes(searchFilter) ||
                report.description.toLowerCase().includes(searchFilter) ||
                report.location.toLowerCase().includes(searchFilter) ||
                (report.organization && report.organization.toLowerCase().includes(searchFilter))
            );
        }

        // Update results count
        document.getElementById('filterResults').textContent = 
            `Showing ${filteredReports.length} of ${this.reports.length} reports`;

        // Re-display filtered reports
        this.displayFilteredReports(filteredReports);
    }

    clearFilters() {
        document.getElementById('categoryFilter').value = '';
        document.getElementById('timeFilter').value = '';
        document.getElementById('searchFilter').value = '';
        this.applyFilters();
    }

    displayReports() {
        this.displayFilteredReports(this.reports);
    }

    displayFilteredReports(reports) {
        const container = document.getElementById('reportsContainer');
        const emptyState = document.getElementById('emptyState');

        // Remove existing report cards (keep filter section)
        const existingCards = container.querySelectorAll('.report-card-container');
        existingCards.forEach(card => card.remove());

        if (reports.length === 0) {
            emptyState.style.display = 'block';
            return;
        }

        emptyState.style.display = 'none';

        // Add summary header
        const summary = document.createElement('div');
        summary.className = 'report-card-container';
        summary.style.cssText = `
            background: white;
            padding: 1.5rem;
            border-radius: 1rem;
            box-shadow: var(--shadow-lg);
            margin-bottom: 2rem;
            text-align: center;
        `;
        summary.innerHTML = `
            <h2>Reports Overview</h2>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1rem; margin-top: 1rem;">
                <div>
                    <div style="font-size: 2rem; font-weight: bold; color: var(--primary-color);">${reports.length}</div>
                    <div style="color: var(--text-secondary);">Total Reports</div>
                </div>
                <div>
                    <div style="font-size: 2rem; font-weight: bold; color: var(--success-color);">${this.getCategoryCount(reports, 'bribery')}</div>
                    <div style="color: var(--text-secondary);">Bribery</div>
                </div>
                <div>
                    <div style="font-size: 2rem; font-weight: bold; color: var(--warning-color);">${this.getCategoryCount(reports, 'fraud')}</div>
                    <div style="color: var(--text-secondary);">Fraud</div>
                </div>
                <div>
                    <div style="font-size: 2rem; font-weight: bold; color: var(--error-color);">${this.getCategoryCount(reports, 'embezzlement')}</div>
                    <div style="color: var(--text-secondary);">Embezzlement</div>
                </div>
            </div>
        `;
        container.appendChild(summary);

        // Display individual reports
        reports.forEach((report, index) => {
            const reportCard = this.createReportCard(report, index);
            container.appendChild(reportCard);
        });
    }

    getCategoryCount(reports, category) {
        return reports.filter(report => report.category === category).length;
    }

    createReportCard(report, index) {
        const card = document.createElement('div');
        card.className = 'report-card-container';
        card.style.cssText = `
            background: white;
            padding: 1.5rem;
            border-radius: 1rem;
            box-shadow: var(--shadow-md);
            margin-bottom: 1.5rem;
            transition: transform 0.2s ease, box-shadow 0.2s ease;
            cursor: pointer;
            opacity: 0;
            transform: translateY(20px);
            border-left: 4px solid ${this.getCategoryColor(report.category)};
        `;

        card.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem; flex-wrap: wrap; gap: 1rem;">
                <div>
                    <h3 style="margin: 0 0 0.5rem 0; color: var(--text-primary);">${report.title}</h3>
                    <div style="font-family: monospace; color: var(--primary-color); font-weight: bold;">${report.id}</div>
                    ${report.isSample ? '<div style="font-size: 0.75rem; color: var(--warning-color); margin-top: 0.25rem;"><i class="fas fa-info-circle"></i> Sample Data</div>' : ''}
                </div>
                <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                    <span style="background: ${this.getCategoryColor(report.category)}; color: white; padding: 0.25rem 0.75rem; border-radius: 1rem; font-size: 0.875rem;">
                        ${this.formatCategory(report.category)}
                    </span>
                    <span style="background: var(--success-color); color: white; padding: 0.25rem 0.75rem; border-radius: 1rem; font-size: 0.875rem;">
                        <i class="fas fa-check"></i> Stored
                    </span>
                </div>
            </div>
            
            <p style="color: var(--text-secondary); margin-bottom: 1rem; line-height: 1.5;">
                ${this.truncateText(report.description, 150)}
            </p>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1rem; margin-bottom: 1rem; font-size: 0.875rem;">
                <div>
                    <strong style="color: var(--text-secondary);">Location:</strong><br>
                    ${report.location || 'Not specified'}
                </div>
                <div>
                    <strong style="color: var(--text-secondary);">Date Submitted:</strong><br>
                    ${window.bribeBuster.formatDate(report.timestamp)}
                </div>
                ${report.organization ? `
                <div>
                    <strong style="color: var(--text-secondary);">Organization:</strong><br>
                    ${report.organization}
                </div>
                ` : ''}
            </div>
            
            <div style="display: flex; justify-content: space-between; align-items: center; color: var(--text-muted); font-size: 0.875rem;">
                <div>
                    <i class="fas fa-clock"></i>
                    Created ${this.getTimeAgo(report.timestamp)}
                </div>
                <div style="color: var(--primary-color);">
                    <i class="fas fa-eye"></i> Click to view details
                </div>
            </div>
        `;

        // Add hover effects
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-2px)';
            card.style.boxShadow = 'var(--shadow-lg)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
            card.style.boxShadow = 'var(--shadow-md)';
        });

        // Add click to expand functionality
        card.addEventListener('click', () => {
            this.showReportDetails(report);
        });

        // Animate card appearance
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);

        return card;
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

    formatCategory(category) {
        return category.split('-').map(word => 
            word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' ');
    }

    truncateText(text, maxLength) {
        if (text.length <= maxLength) return text;
        return text.substring(0, maxLength) + '...';
    }

    getTimeAgo(timestamp) {
        const now = new Date();
        const date = new Date(timestamp);
        const diffTime = Math.abs(now - date);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 1) {
            return 'yesterday';
        } else if (diffDays <= 7) {
            return `${diffDays} days ago`;
        } else if (diffDays <= 30) {
            const weeks = Math.floor(diffDays / 7);
            return `${weeks} week${weeks > 1 ? 's' : ''} ago`;
        } else {
            const months = Math.floor(diffDays / 30);
            return `${months} month${months > 1 ? 's' : ''} ago`;
        }
    }

    showReportDetails(report) {
        // Create a modal to show full report details
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.5);
            z-index: 1000;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 1rem;
        `;

        modal.innerHTML = `
            <div style="background: white; padding: 2rem; border-radius: 1rem; max-width: 800px; max-height: 90vh; overflow-y: auto; width: 100%;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                    <h2 style="margin: 0;">Report Details</h2>
                    <button class="close-btn" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--text-secondary);">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                
                <div style="background: var(--bg-secondary); padding: 1rem; border-radius: 0.5rem; margin-bottom: 1rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
                    <div>
                        <strong>Report ID:</strong> ${report.id}
                        ${report.isSample ? '<br><small style="color: var(--warning-color);"><i class="fas fa-info-circle"></i> This is sample data for demonstration</small>' : ''}
                    </div>
                    <span style="background: ${this.getCategoryColor(report.category)}; color: white; padding: 0.5rem 1rem; border-radius: 1rem;">
                        ${this.formatCategory(report.category)}
                    </span>
                </div>
                
                <div style="margin-bottom: 1.5rem;">
                    <h3>Title</h3>
                    <p>${report.title}</p>
                </div>
                
                <div style="margin-bottom: 1.5rem;">
                    <h3>Description</h3>
                    <p style="white-space: pre-wrap; background: var(--bg-secondary); padding: 1rem; border-radius: 0.5rem;">${report.description}</p>
                </div>
                
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 1.5rem;">
                    <div>
                        <h4>Location</h4>
                        <p>${report.location || 'Not specified'}</p>
                    </div>
                    <div>
                        <h4>Date Submitted</h4>
                        <p>${window.bribeBuster.formatDate(report.timestamp)}</p>
                    </div>
                    ${report.date ? `
                    <div>
                        <h4>Incident Date</h4>
                        <p>${report.date}${report.time ? ` at ${report.time}` : ''}</p>
                    </div>
                    ` : ''}
                </div>
                
                ${report.organization ? `
                <div style="margin-bottom: 1.5rem;">
                    <h3>Organization</h3>
                    <p>${report.organization}</p>
                </div>
                ` : ''}
                
                ${report.witnesses ? `
                <div style="margin-bottom: 1.5rem;">
                    <h3>Witnesses</h3>
                    <p style="white-space: pre-wrap; background: var(--bg-secondary); padding: 1rem; border-radius: 0.5rem;">${report.witnesses}</p>
                </div>
                ` : ''}
                
                ${report.previousReports ? `
                <div style="margin-bottom: 1.5rem;">
                    <h3>Previous Reports</h3>
                    <p style="white-space: pre-wrap; background: var(--bg-secondary); padding: 1rem; border-radius: 0.5rem;">${report.previousReports}</p>
                </div>
                ` : ''}

                <div style="background: var(--bg-secondary); padding: 1rem; border-radius: 0.5rem; margin-top: 2rem;">
                    <small style="color: var(--text-secondary);">
                        <i class="fas fa-shield-alt"></i>
                        This report is stored locally on your device and remains completely anonymous.
                        ${report.isSample ? ' This is sample data provided for demonstration purposes.' : ''}
                    </small>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Close modal functionality
        const closeBtn = modal.querySelector('.close-btn');
        closeBtn.addEventListener('click', () => {
            modal.remove();
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });

        // ESC key to close
        const handleEsc = (e) => {
            if (e.key === 'Escape') {
                modal.remove();
                document.removeEventListener('keydown', handleEsc);
            }
        };
        document.addEventListener('keydown', handleEsc);
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('reportsContainer')) {
        window.publicReportsStandalone = new PublicReportsStandalone();
    }
});