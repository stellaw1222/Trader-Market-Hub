// DOM加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 获取URL参数
    const urlParams = new URLSearchParams(window.location.search);
    const newsId = urlParams.get('id');

    // 初始化语言切换
    initLanguageSwitcher();

    if (newsId) {
        // 在加载详情前确保新闻数据已就绪
        ensureNewsDataThenLoad(newsId);
    } else {
        // 如果没有新闻ID，显示错误信息
        showErrorMessage();
    }
});

// 确保新闻数据已初始化后再加载详情
function ensureNewsDataThenLoad(newsId) {
    const urlParams = new URLSearchParams(window.location.search);
    const urlLang = urlParams.get('lang');
    const lang = urlLang || localStorage.getItem('language') || 'zh';

    // 如果数据未定义，尝试加载并等待
    if (typeof mockNewsData === 'undefined') {
        console.warn('mockNewsData 未定义，尝试动态加载 app.js 并初始化');
        const script = document.createElement('script');
        script.src = 'js/app.js';
        script.onload = function() {
            // 如果存在初始化方法则调用
            if (typeof initializeNewsData === 'function' && (!mockNewsData || mockNewsData.length === 0)) {
                initializeNewsData();
            }
            // 稍候再读取，确保初始化完成
            setTimeout(() => loadNewsDetailAfterDataLoaded(newsId, lang, document.getElementById('news-detail-container')), 50);
        };
        document.head.appendChild(script);
        return;
    }

    // 如果已定义但为空，触发初始化或等待数据填充
    if (Array.isArray(mockNewsData) && mockNewsData.length === 0) {
        if (typeof initializeNewsData === 'function') {
            initializeNewsData();
            // 等待初始化完成后再加载
            setTimeout(() => loadNewsDetailAfterDataLoaded(newsId, lang, document.getElementById('news-detail-container')), 50);
        } else {
            // 如果没有初始化函数，短暂轮询等待
            let retries = 10;
            const timer = setInterval(() => {
                if (mockNewsData && mockNewsData.length > 0) {
                    clearInterval(timer);
                    loadNewsDetailAfterDataLoaded(newsId, lang, document.getElementById('news-detail-container'));
                } else if (--retries <= 0) {
                    clearInterval(timer);
                    showErrorMessage();
                }
            }, 100);
        }
        return;
    }

    // 数据就绪，直接加载
    loadNewsDetail(newsId);
    loadRelatedNews(newsId);
}

// 初始化语言切换
function initLanguageSwitcher() {
    // 获取URL参数中的语言设置
    const urlParams = new URLSearchParams(window.location.search);
    const urlLang = urlParams.get('lang');
    
    // 获取当前语言 - 优先使用URL参数中的语言
    const docLang = (document.documentElement && (document.documentElement.lang === 'zh' || document.documentElement.lang === 'en'))
        ? document.documentElement.lang
        : null;
    const currentLang = urlLang || localStorage.getItem('language') || docLang || 'en';
    
    // 同步更新localStorage
    localStorage.setItem('language', currentLang);
    
    // 更新语言按钮状态
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.getElementById(`lang-${currentLang}`).classList.add('active');
    
    // 更新界面文本
    updateUIText(currentLang);
    
    // 应用翻译（如果language.js已加载）
    if (typeof applyTranslations === 'function') {
        // 设置全局语言变量
        window.currentLang = currentLang;
        applyTranslations();
    }
    
    // 添加语言切换事件
    document.getElementById('lang-zh').addEventListener('click', function() {
        switchLanguage('zh');
    });
    
    document.getElementById('lang-en').addEventListener('click', function() {
        switchLanguage('en');
    });
}

// 切换语言
function switchLanguage(lang) {
    // 保存语言设置
    localStorage.setItem('language', lang);
    
    // 更新URL中的语言参数
    const url = new URL(window.location.href);
    url.searchParams.set('lang', lang);
    window.history.replaceState({}, '', url);
    
    // 更新语言按钮状态
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.getElementById(`lang-${lang}`).classList.add('active');
    
    // 更新界面文本
    updateUIText(lang);
    
    // 应用翻译（如果language.js已加载）
    if (typeof applyTranslations === 'function') {
        // 设置全局语言变量
        window.currentLang = lang;
        applyTranslations();
    }
    
    // 重新加载新闻详情
    const urlParams = new URLSearchParams(window.location.search);
    const newsId = urlParams.get('id');
    if (newsId) {
        loadNewsDetail(newsId);
        loadRelatedNews(newsId);
    }
}

