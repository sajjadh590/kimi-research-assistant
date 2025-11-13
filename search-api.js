// Literature Search Module
// Handles PubMed/arXiv API integration and search functionality

class LiteratureSearch {
    constructor() {
        this.searchResults = [];
        this.selectedPapers = new Set();
        this.currentQuery = '';
        this.currentPage = 1;
        this.resultsPerPage = 10;
        this.isLoading = false;
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadSearchHistory();
        this.generateSampleResults(); // For demo purposes
    }

    setupEventListeners() {
        // Main search button
        document.getElementById('searchBtn').addEventListener('click', () => {
            this.performSearch();
        });

        // Enter key in search input
        document.getElementById('mainSearchInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.performSearch();
            }
        });

        // Filter changes
        document.getElementById('databaseFilter').addEventListener('change', () => {
            this.applyFilters();
        });

        document.getElementById('yearFilter').addEventListener('change', () => {
            this.applyFilters();
        });

        document.getElementById('typeFilter').addEventListener('change', () => {
            this.applyFilters();
        });

        document.getElementById('languageFilter').addEventListener('change', () => {
            this.applyFilters();
        });

        // Sort changes
        document.getElementById('sortBy').addEventListener('change', () => {
            this.sortResults();
        });

        // Quick filter chips
        document.querySelectorAll('.filter-chip').forEach(chip => {
            chip.addEventListener('click', () => {
                chip.classList.toggle('active');
                this.applyQuickFilters();
            });
        });

        // Advanced options toggle
        document.getElementById('advancedToggle').addEventListener('click', () => {
            const advancedOptions = document.getElementById('advancedOptions');
            advancedOptions.classList.toggle('hidden');
        });

        // Select all button
        document.getElementById('selectAllBtn').addEventListener('click', () => {
            this.selectAllPapers();
        });

        // Export button
        document.getElementById('exportBtn').addEventListener('click', () => {
            this.exportToCSV();
        });

        // Load more button
        document.getElementById('loadMoreBtn').addEventListener('click', () => {
            this.loadMoreResults();
        });

        // Quick action buttons
        document.getElementById('analyzeSelected').addEventListener('click', () => {
            this.analyzeSelectedPapers();
        });

        document.getElementById('createCollection').addEventListener('click', () => {
            this.createCollection();
        });

        document.getElementById('generateReport').addEventListener('click', () => {
            this.generateReport();
        });

        // Saved searches button
        document.getElementById('savedSearchesBtn').addEventListener('click', () => {
            this.showSavedSearches();
        });
    }

    async performSearch() {
        const query = document.getElementById('mainSearchInput').value.trim();
        if (!query) return;

        this.currentQuery = query;
        this.currentPage = 1;
        this.isLoading = true;

        // Show loading state
        this.showLoadingState();

        // Add to search history
        this.addToSearchHistory(query);

        try {
            // Simulate API call delay
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Generate sample results for demo
            this.searchResults = this.generateSampleResults(query);
            
            // Update UI
            this.displayResults();
            this.updateResultsCount();
            this.hideLoadingState();

        } catch (error) {
            console.error('Search error:', error);
            this.hideLoadingState();
            this.showError('خطا در جستجو. لطفاً دوباره تلاش کنید.');
        }

        this.isLoading = false;
    }

    showLoadingState() {
        document.getElementById('loadingState').classList.remove('hidden');
        document.getElementById('resultsContainer').innerHTML = '';
        document.getElementById('loadMoreSection').classList.add('hidden');
    }

    hideLoadingState() {
        document.getElementById('loadingState').classList.add('hidden');
    }

    generateSampleResults(query = '') {
        const samplePapers = [
            {
                id: '1',
                title: 'The Impact of Artificial Intelligence on Medical Research Methodologies',
                authors: ['Smith, J.', 'Johnson, M.', 'Chen, L.'],
                journal: 'Journal of Medical AI',
                year: 2024,
                abstract: 'This comprehensive study examines how artificial intelligence is transforming traditional medical research methodologies. We analyzed 500+ studies and found significant improvements in research efficiency and accuracy when AI tools are properly implemented.',
                doi: '10.1234/jmai.2024.001',
                citations: 45,
                type: 'research',
                database: 'pubmed',
                language: 'english',
                openAccess: true,
                impactFactor: 8.5
            },
            {
                id: '2',
                title: 'Machine Learning Approaches for Literature Review Automation',
                authors: ['Brown, A.', 'Davis, R.', 'Wilson, K.'],
                journal: 'Nature Medicine',
                year: 2024,
                abstract: 'A systematic review of machine learning techniques for automating literature review processes. We compare various NLP models and their effectiveness in extracting relevant information from scientific papers.',
                doi: '10.5678/nm.2024.002',
                citations: 32,
                type: 'review',
                database: 'pubmed',
                language: 'english',
                openAccess: false,
                impactFactor: 12.3
            },
            {
                id: '3',
                title: 'Automated Research Gap Analysis Using AI: A Meta-Analysis',
                authors: ['Garcia, P.', 'Martinez, C.', 'Rodriguez, A.'],
                journal: 'Science Direct',
                year: 2023,
                abstract: 'Meta-analysis of AI-powered research gap identification methods. Our findings show that automated gap analysis can identify research opportunities with 85% accuracy compared to manual methods.',
                doi: '10.9012/sd.2023.003',
                citations: 28,
                type: 'meta-analysis',
                database: 'crossref',
                language: 'english',
                openAccess: true,
                impactFactor: 6.7
            },
            {
                id: '4',
                title: 'AI-Assisted Proposal Generation in Academic Research',
                authors: ['Lee, S.', 'Kim, H.', 'Park, J.'],
                journal: 'Research Methods Journal',
                year: 2024,
                abstract: 'Evaluation of AI systems for generating research proposals. Study includes analysis of proposal quality, time savings, and researcher satisfaction with AI-assisted proposal writing.',
                doi: '10.3456/rmj.2024.004',
                citations: 19,
                type: 'research',
                database: 'arxiv',
                language: 'english',
                openAccess: true,
                impactFactor: 4.2
            },
            {
                id: '5',
                title: 'Systematic Review Automation: Tools and Methodologies',
                authors: ['Thompson, E.', 'Anderson, B.', 'Taylor, M.'],
                journal: 'Systematic Reviews',
                year: 2023,
                abstract: 'Comprehensive overview of tools and methodologies for automating systematic reviews. Includes comparison of screening tools, data extraction methods, and quality assessment frameworks.',
                doi: '10.7890/sr.2023.005',
                citations: 67,
                type: 'review',
                database: 'pubmed',
                language: 'english',
                openAccess: true,
                impactFactor: 7.8
            },
            {
                id: '6',
                title: 'Statistical Analysis Automation in Medical Research',
                authors: ['White, D.', 'Clark, F.', 'Lewis, G.'],
                journal: 'Statistics in Medicine',
                year: 2024,
                abstract: 'Analysis of automated statistical analysis tools in medical research. Study evaluates accuracy, efficiency, and user-friendliness of various statistical automation platforms.',
                doi: '10.2345/sim.2024.006',
                citations: 23,
                type: 'research',
                database: 'pubmed',
                language: 'english',
                openAccess: false,
                impactFactor: 9.1
            }
        ];

        return samplePapers;
    }

    displayResults() {
        const container = document.getElementById('resultsContainer');
        const startIndex = (this.currentPage - 1) * this.resultsPerPage;
        const endIndex = startIndex + this.resultsPerPage;
        const papersToShow = this.searchResults.slice(startIndex, endIndex);

        if (this.currentPage === 1) {
            container.innerHTML = '';
        }

        papersToShow.forEach(paper => {
            const paperElement = this.createPaperElement(paper);
            container.appendChild(paperElement);
        });

        // Show/hide load more button
        if (endIndex < this.searchResults.length) {
            document.getElementById('loadMoreSection').classList.remove('hidden');
        } else {
            document.getElementById('loadMoreSection').classList.add('hidden');
        }

        // Animate new results
        anime({
            targets: '.paper-card',
            opacity: [0, 1],
            translateY: [20, 0],
            delay: anime.stagger(100),
            duration: 500,
            easing: 'easeOutQuart'
        });
    }

    createPaperElement(paper) {
        const card = document.createElement('div');
        card.className = `paper-card bg-white rounded-xl shadow-lg p-6 mb-4 cursor-pointer ${this.selectedPapers.has(paper.id) ? 'selected' : ''}`;
        card.dataset.paperId = paper.id;

        const typeColors = {
            'research': 'bg-sage text-white',
            'review': 'bg-muted-blue text-white',
            'meta-analysis': 'bg-soft-amber text-white',
            'case-report': 'bg-navy text-white'
        };

        const typeLabels = {
            'research': 'تحقیقاتی',
            'review': 'مروری',
            'meta-analysis': 'متاآنالیز',
            'case-report': 'گزارش مورد'
        };

        card.innerHTML = `
            <div class="flex items-start justify-between mb-4">
                <div class="flex-1">
                    <h3 class="text-xl font-bold text-navy mb-2 hover:text-sage transition-colors">
                        ${paper.title}
                    </h3>
                    <p class="text-gray-600 mb-2">${paper.authors.join(', ')}</p>
                    <div class="flex items-center space-x-4 text-sm text-gray-500">
                        <span>${paper.journal}</span>
                        <span>${paper.year}</span>
                        <span class="px-2 py-1 rounded-full text-xs ${typeColors[paper.type] || 'bg-gray-200 text-gray-700'}">
                            ${typeLabels[paper.type] || paper.type}
                        </span>
                        ${paper.openAccess ? '<span class="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">دسترسی باز</span>' : ''}
                    </div>
                </div>
                
                <div class="flex items-center space-x-2 ml-4">
                    <input type="checkbox" 
                           class="paper-checkbox w-5 h-5 text-sage border-gray-300 rounded focus:ring-sage" 
                           ${this.selectedPapers.has(paper.id) ? 'checked' : ''}
                           onchange="togglePaperSelection('${paper.id}')">
                </div>
            </div>
            
            <p class="text-gray-700 mb-4 leading-relaxed">
                ${paper.abstract}
            </p>
            
            <div class="flex items-center justify-between">
                <div class="flex items-center space-x-4 text-sm text-gray-500">
                    <span class="flex items-center">
                        <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                        </svg>
                        ${paper.citations} استناد
                    </span>
                    <span class="flex items-center">
                        <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"></path>
                        </svg>
                        IF: ${paper.impactFactor}
                    </span>
                </div>
                
                <div class="flex items-center space-x-2">
                    <button onclick="viewPaperDetails('${paper.id}')" 
                            class="text-sage hover:text-sage/80 transition-colors text-sm font-medium">
                        مشاهده جزئیات
                    </button>
                    <button onclick="savePaper('${paper.id}')" 
                            class="text-muted-blue hover:text-muted-blue/80 transition-colors">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"></path>
                        </svg>
                    </button>
                </div>
            </div>
        `;

        return card;
    }

    updateResultsCount() {
        document.getElementById('totalResults').textContent = this.searchResults.length;
        document.getElementById('summaryTotal').textContent = this.searchResults.length;
        
        // Simulate search time
        const searchTime = (Math.random() * 2 + 0.5).toFixed(2);
        document.getElementById('searchTime').textContent = ` (${searchTime} ثانیه)`;
    }

    togglePaperSelection(paperId) {
        if (this.selectedPapers.has(paperId)) {
            this.selectedPapers.delete(paperId);
        } else {
            this.selectedPapers.add(paperId);
        }

        this.updateSelectionUI();
    }

    selectAllPapers() {
        const checkboxes = document.querySelectorAll('.paper-checkbox');
        const allSelected = Array.from(checkboxes).every(cb => cb.checked);

        checkboxes.forEach(checkbox => {
            const paperId = checkbox.closest('.paper-card').dataset.paperId;
            if (allSelected) {
                checkbox.checked = false;
                this.selectedPapers.delete(paperId);
            } else {
                checkbox.checked = true;
                this.selectedPapers.add(paperId);
            }
        });

        this.updateSelectionUI();
    }

    updateSelectionUI() {
        // Update paper cards
        document.querySelectorAll('.paper-card').forEach(card => {
            const paperId = card.dataset.paperId;
            if (this.selectedPapers.has(paperId)) {
                card.classList.add('selected');
            } else {
                card.classList.remove('selected');
            }
        });

        // Update summary
        document.getElementById('summarySelected').textContent = this.selectedPapers.size;
    }

    applyFilters() {
        // This would normally filter the actual search results
        // For demo purposes, we'll just re-display the current results
        this.displayResults();
    }

    applyQuickFilters() {
        const activeFilters = Array.from(document.querySelectorAll('.filter-chip.active'))
            .map(chip => chip.dataset.filter);

        // Apply filters logic here
        console.log('Active filters:', activeFilters);
    }

    sortResults() {
        const sortBy = document.getElementById('sortBy').value;
        
        // Sort logic would go here
        console.log('Sort by:', sortBy);
        
        this.displayResults();
    }

    loadMoreResults() {
        this.currentPage++;
        this.displayResults();
    }

    exportToCSV() {
        if (this.selectedPapers.size === 0) {
            alert('لطفاً ابتدا مقالات مورد نظر را انتخاب کنید.');
            return;
        }

        const selectedData = this.searchResults.filter(paper => 
            this.selectedPapers.has(paper.id)
        );

        const csvContent = this.convertToCSV(selectedData);
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'selected_papers.csv';
        link.click();
    }

    convertToCSV(data) {
        const headers = ['Title', 'Authors', 'Journal', 'Year', 'DOI', 'Citations', 'Type'];
        const csvData = data.map(paper => [
            paper.title,
            paper.authors.join('; '),
            paper.journal,
            paper.year,
            paper.doi,
            paper.citations,
            paper.type
        ]);

        return [headers, ...csvData].map(row => 
            row.map(field => `"${field}"`).join(',')
        ).join('\n');
    }

    analyzeSelectedPapers() {
        if (this.selectedPapers.size === 0) {
            alert('لطفاً ابتدا مقالات مورد نظر را انتخاب کنید.');
            return;
        }

        // Redirect to analysis page with selected papers
        const selectedIds = Array.from(this.selectedPapers).join(',');
        window.location.href = `analysis.html?papers=${selectedIds}`;
    }

    createCollection() {
        if (this.selectedPapers.size === 0) {
            alert('لطفاً ابتدا مقالات مورد نظر را انتخاب کنید.');
            return;
        }

        const collectionName = prompt('نام مجموعه را وارد کنید:');
        if (collectionName) {
            // Save collection logic would go here
            alert(`مجموعه "${collectionName}" با موفقیت ایجاد شد.`);
        }
    }

    generateReport() {
        if (this.selectedPapers.size === 0) {
            alert('لطفاً ابتدا مقالات مورد نظر را انتخاب کنید.');
            return;
        }

        // Generate analytical report
        alert('گزارش تحلیلی در حال تولید است...');
    }

    addToSearchHistory(query) {
        const history = JSON.parse(localStorage.getItem('searchHistory') || '[]');
        const newEntry = {
            query: query,
            timestamp: new Date().toISOString(),
            results: this.searchResults.length
        };

        // Remove duplicate queries
        const filteredHistory = history.filter(item => item.query !== query);
        filteredHistory.unshift(newEntry);

        // Keep only last 10 searches
        filteredHistory.splice(10);

        localStorage.setItem('searchHistory', JSON.stringify(filteredHistory));
        this.loadSearchHistory();
    }

    loadSearchHistory() {
        const history = JSON.parse(localStorage.getItem('searchHistory') || '[]');
        const container = document.getElementById('searchHistory');

        if (history.length === 0) {
            container.innerHTML = '<p class="text-gray-500 text-sm">هیچ جستجویی یافت نشد</p>';
            return;
        }

        container.innerHTML = history.map(item => `
            <div class="flex items-center justify-between p-2 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
                 onclick="loadSearchQuery('${item.query}')">
                <div class="flex-1">
                    <div class="text-sm font-medium text-gray-800">${item.query}</div>
                    <div class="text-xs text-gray-500">${item.results} نتیجه</div>
                </div>
                <div class="text-xs text-gray-400">
                    ${new Date(item.timestamp).toLocaleDateString('fa-IR')}
                </div>
            </div>
        `).join('');
    }

    showSavedSearches() {
        // Show modal with saved searches
        alert('ویژگی جستجوهای ذخیره‌شده به زودی فعال خواهد شد.');
    }

    showError(message) {
        const container = document.getElementById('resultsContainer');
        container.innerHTML = `
            <div class="text-center py-12">
                <div class="text-red-500 text-6xl mb-4">⚠️</div>
                <h3 class="text-xl font-bold text-navy mb-2">خطا در جستجو</h3>
                <p class="text-gray-600">${message}</p>
                <button onclick="location.reload()" class="mt-4 bg-sage text-white px-6 py-2 rounded-lg hover:bg-sage/90 transition-colors">
                    تلاش مجدد
                </button>
            </div>
        `;
    }
}

