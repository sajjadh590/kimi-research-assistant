// Statistics Tools Module
// Comprehensive statistical analysis tools for research

class StatisticsTools {
    constructor() {
        this.currentTool = null;
        this.calculationHistory = [];
        this.charts = {};
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadCalculationHistory();
        this.initializeDefaultTool();
    }

    setupEventListeners() {
        // Tool switching
        window.showTool = (toolId) => {
            this.showTool(toolId);
        };

        // Sample data loading
        window.loadSampleData = (toolType) => {
            this.loadSampleData(toolType);
        };

        // Tool reset
        window.resetTool = (toolType) => {
            this.resetTool(toolType);
        };

        // Calculator functions
        window.calculateSampleSize = () => {
            this.calculateSampleSize();
        };

        window.calculatePower = () => {
            this.calculatePower();
        };

        window.calculateEffectSize = () => {
            this.calculateEffectSize();
        };

        window.performMetaAnalysis = () => {
            this.performMetaAnalysis();
        };

        // Effect size dropdown
        document.getElementById('effectSize').addEventListener('change', (e) => {
            const customDiv = document.getElementById('customEffectSize');
            if (e.target.value === 'custom') {
                customDiv.classList.remove('hidden');
            } else {
                customDiv.classList.add('hidden');
            }
        });

        // Save results
        document.getElementById('saveResultsBtn').addEventListener('click', () => {
            this.saveCurrentResults();
        });
    }

    initializeDefaultTool() {
        // Show sample size calculator by default
        this.showTool('sample-size');
    }

    showTool(toolId) {
        // Hide all tool sections
        document.querySelectorAll('.tool-section').forEach(section => {
            section.classList.add('hidden');
        });

        // Show selected tool
        const toolSection = document.getElementById(`${toolId}-tool`);
        if (toolSection) {
            toolSection.classList.remove('hidden');
            this.currentTool = toolId;
            
            // Animate tool appearance
            anime({
                targets: toolSection,
                opacity: [0, 1],
                translateY: [30, 0],
                duration: 600,
                easing: 'easeOutQuart'
            });
        }
    }

    loadSampleData(toolType) {
        switch (toolType) {
            case 'sample-size':
                this.loadSampleSizeData();
                break;
            case 'power-analysis':
                this.loadPowerAnalysisData();
                break;
            case 'meta-analysis':
                this.loadMetaAnalysisData();
                break;
            case 'effect-size':
                this.loadEffectSizeData();
                break;
        }
    }

    loadSampleSizeData() {
        document.getElementById('testType').value = 'two-sample-t';
        document.getElementById('alphaLevel').value = '0.05';
        document.getElementById('power').value = '0.8';
        document.getElementById('effectSize').value = 'medium';
    }

    loadPowerAnalysisData() {
        document.getElementById('sampleSizePower').value = '30';
        document.getElementById('effectSizePower').value = '0.5';
        document.getElementById('alphaPower').value = '0.05';
    }

    loadMetaAnalysisData() {
        document.getElementById('numStudies').value = '5';
        this.updateStudyInputs();
        
        // Set sample effect sizes
        const effectSizes = [0.45, 0.62, 0.38, 0.71, 0.55];
        const standardErrors = [0.12, 0.15, 0.11, 0.18, 0.13];
        
        effectSizes.forEach((size, index) => {
            const effectInput = document.getElementById(`studyEffect${index + 1}`);
            const seInput = document.getElementById(`studySE${index + 1}`);
            if (effectInput) effectInput.value = size;
            if (seInput) seInput.value = standardErrors[index];
        });
    }

    loadEffectSizeData() {
        document.getElementById('group1Mean').value = '25.5';
        document.getElementById('group1SD').value = '4.2';
        document.getElementById('group1N').value = '30';
        document.getElementById('group2Mean').value = '23.1';
        document.getElementById('group2SD').value = '3.8';
        document.getElementById('group2N').value = '32';
    }

    resetTool(toolType) {
        // Reset all inputs for the specified tool
        const toolSection = document.getElementById(`${toolType}-tool`);
        if (toolSection) {
            const inputs = toolSection.querySelectorAll('input, select, textarea');
            inputs.forEach(input => {
                if (input.type === 'number') {
                    input.value = input.min || 0;
                } else if (input.type === 'text' || input.tagName === 'TEXTAREA') {
                    input.value = '';
                } else if (input.tagName === 'SELECT') {
                    input.selectedIndex = 0;
                }
            });

            // Clear results
            this.clearResults(toolType);
        }
    }

