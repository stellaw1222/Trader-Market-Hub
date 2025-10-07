// 生成大量新闻数据
let mockNewsData = [];

// 初始化新闻数据
function initializeNewsData() {
    if (typeof newsGenerator !== 'undefined') {
        mockNewsData = newsGenerator.generateAllNews();
        console.log(`已生成 ${mockNewsData.length} 条新闻数据`);

        // 确保今天至少有新闻（每日种子）
        ensureTodaySeed();
    } else {
        // 如果新闻生成器未加载，使用原始数据
        mockNewsData = [
            {
                id: 1,
                title: {
                    zh: "美联储暗示年内可能降息，市场预期升温",
                    en: "Fed Hints at Possible Rate Cut This Year, Market Expectations Heat Up"
                },
                summary: {
                    zh: "美联储主席鲍威尔在最新讲话中表示，通胀压力正在缓解，年内可能会考虑降息。",
                    en: "Federal Reserve Chair Powell indicated in his latest speech that inflationary pressures are easing, and rate cuts might be considered within the year."
                },
                source: "Bloomberg",
                // 统一使用默认来源图标（SVG），避免缺失图片
                sourceIcon: "default-source.svg",
                originalUrl: "https://www.bloomberg.com/",
                category: "monetary",
                publishDate: "2025-01-15",
                // 使用SVG占位图，避免图片缺失
        imageUrl: null,
                sentiment: "positive",
                tags: {
                    zh: ["美联储", "降息", "货币政策", "面试常考"],
                    en: ["Federal Reserve", "Rate Cut", "Monetary Policy", "Interview Essential"]
                },
                traderInsight: {
                    zh: "Dovish tone - 利好风险资产",
                    en: "Dovish tone - Positive for risk assets"
                },
                translation: {
                    zh: "鸽派基调意味着美联储态度温和，可能有利于股市和新兴市场",
                    en: "A dovish tone indicates the Fed's accommodative stance, potentially beneficial for stock markets and emerging markets"
                }
            }
        ];
    }
}

