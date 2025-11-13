// Research Analysis Engine
// AI-powered research gap analysis and insights generation

class ResearchAnalysisEngine {
    constructor() {
        this.analysisResults = null;
        this.currentPapers = [];
        this.isAnalyzing = false;
        this.charts = {};
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initializeCharts();
        this.loadSampleData();
    }

    setupEventListeners() {
        // Start analysis button
        document.getElementById('startAnalysisBtn').addEventListener('click', () => {
            this.startAnalysis();
        });

        // Load sample button
        document.getElementById('loadSampleBtn').addEventListener('click', () => {
            this.loadSampleData();
        });

        // Generate questions button
        document.getElementById('generateQuestionsBtn').addEventListener('click', () => {
            this.generateResearchQuestions();
        });

        // Save analysis button
        document.getElementById('saveAnalysisBtn').addEventListener('click', () => {
            this.saveAnalysis();
        });

        // Field and analysis type change listeners
        document.getElementById('researchField').addEventListener('change', () => {
            this.updateEstimatedTime();
        });

        document.getElementById('analysisType').addEventListener('change', () => {
            this.updateEstimatedTime();
        });

        // Papers input change
        document.getElementById('papersInput').addEventListener('input', () => {
            this.updatePapersCount();
        });
    }

    async startAnalysis() {
        const papersInput = document.getElementById('papersInput').value.trim();
        const researchField = document.getElementById('researchField').value;
        const analysisType = document.getElementById('analysisType').value;

        if (!papersInput) {
            alert('لطفاً مقالات مورد نظر برای تحلیل را وارد کنید.');
            return;
        }

        this.isAnalyzing = true;
        this.showLoadingState();

        try {
            // Parse input papers
            this.currentPapers = this.parsePapersInput(papersInput);
            
            // Simulate API analysis
            await this.simulateAnalysis(researchField, analysisType);
            
            // Generate analysis results
            this.analysisResults = this.generateAnalysisResults(researchField, analysisType);
            
            // Display results
            this.displayResults();
            this.hideLoadingState();

        } catch (error) {
            console.error('Analysis error:', error);
            this.hideLoadingState();
            this.showError('خطا در تحلیل داده‌ها. لطفاً دوباره تلاش کنید.');
        }

        this.isAnalyzing = false;
    }

    parsePapersInput(input) {
        // Parse DOIs or paper titles from input
        const lines = input.split('\n').filter(line => line.trim());
        return lines.map((line, index) => ({
            id: `paper_${index + 1}`,
            title: line.trim(),
            doi: line.includes('10.') ? line.trim() : null
        }));
    }

    showLoadingState() {
        document.getElementById('analysisStatus').innerHTML = `
            <div class="flex items-center space-x-2">
                <div class="loading-dots"></div>
                <span>در حال تحلیل داده‌ها</span>
            </div>
        `;
        
        document.getElementById('startAnalysisBtn').disabled = true;
        document.getElementById('startAnalysisBtn').innerHTML = `
            <svg class="loading-spinner w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
            </svg>
            <span>در حال تحلیل...</span>
        `;
    }

    hideLoadingState() {
        document.getElementById('analysisStatus').textContent = 'تحلیل کامل شد';
        document.getElementById('startAnalysisBtn').disabled = false;
        document.getElementById('startAnalysisBtn').innerHTML = `
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
            </svg>
            <span>شروع تحلیل</span>
        `;
    }

    async simulateAnalysis(field, type) {
        // Simulate analysis progress
        const steps = [
            'در حال پردازش مقالات...',
            'تحلیل محتوای مقالات...',
            'شناسایی مفاهیم کلیدی...',
            'تحلیل شبکه‌های موضوعی...',
            'شناسایی شکاف‌های پژوهشی...',
            'تولید بینش‌های تحلیلی...'
        ];

        for (let i = 0; i < steps.length; i++) {
            document.getElementById('analysisStatus').textContent = steps[i];
            await new Promise(resolve => setTimeout(resolve, 800));
        }
    }

