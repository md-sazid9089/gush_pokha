// Standalone Submit Report functionality
class SubmitReportStandalone {
    constructor() {
        this.form = document.getElementById('reportForm');
        this.init();
    }

    init() {
        this.setupFormValidation();
        this.setupFormSubmission();
    }

    setupFormValidation() {
        const requiredFields = this.form.querySelectorAll('[required]');
        
        requiredFields.forEach(field => {
            field.addEventListener('blur', () => {
                this.validateField(field);
            });
            
            field.addEventListener('input', () => {
                if (field.classList.contains('error')) {
                    this.validateField(field);
                }
            });
        });
    }

    validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';

        // Remove existing error styling
        field.classList.remove('error');
        this.removeFieldError(field);

        // Required field validation
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'This field is required';
        }

        // Text length validations
        if (field.name === 'title' && value.length > 0 && value.length < 10) {
            isValid = false;
            errorMessage = 'Title must be at least 10 characters long';
        }

        if (field.name === 'description' && value.length > 0 && value.length < 50) {
            isValid = false;
            errorMessage = 'Description must be at least 50 characters long';
        }

        if (!isValid) {
            this.showFieldError(field, errorMessage);
        }

        return isValid;
    }

    showFieldError(field, message) {
        field.classList.add('error');
        
        const errorElement = document.createElement('div');
        errorElement.className = 'field-error';
        errorElement.textContent = message;
        
        field.parentNode.appendChild(errorElement);
    }

    removeFieldError(field) {
        const errorElement = field.parentNode.querySelector('.field-error');
        if (errorElement) {
            errorElement.remove();
        }
    }

    setupFormSubmission() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.submitReport();
        });
    }

    async submitReport() {
        if (!this.validateForm()) {
            window.bribeBuster.showNotification('Please correct the errors in the form', 'error');
            return;
        }

        const submitBtn = document.getElementById('submitBtn');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting Report...';
        submitBtn.disabled = true;

        try {
            // Simulate processing delay
            await this.delay(1500);

            // Create report data
            const reportData = this.collectFormData();
            
            // Generate unique report ID
            reportData.id = window.bribeBuster.generateReportId();
            reportData.timestamp = new Date().toISOString();
            reportData.status = 'submitted';
            
            // Save to localStorage
            this.saveReport(reportData);
            
            // Show success modal
            this.showSuccessModal(reportData.id);
            
            // Reset form
            this.form.reset();
            
        } catch (error) {
            console.error('Error submitting report:', error);
            window.bribeBuster.showNotification('Failed to submit report. Please try again.', 'error');
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    }

    validateForm() {
        const requiredFields = this.form.querySelectorAll('[required]');
        let isValid = true;

        requiredFields.forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });

        return isValid;
    }

    collectFormData() {
        const formData = new FormData(this.form);
        const reportData = {};

        for (let [key, value] of formData.entries()) {
            reportData[key] = window.bribeBuster.sanitizeInput(value);
        }

        return reportData;
    }

    saveReport(reportData) {
        const reports = JSON.parse(localStorage.getItem('bribebuster_reports') || '[]');
        
        // Simple encoding for storage (not real encryption)
        const encodedData = btoa(JSON.stringify(reportData));
        
        reports.push({
            encrypted: encodedData,
            created: new Date().toISOString(),
            id: reportData.id
        });
        
        localStorage.setItem('bribebuster_reports', JSON.stringify(reports));

        // Add to tracked reports
        const tracked = JSON.parse(localStorage.getItem('bribebuster_tracked') || '[]');
        tracked.push(reportData.id);
        localStorage.setItem('bribebuster_tracked', JSON.stringify(tracked));
    }

    showSuccessModal(reportId) {
        const modal = document.getElementById('successModal');
        const reportIdElement = document.getElementById('generatedReportId');
        
        reportIdElement.textContent = reportId;
        modal.style.display = 'flex';
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Modal functions
function copyReportId() {
    const reportId = document.getElementById('generatedReportId').textContent;
    navigator.clipboard.writeText(reportId).then(() => {
        window.bribeBuster.showNotification('Report ID copied to clipboard!', 'success');
    }).catch(() => {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = reportId;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        window.bribeBuster.showNotification('Report ID copied to clipboard!', 'success');
    });
}

function closeSuccessModal() {
    document.getElementById('successModal').style.display = 'none';
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('reportForm')) {
        window.submitReportStandalone = new SubmitReportStandalone();
    }
});