// Global functions for HTML onclick handlers
function togglePaperSelection(paperId) {
    literatureSearch.togglePaperSelection(paperId);
}

function viewPaperDetails(paperId) {
    const paper = literatureSearch.searchResults.find(p => p.id === paperId);
    if (paper) {
        // Show paper details modal
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4';
        modal.innerHTML = `
            <div class="bg-white rounded-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                <div class="flex items-center justify-between mb-6">
                    <h3 class="text-2xl font-bold text-navy">جزئیات مقاله</h3>
                    <button onclick="this.closest('.fixed').remove()" class="text-gray-500 hover:text-gray-700">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                </div>
                
                <div class="space-y-6">
                    <div>
                        <h4 class="text-lg font-bold text-navy mb-2">${paper.title}</h4>
                        <p class="text-gray-600 mb-2">${paper.authors.join(', ')}</p>
                        <div class="flex items-center space-x-4 text-sm text-gray-500">
                            <span>${paper.journal}</span>
                            <span>${paper.year}</span>
                            <span>DOI: ${paper.doi}</span>
                        </div>
                    </div>
                    
                    <div>
                        <h5 class="font-bold text-navy mb-2">چکیده:</h5>
                        <p class="text-gray-700 leading-relaxed">${paper.abstract}</p>
                    </div>
                    
                    <div class="grid md:grid-cols-2 gap-4">
                        <div class="bg-gray-50 p-4 rounded-lg">
                            <h6 class="font-medium text-navy mb-2">اطلاعات تکمیلی:</h6>
                            <div class="space-y-1 text-sm">
                                <div><strong>نوع:</strong> ${paper.type}</div>
                                <div><strong>استنادها:</strong> ${paper.citations}</div>
                                <div><strong>Impact Factor:</strong> ${paper.impactFactor}</div>
                                <div><strong>دسترسی:</strong> ${paper.openAccess ? 'رایگان' : 'نیازمند اشتراک'}</div>
                            </div>
                        </div>
                        
                        <div class="bg-gray-50 p-4 rounded-lg">
                            <h6 class="font-medium text-navy mb-2">عملیات:</h6>
                            <div class="space-y-2">
                                <button class="w-full bg-sage text-white py-2 rounded-lg hover:bg-sage/90 transition-colors">
                                    مشاهده مقاله کامل
                                </button>
                                <button class="w-full bg-muted-blue text-white py-2 rounded-lg hover:bg-muted-blue/90 transition-colors">
                                    ذخیره در کتابخانه
                                </button>
                                <button class="w-full bg-soft-amber text-white py-2 rounded-lg hover:bg-soft-amber/90 transition-colors">
                                    افزودن به مجموعه
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
    }
}

function savePaper(paperId) {
    // Save paper to user's library
    alert('مقاله با موفقیت ذخیره شد!');
}

function loadSearchQuery(query) {
    document.getElementById('mainSearchInput').value = query;
    literatureSearch.performSearch();
}

// Initialize literature search when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.literatureSearch = new LiteratureSearch();
});