// 获取 YYYY-MM-DD 日期字符串；中文使用上海时区，其它使用系统时区
function getLocalDateYYYYMMDD() {
    // 识别当前语言（兼容多个全局变量与本地存储）
    const lang = (typeof currentLanguage !== 'undefined')
        ? currentLanguage
        : (typeof currentLang !== 'undefined')
            ? currentLang
            : (localStorage.getItem('language') || 'en');

    // 根据语言选择偏好时区
    const preferredTZ = (lang === 'zh')
        ? 'Asia/Shanghai'
        : (Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC');

    // 使用Intl按目标时区生成稳定的YYYY-MM-DD
    const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: preferredTZ,
        year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(new Date());
    const y = parts.find(p => p.type === 'year').value;
    const m = parts.find(p => p.type === 'month').value;
    const d = parts.find(p => p.type === 'day').value;
    return `${y}-${m}-${d}`;
}

// 如果今天没有新闻，注入各分类的今日新闻种子
function ensureTodaySeed() {
    const today = getLocalDateYYYYMMDD();
    const hasToday = Array.isArray(mockNewsData) && mockNewsData.some(n => n.publishDate === today);
    if (!hasToday && typeof newsGenerator !== 'undefined') {
        const categories = ['monetary', 'macro', 'commodities', 'crypto', 'stocks'];
        const seeds = categories.map(cat => {
            const n = newsGenerator.generateNews(cat, 1)[0];
            // 覆盖为今日日期并设置唯一ID
            n.publishDate = today;
            n.id = `${cat}-seed-${Date.now()}-${Math.floor(Math.random()*1000)}`;
            return n;
        });
        // 插入到顶部
        seeds.forEach(n => mockNewsData.unshift(n));
    }
    // 依据日期重新排序，今日在前
    mockNewsData.sort((a, b) => b.publishDate.localeCompare(a.publishDate));
}

// 新闻管理器
class NewsManager {
    constructor() {
        this.newsPerPage = 6;
        this.currentPage = 1;
        this.currentCategory = null;
        this.filteredNews = mockNewsData;
        this.newsUpdater = null;
        this.isRealTimeEnabled = false;
    }

    // 设置分类筛选
    setCategory(category) {
        this.currentCategory = category;
        this.currentPage = 1;
        this.updateFilteredNews();
    }

    // 更新筛选后的新闻
    updateFilteredNews() {
        if (this.currentCategory) {
            this.filteredNews = mockNewsData.filter(news => news.category === this.currentCategory);
        } else {
            this.filteredNews = mockNewsData;
        }
    }

    // 获取当前页新闻
    getCurrentPageNews() {
        const startIndex = (this.currentPage - 1) * this.newsPerPage;
        const endIndex = startIndex + this.newsPerPage;
        return this.filteredNews.slice(startIndex, endIndex);
    }

    // 获取总页数
    getTotalPages() {
        return Math.ceil(this.filteredNews.length / this.newsPerPage);
    }

    // 下一页
    nextPage() {
        if (this.currentPage < this.getTotalPages()) {
            this.currentPage++;
            return true;
        }
        return false;
    }

    // 上一页
    prevPage() {
        if (this.currentPage > 1) {
            this.currentPage--;
            return true;
        }
        return false;
    }

    // 跳转到指定页
    goToPage(page) {
        if (page >= 1 && page <= this.getTotalPages()) {
            this.currentPage = page;
            return true;
        }
        return false;
    }

    // 启动来源同步（轮询来源，仅在来源有更新时同步）
    startRealTimeUpdates() {
        if (this.isRealTimeEnabled) return;
        this.isRealTimeEnabled = true;

        // 可配置的来源轮询间隔（默认为60秒，可根据需要调整）
        this.sourcePollInterval = 60000;

        // 立即进行一次来源检查，然后按间隔轮询
        this.pollSourceForUpdates();
        this.updateTimer = setInterval(() => {
            this.pollSourceForUpdates();
        }, this.sourcePollInterval);

        console.log('来源同步已启动（仅在来源有更新时合并到本地）');
    }

    // 停止实时更新
    stopRealTimeUpdates() {
        if (this.updateTimer) {
            clearInterval(this.updateTimer);
            this.isRealTimeEnabled = false;
            console.log('实时新闻更新已停止');
        }
    }

    // 轮询来源并在有更新时同步
    async pollSourceForUpdates() {
        try {
            // 来源获取器：支持 window.sourceFetcher.fetch() 或 window.fetchLatestFromSource()
            let remoteNews = [];
            if (window.sourceFetcher && typeof window.sourceFetcher.fetch === 'function') {
                remoteNews = await window.sourceFetcher.fetch();
            } else if (typeof window.fetchLatestFromSource === 'function') {
                remoteNews = await window.fetchLatestFromSource();
            } else {
                // 未配置来源获取器则不做任何操作
                console.debug('未检测到来源获取器（sourceFetcher/fetchLatestFromSource），跳过同步');
                return;
            }

            if (!Array.isArray(remoteNews) || remoteNews.length === 0) {
                // 来源无更新或返回空
                return;
            }

            // 变更检测：以 id 作为主键，新增的推入顶部；已存在的进行字段合并（保持本地结构）
            const existingIds = new Set(mockNewsData.map(n => String(n.id)));
            const newItems = [];
            const updatedItems = [];

            remoteNews.forEach(item => {
                const itemId = String(item.id);
                if (!existingIds.has(itemId)) {
                    // 新增项：确保 publishDate 为 YYYY-MM-DD（不做跨时区回退）
                    if (item.publishDate && typeof item.publishDate === 'string') {
                        item.publishDate = formatDate(item.publishDate);
                    } else {
                        // 若来源未提供日期，使用本地今天
                        item.publishDate = getLocalDateYYYYMMDD();
                    }
                    newItems.push(item);
                } else {
                    // 合并更新：找到本地项并浅合并（来源字段优先）
                    const localIdx = mockNewsData.findIndex(n => String(n.id) === itemId);
                    if (localIdx !== -1) {
                        const local = mockNewsData[localIdx];
                        const merged = { ...local, ...item };
                        // 日期格式保护
                        if (merged.publishDate) {
                            merged.publishDate = formatDate(merged.publishDate);
                        }
                        mockNewsData[localIdx] = merged;
                        updatedItems.push(merged);
                    }
                }
            });

            // 将新增项插入到顶部（按来源顺序逆序插入，保持时间序）
            if (newItems.length > 0) {
                // 限制总新闻数量，避免内存过度使用
                const MAX_NEWS = 500;
                mockNewsData = [...newItems.reverse(), ...mockNewsData].slice(0, MAX_NEWS);
            }

            // 若有新增或更新，刷新视图与指示器
            if (newItems.length > 0 || updatedItems.length > 0) {
                this.updateFilteredNews();
                this.updateRealTimeIndicator();
                if (this.currentPage === 1) {
                    loadHighlightNews();
                }
                console.log(`来源同步：新增 ${newItems.length} 条，更新 ${updatedItems.length} 条`);
            }
        } catch (err) {
            console.error('来源同步失败：', err);
        }
    }

    // 添加随机新闻
    addRandomNews() {
        // 获取当前语言（用于日志与展示）
        const currentLang = (typeof currentLanguage !== 'undefined') ? currentLanguage : (localStorage.getItem('language') || 'en');

        // 随机选择一个有效分类生成新闻
        const categories = ['monetary', 'macro', 'commodities', 'crypto'];
        const randomCategory = categories[Math.floor(Math.random() * categories.length)];
        const newNews = newsGenerator.generateNews(randomCategory, 1);

        if (newNews.length > 0) {
            // 强制使用今天本地日期，并设置唯一ID，避免冲突
            const today = getLocalDateYYYYMMDD();
            newNews[0].publishDate = today;
            newNews[0].id = `${randomCategory}-rt-${Date.now()}`;
            // 添加到新闻数据的开头
            mockNewsData.unshift(newNews[0]);
            
            // 限制总新闻数量，避免内存过度使用
            if (mockNewsData.length > 500) {
                mockNewsData = mockNewsData.slice(0, 500);
            }
            
            // 更新过滤后的新闻
            this.updateFilteredNews();
            
            // 更新实时指示器
            this.updateRealTimeIndicator();
            
            // 如果在第一页，重新加载新闻显示
            if (this.currentPage === 1) {
                loadHighlightNews();
            }
            
            console.log(`添加了新的${this.getCategoryNameCh(newNews[0].category)}新闻:`, newNews[0].title);
        }
    }

    // 更新实时指示器
    updateRealTimeIndicator() {
        const indicator = document.getElementById('realtime-indicator');
        if (indicator) {
            // 获取当前语言
            const currentLang = (typeof currentLanguage !== 'undefined') ? currentLanguage : (localStorage.getItem('language') || 'en');
            
            indicator.classList.add('pulse');
            indicator.innerHTML = `
                <span class="indicator-dot"></span>
                <span class="indicator-text">${currentLang === 'en' ? 'News Updated' : '新闻已更新'}</span>
            `;
            
            // 3秒后移除脉冲效果
            setTimeout(() => {
                indicator.classList.remove('pulse');
                indicator.innerHTML = `
                    <span class="indicator-dot"></span>
                    <span class="indicator-text">${currentLang === 'en' ? 'Live Updates' : '实时更新'}</span>
                `;
            }, 3000);
        }
    }

    getCategoryNameCh(category) {
        const names = {
            'monetary': '货币政策',
            'macro': '宏观经济',
            'commodities': '大宗商品',
            'crypto': '加密货币',
            'stocks': '股市'
        };
        return names[category] || '综合';
    }

    // 获取分类统计
    getCategoryStats() {
        const stats = {
            monetary: 0,
            macro: 0,
            commodities: 0,
            crypto: 0,
            stocks: 0,
            total: this.filteredNews.length
        };

        this.filteredNews.forEach(news => {
            if (stats.hasOwnProperty(news.category)) {
                stats[news.category]++;
            }
        });

        return stats;
    }
}

// 全局新闻管理器实例
const newsManager = new NewsManager();

// 模拟每周Top 10新闻数据
const mockWeeklyTopNews = [
    {
        id: 101,
        title: "美联储年内首次降息，幅度超出预期",
        summary: "美联储宣布降息50个基点，超出市场普遍预期的25个基点，为后疫情时代首次降息。",
        importance: "★★★★★",
        traderAnalysis: "这一决定表明美联储对经济放缓的担忧超过了通胀压力，可能开启新一轮降息周期。对股市和债券市场形成利好，美元指数应声下跌。交易员应关注后续美联储官员讲话，寻找更多政策线索。"
    },
    {
        id: 102,
        title: "欧佩克+宣布增产计划，油价大幅下跌",
        summary: "欧佩克+成员国一致同意在未来三个月内逐步增加原油产量，WTI原油价格应声下跌8%。",
        importance: "★★★★",
        traderAnalysis: "这一决定可能缓解全球通胀压力，对消费者和进口国有利。能源股短期承压，但航空和运输类股票受益。交易员应关注沙特和俄罗斯的实际增产执行情况，以及美国页岩油产量的变化。"
    },
    // 更多每周Top新闻...
];

// 模拟交易术语词典
const mockGlossaryTerms = [
    {
        term: "FOMC",
        fullName: "Federal Open Market Committee",
        chineseName: "联邦公开市场委员会",
        definition: "美联储的货币政策制定机构，负责决定美国的利率水平和货币供应量。",
        importance: "FOMC会议是全球金融市场最重要的事件之一，会议结果和声明会对全球资产价格产生重大影响。",
        tradingImpact: "FOMC决议后，交易员通常关注利率变化、经济预测和主席新闻发布会的措辞变化。"
    },
    {
        term: "QT",
        fullName: "Quantitative Tightening",
        chineseName: "量化紧缩",
        definition: "央行通过减少资产负债表规模（出售债券或让债券到期不再续作）来收紧货币政策的过程。",
        importance: "QT是央行退出宽松货币政策的重要工具，通常会导致市场流动性减少。",
        tradingImpact: "QT期间，债券收益率通常会上升，股市可能面临压力，美元往往走强。"
    },
    {
        term: "Yield Curve",
        fullName: "Yield Curve",
        chineseName: "收益率曲线",
        definition: "不同期限国债收益率的图形表示。正常情况下，长期债券收益率高于短期债券。",
        importance: "收益率曲线是预测经济前景的重要指标，曲线倒挂（短期收益率高于长期）通常被视为经济衰退的预警信号。",
        tradingImpact: "收益率曲线平坦化或倒挂时，交易员通常会增加防御性资产配置，减少周期性行业敞口。"
    },
    // 更多术语...
];

// DOM加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 统一初始化新闻数据，避免非首页 mockNewsData 为空
    if (!mockNewsData || mockNewsData.length === 0) {
        initializeNewsData();
    }

    // 只在首页加载新闻
    if (document.getElementById('highlights-container')) {
        loadHighlightNews();
    }
    
});