// 更新界面文本
function updateUIText(lang) {
    // 导航菜单
    const navTexts = {
        'zh': {
            'home': '首页',
            'categories': '新闻分类',
            'weekly': '每周Top10',
            'glossary': '交易术语',
            'about': '关于我们',
            'slogan': '为准交易员打造的新闻学习平台',
            'related': '相关新闻'
        },
        'en': {
            'home': 'Home',
            'categories': 'Categories',
            'weekly': 'Weekly Top10',
            'glossary': 'Glossary',
            'about': 'About Us',
            'slogan': 'News Learning Platform for Aspiring Traders',
            'related': 'Related News'
        }
    };
    
    // 更新导航菜单
    document.querySelectorAll('#main-nav a').forEach(link => {
        const key = link.getAttribute('data-key');
        if (key && navTexts[lang][key]) {
            link.textContent = navTexts[lang][key];
        }
    });
    
    // 更新网站标语
    const slogan = document.getElementById('site-slogan');
    if (slogan) {
        slogan.textContent = navTexts[lang]['slogan'];
    }
    
    // 更新相关新闻标题
    const relatedTitle = document.getElementById('related-news-title');
    if (relatedTitle) {
        relatedTitle.textContent = navTexts[lang]['related'];
    }
}

// 基于新闻数据生成面向交易者的AI洞察（启发式规则）
function generateAIInsights(news, lang) {
    const tFunc = (key, zhFallback, enFallback) => (
        window.i18n && window.i18n.t ? window.i18n.t(key, lang) : (lang === 'zh' ? zhFallback : enFallback)
    );

    const actionable = [];
    const risk = [];
    const related = [];
    const knowledgePoints = [];

    const cat = news.category;
    const sentiment = news.sentiment; // positive | negative | neutral
    const tags = (news.tags && news.tags[lang]) ? news.tags[lang] : [];

    // 通用基于情绪的方向提示
    if (sentiment === 'positive') {
        actionable.push(lang === 'zh' ? '偏多思路：关注回调做多的入场点位' : 'Bullish bias: look for pullback entries to go long');
    } else if (sentiment === 'negative') {
        actionable.push(lang === 'zh' ? '偏空思路：关注反弹做空的风险收益比' : 'Bearish bias: consider short entries on relief rallies');
    } else {
        actionable.push(lang === 'zh' ? '中性思路：等待明确催化或技术形态确认' : 'Neutral bias: wait for catalysts or technical confirmation');
    }

    // 分类驱动的策略与风险
    switch (cat) {
        case 'monetary':
            actionable.push(lang === 'zh' ? '关注利率路径与点阵图，布局短端收益率' : 'Watch rate path and dot plot; position on short-end yields');
            risk.push(lang === 'zh' ? '通胀超预期可能触发更鹰派立场' : 'Upside inflation surprise may trigger a more hawkish stance');
            related.push(lang === 'zh' ? '国债期货、短端利率互换、美元指数' : 'Treasury futures, short-end IRS, DXY');
            break;
        case 'macro':
            actionable.push(lang === 'zh' ? '结合经济数据节奏，观察趋势延续或反转信号' : 'Align trades with data cadence to confirm trend continuation or reversal');
            risk.push(lang === 'zh' ? '数据噪音与季节性调整可能导致误判' : 'Data noise and seasonal adjustments may cause misreads');
            related.push(lang === 'zh' ? '股指期货、工业金属、原油' : 'Index futures, base metals, crude oil');
            break;
        case 'stocks':
            actionable.push(lang === 'zh' ? '筛选基本面与资金面共振标的，分批建仓' : 'Screen names with fundamental and flow resonance; scale in');
            risk.push(lang === 'zh' ? '单一公司事件风险与板块轮动加剧波动' : 'Idiosyncratic risks and sector rotation increase volatility');
            related.push(lang === 'zh' ? '龙头股、ETF、期权（看涨/看跌）' : 'Leaders, ETFs, options (calls/puts)');
            break;
        case 'commodities':
            actionable.push(lang === 'zh' ? '结合供需与库存数据，跟踪价差与套期保值机会' : 'Track spreads and hedging opportunities via supply-demand and inventory');
            risk.push(lang === 'zh' ? '地缘风险与运输成本引发价格跳跃' : 'Geopolitics and freight costs can cause price jumps');
            related.push(lang === 'zh' ? '能源期货、金属期货、跨期价差' : 'Energy futures, metal futures, calendar spreads');
            break;
        case 'crypto':
            actionable.push(lang === 'zh' ? '关注链上资金与交易所资金流，控制仓位杠杆' : 'Monitor on-chain and exchange flows; manage leverage prudently');
            risk.push(lang === 'zh' ? '监管动态与流动性枯竭带来剧烈波动' : 'Regulatory headlines and liquidity shocks drive extreme volatility');
            related.push(lang === 'zh' ? '主流币、期货永续合约、波动率策略' : 'Majors, perpetual futures, volatility strategies');
            break;
        default:
            risk.push(lang === 'zh' ? '信息不充分，谨慎评估入场时机与仓位' : 'Limited info; be cautious with timing and sizing');
            related.push(lang === 'zh' ? '跨资产相关性对冲与分散配置' : 'Cross-asset correlation hedges and diversification');
    }

    // 根据标签增加细化建议与知识点（示例规则）
    if (tags.some(tg => /CPI|通胀/i.test(tg))) {
        actionable.push(lang === 'zh' ? '在CPI公布窗口期，考虑事件驱动的波动率交易' : 'Around CPI release, consider event-driven volatility trades');
        knowledgePoints.push(
            lang === 'zh'
                ? '知识点：CPI（居民消费价格指数）衡量通胀。作用：为央行利率决策与市场预期提供关键输入。为什么：通胀上行提升加息概率，影响债券收益率与美元走强。'
                : 'Knowledge: CPI measures consumer inflation. Function: key input for central bank rate decisions and market expectations. Why: higher inflation raises hike odds, impacting yields and strengthening USD.'
        );
    }
    if (tags.some(tg => /FOMC|利率|点阵图/i.test(tg))) {
        actionable.push(lang === 'zh' ? '观察点阵图与声明措辞变化，短线跟随预期修正' : 'Track dot plot and statement wording for short-term repricing');
        knowledgePoints.push(
            lang === 'zh'
                ? '知识点：FOMC点阵图反映委员对未来利率的预期分布。作用：锚定市场对终端利率与路径的定价。为什么：点阵上移意味着更鹰派，引发短端利率与美元上行、风险资产承压。'
                : 'Knowledge: FOMC dot plot shows members’ rate path projections. Function: anchors market pricing for terminal rate and trajectory. Why: upward shift implies hawkish stance, lifting short-end rates and USD, pressuring risk assets.'
        );
    }

    const section = (titleKey, zhTitle, enTitle, items) => {
        if (!items.length) return '';
        const title = tFunc(titleKey, zhTitle, enTitle);
        return `\n            <div class="ai-section">\n                <h4>${title}</h4>\n                <ul>${items.map(it => `<li>${it}</li>`).join('')}</ul>\n            </div>\n        `;
    };

    const content =
        section('ai_actionable', '可操作信号', 'Actionable Signals', actionable) +
        section('ai_risk', '风险因素', 'Risk Factors', risk) +
        section('ai_related', '相关标的', 'Related Instruments', related) +
        section('ai_knowledge_title', '知识点解析', 'Knowledge Point Analysis', knowledgePoints);

    if (!content.trim()) {
        const noData = tFunc('ai_no_data', '暂无可供展示的AI洞察', 'No AI insights available');
        return `<p class="ai-empty">${noData}</p>`;
    }
    return `<div class="ai-content">${content}</div>`;
}