    clearResults(toolType) {
        const resultElements = {
            'sample-size': ['sampleSizeResult', 'totalSampleSize', 'recommendations'],
            'power-analysis': ['powerResult', 'betaResult', 'powerInterpretation'],
            'meta-analysis': ['pooledEffectSize', 'confidenceInterval', 'significanceTest', 'pValue'],
            'effect-size': ['cohensD', 'glassDelta', 'hedgesG', 'effectInterpretation']
        };

        const elements = resultElements[toolType] || [];
        elements.forEach(elementId => {
            const element = document.getElementById(elementId);
            if (element) {
                if (element.tagName === 'DIV') {
                    element.textContent = '-';
                } else if (element.tagName === 'SPAN') {
                    element.textContent = '-';
                }
            }
        });

        // Clear progress bars
        if (toolType === 'power-analysis') {
            document.getElementById('powerBar').style.width = '0%';
        }
    }

    calculateSampleSize() {
        const testType = document.getElementById('testType').value;
        const alpha = parseFloat(document.getElementById('alphaLevel').value);
        const power = parseFloat(document.getElementById('power').value);
        const effectSizeSelect = document.getElementById('effectSize').value;
        
        let effectSize;
        if (effectSizeSelect === 'custom') {
            effectSize = parseFloat(document.getElementById('customEffectValue').value);
        } else {
            const effectSizes = { 'small': 0.2, 'medium': 0.5, 'large': 0.8 };
            effectSize = effectSizes[effectSizeSelect];
        }

        // Calculate sample size based on test type
        let sampleSize = this.computeSampleSize(testType, effectSize, alpha, power);
        
        // Calculate total sample size with 10% attrition
        const totalSampleSize = Math.ceil(sampleSize * 1.1);

        // Display results
        document.getElementById('sampleSizeResult').textContent = sampleSize;
        document.getElementById('totalSampleSize').textContent = totalSampleSize;
        
        // Generate recommendations
        const recommendations = this.generateSampleSizeRecommendations(testType, sampleSize, effectSize, alpha, power);
        document.getElementById('recommendations').innerHTML = recommendations;

        // Add calculation to history
        this.addToHistory('sample-size', {
            testType, alpha, power, effectSize, sampleSize, totalSampleSize
        });

        // Animate result appearance
        anime({
            targets: '#sampleSizeResult, #totalSampleSize',
            scale: [0.8, 1],
            duration: 500,
            easing: 'easeOutBack'
        });
    }

    computeSampleSize(testType, effectSize, alpha, power) {
        // Simplified sample size calculations
        // In real implementation, these would use proper statistical formulas
        
        const zAlpha = this.getZScore(1 - alpha / 2);
        const zBeta = this.getZScore(power);
        
        let n;
        
        switch (testType) {
            case 'two-sample-t':
                n = Math.ceil((2 * Math.pow(zAlpha + zBeta, 2)) / Math.pow(effectSize, 2));
                break;
            case 'one-sample-t':
                n = Math.ceil(Math.pow(zAlpha + zBeta, 2) / Math.pow(effectSize, 2));
                break;
            case 'paired-t':
                n = Math.ceil(Math.pow(zAlpha + zBeta, 2) / Math.pow(effectSize, 2));
                break;
            case 'chi-square':
                n = Math.ceil((Math.pow(zAlpha + zBeta, 2) * 4) / Math.pow(effectSize, 2));
                break;
            case 'anova':
                n = Math.ceil((2 * Math.pow(zAlpha + zBeta, 2)) / Math.pow(effectSize, 2));
                break;
            default:
                n = 30;
        }
        
        return Math.max(n, 10); // Minimum sample size of 10
    }

    getZScore(probability) {
        // Approximate z-score for given probability
        const zTable = {
            0.9: 1.282, 0.95: 1.645, 0.975: 1.96, 0.99: 2.326, 0.995: 2.576
        };
        
        return zTable[probability] || 1.96;
    }

    generateSampleSizeRecommendations(testType, sampleSize, effectSize, alpha, power) {
        let recommendations = '';
        
        if (sampleSize > 100) {
            recommendations += '⚠️ حجم نمونه بزرگ است. کیفیت داده‌ها را بررسی کنید.<br>';
        }
        
        if (effectSize < 0.3) {
            recommendations += '💡 اندازه اثر کوچک است. نمونه بزرگتری نیاز دارید.<br>';
        }
        
        if (power < 0.8) {
            recommendations += '📈 قدرت آزمون را افزایش دهید.<br>';
        }
        
        recommendations += `✅ توصیه می‌شود ${sampleSize} نمونه در هر گروه.<br>`;
        recommendations += '🔄 نتایج را با روش‌های مختلف تأیید کنید.';
        
        return recommendations;
    }