// 加载首页焦点新闻
function loadHighlightNews() {
    const highlightsContainer = document.getElementById('highlights-container');
    
    // 如果容器不存在，直接返回
    if (!highlightsContainer) {
        return;
    }
    
    // 确保新闻数据已初始化
    if (mockNewsData.length === 0) {
        initializeNewsData();
    }
    // 同步筛选结果，确保分页按筛选后的数据生效
    if (typeof newsManager !== 'undefined' && newsManager) {
        newsManager.updateFilteredNews();
    }
    
    // 清除加载状态
    highlightsContainer.innerHTML = '';
    
    // 按当前页渲染新闻（每页6条）
    const highlightNews = (typeof newsManager !== 'undefined' && newsManager)
        ? newsManager.getCurrentPageNews()
        : mockNewsData.slice(0, 6);
    
    // 获取当前语言 - 使用全局的currentLanguage变量
    const currentLang = (typeof currentLanguage !== 'undefined') ? currentLanguage : (localStorage.getItem('language') || 'en');
    
    highlightNews.forEach(news => {
        const newsCard = createNewsCard(news, currentLang);
        highlightsContainer.appendChild(newsCard);
    });
    
    // 添加分页控制
    addPaginationControls();
    
    // 显示新闻统计
    displayNewsStats();
}

