// 语言资源
const translations = {
    'zh': {
        // 导航
        'nav_home': '首页',
        'nav_categories': '新闻分类',
        'nav_weekly': '每周Top10',
        'nav_glossary': '交易术语',
        'nav_about': '关于我们',
        
        // 首页
        'site_title': 'TraderMarket News Hub',
        'site_subtitle': '为准交易员打造的新闻学习平台',
        'hero_title': '像专业交易员一样阅读市场信息',
        'hero_subtitle': '自动聚合、分类整理、智能分析，让您高效掌握市场动态',
        'search_placeholder': '搜索市场新闻、交易术语...',
        'highlights_title': '今日市场焦点',
        'categories_title': '新闻分类',
        'learning_resources_title': '交易员学习资源',
        
        // 分类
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
        'weekly_review_title': '每周市场回顾',
        'weekly_review_desc': 'Top 10重要新闻，附专业解读',
        'glossary_title': '交易术语词典',
        'glossary_desc': 'FOMC、QT、Yield Curve等专业术语解释',
        'workflow_title': '交易员日常流程',
        'workflow_desc': '专业交易员如何高效阅读市场信息',
        'view_details': '查看详情',
        
        // 页脚
        'about_title': '关于TraderMarket News Hub',
        'about_desc': '为准交易员打造的新闻学习平台，帮助您像专业人士一样高效阅读市场信息',
        'quick_links': '快速链接',
        'contact_us': '联系我们',
        'email': '邮箱: stella_lala04@163.com',
        'copyright': '© 2025 TraderMarket News Hub. 作者: Siyi Wang. 版本: v1.0',
        'footer_about_title': '关于TraderMarket News Hub',
        'footer_about_desc': '为准交易员打造的新闻学习平台，帮助您像专业人士一样高效阅读市场信息',
        'footer_links_title': '快速链接',
        
        // 分类页面
        'all_categories': '所有新闻分类',
        'filter_all': '全部',
        
        // Weekly页面
        'weekly_top_title': '本周市场重要新闻Top10',
        'importance': '重要性:',
        'trader_analysis': '交易员分析:',
        'archive_title': '历史周报',
        'weekly_date': '2025年10月1日 - 2025年10月7日',
        'news_1_title': '美联储年内首次降息，幅度超出预期',
        'news_1_summary': '美联储宣布降息50个基点，超出市场普遍预期的25个基点，为后疫情时代首次降息。',
        'news_1_analysis': '这一决定表明美联储对经济放缓的担忧超过了通胀压力，可能开启新一轮降息周期。对股市和债券市场形成利好，美元指数应声下跌。交易员应关注后续美联储官员讲话，寻找更多政策线索。',
        'news_2_title': '欧佩克+宣布增产计划，油价大幅下跌',
        'news_2_summary': '欧佩克+成员国一致同意在未来三个月内逐步增加原油产量，WTI原油价格应声下跌8%。',
        'news_2_analysis': '这一决定可能缓解全球通胀压力，对消费者和进口国有利。能源股短期承压，但航空和运输类股票受益。交易员应关注沙特和俄罗斯的实际增产执行情况，以及美国页岩油产量的变化。',
        'news_3_title': '中国公布新一轮经济刺激计划，股市大涨',
        'news_3_summary': '中国政府宣布新一轮财政刺激计划，包括基础设施投资和消费补贴，上证指数应声上涨3.2%。',
        'news_3_analysis': '中国作为全球第二大经济体，其刺激政策对全球市场具有重要影响。这一计划可能提振大宗商品需求，特别是铜、铁矿石等工业金属。亚洲股市和新兴市场可能受益，而美元可能面临一定压力。',
        
        // 术语词典
        'glossary_header_title': '交易术语词典',
        'glossary_header_subtitle': '掌握专业交易术语，提升市场分析能力',
        'search_glossary': '搜索交易术语...',
        'full_name': '全称：',
        'chinese_name': '中文名：',
        'importance_title': '重要性：',
        'trading_impact': '交易影响：',
        
        // Workflow页面
        'workflow_page_title': '交易员日常工作流程',
        'workflow_page_subtitle': '专业交易员如何高效阅读和分析市场信息',
        'workflow_intro_title': '为什么需要标准化的工作流程？',
        'workflow_intro_desc': '在快节奏的金融市场中，专业交易员需要在有限的时间内处理大量信息。一个标准化的日常工作流程能够帮助交易员：',
        'workflow_benefit_1': '提高信息处理效率',
        'workflow_benefit_2': '减少重要信息遗漏',
        'workflow_benefit_3': '建立系统性的分析框架',
        'workflow_benefit_4': '培养良好的交易习惯',
        'workflow_steps_title': '专业交易员的日常流程',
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
        'fomc_definition': '美联储的货币政策制定机构，负责决定美国的利率水平和货币供应量。',
        'fomc_importance': 'FOMC会议是全球金融市场最重要的事件之一，会议结果和声明会对全球资产价格产生重大影响。',
        'fomc_impact': 'FOMC决议后，交易员通常关注利率变化、经济预测和主席新闻发布会的措辞变化。',
        'qt_definition': '央行通过减少资产负债表规模（出售债券或让债券到期不再续作）来收紧货币政策的过程。',
        'qt_importance': 'QT是央行退出宽松货币政策的重要工具，通常会导致市场流动性减少。',
        'qt_impact': 'QT期间，债券收益率通常会上升，股市可能面临压力，美元往往走强。',
        'yield_curve_definition': '不同期限国债收益率的图形表示。正常情况下，长期债券收益率高于短期债券。',
        'yield_curve_importance': '收益率曲线是预测经济前景的重要指标，曲线倒挂（短期收益率高于长期）通常被视为经济衰退的预警信号。',
        'yield_curve_impact': '收益率曲线平坦化或倒挂时，交易员通常会增加防御性资产配置，减少周期性行业敞口。',
        
        // Archive部分
        'archive_week_4': '2025年9月第4周',
        'archive_week_3': '2025年9月第3周',
        'archive_week_2': '2025年9月第2周',
        'archive_week_1': '2025年9月第1周',
        
        // Footer部分
        'footer_contact_title': '联系我们',
        'footer_email': '邮箱',
        'footer_copyright': '© 2025 TraderMarket News Hub. 作者: Siyi Wang. 版本: v1.0',
        
        // 语言切换
        'language': '语言',
        'lang_zh': '中文',
        'lang_en': '英文'
    },
    'en': {
        // Navigation
        'nav_home': 'Home',
        'nav_categories': 'Categories',
        'nav_weekly': 'Weekly Top10',
        'nav_glossary': 'Glossary',
        'nav_about': 'About Us',
        
        // Home page
        'site_title': 'TraderMarket News Hub',
        'site_subtitle': 'News Learning Platform for Aspiring Traders',
        'hero_title': 'Read Market Information Like a Professional Trader',
        'hero_subtitle': 'Automatic aggregation, categorization, and intelligent analysis for efficient market insights',
        'search_placeholder': 'Search market news, trading terms...',
        'highlights_title': 'Today\'s Market Focus',
        'categories_title': 'News Categories',
        'learning_resources_title': 'Trader Learning Resources',
        
        // Categories
        'macro_title': 'Macroeconomics',
        'macro_desc': 'Global economic trends and policy developments',
        'monetary_title': 'Monetary Policy',
        'monetary_desc': 'Central bank decisions and interest rate changes',
        'stocks_title': 'Stock Market',
        'stocks_desc': 'Global stock performance and company news',
        'commodities_title': 'Commodities',
        'commodities_desc': 'Energy, metals and agricultural products',
        'crypto_title': 'Cryptocurrency',
        'crypto_desc': 'Digital assets and blockchain developments',
        
        // Learning resources
        'weekly_review_title': 'Weekly Market Review',
        'weekly_review_desc': 'Top 10 important news with professional analysis',
        'glossary_title': 'Trading Terminology Dictionary',
        'glossary_desc': 'Explanations of FOMC, QT, Yield Curve and other terms',
        'workflow_title': 'Trader Daily Workflow',
        'workflow_desc': 'How professional traders efficiently read market information',
        'view_details': 'View Details',
        
        // Footer
        'about_title': 'About TraderMarket News Hub',
        'about_desc': 'A news learning platform for aspiring traders, helping you read market information efficiently like professionals',
        'quick_links': 'Quick Links',
        'contact_us': 'Contact Us',
        'email': 'Email: stella_lala04@163.com',
        'copyright': '© 2025 TraderMarket News Hub. Author: Siyi Wang. Version: v1.0',
        'footer_about_title': 'About TraderMarket News Hub',
        'footer_about_desc': 'A news learning platform for aspiring traders, helping you read market information efficiently like professionals',
        'footer_links_title': 'Quick Links',
        
        // Categories page
        'all_categories': 'All News Categories',
        'filter_all': 'All',
        
        // Weekly Top10
        'weekly_top_title': 'This Week\'s Top 10 Important Market News',
        'importance': 'Importance:',
        'trader_analysis': 'Trader Analysis:',
        'archive_title': 'Archive',
        'weekly_date': 'October 1, 2025 - October 7, 2025',
        'news_1_title': 'Fed Cuts Rates for First Time This Year, Exceeding Expectations',
        'news_1_summary': 'The Federal Reserve announced a 50 basis point rate cut, exceeding market expectations of 25 basis points, marking the first rate cut in the post-pandemic era.',
        'news_1_analysis': 'This decision indicates the Fed\'s concerns about economic slowdown outweigh inflation pressures, potentially starting a new rate-cutting cycle. It\'s positive for stocks and bonds, with the dollar index falling immediately. Traders should watch for subsequent Fed officials\' speeches for more policy clues.',
        'news_2_title': 'OPEC+ Announces Production Increase Plan, Oil Prices Plummet',
        'news_2_summary': 'OPEC+ members unanimously agreed to gradually increase crude oil production over the next three months, with WTI crude prices falling 8% in response.',
        'news_2_analysis': 'This decision may ease global inflation pressures, benefiting consumers and importing countries. Energy stocks face short-term pressure, but aviation and transportation stocks benefit. Traders should monitor actual production implementation by Saudi Arabia and Russia, as well as changes in US shale oil output.',
        'news_3_title': 'China Announces New Economic Stimulus Plan, Stock Market Surges',
        'news_3_summary': 'The Chinese government announced a new round of fiscal stimulus plans, including infrastructure investment and consumer subsidies, with the Shanghai Composite Index rising 3.2% in response.',
        'news_3_analysis': 'As the world\'s second-largest economy, China\'s stimulus policies have significant global market impact. This plan may boost commodity demand, particularly copper and iron ore. Asian markets and emerging markets may benefit, while the dollar may face some pressure.',
        
        // Glossary
        'glossary_header_title': 'Trading Terminology Dictionary',
        'glossary_header_subtitle': 'Master professional trading terms to enhance market analysis capabilities',
        'search_glossary': 'Search trading terms...',
        'full_name': 'Full Name:',
        'chinese_name': 'Chinese Name:',
        'importance_title': 'Importance:',
        'trading_impact': 'Trading Impact:',
        
        // Workflow page
        'workflow_page_title': 'Trader Daily Workflow',
        'workflow_page_subtitle': 'How professional traders efficiently read and analyze market information',
        'workflow_intro_title': 'Why Do We Need a Standardized Workflow?',
        'workflow_intro_desc': 'In the fast-paced financial markets, professional traders need to process vast amounts of information within limited time. A standardized daily workflow helps traders:',
        'workflow_benefit_1': 'Improve information processing efficiency',
        'workflow_benefit_2': 'Reduce important information omissions',
        'workflow_benefit_3': 'Establish systematic analysis framework',
        'workflow_benefit_4': 'Develop good trading habits',
        'workflow_steps_title': 'Professional Trader\'s Daily Routine',
        'workflow_step1_title': 'Pre-Market Preparation (7:00-9:00)',
        'workflow_step1_item1': 'Review overnight global market performance',
        'workflow_step1_item2': 'Read important economic data and central bank announcements',
        'workflow_step1_item3': 'Analyze futures markets and forex trends',
        'workflow_step1_item4': 'Develop daily trading plan and risk control strategy',
        'workflow_step2_title': 'Post-Opening Market Monitoring (9:00-12:00)',
        'workflow_step2_item1': 'Monitor opening price behavior and volume',
        'workflow_step2_item2': 'Track key stocks performance',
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
        'workflow_step5_item4': 'Plan next day\'s trading strategy',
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
        'workflow_tips_title': 'Tips for Beginners',
        'workflow_tip_1': 'Start with paper trading to familiarize yourself with the entire workflow',
        'workflow_tip_2': 'Strictly follow the schedule to develop good habits',
        'workflow_tip_3': 'Keep a trading journal and continuously summarize experiences',
        'workflow_tip_4': 'Communicate with other traders to learn different approaches',
        'fomc_definition': 'The Federal Reserve\'s monetary policy-making body responsible for determining U.S. interest rates and money supply.',
        'fomc_importance': 'FOMC meetings are among the most important events in global financial markets, with meeting results and statements having significant impact on global asset prices.',
        'fomc_impact': 'After FOMC decisions, traders typically focus on interest rate changes, economic forecasts, and wording changes in the chairman\'s press conference.',
        'qt_definition': 'The process by which central banks tighten monetary policy by reducing their balance sheet size (selling bonds or letting bonds mature without renewal).',
        'qt_importance': 'QT is an important tool for central banks to exit accommodative monetary policy, typically leading to reduced market liquidity.',
        'qt_impact': 'During QT periods, bond yields typically rise, stock markets may face pressure, and the dollar often strengthens.',
        'yield_curve_definition': 'A graphical representation of government bond yields across different maturities. Normally, long-term bond yields are higher than short-term bonds.',
        'yield_curve_importance': 'The yield curve is an important indicator for predicting economic outlook. Curve inversion (short-term yields higher than long-term) is typically viewed as a recession warning signal.',
        'yield_curve_impact': 'When the yield curve flattens or inverts, traders typically increase defensive asset allocation and reduce cyclical sector exposure.',
        
        // Archive section
        'archive_week_4': 'September 2025 Week 4',
        'archive_week_3': 'September 2025 Week 3',
        'archive_week_2': 'September 2025 Week 2',
        'archive_week_1': 'September 2025 Week 1',
        
        // Footer section
        'footer_contact_title': 'Contact Us',
        'footer_email': 'Email',
        'footer_copyright': '© 2025 TraderMarket News Hub. Author: Siyi Wang. Version: v1.0',
        
        // Language switch
        'language': 'Language',
        'lang_zh': 'Chinese',
        'lang_en': 'English'
    }
};

