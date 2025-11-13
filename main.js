// Research Assistant - Main JavaScript
// Advanced interactions and animations for academic research platform

class ResearchAssistant {
    constructor() {
        this.init();
        this.setupAnimations();
        this.initializeCharts();
        this.setupInteractions();
    }

    init() {
        // Initialize application state
        this.currentUser = {
            name: 'پژوهشگر',
            researchArea: 'علوم پزشکی',
            projects: []
        };

        this.researchData = {
            papers: [],
            analyses: [],
            proposals: []
        };

        // Simulate research progress data
        this.progressData = {
            systematicReview: 70,
            dataAnalysis: 50,
            paperWriting: 30
        };

        console.log('Research Assistant initialized');
    }

    setupAnimations() {
        // Initialize scroll reveal animations
        this.setupScrollReveal();
        
        // Initialize typed text animation
        this.setupTypedText();
        
        // Setup particle system
        this.setupParticles();
        
        // Initialize text splitting for advanced animations
        if (typeof Splitting !== 'undefined') {
            Splitting();
        }
    }

    setupScrollReveal() {
        const revealElements = document.querySelectorAll('.reveal-element');
        
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    
                    // Add staggered animation for cards
                    if (entry.target.classList.contains('card-hover')) {
                        const cards = Array.from(entry.target.parentNode.children);
                        const index = cards.indexOf(entry.target);
                        
                        anime({
                            targets: entry.target,
                            opacity: [0, 1],
                            translateY: [30, 0],
                            delay: index * 150,
                            duration: 600,
                            easing: 'easeOutQuart'
                        });
                    }
                }
            });
        }, observerOptions);

        revealElements.forEach(element => {
            observer.observe(element);
        });
    }

    setupTypedText() {
        if (typeof Typed !== 'undefined') {
            new Typed('#typed-text', {
                strings: [
                    'دستیار پژوهشی هوشمند',
                    'Smart Research Assistant',
                    'تسریع فرآیند پژوهش علمی',
                    'Accelerating Scientific Research'
                ],
                typeSpeed: 80,
                backSpeed: 50,
                backDelay: 2000,
                loop: true,
                showCursor: true,
                cursorChar: '|',
                autoInsertCss: true
            });
        }
    }

    setupParticles() {
        // Create floating particles animation
        const particles = document.querySelectorAll('.particle');
        
        particles.forEach((particle, index) => {
            anime({
                targets: particle,
                translateY: [0, -20, 0],
                translateX: [0, Math.random() * 10 - 5, 0],
                scale: [1, 1.2, 1],
                opacity: [0.1, 0.3, 0.1],
                duration: 4000 + (index * 500),
                loop: true,
                easing: 'easeInOutSine',
                delay: index * 200
            });
        });
    }

    initializeCharts() {
        // Initialize research analytics chart
        this.createResearchChart();
    }

    createResearchChart() {
        const chartElement = document.getElementById('researchChart');
        if (!chartElement || typeof echarts === 'undefined') return;

        const chart = echarts.init(chartElement);
        
        const option = {
            tooltip: {
                trigger: 'axis',
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                borderColor: '#7a9b76',
                borderWidth: 1,
                textStyle: {
                    color: '#2d3748',
                    fontFamily: 'Vazirmatn'
                }
            },
            grid: {
                left: '3%',
                right: '4%',
                bottom: '3%',
                containLabel: true
            },
            xAxis: {
                type: 'category',
                data: ['ژانویه', 'فوریه', 'مارس', 'آوریل', 'مه', 'ژوئن'],
                axisLine: {
                    lineStyle: {
                        color: '#e2e8f0'
                    }
                },
                axisLabel: {
                    color: '#64748b',
                    fontFamily: 'Vazirmatn'
                }
            },
            yAxis: {
                type: 'value',
                axisLine: {
                    lineStyle: {
                        color: '#e2e8f0'
                    }
                },
                axisLabel: {
                    color: '#64748b',
                    fontFamily: 'Vazirmatn'
                },
                splitLine: {
                    lineStyle: {
                        color: '#f1f5f9'
                    }
                }
            },
            series: [
                {
                    name: 'مقالات بررسی‌شده',
                    type: 'line',
                    smooth: true,
                    data: [12, 25, 45, 67, 89, 134],
                    lineStyle: {
                        color: '#7a9b76',
                        width: 3
                    },
                    itemStyle: {
                        color: '#7a9b76'
                    },
                    areaStyle: {
                        color: {
                            type: 'linear',
                            x: 0,
                            y: 0,
                            x2: 0,
                            y2: 1,
                            colorStops: [{
                                offset: 0, color: 'rgba(122, 155, 118, 0.3)'
                            }, {
                                offset: 1, color: 'rgba(122, 155, 118, 0.05)'
                            }]
                        }
                    }
                },
                {
                    name: 'تحلیل‌های انجام‌شده',
                    type: 'line',
                    smooth: true,
                    data: [5, 12, 23, 34, 45, 67],
                    lineStyle: {
                        color: '#4a90a4',
                        width: 3
                    },
                    itemStyle: {
                        color: '#4a90a4'
                    },
                    areaStyle: {
                        color: {
                            type: 'linear',
                            x: 0,
                            y: 0,
                            x2: 0,
                            y2: 1,
                            colorStops: [{
                                offset: 0, color: 'rgba(74, 144, 164, 0.3)'
                            }, {
                                offset: 1, color: 'rgba(74, 144, 164, 0.05)'
                            }]
                        }
                    }
                }
            ]
        };

        chart.setOption(option);
        
        // Make chart responsive
        window.addEventListener('resize', () => {
            chart.resize();
        });

        // Animate chart on load
        setTimeout(() => {
            chart.setOption(option, true);
        }, 500);
    }

    setupInteractions() {
        // Setup navigation interactions
        this.setupNavigation();
        
        // Setup card hover effects
        this.setupCardEffects();
        
        // Setup progress animations
        this.setupProgressAnimations();
    }

    setupNavigation() {
        // Smooth scroll for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Navigation background on scroll
        window.addEventListener('scroll', () => {
            const nav = document.querySelector('nav');
            if (window.scrollY > 50) {
                nav.classList.add('bg-white/95');
                nav.classList.remove('bg-white/90');
            } else {
                nav.classList.add('bg-white/90');
                nav.classList.remove('bg-white/95');
            }
        });
    }

    setupCardEffects() {
        const cards = document.querySelectorAll('.card-hover');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                anime({
                    targets: card,
                    scale: 1.02,
                    translateY: -8,
                    boxShadow: '0 20px 40px rgba(30, 58, 95, 0.15)',
                    duration: 300,
                    easing: 'easeOutQuart'
                });
            });
            
            card.addEventListener('mouseleave', () => {
                anime({
                    targets: card,
                    scale: 1,
                    translateY: 0,
                    boxShadow: '0 10px 25px rgba(30, 58, 95, 0.1)',
                    duration: 300,
                    easing: 'easeOutQuart'
                });
            });
        });
    }

    setupProgressAnimations() {
        // Animate progress rings
        const progressRings = document.querySelectorAll('.progress-ring circle:last-child');
        
        progressRings.forEach((ring, index) => {
            const progress = [70, 50, 30][index] || 0;
            const circumference = 2 * Math.PI * 54;
            const offset = circumference - (progress / 100) * circumference;
            
            anime({
                targets: ring,
                strokeDashoffset: [circumference, offset],
                duration: 1500,
                delay: index * 200,
                easing: 'easeOutQuart'
            });
        });
    }

    // Public API methods
    startResearch() {
        // Show loading animation
        const button = event.target;
        const originalText = button.textContent;
        
        button.textContent = 'در حال آماده‌سازی...';
        button.disabled = true;
        
        // Simulate research initialization
        setTimeout(() => {
            window.location.href = 'search.html';
        }, 1500);
    }

    viewDemo() {
        // Create demo modal or redirect to demo section
        this.showDemoModal();
    }

    showDemoModal() {
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black/50 flex items-center justify-center z-50';
        modal.innerHTML = `
            <div class="bg-white rounded-2xl p-8 max-w-2xl w-full mx-4 transform scale-95 opacity-0 transition-all duration-300">
                <div class="text-center mb-6">
                    <h3 class="text-2xl font-bold text-navy mb-4">دمو دستیار پژوهشی</h3>
                    <p class="text-gray-600 mb-6">در این دمو، قابلیت‌های اصلی برنامه را مشاهده خواهید کرد:</p>
                </div>
                
                <div class="space-y-4 mb-8">
                    <div class="flex items-center p-4 bg-sage/10 rounded-lg">
                        <div class="w-3 h-3 bg-sage rounded-full ml-3"></div>
                        <span>جستجوی هوشمند در پایگاه‌های داده معتبر</span>
                    </div>
                    <div class="flex items-center p-4 bg-muted-blue/10 rounded-lg">
                        <div class="w-3 h-3 bg-muted-blue rounded-full ml-3"></div>
                        <span>تحلیل خودکار شکاف‌های پژوهشی</span>
                    </div>
                    <div class="flex items-center p-4 bg-soft-amber/10 rounded-lg">
                        <div class="w-3 h-3 bg-soft-amber rounded-full ml-3"></div>
                        <span>تولید خودکار پروپوزال تحقیقاتی</span>
                    </div>
                </div>
                
                <div class="flex gap-4">
                    <button onclick="this.closest('.fixed').remove()" class="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg hover:bg-gray-300 transition-colors">
                        بستن
                    </button>
                    <button onclick="window.location.href='search.html'" class="flex-1 bg-navy text-white py-3 rounded-lg hover:bg-navy/90 transition-colors">
                        شروع دمو
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Animate modal appearance
        setTimeout(() => {
            const modalContent = modal.querySelector('.bg-white');
            modalContent.classList.remove('scale-95', 'opacity-0');
            modalContent.classList.add('scale-100', 'opacity-100');
        }, 10);
        
        // Close modal on background click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
    }

    generateProposal() {
        // Show proposal generation interface
        const button = event.target;
        const originalText = button.innerHTML;
        
        button.innerHTML = `
            <div class="font-medium">در حال تولید پروپوزال...</div>
            <div class="text-sm opacity-90">لطفاً صبر کنید</div>
        `;
        button.disabled = true;
        
        // Simulate proposal generation
        setTimeout(() => {
            this.showProposalResult();
            button.innerHTML = originalText;
            button.disabled = false;
        }, 3000);
    }

    showProposalResult() {
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4';
        modal.innerHTML = `
            <div class="bg-white rounded-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                <div class="flex items-center justify-between mb-6">
                    <h3 class="text-2xl font-bold text-navy">پروپوزال پیشنهادی</h3>
                    <button onclick="this.closest('.fixed').remove()" class="text-gray-500 hover:text-gray-700">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                </div>
                
                <div class="prose prose-lg max-w-none">
                    <h4 class="text-xl font-bold text-navy mb-4">عنوان تحقیق:</h4>
                    <p class="text-gray-700 mb-6 leading-relaxed">
                        "بررسی تأثیر فناوری‌های هوش مصنوعی بر بهبود فرآیندهای پژوهش علمی در حوزه علوم پزشکی"
                    </p>
                    
                    <h4 class="text-xl font-bold text-navy mb-4">چکیده:</h4>
                    <p class="text-gray-700 mb-6 leading-relaxed">
                        این تحقیق با هدف بررسی کاربردهای فناوری‌های هوش مصنوعی در تسریع و بهبود فرآیندهای پژوهش علمی طراحی شده است. 
                        با توجه به رشد سریع حجم مقالات علمی و نیاز به تحلیل دقیق داده‌ها، استفاده از فناوری‌های هوش مصنوعی می‌تواند 
                        نقش مهمی در افزایش دقت و سرعت پژوهش‌ها ایفا کند.
                    </p>
                    
                    <h4 class="text-xl font-bold text-navy mb-4">اهمیت و ضرورت تحقیق:</h4>
                    <p class="text-gray-700 mb-6 leading-relaxed">
                        بر اساس تحلیل ادبیات موجود، شکاف قابل توجهی در استفاده مؤثر از فناوری‌های هوش مصنوعی در پژوهش‌های علمی 
                        وجود دارد. این تحقیق قصد دارد راهکارهای نوینی برای پر کردن این شکاف ارائه دهد.
                    </p>
                    
                    <div class="bg-gray-50 p-6 rounded-lg mb-6">
                        <h5 class="font-bold text-navy mb-3">منابع پیشنهادی:</h5>
                        <ul class="space-y-2 text-sm text-gray-600">
                            <li>• Smith, J. et al. (2023). AI in Medical Research. Journal of Medical AI.</li>
                            <li>• Johnson, M. (2024). Machine Learning for Literature Review. Nature Medicine.</li>
                            <li>• Chen, L. et al. (2024). Automated Research Analysis. Science Direct.</li>
                        </ul>
                    </div>
                </div>
                
                <div class="flex gap-4 mt-8">
                    <button onclick="this.closest('.fixed').remove()" class="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg hover:bg-gray-300 transition-colors">
                        ویرایش پروپوزال
                    </button>
                    <button onclick="downloadProposal()" class="flex-1 bg-navy text-white py-3 rounded-lg hover:bg-navy/90 transition-colors">
                        دانلود پروپوزال
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
    }
}

// Global functions for HTML onclick handlers
function startResearch() {
    app.startResearch();
}

function viewDemo() {
    app.viewDemo();
}

function generateProposal() {
    app.generateProposal();
}

function downloadProposal() {
    // Simulate proposal download
    const link = document.createElement('a');
    link.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent('پروپوزال تحقیقاتی - نمونه');
    link.download = 'proposal.txt';
    link.click();
    
    // Show success message
    alert('پروپوزال با موفقیت دانلود شد!');
}

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new ResearchAssistant();
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ResearchAssistant;
}