// 国际化配置
const i18nConfig = {
    zh: {
        // 通用
        'page': '第',
        'of': '页，共',
        'pages': '页',
        'previous': '上一页',
        'next': '下一页',
        'loading': '加载中...',
        'error': '加载失败',
        'retry': '重试',
        
        // 网站标题和副标题
        'site_title': 'TraderMarket News Hub',
        'site_subtitle': '为准交易员打造的新闻学习平台',
        
        // 导航
        'nav_home': '首页',
        'nav_categories': '新闻分类',
        'nav_weekly': '每周Top10',
        'nav_glossary': '交易术语',
        'nav_about': '关于我们',
        
        // 语言选择
        'language': '语言',
        'lang_zh': '中文',
        'lang_en': '英文',
        
        // 首页内容
        'hero_title': '像专业交易员一样阅读市场信息',
        'hero_subtitle': '自动聚合、分类整理、智能分析，让您高效掌握市场动态',
        'search_placeholder': '搜索市场新闻、交易术语...',
        
        // 新闻相关
        'highlight_news': '重点新闻',
        'highlights_title': '今日市场焦点',
        'realtime_updates': '实时更新',
        'total_news': '总新闻',
        'monetary_news': '货币政策',
        'macro_news': '宏观经济',
        'commodities_news': '大宗商品',
        'crypto_news': '加密货币',
        'news_source': '来源',
        'published_date': '发布时间',
        'trader_insight': '交易员洞察',
        'read_more': '阅读更多',
        // AI模块
        'ai_insights_title': 'AI交易员洞察',
        'ai_actionable': '可操作信号',
        'ai_risk': '风险因素',
        'ai_related': '相关标的',
        'ai_knowledge_title': '知识点解析',
        'ai_no_data': '暂无可供展示的AI洞察',
        
        // 分类页面
        'categories_title': '新闻分类',
        'macro_title': '宏观经济',
        'macro_desc': '全球经济趋势与政策动向',
        'monetary_title': '货币政策',
        'monetary_desc': '央行决策与利率变动',
        'stocks_title': '股市动态',
        'stocks_desc': '全球股市表现与公司新闻',
        'commodities_title': '商品市场',
        'commodities_desc': '能源、金属与农产品行情',
        'crypto_title': '加密货币',
        'crypto_desc': '数字资产与区块链发展',
        
        // 学习资源
        'learning_resources_title': '交易员学习资源',
        'weekly_review_title': '每周市场回顾',
        'weekly_review_desc': 'Top 10重要新闻，附专业解读',
        'glossary_title': '交易术语词典',
        'glossary_desc': 'FOMC、QT、Yield Curve等专业术语解释',
        'workflow_title': '交易员日常流程',
        'workflow_desc': '专业交易员如何高效阅读市场信息',
        'view_details': '查看详情',
        
        // 工作流程页面
        'workflow_page_title': '交易员日常工作流程',
        'workflow_page_subtitle': '专业交易员如何高效阅读和分析市场信息',
        'workflow_intro_title': '为什么需要标准化的工作流程？',
        'workflow_intro_desc': '在快节奏的金融市场中，专业交易员需要在有限的时间内处理大量信息。一个标准化的日常工作流程能够帮助交易员：',
        'workflow_benefit_1': '提高信息处理效率',
        'workflow_benefit_2': '减少重要信息遗漏',
        'workflow_benefit_3': '建立系统性的分析框架',
        'workflow_benefit_4': '培养良好的交易习惯',
        'workflow_steps_title': '专业交易员的日常流程',
        
        // 工作流程步骤
        'workflow_step1_title': '市场开盘前准备 (7:00-9:00)',
        'workflow_step1_item1': '查看隔夜全球市场表现',
        'workflow_step1_item2': '阅读重要经济数据和央行公告',
        'workflow_step1_item3': '分析期货市场和外汇走势',
        'workflow_step1_item4': '制定当日交易计划和风险控制策略',
        
        'workflow_step2_title': '开盘后市场监控 (9:00-12:00)',
        'workflow_step2_item1': '监控开盘价格行为和成交量',
        'workflow_step2_item2': '跟踪重点关注股票的表现',
        'workflow_step2_item3': '关注突发新闻和市场异动',
        'workflow_step2_item4': '执行预定交易策略',
        
        'workflow_step3_title': '午间分析时段 (12:00-13:00)',
        'workflow_step3_item1': '回顾上午交易表现',
        'workflow_step3_item2': '分析市场趋势和板块轮动',
        'workflow_step3_item3': '调整下午交易策略',
        'workflow_step3_item4': '查看国际市场动态',
        
        'workflow_step4_title': '下午交易时段 (13:00-15:00)',
        'workflow_step4_item1': '继续执行交易策略',
        'workflow_step4_item2': '管理现有持仓风险',
        'workflow_step4_item3': '关注尾盘资金流向',
        'workflow_step4_item4': '准备收盘前的仓位调整',
        
        'workflow_step5_title': '收盘后复盘 (15:00-17:00)',
        'workflow_step5_item1': '总结当日交易得失',
        'workflow_step5_item2': '分析市场整体表现',
        'workflow_step5_item3': '更新投资组合和风险敞口',
        'workflow_step5_item4': '制定次日交易计划',
        
        // 工具和建议
        'workflow_tools_title': '必备工具和信息源',
        'workflow_tools_data_title': '数据终端',
        'workflow_tools_data_1': 'Bloomberg Terminal',
        'workflow_tools_data_2': 'Wind资讯',
        'workflow_tools_data_3': '同花顺iFinD',
        'workflow_tools_news_title': '新闻资讯',
        'workflow_tools_news_1': '路透社',
        'workflow_tools_news_2': '财新网',
        'workflow_tools_news_3': '华尔街见闻',
        'workflow_tools_analysis_title': '分析工具',
        'workflow_tools_analysis_1': 'TradingView',
        'workflow_tools_analysis_2': 'MetaTrader',
        'workflow_tools_analysis_3': 'Excel/Python',
        
        'workflow_tips_title': '新手建议',
        'workflow_tip_1': '从模拟交易开始，熟悉整个工作流程',
        'workflow_tip_2': '严格按照时间表执行，培养良好习惯',
        'workflow_tip_3': '坚持记录交易日志，不断总结经验',
        'workflow_tip_4': '与其他交易员交流，学习不同的方法',
        
        // 页脚
        'about_title': '关于TraderMarket News Hub',
        'about_desc': '为准交易员打造的新闻学习平台，帮助您像专业人士一样高效阅读市场信息',
        'quick_links': '快速链接',
        'contact_us': '联系我们',
        'email': '邮箱: stella_lala04@163.com',
        'copyright': '© 2025 TraderMarket News Hub. 作者: Siyi Wang. 版本: v1.0',
        
        // 页脚标题
        'footer_about_title': '关于TraderMarket News Hub',
        'footer_about_desc': '为准交易员打造的新闻学习平台，帮助您像专业人士一样高效阅读市场信息',
        'footer_links_title': '快速链接',
        'footer_contact_title': '联系我们',
        'footer_email': '邮箱',
        'footer_copyright': '© 2025 TraderMarket News Hub. 作者: Siyi Wang. 版本: v1.0',
        
        // 其他
        'theme': '主题',
        'settings': '设置'
    },
    en: {
        // 通用
        'page': 'Page',
        'of': 'of',
        'pages': 'pages',
        'previous': 'Previous',
        'next': 'Next',
        'loading': 'Loading...',
        'error': 'Loading failed',
        'retry': 'Retry',
        
        // 网站标题和副标题
        'site_title': 'TraderMarket News Hub',
        'site_subtitle': 'News Learning Platform for Aspiring Traders',
        
        // 导航
        'nav_home': 'Home',
        'nav_categories': 'Categories',
        'nav_weekly': 'Weekly Top10',
        'nav_glossary': 'Glossary',
        'nav_about': 'About',
        
        // 语言选择
        'language': 'Language',
        'lang_zh': '中文',
        'lang_en': 'English',
        
        // 首页内容
        'hero_title': 'Read Market Information Like Professional Traders',
        'hero_subtitle': 'Auto-aggregation, categorization, intelligent analysis for efficient market insights',
        'search_placeholder': 'Search market news, trading terms...',
        
        // 新闻相关
        'highlight_news': 'Highlight News',
        'highlights_title': 'Today\'s Market Focus',
        'realtime_updates': 'Real-time Updates',
        'total_news': 'Total News',
        'monetary_news': 'Monetary Policy',
        'macro_news': 'Macro Economy',
        'commodities_news': 'Commodities',
        'crypto_news': 'Cryptocurrency',
        'news_source': 'Source',
        'published_date': 'Published',
        'trader_insight': 'Trader Insight',
        'read_more': 'Read More',
        // AI module
        'ai_insights_title': 'AI Trader Insights',
        'ai_actionable': 'Actionable Signals',
        'ai_risk': 'Risk Factors',
        'ai_related': 'Related Instruments',
        'ai_knowledge_title': 'Knowledge Point Analysis',
        'ai_no_data': 'No AI insights available',
        
        // 分类页面
        'categories_title': 'News Categories',
        'macro_title': 'Macro Economy',
        'macro_desc': 'Global economic trends and policy developments',
        'monetary_title': 'Monetary Policy',
        'monetary_desc': 'Central bank decisions and interest rate changes',
        'stocks_title': 'Stock Market',
        'stocks_desc': 'Global stock performance and corporate news',
        'commodities_title': 'Commodities',
        'commodities_desc': 'Energy, metals and agricultural products',
        'crypto_title': 'Cryptocurrency',
        'crypto_desc': 'Digital assets and blockchain development',
        
        // 学习资源
        'learning_resources_title': 'Trader Learning Resources',
        'weekly_review_title': 'Weekly Market Review',
        'weekly_review_desc': 'Top 10 important news with professional analysis',
        'glossary_title': 'Trading Glossary',
        'glossary_desc': 'Professional terms like FOMC, QT, Yield Curve explained',
        'workflow_title': 'Trader Daily Workflow',
        'workflow_desc': 'How professional traders efficiently read market information',
        'view_details': 'View Details',
        
        // 工作流程页面
        'workflow_page_title': 'Trader Daily Workflow',
        'workflow_page_subtitle': 'How professional traders efficiently read and analyze market information',
        'workflow_intro_title': 'Why Need a Standardized Workflow?',
        'workflow_intro_desc': 'In fast-paced financial markets, professional traders need to process large amounts of information in limited time. A standardized daily workflow helps traders:',
        'workflow_benefit_1': 'Improve information processing efficiency',
        'workflow_benefit_2': 'Reduce important information omissions',
        'workflow_benefit_3': 'Establish systematic analysis framework',
        'workflow_benefit_4': 'Develop good trading habits',
        'workflow_steps_title': 'Professional Trader\'s Daily Routine',
        
        // 工作流程步骤
        'workflow_step1_title': 'Pre-Market Preparation (7:00-9:00)',
        'workflow_step1_item1': 'Review overnight global market performance',
        'workflow_step1_item2': 'Read important economic data and central bank announcements',
        'workflow_step1_item3': 'Analyze futures markets and forex trends',
        'workflow_step1_item4': 'Develop daily trading plan and risk control strategy',
        
        'workflow_step2_title': 'Post-Opening Market Monitoring (9:00-12:00)',
        'workflow_step2_item1': 'Monitor opening price behavior and volume',
        'workflow_step2_item2': 'Track key stock performances',
        'workflow_step2_item3': 'Watch for breaking news and market anomalies',
        'workflow_step2_item4': 'Execute predetermined trading strategies',
        
        'workflow_step3_title': 'Midday Analysis Session (12:00-13:00)',
        'workflow_step3_item1': 'Review morning trading performance',
        'workflow_step3_item2': 'Analyze market trends and sector rotation',
        'workflow_step3_item3': 'Adjust afternoon trading strategy',
        'workflow_step3_item4': 'Check international market dynamics',
        
        'workflow_step4_title': 'Afternoon Trading Session (13:00-15:00)',
        'workflow_step4_item1': 'Continue executing trading strategies',
        'workflow_step4_item2': 'Manage existing position risks',
        'workflow_step4_item3': 'Monitor end-of-day capital flows',
        'workflow_step4_item4': 'Prepare for pre-close position adjustments',
        
        'workflow_step5_title': 'Post-Close Review (15:00-17:00)',
        'workflow_step5_item1': 'Summarize daily trading gains and losses',
        'workflow_step5_item2': 'Analyze overall market performance',
        'workflow_step5_item3': 'Update portfolio and risk exposure',
        'workflow_step5_item4': 'Develop next day trading plan',
        
        // 工具和建议
        'workflow_tools_title': 'Essential Tools and Information Sources',
        'workflow_tools_data_title': 'Data Terminals',
        'workflow_tools_data_1': 'Bloomberg Terminal',
        'workflow_tools_data_2': 'Wind Information',
        'workflow_tools_data_3': 'Flush iFinD',
        'workflow_tools_news_title': 'News Sources',
        'workflow_tools_news_1': 'Reuters',
        'workflow_tools_news_2': 'Caixin',
        'workflow_tools_news_3': 'Wallstreetcn',
        'workflow_tools_analysis_title': 'Analysis Tools',
        'workflow_tools_analysis_1': 'TradingView',
        'workflow_tools_analysis_2': 'MetaTrader',
        'workflow_tools_analysis_3': 'Excel/Python',
        
        'workflow_tips_title': 'Beginner Tips',
        'workflow_tip_1': 'Start with paper trading to familiarize with the entire workflow',
        'workflow_tip_2': 'Strictly follow the schedule to develop good habits',
        'workflow_tip_3': 'Keep a trading journal and continuously summarize experience',
        'workflow_tip_4': 'Communicate with other traders to learn different approaches',
        
        // 页脚
        'about_title': 'About TraderMarket News Hub',
        'about_desc': 'News learning platform for aspiring traders, helping you read market information like professionals',
        'quick_links': 'Quick Links',
        'contact_us': 'Contact Us',
        'email': 'Email: stella_lala04@163.com',
        'copyright': '© 2025 TraderMarket News Hub. Author: Siyi Wang. Version: v1.0',
        
        // 页脚标题
        'footer_about_title': 'About TraderMarket News Hub',
        'footer_about_desc': 'News learning platform for aspiring traders, helping you read market information like professionals',
        'footer_links_title': 'Quick Links',
        'footer_contact_title': 'Contact Us',
        'footer_email': 'Email',
        'footer_copyright': '© 2025 TraderMarket News Hub. Author: Siyi Wang. Version: v1.0',
        
        // 其他
        'theme': 'Theme',
        'settings': 'Settings'
    }
};