    calculatePower() {
        const sampleSize = parseInt(document.getElementById('sampleSizePower').value);
        const effectSize = parseFloat(document.getElementById('effectSizePower').value);
        const alpha = parseFloat(document.getElementById('alphaPower').value);

        // Calculate power
        const zAlpha = this.getZScore(1 - alpha / 2);
        const ncp = effectSize * Math.sqrt(sampleSize / 2); // Non-centrality parameter
        const zBeta = ncp - zAlpha;
        const power = this.normalCDF(zBeta);

        // Calculate beta
        const beta = 1 - power;

        // Display results
        document.getElementById('powerResult').textContent = power.toFixed(3);
        document.getElementById('betaResult').textContent = beta.toFixed(3);
        
        // Update progress bar
        const powerPercentage = Math.min(power * 100, 100);
        document.getElementById('powerBar').style.width = `${powerPercentage}%`;

        // Generate interpretation
        const interpretation = this.generatePowerInterpretation(power, beta);
        document.getElementById('powerInterpretation').innerHTML = interpretation;

        // Add to history
        this.addToHistory('power-analysis', {
            sampleSize, effectSize, alpha, power, beta
        });

        // Animate results
        anime({
            targets: '#powerBar',
            width: `${powerPercentage}%`,
            duration: 800,
            easing: 'easeOutQuart'
        });
    }

    normalCDF(z) {
        // Approximation of normal CDF
        const t = 1 / (1 + 0.2316419 * Math.abs(z));
        const d = 0.3989423 * Math.exp(-z * z / 2);
        let prob = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
        
        if (z > 0) {
            prob = 1 - prob;
        }
        
        return prob;
    }

    generatePowerInterpretation(power, beta) {
        let interpretation = '';
        
        if (power >= 0.8) {
            interpretation = '✅ قدرت آزمون مناسب است. احتمال خطای نوع دوم پایین است.';
        } else if (power >= 0.6) {
            interpretation = '⚠️ قدرت آزمون متوسط است. اندازه نمونه را افزایش دهید.';
        } else {
            interpretation = '❌ قدرت آزمون پایین است. مطالعه نیاز به بازطراحی دارد.';
        }
        
        interpretation += `<br><br>📊 احتمال تشخیص اثر واقعی: ${(power * 100).toFixed(1)}%`;
        interpretation += `<br>⚠️ احتمال خطای نوع دوم: ${(beta * 100).toFixed(1)}%`;
        
        return interpretation;
    }

    updateStudyInputs() {
        const numStudies = parseInt(document.getElementById('numStudies').value);
        const container = document.getElementById('studyInputs');
        
        container.innerHTML = '';
        
        for (let i = 1; i <= numStudies; i++) {
            const studyDiv = document.createElement('div');
            studyDiv.className = 'grid grid-cols-2 gap-2';
            studyDiv.innerHTML = `
                <div>
                    <label class="block text-xs font-medium text-gray-600 mb-1">مطالعه ${i}: اندازه اثر</label>
                    <input type="number" id="studyEffect${i}" value="${(0.4 + Math.random() * 0.4).toFixed(2)}" step="0.01"
                           class="w-full border border-gray-300 rounded px-2 py-1 text-sm focus:ring-1 focus:ring-soft-amber focus:border-transparent">
                </div>
                <div>
                    <label class="block text-xs font-medium text-gray-600 mb-1">SE</label>
                    <input type="number" id="studySE${i}" value="${(0.1 + Math.random() * 0.1).toFixed(2)}" step="0.01"
                           class="w-full border border-gray-300 rounded px-2 py-1 text-sm focus:ring-1 focus:ring-soft-amber focus:border-transparent">
                </div>
            `;
            container.appendChild(studyDiv);
        }
    }