// 当前语言：优先localStorage，其次HTML的lang属性，最后默认英文
let currentLang = localStorage.getItem('language') || (
    (document.documentElement && (document.documentElement.lang === 'zh' || document.documentElement.lang === 'en'))
        ? document.documentElement.lang
        : 'en'
);

// 将currentLang设为全局变量
window.currentLang = currentLang;

// 初始化语言设置
function initLanguage() {
    // 检查URL参数中的语言设置
    const urlParams = new URLSearchParams(window.location.search);
    const urlLang = urlParams.get('lang');
    
    // 优先使用URL参数，然后是localStorage，最后默认为中文
    if (urlLang && (urlLang === 'zh' || urlLang === 'en')) {
        currentLang = urlLang;
        window.currentLang = urlLang; // 同步更新全局变量
        localStorage.setItem('language', urlLang);
    } else {
        const docLang = (document.documentElement && (document.documentElement.lang === 'zh' || document.documentElement.lang === 'en'))
            ? document.documentElement.lang
            : null;
        currentLang = localStorage.getItem('language') || docLang || 'en';
        window.currentLang = currentLang; // 同步更新全局变量
    }
    
    // 更新语言选择器状态
    document.querySelectorAll('.lang-option').forEach(option => {
        option.classList.remove('active');
        if (option.getAttribute('data-lang') === currentLang) {
            option.classList.add('active');
        }
    });
    
    // 应用翻译
    applyTranslations();
    
    // 初始化时也更新所有链接
    updateNavigationLinks(currentLang);
}

