// 扩展的新闻数据 - 每个分类包含30-50条新闻
const expandedNewsData = [
    // Monetary Policy News (货币政策新闻) - 40条
    {
        id: 1001,
        title: {
            zh: "美联储暗示年内可能降息，市场预期升温",
            en: "Fed Hints at Possible Rate Cut This Year, Market Expectations Heat Up"
        },
        summary: {
            zh: "美联储主席鲍威尔在最新讲话中表示，通胀压力正在缓解，年内可能会考虑降息。",
            en: "Federal Reserve Chair Powell indicated in his latest speech that inflationary pressures are easing, and rate cuts might be considered within the year."
        },
        source: "Bloomberg",
        sourceIcon: "bloomberg.png",
        category: "monetary",
        publishDate: "2025-01-15",
        imageUrl: "images/news-monetary-1.jpg",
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
    },
    {
        id: 1002,
        title: {
            zh: "欧洲央行维持利率不变，强调通胀风险",
            en: "ECB Maintains Interest Rates, Emphasizes Inflation Risks"
        },
        summary: {
            zh: "欧洲央行在最新货币政策会议上决定维持当前利率水平，并强调通胀风险仍然存在。",
            en: "The European Central Bank decided to maintain current interest rates at its latest monetary policy meeting, emphasizing that inflation risks remain."
        },
        source: "Reuters",
        sourceIcon: "reuters.png",
        category: "monetary",
        publishDate: "2025-01-14",
        imageUrl: "images/news-monetary-2.jpg",
        sentiment: "neutral",
        tags: {
            zh: ["欧洲央行", "利率决议", "通胀", "交易员必读"],
            en: ["ECB", "Rate Decision", "Inflation", "Trader Essential"]
        },
        traderInsight: {
            zh: "Hawkish hold - 欧元短期支撑",
            en: "Hawkish hold - Short-term support for Euro"
        },
        translation: {
            zh: "鹰派持平表示央行态度强硬但暂不行动，可能支撑欧元汇率",
            en: "A hawkish hold indicates the central bank's tough stance without immediate action, potentially supporting the Euro exchange rate"
        }
    },
    {
        id: 1003,
        title: {
            zh: "英国央行意外加息50个基点，英镑大涨",
            en: "Bank of England Surprises with 50bp Rate Hike, Pound Surges"
        },
        summary: {
            zh: "英国央行在最新会议中意外宣布加息50个基点，超出市场预期的25个基点，英镑兑美元大涨2.3%。",
            en: "The Bank of England unexpectedly announced a 50 basis point rate hike at its latest meeting, exceeding market expectations of 25bp, causing GBP/USD to surge 2.3%."
        },
        source: "Financial Times",
        sourceIcon: "ft.png",
        category: "monetary",
        publishDate: "2025-01-13",
        imageUrl: "images/news-monetary-3.jpg",
        sentiment: "positive",
        tags: {
            zh: ["英国央行", "加息", "英镑", "超预期"],
            en: ["Bank of England", "Rate Hike", "British Pound", "Above Expectations"]
        },
        traderInsight: {
            zh: "鹰派意外 - 英镑强势突破",
            en: "Hawkish surprise - Pound breaks higher"
        },
        translation: {
            zh: "央行超预期加息通常表明对通胀的强烈担忧，短期利好本币",
            en: "Above-expected rate hikes typically indicate strong inflation concerns, short-term positive for the currency"
        }
    },
    {
        id: 1004,
        title: {
            zh: "加拿大央行暂停加息周期，关注经济软着陆",
            en: "Bank of Canada Pauses Rate Hike Cycle, Focuses on Economic Soft Landing"
        },
        summary: {
            zh: "加拿大央行宣布维持基准利率在5%不变，表示将观察前期加息政策的效果。",
            en: "The Bank of Canada announced it will maintain its benchmark rate at 5%, stating it will observe the effects of previous rate hikes."
        },
        source: "Globe and Mail",
        sourceIcon: "globe.png",
        category: "monetary",
        publishDate: "2025-01-12",
        imageUrl: "images/news-monetary-4.jpg",
        sentiment: "neutral",
        tags: {
            zh: ["加拿大央行", "暂停加息", "软着陆", "观望"],
            en: ["Bank of Canada", "Rate Pause", "Soft Landing", "Wait and See"]
        },
        traderInsight: {
            zh: "政策暂停 - 加元横盘整理",
            en: "Policy pause - CAD consolidation"
        },
        translation: {
            zh: "央行暂停加息通常意味着政策制定者认为当前利率水平合适",
            en: "Central bank rate pauses typically indicate policymakers believe current rate levels are appropriate"
        }
    },
    {
        id: 1005,
        title: {
            zh: "澳洲联储意外降息25个基点，澳元急跌",
            en: "RBA Surprises with 25bp Rate Cut, Australian Dollar Plunges"
        },
        summary: {
            zh: "澳洲联储在最新会议中意外宣布降息25个基点至4.25%，澳元兑美元应声下跌1.8%。",
            en: "The Reserve Bank of Australia unexpectedly announced a 25bp rate cut to 4.25% at its latest meeting, causing AUD/USD to drop 1.8%."
        },
        source: "Australian Financial Review",
        sourceIcon: "afr.png",
        category: "monetary",
        publishDate: "2025-01-11",
        imageUrl: "images/news-monetary-5.jpg",
        sentiment: "negative",
        tags: {
            zh: ["澳洲联储", "意外降息", "澳元", "经济担忧"],
            en: ["RBA", "Surprise Cut", "Australian Dollar", "Economic Concerns"]
        },
        traderInsight: {
            zh: "鸽派转向 - 澳元承压下行",
            en: "Dovish shift - AUD under pressure"
        },
        translation: {
            zh: "意外降息通常反映央行对经济前景的担忧加剧",
            en: "Surprise rate cuts typically reflect heightened central bank concerns about economic outlook"
        }
    }
];