// 当前语言：优先localStorage，其次HTML的lang属性，最后默认英文
let currentLanguage = localStorage.getItem('language') || (
    (document.documentElement && (document.documentElement.lang === 'zh' || document.documentElement.lang === 'en'))
        ? document.documentElement.lang
        : 'en'
);

// 初始化国际化
function initI18n() {
    // 应用翻译
    applyTranslations();
    
    // 监听语言切换
    const languageButtons = document.querySelectorAll('[data-lang]');
    languageButtons.forEach(button => {
        button.addEventListener('click', () => {
            const lang = button.getAttribute('data-lang');
            switchLanguage(lang);
        });
    });
    
    console.log(`国际化初始化完成，当前语言: ${currentLanguage}`);
}

// 切换语言
function switchLanguage(lang) {
    if (lang !== currentLanguage && i18nConfig[lang]) {
        currentLanguage = lang;
        localStorage.setItem('language', lang);
        applyTranslations();
        
        // 重新加载新闻数据以应用新语言
        if (typeof loadHighlightNews === 'function') {
            loadHighlightNews();
        }
        
        console.log(`语言已切换到: ${lang}`);
    }
}

// 应用翻译
function applyTranslations() {
    const elements = document.querySelectorAll('[data-i18n]');
    const translations = i18nConfig[currentLanguage];
    
    elements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[key]) {
            element.textContent = translations[key];
        }
    });
    
    // 更新页面标题
    updatePageTitle();
    
    // 更新语言选择器状态
    updateLanguageSelector();
}