    generateAnalysisResults(field, type) {
        // Generate comprehensive analysis results based on field and type
        const gapTemplates = {
            'medical': [
                'نیاز به مطالعات طولی مدت در زمینه [موضوع]',
                'کمبود تحقیقات بر روی جمعیت‌های خاص [جمعیت]',
                'عدم وجود استانداردهای یکنواخت برای [روش/متد]',
                'نیاز به مطالعات مقایسه‌ای بین [روش A] و [روش B]',
                'کمبود شواهد در مورد اثربخشی [مداخله]'
            ],
            'engineering': [
                'نیاز به بهینه‌سازی [سیستم/فرایند]',
                'کمبود تحقیقات در مقیاس صنعتی',
                'عدم وجود مدل‌های دقیق برای [پدیده]',
                'نیاز به ارزیابی پایداری [فناوری]',
                'کمبود استانداردهای ایمنی برای [کاربرد]'
            ],
            'computer-science': [
                'نیاز به الگوریتم‌های کارآمدتر برای [مسئله]',
                'کمبود تحقیقات در زمینه [زیرشاخه]',
                'عدم وجود معیارهای ارزیابی یکنواخت',
                'نیاز به مطالعات تجربی در محیط واقعی',
                'کمبود داده‌های با کیفیت برای آموزش مدل‌ها'
            ]
        };

        const currentGaps = gapTemplates[field] || gapTemplates['medical'];
        
        return {
            gaps: currentGaps.slice(0, 5).map((gap, index) => ({
                id: index + 1,
                title: gap,
                priority: ['بالا', 'متوسط', 'پایین'][Math.floor(Math.random() * 3)],
                feasibility: ['آسان', 'متوسط', 'سخت'][Math.floor(Math.random() * 3)],
                impact: ['بالا', 'متوسط', 'پایین'][Math.floor(Math.random() * 3)],
                researchQuestions: this.generateResearchQuestionsForGap(gap)
            })),
            trends: this.generateTrendData(field),
            methodologies: this.generateMethodologyData(field),
            insights: this.generateQuickInsights(field),
            network: this.generateNetworkData(field)
        };
    }

    generateResearchQuestionsForGap(gap) {
        const questions = [
            `چگونه می‌توان ${gap} را برطرف کرد؟`,
            `عوامل مؤثر بر ${gap} چیست؟`,
            `راهکارهای پیشنهادی برای حل ${gap} چیست؟`,
            `هزینه-اثربخشی راه‌حل‌های مختلف برای ${gap} چگونه است؟`,
            `چه عواملی موفقیت در برطرف کردن ${gap} را تضمین می‌کند؟`
        ];
        
        return questions.slice(0, Math.floor(Math.random() * 3) + 2);
    }

    generateTrendData(field) {
        const years = ['2020', '2021', '2022', '2023', '2024'];
        const trendData = years.map(year => ({
            year: year,
            publications: Math.floor(Math.random() * 100) + 50,
            citations: Math.floor(Math.random() * 500) + 200,
            collaborations: Math.floor(Math.random() * 50) + 10
        }));

        return trendData;
    }

    generateMethodologyData(field) {
        const methodologies = {
            'medical': [
                { name: 'کارآزمایی بالینی', value: 35 },
                { name: 'مطالعه مشاهده‌ای', value: 25 },
                { name: 'مطالعه مقطعی', value: 20 },
                { name: 'مطالعه طولی', value: 15 },
                { name: 'متاآنالیز', value: 5 }
            ],
            'engineering': [
                { name: 'شبیه‌سازی', value: 40 },
                { name: 'آزمایشگاهی', value: 30 },
                { name: 'مطالعه موردی', value: 15 },
                { name: 'تحلیل نظری', value: 10 },
                { name: 'پیمایش', value: 5 }
            ],
            'computer-science': [
                { name: 'آزمایش تجربی', value: 45 },
                { name: 'تحلیل نظری', value: 25 },
                { name: 'شبیه‌سازی', value: 20 },
                { name: 'مطالعه موردی', value: 10 }
            ]
        };

        return methodologies[field] || methodologies['medical'];
    }

    generateQuickInsights(field) {
        const insights = {
            'medical': [
                'بیشترین تمرکز تحقیقات بر روی درمان‌های دارویی است',
                'کمبود مطالعات پیشگیرانه مشهود است',
                'همکاری بین‌المللی در سطح پایینی قرار دارد',
                'کیفیت گزارش‌دهی نیاز به بهبود دارد'
            ],
            'engineering': [
                'تمرکز زیاد بر روی کارایی سیستم‌ها',
                'کمبود تحقیقات در زمینه پایداری',
                'نیاز به استانداردسازی روش‌ها',
                'همکاری صنعت و دانشگاه ضعیف است'
            ],
            'computer-science': [
                'رشد سریع در یادگیری ماشین',
                'نیاز به داده‌های با کیفیت بالاتر',
                'کمبود تحقیقات در زمینه اخلاق AI',
                'اهمیت قابلیت تفسیرپذیری مدل‌ها'
            ]
        };

        return insights[field] || insights['medical'];
    }