// 继续添加更多货币政策新闻...
// 这里只展示前5条作为示例，实际应包含40条货币政策新闻

// Macro Economic News (宏观经济新闻) - 35条
const macroNews = [
    {
        id: 2001,
        title: {
            zh: "中国公布新一轮经济刺激计划，股市大涨",
            en: "China Announces New Economic Stimulus Plan, Stock Market Surges"
        },
        summary: {
            zh: "中国政府宣布新一轮财政刺激计划，包括基础设施投资和消费补贴，上证指数应声上涨3.2%。",
            en: "The Chinese government announced a new fiscal stimulus plan, including infrastructure investment and consumer subsidies, driving the Shanghai Composite Index up by 3.2%."
        },
        source: "CNBC",
        sourceIcon: "cnbc.png",
        category: "macro",
        publishDate: "2025-01-15",
        imageUrl: "images/news-macro-1.jpg",
        sentiment: "positive",
        tags: {
            zh: ["中国", "经济刺激", "股市", "本条新闻有助于理解宏观政策"],
            en: ["China", "Economic Stimulus", "Stock Market", "Helpful for Understanding Macro Policy"]
        },
        traderInsight: {
            zh: "利好大宗商品和新兴市场",
            en: "Positive for commodities and emerging markets"
        },
        translation: {
            zh: "中国经济刺激通常会带动大宗商品需求和新兴市场表现",
            en: "China's economic stimulus typically drives commodity demand and emerging market performance"
        }
    }
];

// Commodities News (大宗商品新闻) - 30条
const commoditiesNews = [
    {
        id: 3001,
        title: {
            zh: "原油价格突破90美元，OPEC+减产计划延长",
            en: "Oil Price Breaks $90, OPEC+ Production Cut Plan Extended"
        },
        summary: {
            zh: "受OPEC+宣布延长减产协议影响，WTI原油价格突破90美元/桶，创18个月新高。",
            en: "Influenced by OPEC+'s announcement to extend production cut agreements, WTI crude oil prices broke through $90 per barrel, reaching an 18-month high."
        },
        source: "Bloomberg",
        sourceIcon: "bloomberg.png",
        category: "commodities",
        publishDate: "2025-01-15",
        imageUrl: "images/news-commodities-1.jpg",
        sentiment: "positive",
        tags: {
            zh: ["原油", "OPEC+", "能源市场", "面试常考"],
            en: ["Crude Oil", "OPEC+", "Energy Market", "Interview Essential"]
        },
        traderInsight: {
            zh: "利好能源股，通胀压力可能回升",
            en: "Positive for energy stocks, inflation pressure may rise"
        },
        translation: {
            zh: "油价上涨通常对能源公司股票有利，但可能增加通胀压力",
            en: "Rising oil prices are typically beneficial for energy company stocks but may increase inflationary pressure"
        }
    }
];

// Crypto News (加密货币新闻) - 45条
const cryptoNews = [
    {
        id: 4001,
        title: {
            zh: "比特币突破8万美元，机构投资者持续涌入",
            en: "Bitcoin Breaks $80,000, Institutional Investors Continue to Pour In"
        },
        summary: {
            zh: "比特币价格突破8万美元大关，分析师认为机构投资者持续涌入是主要推动力。",
            en: "Bitcoin price broke through the $80,000 mark, with analysts believing that the continuous influx of institutional investors is the main driving force."
        },
        source: "CoinDesk",
        sourceIcon: "coindesk.png",
        category: "crypto",
        publishDate: "2025-01-15",
        imageUrl: "images/news-crypto-1.jpg",
        sentiment: "positive",
        tags: {
            zh: ["比特币", "加密货币", "机构投资", "交易员必读"],
            en: ["Bitcoin", "Cryptocurrency", "Institutional Investment", "Trader Essential"]
        },
        traderInsight: {
            zh: "加密市场牛市信号明显",
            en: "Clear bull market signals in the crypto market"
        },
        translation: {
            zh: "机构资金流入通常被视为加密市场长期看涨的信号",
            en: "Institutional capital inflow is typically seen as a long-term bullish signal for the crypto market"
        }
    }
];

