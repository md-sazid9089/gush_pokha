// Main JavaScript for BribeBuster Standalone
class BribeBuster {
    constructor() {
        this.init();
    }

    init() {
        this.setupNavigation();
        this.loadStatistics();
        this.setupLocalStorage();
    }

    // Navigation functionality
    setupNavigation() {
        const navToggle = document.getElementById('navToggle');
        const navMenu = document.getElementById('navMenu');

        if (navToggle && navMenu) {
            navToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
            });

            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                    navMenu.classList.remove('active');
                }
            });
        }
    }

    // Load and display statistics
    loadStatistics() {
        const stats = this.getLocalStatistics();
        
        // Animate counters
        this.animateCounter('totalReports', stats.totalReports);
        this.animateCounter('resolvedCases', stats.trackedReports);
        this.animateCounter('activeInvestigations', stats.activeReports);
        this.animateCounter('successRate', stats.storageUsed);
    }

    getLocalStatistics() {
        const reports = JSON.parse(localStorage.getItem('bribebuster_reports') || '[]');
        const tracked = JSON.parse(localStorage.getItem('bribebuster_tracked') || '[]');
        
        // Calculate storage used
        let storageUsed = 0;
        for (let key in localStorage) {
            if (key.startsWith('bribebuster_')) {
                storageUsed += localStorage[key].length;
            }
        }
        
        return {
            totalReports: reports.length,
            trackedReports: tracked.length,
            activeReports: reports.filter(r => {
                try {
                    const data = JSON.parse(atob(r.encrypted));
                    return data.status !== 'resolved' && data.status !== 'closed';
                } catch (e) {
                    return false;
                }
            }).length,
            storageUsed: Math.round(storageUsed / 1024) // KB
        };
    }

    // Counter animation
    animateCounter(elementId, target) {
        const element = document.getElementById(elementId);
        if (!element) return;

        const duration = 2000;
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

    // Local storage management
    setupLocalStorage() {
        if (!localStorage.getItem('bribebuster_reports')) {
            localStorage.setItem('bribebuster_reports', JSON.stringify([]));
        }
        
        if (!localStorage.getItem('bribebuster_tracked')) {
            localStorage.setItem('bribebuster_tracked', JSON.stringify([]));
        }
        
        if (!localStorage.getItem('bribebuster_settings')) {
            localStorage.setItem('bribebuster_settings', JSON.stringify({
                theme: 'light',
                notifications: true
            }));
        }
    }

    // Utility functions
    generateReportId() {
        const timestamp = Date.now();
        const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
        return `BR-${new Date().getFullYear()}-${random}${timestamp.toString().slice(-3)}`;
    }

    formatDate(date) {
        return new Intl.DateTimeFormat('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        }).format(new Date(date));
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
                <span>${message}</span>
            </div>
            <button class="notification-close">&times;</button>
        `;

        document.body.appendChild(notification);

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);

        // Manual close
        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.remove();
        });
    }

    // Data validation
    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    sanitizeInput(input) {
        const div = document.createElement('div');
        div.textContent = input;
        return div.innerHTML;
    }

    // File handling utilities
    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    validateFileType(file, allowedTypes) {
        const fileType = file.type;
        const fileExtension = file.name.split('.').pop().toLowerCase();
        
        const typeMap = {
            'image': ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'],
            'document': ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
            'audio': ['audio/mpeg', 'audio/wav', 'audio/mp3']
        };

        return allowedTypes.some(type => {
            if (typeMap[type]) {
                return typeMap[type].includes(fileType);
            }
            return fileType.includes(type);
        });
    }
}

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.bribeBuster = new BribeBuster();
});