// 加载新闻详情
function loadNewsDetail(newsId) {
    const newsDetailContainer = document.getElementById('news-detail-container');
    
    // 获取当前语言，优先使用URL参数中的语言
    const urlParams = new URLSearchParams(window.location.search);
    const urlLang = urlParams.get('lang');
    const docLang = (document.documentElement && (document.documentElement.lang === 'zh' || document.documentElement.lang === 'en'))
        ? document.documentElement.lang
        : null;
    const lang = urlLang || localStorage.getItem('language') || docLang || 'en';
    
    // 确保mockNewsData已定义
    if (typeof mockNewsData === 'undefined') {
        console.error('mockNewsData未定义，尝试加载app.js');
        // 动态加载app.js
        const script = document.createElement('script');
        script.src = 'js/app.js';
        script.onload = function() {
            // 脚本加载完成后重新尝试加载新闻
            loadNewsDetailAfterDataLoaded(newsId, lang, newsDetailContainer);
        };
        document.head.appendChild(script);
        return;
    }
    
    // 查找对应ID的新闻
    const news = mockNewsData.find(item => item.id == newsId);
    
    if (news) {
        // 设置页面标题
        document.title = `${news.title[lang]} - TraderMarket News Hub`;
        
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
        
        // 构建新闻详情HTML
        const categoryColor = (typeof getCategoryColor === 'function') ? getCategoryColor(news.category) : '#6B7280';
        const categoryLabel = (typeof getCategoryName === 'function') ? getCategoryName(news.category, lang) : news.category;
        const detailHTML = `
            <div class="news-detail-header">
                <div class="news-meta">
                    <span class="news-date">${news.publishDate}</span>
                    <span class="news-source">
                        <img src="images/${news.sourceIcon || 'default-source.svg'}" alt="${news.source}" onerror="this.onerror=null;this.src='images/default-source.svg'">
                        ${news.source}
                    </span>
                    <span class="category-badge" style="background-color: ${categoryColor};">${categoryLabel}</span>
                </div>
                <h1>${news.title[lang]}</h1>
                <div class="news-tags">
                    <span class="tag ${sentimentClass}">${news.traderInsight[lang]}</span>
                    ${tagsHTML}
                </div>
            </div>
            <div class="ai-insights">
                <h3>${lang === 'zh' ? 'AI交易员洞察' : 'AI Trader Insights'}</h3>
                ${generateAIInsights(news, lang)}
            </div>
            ${news.imageUrl && !news.imageUrl.includes('news-placeholder') ? `
            <div class="news-detail-image">
                <img src="${news.imageUrl}" alt="${news.title[lang]}" onerror="this.onerror=null;this.parentElement.remove()">
            </div>` : ''}
            <div class="news-detail-body">
                <div class="news-summary">
                    <h3>${lang === 'zh' ? '摘要' : 'Summary'}</h3>
                    <p>${news.summary[lang]}</p>
                </div>
                <div class="news-analysis">
                    <h3>${lang === 'zh' ? '交易员视角' : 'Trader Perspective'}</h3>
                    <p>${news.traderInsight[lang]}</p>
                    <div class="news-translation">
                        <h4>${lang === 'zh' ? '解释' : 'Explanation'}</h4>
                        <p>${news.translation[lang]}</p>
                    </div>
                </div>
                <div class="news-content">
                    <h3>${lang === 'zh' ? '详细内容' : 'Detailed Content'}</h3>
                    <p>${lang === 'zh' ? '这是新闻的详细内容。在实际项目中，这部分将从API获取完整的新闻正文。' : 'This is the detailed content of the news. In the actual project, this part will fetch the complete news text from the API.'}</p>
                    
                    <p>${lang === 'zh' ? '实际项目中，这里将显示完整的新闻正文，包括段落、引用、图表等内容。' : 'In the actual project, this will display the complete news content, including paragraphs, quotes, charts, etc.'}</p>
                    <p>
                        <a href="${news.originalUrl}" target="_blank" rel="noopener noreferrer" class="btn">
                            ${lang === 'zh' ? '查看原文' : 'View Original Article'}
                        </a>
                    </p>
                </div>
            </div>
        `;
        
        // 更新新闻详情容器
        newsDetailContainer.innerHTML = detailHTML;
    } else {
        // 如果没有找到对应的新闻，显示错误信息
        showErrorMessage();
    }
}