// 创建新闻卡片
function createNewsCard(news, lang = 'en') {
    const newsCard = document.createElement('a');
    newsCard.className = 'news-card';
    newsCard.href = `news-detail.html?id=${news.id}&lang=${lang}`;
    
    // 设置情感标签的样式类
    let sentimentClass = '';
    if (news.sentiment === 'positive') {
        sentimentClass = 'sentiment-positive';
    } else if (news.sentiment === 'negative') {
        sentimentClass = 'sentiment-negative';
    } else {
        sentimentClass = 'sentiment-neutral';
    }
    
    // 构建标签HTML
    let tagsHTML = '';
    news.tags[lang].forEach(tag => {
        tagsHTML += `<span class="tag">${tag}</span>`;
    });
    
    // 设置新闻卡片的HTML内容（显示图片与来源图标，含fallback）
    const imgSrc = news.imageUrl;
    const iconSrc = `images/${news.sourceIcon || 'default-source.svg'}`;
    const isRealImage = !!(imgSrc && !imgSrc.includes('news-placeholder'));
    const imageHTML = isRealImage 
        ? `<img src="${imgSrc}" alt="${news.title[lang]}" onerror="this.onerror=null;this.remove()" />`
        : '';
    const categoryColor = getCategoryColor(news.category);
    const categoryLabel = getCategoryName(news.category, lang);
    newsCard.innerHTML = `
        ${imageHTML}
        <div class="news-card-content">
            <div class="news-meta">
                <span class="news-date">${formatDate(news.publishDate)}</span>
                <span class="news-source">
                    <img src="${iconSrc}" alt="${news.source}" onerror="this.onerror=null;this.src='images/default-source.svg'" />
                    ${news.source}
                </span>
                <span class="sentiment-tag ${news.sentiment}">${getSentimentText(news.sentiment, lang)}</span>
                <span class="category-badge" style="background-color: ${categoryColor};">${categoryLabel}</span>
            </div>
            <h3>${news.title[lang]}</h3>
            <p>${news.summary[lang]}</p>
            <div class="trader-insight">
                <strong>${getInsightLabel(lang)}:</strong> ${news.traderInsight[lang]}
            </div>
            <div class="news-tags">
                ${tagsHTML}
            </div>
        </div>
    `;
    
    return newsCard;
}