    performMetaAnalysis() {
        const numStudies = parseInt(document.getElementById('numStudies').value);
        const studies = [];
        
        for (let i = 1; i <= numStudies; i++) {
            const effect = parseFloat(document.getElementById(`studyEffect${i}`).value);
            const se = parseFloat(document.getElementById(`studySE${i}`).value);
            studies.push({ effect, se, weight: 1 / (se * se) });
        }

        // Calculate pooled effect size
        let weightedSum = 0;
        let totalWeight = 0;
        
        studies.forEach(study => {
            weightedSum += study.effect * study.weight;
            totalWeight += study.weight;
        });
        
        const pooledEffect = weightedSum / totalWeight;
        const pooledSE = Math.sqrt(1 / totalWeight);
        
        // Calculate 95% confidence interval
        const ciLower = pooledEffect - 1.96 * pooledSE;
        const ciUpper = pooledEffect + 1.96 * pooledSE;
        
        // Calculate z-score and p-value
        const zScore = pooledEffect / pooledSE;
        const pValue = 2 * (1 - this.normalCDF(Math.abs(zScore)));
        
        // Display results
        document.getElementById('pooledEffectSize').textContent = pooledEffect.toFixed(3);
        document.getElementById('confidenceInterval').textContent = `${ciLower.toFixed(3)} to ${ciUpper.toFixed(3)}`;
        document.getElementById('significanceTest').textContent = pValue < 0.05 ? 'معنادار' : 'غیرمعنادار';
        document.getElementById('pValue').textContent = pValue.toFixed(4);

        // Create forest plot
        this.createForestPlot(studies, pooledEffect, pooledSE);

        // Add to history
        this.addToHistory('meta-analysis', {
            numStudies, studies, pooledEffect, ciLower, ciUpper, pValue
        });

        // Animate results
        anime({
            targets: '#pooledEffectSize, #significanceTest',
            scale: [0.8, 1],
            duration: 500,
            easing: 'easeOutBack'
        });
    }

    createForestPlot(studies, pooledEffect, pooledSE) {
        const chartElement = document.getElementById('forestPlot');
        if (!chartElement || typeof echarts === 'undefined') return;

        const chart = echarts.init(chartElement);
        
        const data = studies.map((study, index) => ({
            name: `مطالعه ${index + 1}`,
            value: study.effect,
            error: study.se * 1.96,
            weight: study.weight
        }));
        
        // Add pooled effect
        data.push({
            name: 'ترکیبی',
            value: pooledEffect,
            error: pooledSE * 1.96,
            weight: 0,
            itemStyle: { color: '#d4a574' }
        });

        const option = {
            tooltip: {
                trigger: 'axis',
                formatter: function(params) {
                    const data = params[0];
                    return `${data.name}<br/>Effect Size: ${data.value.toFixed(3)}<br/>95% CI: ±${data.data.error.toFixed(3)}`;
                }
            },
            grid: {
                left: '15%',
                right: '10%',
                top: '10%',
                bottom: '10%'
            },
            xAxis: {
                type: 'value',
                axisLine: {
                    lineStyle: { color: '#e2e8f0' }
                },
                axisLabel: {
                    color: '#64748b'
                }
            },
            yAxis: {
                type: 'category',
                data: data.map(d => d.name),
                axisLine: {
                    lineStyle: { color: '#e2e8f0' }
                },
                axisLabel: {
                    color: '#64748b',
                    fontSize: 10
                }
            },
            series: [
                {
                    name: 'Effect Size',
                    type: 'scatter',
                    data: data.map(d => ({
                        value: [d.value, d.name],
                        error: d.error,
                        itemStyle: d.itemStyle || { color: '#4a90a4' }
                    })),
                    symbolSize: 8,
                    errorBar: {
                        show: true,
                        type: 'custom'
                    }
                }
            ]
        };

        chart.setOption(option);
        this.charts.forestPlot = chart;
    }

    calculateEffectSize() {
        const group1Mean = parseFloat(document.getElementById('group1Mean').value);
        const group1SD = parseFloat(document.getElementById('group1SD').value);
        const group1N = parseInt(document.getElementById('group1N').value);
        const group2Mean = parseFloat(document.getElementById('group2Mean').value);
        const group2SD = parseFloat(document.getElementById('group2SD').value);
        const group2N = parseInt(document.getElementById('group2N').value);

        // Calculate pooled standard deviation
        const pooledSD = Math.sqrt(
            ((group1N - 1) * Math.pow(group1SD, 2) + (group2N - 1) * Math.pow(group2SD, 2)) / 
            (group1N + group2N - 2)
        );

        // Calculate effect sizes
        const meanDiff = group1Mean - group2Mean;
        const cohensD = meanDiff / pooledSD;
        const glassDelta = meanDiff / group2SD; // Using control group SD
        
        // Hedges' g (bias-corrected)
        const df = group1N + group2N - 2;
        const correctionFactor = 1 - (3 / (4 * df - 1));
        const hedgesG = cohensD * correctionFactor;

        // Display results
        document.getElementById('cohensD').textContent = cohensD.toFixed(3);
        document.getElementById('glassDelta').textContent = glassDelta.toFixed(3);
        document.getElementById('hedgesG').textContent = hedgesG.toFixed(3);

        // Generate interpretation
        const interpretation = this.generateEffectSizeInterpretation(cohensD);
        document.getElementById('effectInterpretation').innerHTML = interpretation;

        // Add to history
        this.addToHistory('effect-size', {
            group1Mean, group1SD, group1N, group2Mean, group2SD, group2N,
            cohensD, glassDelta, hedgesG
        });

        // Animate results
        anime({
            targets: '#cohensD, #glassDelta, #hedgesG',
            scale: [0.8, 1],
            duration: 500,
            delay: anime.stagger(100),
            easing: 'easeOutBack'
        });
    }