// 加载相关新闻
function loadRelatedNews(currentNewsId) {
    const relatedNewsContainer = document.getElementById('related-news-container');
    
    // 获取当前语言
    const urlParams = new URLSearchParams(window.location.search);
    const docLang = (document.documentElement && (document.documentElement.lang === 'zh' || document.documentElement.lang === 'en'))
        ? document.documentElement.lang
        : null;
    const currentLang = urlParams.get('lang') || localStorage.getItem('language') || docLang || 'en';
    
    // 查找当前新闻
    const currentNews = mockNewsData.find(item => item.id == currentNewsId);
    
    if (currentNews) {
        // 根据分类筛选相关新闻
        const relatedNews = mockNewsData.filter(news => 
            news.id != currentNewsId && news.category === currentNews.category
        ).slice(0, 3); // 最多显示3条相关新闻
        
        // 如果没有相关新闻，隐藏相关新闻区域
        if (relatedNews.length === 0) {
            const relatedSection = document.querySelector('.related-news');
            if (relatedSection) {
                relatedSection.style.display = 'none';
            }
            return;
        }
        
        // 清空容器
        relatedNewsContainer.innerHTML = '';
        
        // 显示相关新闻，传递正确的语言参数
        relatedNews.forEach(news => {
            const newsCard = createNewsCard(news, currentLang);
            relatedNewsContainer.appendChild(newsCard);
        });
    }
}