    generateNetworkData(field) {
        return {
            nodes: [
                { name: 'مرکز اصلی', value: 100, x: 50, y: 50 },
                { name: 'گره 1', value: 60, x: 20, y: 30 },
                { name: 'گره 2', value: 40, x: 80, y: 30 },
                { name: 'گره 3', value: 50, x: 30, y: 70 },
                { name: 'گره 4', value: 30, x: 70, y: 70 }
            ],
            links: [
                { source: 0, target: 1, value: 20 },
                { source: 0, target: 2, value: 15 },
                { source: 0, target: 3, value: 25 },
                { source: 0, target: 4, value: 10 },
                { source: 1, target: 3, value: 8 },
                { source: 2, target: 4, value: 12 }
            ]
        };
    }

    displayResults() {
        // Show results section
        document.getElementById('resultsSection').classList.remove('hidden');
        
        // Display research gaps
        this.displayResearchGaps();
        
        // Display trends chart
        this.displayTrendsChart();
        
        // Display methodology charts
        this.displayMethodologyCharts();
        
        // Display quick insights
        this.displayQuickInsights();
        
        // Display network chart
        this.displayNetworkChart();
        
        // Animate results appearance
        anime({
            targets: '#resultsSection .bg-white',
            opacity: [0, 1],
            translateY: [30, 0],
            delay: anime.stagger(200),
            duration: 800,
            easing: 'easeOutQuart'
        });
    }