// 切换语言
function switchLanguage(lang) {
    currentLang = lang;
    window.currentLang = lang; // 同步更新全局变量
    localStorage.setItem('language', lang);
    
    // 应用翻译
    applyTranslations();
    
    // 更新语言选择器状态
    document.querySelectorAll('.lang-option').forEach(option => {
        if (option.dataset.lang === lang) {
            option.classList.add('active');
        } else {
            option.classList.remove('active');
        }
    });
    
    // 更新所有导航链接，添加语言参数
    updateNavigationLinks(lang);
}

// 更新导航链接，添加语言参数
function updateNavigationLinks(lang) {
    // 使用当前页面 URL 作为基准，保留 GitHub Pages 的子路径（如 /<repo>/...）
    const baseHref = window.location.href;

    // 更新导航菜单链接
    const navLinks = document.querySelectorAll('nav a, .category-card');
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href && !href.startsWith('#') && !href.startsWith('mailto:')) {
            const url = new URL(href, baseHref);
            url.searchParams.set('lang', lang);
            // 仅设置路径和查询，避免误改域名；同时保留仓库子路径
            link.setAttribute('href', url.pathname + url.search);
        }
    });
    
    // 更新新闻卡片详情链接（如果存在）
    const newsLinks = document.querySelectorAll('.news-card a, a[href*="news-detail.html"]');
    newsLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href && href.includes('news-detail.html')) {
            const url = new URL(href, baseHref);
            url.searchParams.set('lang', lang);
            link.setAttribute('href', url.pathname + url.search);
        }
    });
}

// 应用翻译
function applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[currentLang][key]) {
            if (element.tagName === 'INPUT' && element.getAttribute('placeholder')) {
                element.setAttribute('placeholder', translations[currentLang][key]);
            } else {
                element.textContent = translations[currentLang][key];
            }
        }
    });
}

// 在DOM加载完成后初始化语言
document.addEventListener('DOMContentLoaded', function() {
    initLanguage();
    
    // 设置语言切换事件
    document.querySelectorAll('.lang-option').forEach(option => {
        option.addEventListener('click', function() {
            const lang = this.dataset.lang;
            switchLanguage(lang);
        });
    });
});