// 显示错误信息
function showErrorMessage() {
    const newsDetailContainer = document.getElementById('news-detail-container');
    
    // 获取当前语言
    const urlParams = new URLSearchParams(window.location.search);
    const docLang = (document.documentElement && (document.documentElement.lang === 'zh' || document.documentElement.lang === 'en'))
        ? document.documentElement.lang
        : null;
    const currentLang = urlParams.get('lang') || localStorage.getItem('language') || docLang || 'en';
    
    const errorMessages = {
        zh: {
            title: '新闻未找到',
            message: '抱歉，您请求的新闻不存在或已被删除。',
            button: '返回首页'
        },
        en: {
            title: 'News Not Found',
            message: 'Sorry, the news you requested does not exist or has been deleted.',
            button: 'Back to Home'
        }
    };
    
    const messages = errorMessages[currentLang];
    
    const errorHTML = `
        <div class="error-message">
            <i class="fas fa-exclamation-circle"></i>
            <h2>${messages.title}</h2>
            <p>${messages.message}</p>
            <a href="index.html?lang=${currentLang}" class="btn">${messages.button}</a>
        </div>
    `;
    
    newsDetailContainer.innerHTML = errorHTML;
    
    // 隐藏相关新闻区域
    const relatedSection = document.querySelector('.related-news');
    if (relatedSection) {
        relatedSection.style.display = 'none';
    }
}

// 数据加载后处理新闻详情
function loadNewsDetailAfterDataLoaded(newsId, lang, newsDetailContainer) {
    // 查找对应ID的新闻
    const news = mockNewsData.find(item => item.id == newsId);
    
    if (news) {
        // 设置页面标题
        document.title = `${news.title[lang]} - TraderMarket News Hub`;
        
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
        
        // 构建新闻详情HTML
        const detailHTML = `
            <div class="news-detail-header">
                <div class="news-meta">
                    <span class="news-date">${news.publishDate}</span>
                    <span class="news-source">${news.source}</span>
                </div>
                <h1>${news.title[lang]}</h1>
                <div class="news-tags">
                    <span class="tag ${sentimentClass}">${news.traderInsight[lang]}</span>
                    ${tagsHTML}
                </div>
            </div>
            <div class="ai-insights">
                <h3>${lang === 'zh' ? 'AI交易员洞察' : 'AI Trader Insights'}</h3>
                ${generateAIInsights(news, lang)}
            </div>
            <div class="news-detail-body">
                <div class="news-summary">
                    <h3>${lang === 'zh' ? '摘要' : 'Summary'}</h3>
                    <p>${news.summary[lang]}</p>
                </div>
                <div class="news-analysis">
                    <h3>${lang === 'zh' ? '交易员视角' : 'Trader Perspective'}</h3>
                    <p>${news.traderInsight[lang]}</p>
                    <div class="news-translation">
                        <h4>${lang === 'zh' ? '解释' : 'Explanation'}</h4>
                        <p>${news.translation[lang]}</p>
                    </div>
                </div>
                <div class="news-content">
                    <h3>${lang === 'zh' ? '详细内容' : 'Detailed Content'}</h3>
                    <p>${lang === 'zh' ? '这是新闻的详细内容。在实际项目中，这部分将从API获取完整的新闻正文。' : 'This is the detailed content of the news. In the actual project, this part will fetch the complete news text from the API.'}</p>
                    
                    <p>${lang === 'zh' ? '实际项目中，这里将显示完整的新闻正文，包括段落、引用、图表等内容。' : 'In the actual project, this will display the complete news content, including paragraphs, quotes, charts, etc.'}</p>
                    <p>
                        <a href="${news.originalUrl}" target="_blank" rel="noopener noreferrer" class="btn">
                            ${lang === 'zh' ? '查看原文' : 'View Original Article'}
                        </a>
                    </p>
                </div>
            </div>
        `;
        
        // 更新新闻详情容器
        newsDetailContainer.innerHTML = detailHTML;
        
        // 加载相关新闻
        loadRelatedNews(newsId);
    } else {
        // 如果没有找到对应的新闻，显示错误信息
        showErrorMessage();
    }
}