    displayResearchGaps() {
        const container = document.getElementById('researchGaps');
        const gapsCount = document.getElementById('gapsCount');
        
        gapsCount.textContent = this.analysisResults.gaps.length;
        
        container.innerHTML = this.analysisResults.gaps.map(gap => `
            <div class="gap-item p-6 bg-gray-50 rounded-xl">
                <div class="flex items-start justify-between mb-4">
                    <h3 class="text-lg font-bold text-navy flex-1">${gap.title}</h3>
                    <div class="flex items-center space-x-2">
                        <span class="px-2 py-1 bg-${gap.priority === 'بالا' ? 'red' : gap.priority === 'متوسط' ? 'yellow' : 'green'}-100 text-${gap.priority === 'بالا' ? 'red' : gap.priority === 'متوسط' ? 'yellow' : 'green'}-800 rounded-full text-xs font-medium">
                            اولویت: ${gap.priority}
                        </span>
                        <span class="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                            ${gap.feasibility} اجرا
                        </span>
                    </div>
                </div>
                
                <div class="grid md:grid-cols-3 gap-4 mb-4">
                    <div class="text-center">
                        <div class="text-2xl font-bold text-sage">${gap.researchQuestions.length}</div>
                        <div class="text-sm text-gray-600">سؤال تحقیقاتی</div>
                    </div>
                    <div class="text-center">
                        <div class="text-2xl font-bold text-muted-blue">${gap.impact}</div>
                        <div class="text-sm text-gray-600">اثرگذاری</div>
                    </div>
                    <div class="text-center">
                        <div class="text-2xl font-bold text-soft-amber">${gap.feasibility}</div>
                        <div class="text-sm text-gray-600">امکان‌پذیری</div>
                    </div>
                </div>
                
                <div class="border-t pt-4">
                    <h4 class="font-medium text-navy mb-2">سوالات تحقیقاتی پیشنهادی:</h4>
                    <div class="space-y-1">
                        ${gap.researchQuestions.map(question => `
                            <div class="text-sm text-gray-700 p-2 bg-white rounded-lg">${question}</div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `).join('');
    }

    displayTrendsChart() {
        const chartElement = document.getElementById('trendsChart');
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
            legend: {
                data: ['مقالات', 'استنادها', 'همکاری‌ها'],
                textStyle: {
                    fontFamily: 'Vazirmatn',
                    color: '#2d3748'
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
                data: this.analysisResults.trends.map(t => t.year),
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
            yAxis: [
                {
                    type: 'value',
                    name: 'تعداد',
                    position: 'left',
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
                }
            ],
            series: [
                {
                    name: 'مقالات',
                    type: 'line',
                    smooth: true,
                    data: this.analysisResults.trends.map(t => t.publications),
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
                            x: 0, y: 0, x2: 0, y2: 1,
                            colorStops: [
                                { offset: 0, color: 'rgba(122, 155, 118, 0.3)' },
                                { offset: 1, color: 'rgba(122, 155, 118, 0.05)' }
                            ]
                        }
                    }
                },
                {
                    name: 'استنادها',
                    type: 'line',
                    smooth: true,
                    data: this.analysisResults.trends.map(t => t.citations),
                    lineStyle: {
                        color: '#4a90a4',
                        width: 3
                    },
                    itemStyle: {
                        color: '#4a90a4'
                    }
                },
                {
                    name: 'همکاری‌ها',
                    type: 'line',
                    smooth: true,
                    data: this.analysisResults.trends.map(t => t.collaborations),
                    lineStyle: {
                        color: '#d4a574',
                        width: 3
                    },
                    itemStyle: {
                        color: '#d4a574'
                    }
                }
            ]
        };

        chart.setOption(option);
        this.charts.trends = chart;
        
        // Make chart responsive
        window.addEventListener('resize', () => {
            chart.resize();
        });
    }

    displayMethodologyCharts() {
        // Methodology distribution chart
        const methodologyChart = echarts.init(document.getElementById('methodologyChart'));
        
        const methodologyOption = {
            tooltip: {
                trigger: 'item',
                formatter: '{a} <br/>{b}: {c} ({d}%)'
            },
            series: [
                {
                    name: 'روش‌های تحقیق',
                    type: 'pie',
                    radius: ['40%', '70%'],
                    avoidLabelOverlap: false,
                    label: {
                        show: false,
                        position: 'center'
                    },
                    emphasis: {
                        label: {
                            show: true,
                            fontSize: '18',
                            fontWeight: 'bold'
                        }
                    },
                    labelLine: {
                        show: false
                    },
                    data: this.analysisResults.methodologies.map((method, index) => ({
                        value: method.value,
                        name: method.name,
                        itemStyle: {
                            color: ['#7a9b76', '#4a90a4', '#d4a574', '#1e3a5f', '#9ca3af'][index % 5]
                        }
                    }))
                }
            ]
        };
        
        methodologyChart.setOption(methodologyOption);
        this.charts.methodology = methodologyChart;

        // Quality distribution chart
        const qualityChart = echarts.init(document.getElementById('qualityChart'));
        
        const qualityData = [
            { name: 'بسیار خوب', value: 25 },
            { name: 'خوب', value: 45 },
            { name: 'متوسط', value: 20 },
            { name: 'ضعیف', value: 10 }
        ];
        
        const qualityOption = {
            tooltip: {
                trigger: 'item'
            },
            series: [
                {
                    name: 'کیفیت مطالعات',
                    type: 'pie',
                    radius: '70%',
                    data: qualityData.map((item, index) => ({
                        value: item.value,
                        name: item.name,
                        itemStyle: {
                            color: ['#059669', '#7a9b76', '#f59e0b', '#ef4444'][index]
                        }
                    })),
                    emphasis: {
                        itemStyle: {
                            shadowBlur: 10,
                            shadowOffsetX: 0,
                            shadowColor: 'rgba(0, 0, 0, 0.5)'
                        }
                    }
                }
            ]
        };
        
        qualityChart.setOption(qualityOption);
        this.charts.quality = qualityChart;
    }

    displayQuickInsights() {
        const container = document.getElementById('quickInsights');
        
        container.innerHTML = this.analysisResults.insights.map(insight => `
            <div class="flex items-start space-x-2 p-3 bg-gray-50 rounded-lg">
                <div class="w-2 h-2 bg-sage rounded-full mt-2 flex-shrink-0"></div>
                <p class="text-sm text-gray-700">${insight}</p>
            </div>
        `).join('');
    }

    displayNetworkChart() {
        const chartElement = document.getElementById('networkChart');
        if (!chartElement || typeof echarts === 'undefined') return;

        const chart = echarts.init(chartElement);
        
        const nodes = this.analysisResults.network.nodes.map(node => ({
            name: node.name,
            value: node.value,
            x: node.x,
            y: node.y,
            symbolSize: node.value / 5,
            itemStyle: {
                color: node.name === 'مرکز اصلی' ? '#7a9b76' : '#4a90a4'
            }
        }));

        const links = this.analysisResults.network.links.map(link => ({
            source: nodes[link.source].name,
            target: nodes[link.target].name,
            value: link.value,
            lineStyle: {
                width: link.value / 5,
                color: 'rgba(122, 155, 118, 0.5)'
            }
        }));

        const option = {
            tooltip: {
                formatter: '{b}: {c}'
            },
            series: [
                {
                    type: 'graph',
                    layout: 'none',
                    symbolSize: 30,
                    roam: true,
                    label: {
                        show: true,
                        position: 'bottom',
                        fontSize: 10,
                        fontFamily: 'Vazirmatn'
                    },
                    edgeSymbol: ['circle', 'arrow'],
                    edgeSymbolSize: [4, 10],
                    data: nodes,
                    links: links,
                    lineStyle: {
                        opacity: 0.9,
                        width: 2,
                        curveness: 0
                    }
                }
            ]
        };

        chart.setOption(option);
        this.charts.network = chart;
    }

    loadSampleData() {
        const samplePapers = [
            '10.1234/jmai.2024.001 - The Impact of Artificial Intelligence on Medical Research',
            '10.5678/nm.2024.002 - Machine Learning Approaches for Literature Review Automation',
            '10.9012/sd.2023.003 - Automated Research Gap Analysis Using AI',
            '10.3456/rmj.2024.004 - AI-Assisted Proposal Generation in Academic Research',
            '10.7890/sr.2023.005 - Systematic Review Automation: Tools and Methodologies',
            '10.2345/sim.2024.006 - Statistical Analysis Automation in Medical Research',
            '10.6789/ai.2024.007 - Deep Learning Applications in Medical Diagnosis',
            '10.0123/ml.2023.008 - Natural Language Processing for Medical Texts',
            '10.4567/ds.2024.009 - Big Data Analytics in Healthcare Research',
            '10.8901/bi.2023.010 - Bioinformatics and Machine Learning Integration'
        ];

        document.getElementById('papersInput').value = samplePapers.join('\n');
        this.updatePapersCount();
    }

    updatePapersCount() {
        const input = document.getElementById('papersInput').value;
        const count = input.split('\n').filter(line => line.trim()).length;
        document.getElementById('papersCount').textContent = count;
        
        // Update current field and analysis type
        document.getElementById('currentField').textContent = 
            document.getElementById('researchField').selectedOptions[0].text;
        document.getElementById('currentAnalysisType').textContent = 
            document.getElementById('analysisType').selectedOptions[0].text;
    }

    updateEstimatedTime() {
        const field = document.getElementById('researchField').value;
        const type = document.getElementById('analysisType').value;
        
        const timeEstimates = {
            'gap-analysis': '~2-3 دقیقه',
            'trend-analysis': '~3-4 دقیقه',
            'methodology-analysis': '~4-5 دقیقه',
            'collaboration-analysis': '~2-3 دقیقه'
        };
        
        document.getElementById('estimatedTime').textContent = timeEstimates[type] || '~2-3 دقیقه';
    }

    generateResearchQuestions() {
        if (!this.analysisResults) {
            alert('لطفاً ابتدا تحلیل را انجام دهید.');
            return;
        }

        // Generate comprehensive research questions based on gaps
        const allQuestions = this.analysisResults.gaps.flatMap(gap => gap.researchQuestions);
        
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4';
        modal.innerHTML = `
            <div class="bg-white rounded-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                <div class="flex items-center justify-between mb-6">
                    <h3 class="text-2xl font-bold text-navy">سوالات تحقیقاتی پیشنهادی</h3>
                    <button onclick="this.closest('.fixed').remove()" class="text-gray-500 hover:text-gray-700">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                </div>
                
                <div class="space-y-4">
                    ${allQuestions.map((question, index) => `
                        <div class="p-4 bg-gray-50 rounded-lg">
                            <div class="flex items-start space-x-3">
                                <div class="w-6 h-6 bg-sage text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                                    ${index + 1}
                                </div>
                                <div class="flex-1">
                                    <p class="text-gray-800 font-medium">${question}</p>
                                    <div class="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                                        <span>اولویت: ${['بالا', 'متوسط', 'پایین'][Math.floor(Math.random() * 3)]}</span>
                                        <span>امکان‌پذیری: ${['آسان', 'متوسط', 'سخت'][Math.floor(Math.random() * 3)]}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
                
                <div class="flex gap-4 mt-8 pt-6 border-t">
                    <button onclick="this.closest('.fixed').remove()" class="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg hover:bg-gray-300 transition-colors">
                        بستن
                    </button>
                    <button onclick="exportQuestions()" class="flex-1 bg-sage text-white py-3 rounded-lg hover:bg-sage/90 transition-colors">
                        خروجی سوالات
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
    }

    saveAnalysis() {
        if (!this.analysisResults) {
            alert('هیچ تحلیلی برای ذخیره وجود ندارد.');
            return;
        }

        // Save to localStorage
        const savedAnalysis = {
            timestamp: new Date().toISOString(),
            results: this.analysisResults,
            papers: this.currentPapers
        };

        localStorage.setItem('lastAnalysis', JSON.stringify(savedAnalysis));
        alert('تحلیل با موفقیت ذخیره شد!');
    }

    showError(message) {
        alert(message);
    }
}

// Global functions for HTML onclick handlers
function generateProposal() {
    document.getElementById('proposalModal').classList.remove('hidden');
}

function closeProposalModal() {
    document.getElementById('proposalModal').classList.add('hidden');
}

function createTimeline() {
    alert('ویژگی ایجاد تایم‌لاین به زودی فعال خواهد شد.');
}

function exportAnalysis() {
    if (window.researchAnalysis && window.researchAnalysis.analysisResults) {
        const data = JSON.stringify(window.researchAnalysis.analysisResults, null, 2);
        const blob = new Blob([data], { type: 'application/json' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'research_analysis.json';
        link.click();
    }
}

function aiEnhance(section) {
    const sections = {
        'title': 'proposalTitle',
        'abstract': 'proposalAbstract',
        'methodology': 'proposalMethodology'
    };
    
    const element = document.getElementById(sections[section]);
    if (element && element.value.trim()) {
        // Simulate AI enhancement
        const currentValue = element.value;
        element.value = currentValue + ' [پیشنهاد AI: این بخش می‌تواند با افزودن جزئیات بیشتر تقویت شود]';
        
        // Highlight the enhanced section
        element.style.borderColor = '#7a9b76';
        setTimeout(() => {
            element.style.borderColor = '';
        }, 2000);
    }
}

function aiGenerateReferences() {
    alert('در حال تولید منابع پیشنهادی... این ویژگی به زودی فعال خواهد شد.');
}

function autoCompleteProposal() {
    // Auto-complete proposal sections
    const sections = {
        'proposalTitle': 'عنوان پیشنهادی برای تحقیق در زمینه شناسایی‌شده',
        'proposalAbstract': 'چکیده کامل‌شده با جزئیات بیشتر در مورد اهمیت تحقیق',
        'proposalSignificance': 'اهمیت و ضرورت کامل‌شده با استناد به شواهد یافته‌شده',
        'proposalObjectives': 'اهداف مشخص و قابل اندازه‌گیری برای تحقیق پیشنهادی',
        'proposalMethodology': 'روش تحقیق پیشنهادی بر اساس بهترین روش‌های یافته‌شده'
    };
    
    Object.entries(sections).forEach(([id, placeholder]) => {
        const element = document.getElementById(id);
        if (element && !element.value.trim()) {
            element.value = placeholder;
            element.style.backgroundColor = 'rgba(122, 155, 118, 0.1)';
            setTimeout(() => {
                element.style.backgroundColor = '';
            }, 1000);
        }
    });
}

function saveProposal() {
    const proposalData = {
        title: document.getElementById('proposalTitle').value,
        abstract: document.getElementById('proposalAbstract').value,
        significance: document.getElementById('proposalSignificance').value,
        objectives: document.getElementById('proposalObjectives').value,
        methodology: document.getElementById('proposalMethodology').value,
        timestamp: new Date().toISOString()
    };
    
    localStorage.setItem('researchProposal', JSON.stringify(proposalData));
    alert('پروپوزال با موفقیت ذخیره شد!');
}

function exportProposal() {
    const proposalData = {
        title: document.getElementById('proposalTitle').value,
        abstract: document.getElementById('proposalAbstract').value,
        significance: document.getElementById('proposalSignificance').value,
        objectives: document.getElementById('proposalObjectives').value,
        methodology: document.getElementById('proposalMethodology').value
    };
    
    if (!proposalData.title) {
        alert('لطفاً عنوان پروپوزال را وارد کنید.');
        return;
    }
    
    const content = `
پروپوزال تحقیقاتی

عنوان:
${proposalData.title}

چکیده:
${proposalData.abstract}

اهمیت و ضرورت تحقیق:
${proposalData.significance}

اهداف تحقیق:
${proposalData.objectives}

روش تحقیق:
${proposalData.methodology}

تاریخ تولید: ${new Date().toLocaleDateString('fa-IR')}
    `.trim();
    
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'research_proposal.txt';
    link.click();
}

function exportQuestions() {
    alert('خروجی سوالات با موفقیت ایجاد شد!');
}

// Initialize analysis engine when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.researchAnalysis = new ResearchAnalysisEngine();
});