    generateEffectSizeInterpretation(cohensD) {
        let magnitude, interpretation;
        
        const absD = Math.abs(cohensD);
        
        if (absD < 0.2) {
            magnitude = 'بسیار کوچک';
            interpretation = 'تفاوت عملاً بی‌اهمیت است';
        } else if (absD < 0.5) {
            magnitude = 'کوچک';
            interpretation = 'تفاوت کوچک ولی قابل توجه';
        } else if (absD < 0.8) {
            magnitude = 'متوسط';
            interpretation = 'تفاوت متوسط و مهم';
        } else {
            magnitude = 'بزرگ';
            interpretation = 'تفاوت بزرگ و قابل توجه';
        }
        
        return `
            📊 اندازه اثر: ${magnitude}<br>
            💡 تفسیر: ${interpretation}<br>
            🔍 Cohen's d = ${cohensD.toFixed(3)}
        `;
    }

    addToHistory(toolType, data) {
        const calculation = {
            id: Date.now(),
            toolType,
            timestamp: new Date().toISOString(),
            data
        };

        this.calculationHistory.unshift(calculation);
        
        // Keep only last 10 calculations
        if (this.calculationHistory.length > 10) {
            this.calculationHistory = this.calculationHistory.slice(0, 10);
        }

        this.updateHistoryDisplay();
        this.updateStats();
        this.saveCalculationHistory();
    }

    updateHistoryDisplay() {
        const container = document.getElementById('recentCalculations');
        
        if (this.calculationHistory.length === 0) {
            container.innerHTML = '<p class="text-gray-500 text-sm">هیچ محاسبه‌ای یافت نشد</p>';
            return;
        }

        container.innerHTML = this.calculationHistory.map(calc => {
            const toolNames = {
                'sample-size': 'حجم نمونه',
                'power-analysis': 'قدرت آزمون',
                'meta-analysis': 'متاآنالیز',
                'effect-size': 'اندازه اثر'
            };

            return `
                <div class="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                    <div>
                        <div class="text-sm font-medium text-navy">${toolNames[calc.toolType]}</div>
                        <div class="text-xs text-gray-500">${new Date(calc.timestamp).toLocaleDateString('fa-IR')}</div>
                    </div>
                    <button onclick="loadCalculation(${calc.id})" class="text-sage hover:text-sage/80 transition-colors text-xs">
                        بارگذاری
                    </button>
                </div>
            `;
        }).join('');
    }

    updateStats() {
        document.getElementById('calculationsCount').textContent = this.calculationHistory.length;
        
        const significantTests = this.calculationHistory.filter(calc => {
            if (calc.toolType === 'power-analysis') {
                return calc.data.power >= 0.8;
            }
            return false;
        }).length;
        
        const metaAnalyses = this.calculationHistory.filter(calc => 
            calc.toolType === 'meta-analysis'
        ).length;

        document.getElementById('significantTests').textContent = significantTests;
        document.getElementById('metaAnalysesCount').textContent = metaAnalyses;
    }

    loadCalculationHistory() {
        const saved = localStorage.getItem('calculationHistory');
        if (saved) {
            this.calculationHistory = JSON.parse(saved);
            this.updateHistoryDisplay();
            this.updateStats();
        }
    }

    saveCalculationHistory() {
        localStorage.setItem('calculationHistory', JSON.stringify(this.calculationHistory));
    }

    saveCurrentResults() {
        if (this.currentTool && this.calculationHistory.length > 0) {
            const lastCalculation = this.calculationHistory[0];
            const data = JSON.stringify(lastCalculation, null, 2);
            const blob = new Blob([data], { type: 'application/json' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = `${this.currentTool}_results.json`;
            link.click();
        }
    }
}

// Global functions
function loadCalculation(calcId) {
    const calc = window.statisticsTools.calculationHistory.find(c => c.id === calcId);
    if (calc) {
        window.statisticsTools.showTool(calc.toolType);
        // Load the calculation data back into the form
        console.log('Loading calculation:', calc);
    }
}

// Initialize statistics tools when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.statisticsTools = new StatisticsTools();
});