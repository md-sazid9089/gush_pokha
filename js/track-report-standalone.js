// Standalone Track Report functionality
class TrackReportStandalone {
    constructor() {
        this.form = document.getElementById('trackForm');
        this.statusSection = document.getElementById('reportStatus');
        this.noReportSection = document.getElementById('noReportFound');
        this.currentReport = null;
        
        this.init();
    }

    init() {
        this.setupFormSubmission();
    }

    setupFormSubmission() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.trackReport();
        });
    }

    async trackReport() {
        const reportIdInput = document.getElementById('reportId');
        const reportId = reportIdInput.value.trim();

        if (!reportId) {
            window.bribeBuster.showNotification('Please enter a report ID', 'error');
            return;
        }

        // Show loading state
        const submitBtn = this.form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Searching...';
        submitBtn.disabled = true;

        try {
            // Simulate search delay
            await this.delay(800);

            // Look for report in local storage
            const report = this.findLocalReport(reportId);

            if (report) {
                this.displayReportStatus(report);
            } else {
                this.showNoReportFound();
            }

        } catch (error) {
            console.error('Error tracking report:', error);
            window.bribeBuster.showNotification('Error searching for report. Please try again.', 'error');
        } finally {
            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    }

    findLocalReport(reportId) {
        const reports = JSON.parse(localStorage.getItem('bribebuster_reports') || '[]');
        
        for (let report of reports) {
            try {
                const decryptedData = JSON.parse(atob(report.encrypted));
                if (decryptedData.id === reportId) {
                    return {
                        ...decryptedData,
                        created: report.created
                    };
                }
            } catch (e) {
                // Skip corrupted data
                continue;
            }
        }
        
        return null;
    }

    displayReportStatus(report) {
        this.currentReport = report;
        
        // Hide no report found section
        this.noReportSection.style.display = 'none';
        
        // Update display elements
        document.getElementById('displayReportId').textContent = report.id;
        document.getElementById('reportTitle').textContent = report.title;
        document.getElementById('reportCategory').textContent = this.formatCategory(report.category);
        document.getElementById('reportLocation').textContent = report.location || 'Not specified';
        document.getElementById('reportDate').textContent = window.bribeBuster.formatDate(report.timestamp);
        document.getElementById('reportDescription').textContent = report.description;
        
        // Show status section
        this.statusSection.style.display = 'block';
        this.statusSection.scrollIntoView({ behavior: 'smooth' });
    }

    formatCategory(category) {
        return category.split('-').map(word => 
            word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' ');
    }

    showNoReportFound() {
        this.statusSection.style.display = 'none';
        this.noReportSection.style.display = 'block';
        this.noReportSection.scrollIntoView({ behavior: 'smooth' });
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Global functions
function clearSearch() {
    document.getElementById('reportId').value = '';
    document.getElementById('reportStatus').style.display = 'none';
    document.getElementById('noReportFound').style.display = 'none';
    document.getElementById('reportId').focus();
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('trackForm')) {
        window.trackReportStandalone = new TrackReportStandalone();
    }
});