// 搜索功能已移除

// 在实际项目中，这里会有更多函数来处理API调用、数据处理等
// 例如：fetchNewsFromAPI(), processNewsData(), updateNewsCache() 等

// 获取分类颜色
function getCategoryColor(category) {
    const colors = {
        'monetary': '#3B82F6',
        'macro': '#10B981',
        'commodities': '#F59E0B',
        'crypto': '#8B5CF6',
        'stocks': '#2563EB',
        'geopolitical': '#EF4444',
        'market': '#06B6D4'
    };
    return colors[category] || '#6B7280';
}

// 获取分类次要颜色
function getCategoryColorSecondary(category) {
    const colors = {
        'monetary': '#1E40AF',
        'macro': '#047857',
        'commodities': '#D97706',
        'crypto': '#7C3AED',
        'stocks': '#1D4ED8',
        'geopolitical': '#DC2626',
        'market': '#0891B2'
    };
    return colors[category] || '#4B5563';
}

// 获取分类名称
function getCategoryName(category, lang = 'en') {
    const names = {
        'monetary': {
            zh: '货币政策',
            en: 'Monetary Policy'
        },
        'macro': {
            zh: '宏观经济',
            en: 'Macroeconomics'
        },
        'commodities': {
            zh: '大宗商品',
            en: 'Commodities'
        },
        'crypto': {
            zh: '加密货币',
            en: 'Cryptocurrency'
        },
        'stocks': {
            zh: '股市',
            en: 'Stocks'
        },
        'geopolitical': {
            zh: '地缘政治',
            en: 'Geopolitical'
        },
        'market': {
            zh: '市场动态',
            en: 'Market Dynamics'
        }
    };
    return names[category] ? names[category][lang] : category;
}

// 获取情感标签文本
function getSentimentText(sentiment, lang = 'en') {
    const texts = {
        'positive': {
            zh: '利好',
            en: 'Positive'
        },
        'negative': {
            zh: '利空',
            en: 'Negative'
        },
        'neutral': {
            zh: '中性',
            en: 'Neutral'
        }
    };
    return texts[sentiment] ? texts[sentiment][lang] : sentiment;
}

// 获取交易员洞察标签
function getInsightLabel(lang = 'en') {
    return lang === 'zh' ? '交易员洞察' : 'Trader Insight';
}