// 更新页面标题
function updatePageTitle() {
    const titleElement = document.querySelector('title');
    if (titleElement) {
        const currentTitle = titleElement.textContent;
        if (currentLanguage === 'en' && currentTitle.includes('中文')) {
            titleElement.textContent = 'TraderMarket News Hub - Professional Trading Information Platform';
        } else if (currentLanguage === 'zh' && !currentTitle.includes('中文')) {
            titleElement.textContent = 'TraderMarket 新闻中心 - 专业交易信息平台';
        }
    }
}

// 更新语言选择器状态
function updateLanguageSelector() {
    const languageButtons = document.querySelectorAll('[data-lang]');
    languageButtons.forEach(button => {
        const lang = button.getAttribute('data-lang');
        if (lang === currentLanguage) {
            button.classList.add('active');
        } else {
            button.classList.remove('active');
        }
    });
}

// 获取翻译文本
function t(key, lang = currentLanguage) {
    const translations = i18nConfig[lang];
    return translations && translations[key] ? translations[key] : key;
}

// 获取当前语言
function getCurrentLanguage() {
    return currentLanguage;
}

// 检查是否支持某种语言
function isLanguageSupported(lang) {
    return !!i18nConfig[lang];
}

// 导出函数供其他脚本使用
window.i18n = {
    init: initI18n,
    switch: switchLanguage,
    t: t,
    getCurrentLanguage: getCurrentLanguage,
    isLanguageSupported: isLanguageSupported
};