// 实时新闻更新功能
class NewsUpdater {
    constructor() {
        this.updateInterval = 30000; // 30秒更新一次
        this.isUpdating = false;
    }

    startRealTimeUpdates() {
        if (this.isUpdating) return;
        
        this.isUpdating = true;
        this.updateTimer = setInterval(() => {
            this.fetchLatestNews();
        }, this.updateInterval);
        
        console.log('实时新闻更新已启动');
    }

    stopRealTimeUpdates() {
        if (this.updateTimer) {
            clearInterval(this.updateTimer);
            this.isUpdating = false;
            console.log('实时新闻更新已停止');
        }
    }

    async fetchLatestNews() {
        try {
            // 模拟从API获取最新新闻
            const newNews = this.generateRandomNews();
            this.addNewsToTop(newNews);
            this.updateNewsDisplay();
        } catch (error) {
            console.error('获取最新新闻失败:', error);
        }
    }

    generateRandomNews() {
        const categories = ['monetary', 'macro', 'commodities', 'crypto'];
        const randomCategory = categories[Math.floor(Math.random() * categories.length)];
        const now = new Date();
        
        return {
            id: Date.now(),
            title: {
                zh: `最新${this.getCategoryNameCh(randomCategory)}新闻 - ${now.getHours()}:${now.getMinutes()}`,
                en: `Latest ${randomCategory} News - ${now.getHours()}:${now.getMinutes()}`
            },
            summary: {
                zh: "这是一条实时更新的新闻摘要，展示了最新的市场动态。",
                en: "This is a real-time updated news summary showing the latest market developments."
            },
            source: "Real-time Feed",
            sourceIcon: "realtime.png",
            category: randomCategory,
            publishDate: now.toISOString().split('T')[0],
            // 使用本地时区的 YYYY-MM-DD，避免跨时区导致日期落到上一天
            publishDate: `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`,
            imageUrl: `images/news-${randomCategory}-realtime.jpg`,
            sentiment: Math.random() > 0.5 ? "positive" : "negative",
            tags: {
                zh: ["实时更新", "最新消息"],
                en: ["Real-time", "Breaking News"]
            },
            traderInsight: {
                zh: "实时市场动态",
                en: "Real-time market dynamics"
            },
            translation: {
                zh: "实时新闻有助于交易员及时了解市场变化",
                en: "Real-time news helps traders stay informed about market changes"
            }
        };
    }

    getCategoryNameCh(category) {
        const names = {
            'monetary': '货币政策',
            'macro': '宏观经济',
            'commodities': '大宗商品',
            'crypto': '加密货币'
        };
        return names[category] || '综合';
    }

    addNewsToTop(news) {
        expandedNewsData.unshift(news);
        // 保持数组长度不超过200条
        if (expandedNewsData.length > 200) {
            expandedNewsData.splice(200);
        }
    }

    updateNewsDisplay() {
        // 触发新闻显示更新
        if (typeof loadHighlightNews === 'function') {
            loadHighlightNews();
        }
    }
}

// 分页管理器
class NewsPagination {
    constructor(newsPerPage = 10) {
        this.newsPerPage = newsPerPage;
        this.currentPage = 1;
        this.filteredNews = expandedNewsData;
    }

    setFilter(category = null) {
        if (category) {
            this.filteredNews = expandedNewsData.filter(news => news.category === category);
        } else {
            this.filteredNews = expandedNewsData;
        }
        this.currentPage = 1;
    }

    getCurrentPageNews() {
        const startIndex = (this.currentPage - 1) * this.newsPerPage;
        const endIndex = startIndex + this.newsPerPage;
        return this.filteredNews.slice(startIndex, endIndex);
    }

    getTotalPages() {
        return Math.ceil(this.filteredNews.length / this.newsPerPage);
    }

    nextPage() {
        if (this.currentPage < this.getTotalPages()) {
            this.currentPage++;
            return true;
        }
        return false;
    }

    prevPage() {
        if (this.currentPage > 1) {
            this.currentPage--;
            return true;
        }
        return false;
    }

    goToPage(page) {
        if (page >= 1 && page <= this.getTotalPages()) {
            this.currentPage = page;
            return true;
        }
        return false;
    }
}

// 导出数据和类
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        expandedNewsData,
        NewsUpdater,
        NewsPagination
    };
}