// 格式化日期
function formatDate(dateString) {
    // 若已是标准 YYYY-MM-DD，则直接返回，避免UTC解析造成跨时区日期回退
    if (typeof dateString === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
        return dateString;
    }
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// 添加分页控制
function addPaginationControls() {
    const highlightsContainer = document.getElementById('highlights-container');
    if (!highlightsContainer) return;

    // 创建分页控制容器
    let paginationContainer = document.getElementById('pagination-container');
    if (!paginationContainer) {
        paginationContainer = document.createElement('div');
        paginationContainer.id = 'pagination-container';
        paginationContainer.className = 'pagination-container';
        highlightsContainer.parentNode.insertBefore(paginationContainer, highlightsContainer.nextSibling);
    }

    const totalPages = newsManager.getTotalPages();
    const currentPage = newsManager.currentPage;
    
    // 获取当前语言
    const currentLang = (typeof currentLanguage !== 'undefined') ? currentLanguage : (localStorage.getItem('language') || 'en');

    paginationContainer.innerHTML = `
        <div class="pagination-info">
            <span data-i18n="page">${currentLang === 'en' ? 'Page' : '第'}</span> ${currentPage} <span data-i18n="of">${currentLang === 'en' ? 'of' : '页，共'}</span> ${totalPages} <span data-i18n="pages">${currentLang === 'en' ? 'pages' : '页'}</span>
            <span class="news-count">（共 ${newsManager.filteredNews.length} 条新闻）</span>
        </div>
        <div class="pagination-controls">
            <button id="prev-page" ${currentPage === 1 ? 'disabled' : ''} data-i18n="previous">${currentLang === 'en' ? 'Previous' : '上一页'}</button>
            <span class="page-numbers">
                ${generatePageNumbers(currentPage, totalPages)}
            </span>
            <button id="next-page" ${currentPage === totalPages ? 'disabled' : ''} data-i18n="next">${currentLang === 'en' ? 'Next' : '下一页'}</button>
        </div>
    `;

    // 添加事件监听器
    const prevBtn = document.getElementById('prev-page');
    const nextBtn = document.getElementById('next-page');

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (newsManager.prevPage()) {
                loadHighlightNews();
            }
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (newsManager.nextPage()) {
                loadHighlightNews();
            }
        });
    }

    // 页码点击事件
    const pageNumbers = paginationContainer.querySelectorAll('.page-number');
    pageNumbers.forEach(pageBtn => {
        pageBtn.addEventListener('click', () => {
            const page = parseInt(pageBtn.textContent);
            if (newsManager.goToPage(page)) {
                loadHighlightNews();
            }
        });
    });
}

// 生成页码
function generatePageNumbers(currentPage, totalPages) {
    let pages = '';
    const maxVisible = 5;
    let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let end = Math.min(totalPages, start + maxVisible - 1);

    if (end - start + 1 < maxVisible) {
        start = Math.max(1, end - maxVisible + 1);
    }

    for (let i = start; i <= end; i++) {
        pages += `<button class="page-number ${i === currentPage ? 'active' : ''}">${i}</button>`;
    }

    return pages;
}

// 显示新闻统计
function displayNewsStats() {
    const statsContainer = document.getElementById('news-stats');
    if (!statsContainer) return;
    
    // 获取当前语言
    const currentLang = (typeof currentLanguage !== 'undefined') ? currentLanguage : (localStorage.getItem('language') || 'en');
    
    const stats = newsManager.getCategoryStats();
    const totalNews = newsManager.filteredNews.length;
    
    const statsHTML = `
        <div class="stats-header">
            <h3 data-i18n="news_statistics">${currentLang === 'en' ? 'News Statistics' : '新闻统计'}</h3>
            <span class="total-count" data-i18n="total_news">${currentLang === 'en' ? 'Total' : '总计'}: ${totalNews}</span>
        </div>
        <div class="stats-grid">
            ${Object.entries(stats).filter(([key]) => key !== 'total').map(([category, count]) => `
                <div class="stat-item">
                    <span class="category-name" data-i18n="category_${category}">${getCategoryName(category, currentLang)}</span>
                    <span class="category-count">${count}</span>
                </div>
            `).join('')}
        </div>
    `;
    
    statsContainer.innerHTML = statsHTML;
}

// 获取分类名称
function getCategoryName(category, lang) {
    const categoryNames = {
        'zh': {
            'monetary': '货币政策',
            'macro': '宏观经济',
            'commodities': '大宗商品',
            'crypto': '加密货币'
        },
        'en': {
            'monetary': 'Monetary Policy',
            'macro': 'Macro Economics',
            'commodities': 'Commodities',
            'crypto': 'Cryptocurrency'
        }
    };
    
    return categoryNames[lang] && categoryNames[lang][category] ? categoryNames[lang][category] : category;
}

// Updated at 2025年10月 6日 星期一 20时41分16秒 CDT