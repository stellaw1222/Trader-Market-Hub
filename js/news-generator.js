// 新闻数据生成器 - 用于生成大量模拟新闻数据
class NewsGenerator {
    constructor() {
        this.newsTemplates = {
            stocks: {
                titles: {
                    zh: [
                        "美股三大指数集体收涨",
                        "科技股领涨，纳指刷新阶段高点",
                        "银行板块在财报季强势反弹",
                        "热门板块轮动加速，成交活跃",
                        "大型芯片股走强，半导体指数上扬",
                        "新能源车板块受政策利好推动",
                        "消费股上涨，零售数据提振市场",
                        "医疗保健板块防御属性显现",
                        "并购重组预期升温，个股异动",
                        "市场风险偏好提升，波动率回落"
                    ],
                    en: [
                        "US Major Indexes Close Higher",
                        "Tech Leads Gains, Nasdaq Hits Local High",
                        "Banking Sector Rebounds Strongly in Earnings Season",
                        "Sector Rotation Accelerates with Active Trading",
                        "Chip Giants Rally, Semiconductor Index Rises",
                        "EV Sector Boosted by Policy Tailwinds",
                        "Consumer Stocks Up, Retail Data Lifts Market",
                        "Healthcare Shows Defensive Strength",
                        "M&A Expectations Rise, Individual Stocks Surge",
                        "Risk Appetite Improves, Volatility Declines"
                    ]
                },
                sources: ["Bloomberg", "Reuters", "CNBC", "Financial Times", "Wall Street Journal"],
                insights: {
                    zh: ["资金流入成长板块", "财报超预期", "板块轮动加速", "风险偏好提升", "价值与成长再平衡"],
                    en: ["Funds Flow Into Growth", "Earnings Beat Expectations", "Faster Sector Rotation", "Risk Appetite Rising", "Value-Growth Rebalancing"]
                }
            },
            monetary: {
                titles: {
                    zh: [
                        "央行宣布新的货币政策调整",
                        "利率决议超出市场预期",
                        "通胀数据影响货币政策走向",
                        "央行行长发表重要讲话",
                        "货币政策委员会会议纪要公布",
                        "基准利率调整引发市场波动",
                        "量化宽松政策效果评估",
                        "央行资产负债表规模变化",
                        "货币供应量数据公布",
                        "汇率政策调整预期升温"
                    ],
                    en: [
                        "Central Bank Announces New Monetary Policy Adjustment",
                        "Interest Rate Decision Exceeds Market Expectations",
                        "Inflation Data Affects Monetary Policy Direction",
                        "Central Bank Governor Delivers Important Speech",
                        "Monetary Policy Committee Meeting Minutes Released",
                        "Benchmark Rate Adjustment Triggers Market Volatility",
                        "Quantitative Easing Policy Effectiveness Assessment",
                        "Central Bank Balance Sheet Size Changes",
                        "Money Supply Data Released",
                        "Exchange Rate Policy Adjustment Expectations Heat Up"
                    ]
                },
                sources: ["Bloomberg", "Reuters", "Financial Times", "Wall Street Journal", "CNBC"],
                insights: {
                    zh: ["鸽派信号明显", "鹰派立场坚定", "政策转向预期", "市场反应积极", "流动性影响显著"],
                    en: ["Clear dovish signals", "Firm hawkish stance", "Policy shift expectations", "Positive market reaction", "Significant liquidity impact"]
                }
            },
            macro: {
                titles: {
                    zh: [
                        "GDP增长数据公布，经济前景乐观",
                        "就业市场数据超预期表现",
                        "消费者信心指数创新高",
                        "制造业PMI数据强劲反弹",
                        "贸易数据显示经济复苏",
                        "通胀率持续回落趋势",
                        "工业生产指数大幅上升",
                        "零售销售数据表现亮眼",
                        "房地产市场回暖信号",
                        "出口数据创历史新高"
                    ],
                    en: [
                        "GDP Growth Data Released, Economic Outlook Optimistic",
                        "Employment Market Data Exceeds Expectations",
                        "Consumer Confidence Index Hits New High",
                        "Manufacturing PMI Data Shows Strong Rebound",
                        "Trade Data Shows Economic Recovery",
                        "Inflation Rate Continues Downward Trend",
                        "Industrial Production Index Rises Significantly",
                        "Retail Sales Data Shows Impressive Performance",
                        "Real Estate Market Warming Signals",
                        "Export Data Reaches Historic High"
                    ]
                },
                sources: ["Reuters", "Bloomberg", "CNBC", "Financial Times", "Associated Press"],
                insights: {
                    zh: ["经济复苏加速", "增长动能强劲", "结构调整优化", "政策效果显现", "市场信心提升"],
                    en: ["Economic recovery accelerating", "Strong growth momentum", "Structural adjustment optimization", "Policy effects emerging", "Market confidence rising"]
                }
            },
            commodities: {
                titles: {
                    zh: [
                        "原油价格创年内新高",
                        "黄金避险需求持续升温",
                        "铜价反映经济复苏预期",
                        "天然气供应紧张推高价格",
                        "农产品价格季节性上涨",
                        "贵金属市场投资热度不减",
                        "能源转型推动新材料需求",
                        "大宗商品库存数据公布",
                        "矿业公司业绩超预期",
                        "商品期货市场活跃度提升"
                    ],
                    en: [
                        "Oil Prices Hit New High for the Year",
                        "Gold Safe-Haven Demand Continues to Heat Up",
                        "Copper Prices Reflect Economic Recovery Expectations",
                        "Natural Gas Supply Tensions Drive Prices Higher",
                        "Agricultural Product Prices Rise Seasonally",
                        "Precious Metals Market Investment Heat Unabated",
                        "Energy Transition Drives New Material Demand",
                        "Commodity Inventory Data Released",
                        "Mining Company Performance Exceeds Expectations",
                        "Commodity Futures Market Activity Increases"
                    ]
                },
                sources: ["Bloomberg", "Reuters", "Commodity News", "Energy Intelligence", "Metal Bulletin"],
                insights: {
                    zh: ["供需失衡加剧", "地缘风险推升", "库存水平偏低", "需求复苏强劲", "投机资金涌入"],
                    en: ["Supply-demand imbalance intensifies", "Geopolitical risks drive up", "Inventory levels low", "Demand recovery strong", "Speculative funds pour in"]
                }
            },
            crypto: {
                titles: {
                    zh: [
                        "比特币价格突破关键阻力位",
                        "以太坊网络升级完成",
                        "加密货币监管政策明确",
                        "机构投资者增持数字资产",
                        "DeFi协议锁仓量创新高",
                        "NFT市场交易活跃度提升",
                        "央行数字货币试点扩大",
                        "加密交易所合规进展",
                        "区块链技术应用拓展",
                        "数字资产ETF获批上市"
                    ],
                    en: [
                        "Bitcoin Price Breaks Key Resistance Level",
                        "Ethereum Network Upgrade Completed",
                        "Cryptocurrency Regulatory Policy Clarified",
                        "Institutional Investors Increase Digital Asset Holdings",
                        "DeFi Protocol TVL Hits New High",
                        "NFT Market Trading Activity Increases",
                        "CBDC Pilot Program Expands",
                        "Crypto Exchange Compliance Progress",
                        "Blockchain Technology Application Expansion",
                        "Digital Asset ETF Approved for Listing"
                    ]
                },
                sources: ["CoinDesk", "CoinTelegraph", "The Block", "Decrypt", "CryptoSlate"],
                insights: {
                    zh: ["机构采用加速", "技术创新突破", "监管环境改善", "市场成熟度提升", "主流接受度增强"],
                    en: ["Institutional adoption accelerating", "Technological innovation breakthrough", "Regulatory environment improving", "Market maturity increasing", "Mainstream acceptance strengthening"]
                }
            }
        };

        this.sentiments = ["positive", "negative", "neutral"];
        this.sourceIcons = {
            "Bloomberg": "bloomberg.png",
            "Reuters": "reuters.png",
            "Financial Times": "ft.png",
            "Wall Street Journal": "wsj.png",
            "CNBC": "cnbc.png",
            "CoinDesk": "coindesk.png",
            "CoinTelegraph": "cointelegraph.png",
            "The Block": "theblock.png",
            "Decrypt": "decrypt.png",
            "CryptoSlate": "cryptoslate.png",
            "Commodity News": "commodity.png",
            "Energy Intelligence": "energy.png",
            "Metal Bulletin": "metal.png",
            "Associated Press": "ap.png"
        };
        
        // 来源站点基础链接（用于“查看原文”）
        this.sourceBaseUrls = {
            "Bloomberg": "https://www.bloomberg.com/",
            "Reuters": "https://www.reuters.com/",
            "Financial Times": "https://www.ft.com/",
            "Wall Street Journal": "https://www.wsj.com/",
            "CNBC": "https://www.cnbc.com/",
            "Associated Press": "https://apnews.com/",
            "CoinDesk": "https://www.coindesk.com/",
            "CoinTelegraph": "https://cointelegraph.com/",
            "The Block": "https://www.theblock.co/",
            "Decrypt": "https://decrypt.co/",
            "CryptoSlate": "https://cryptoslate.com/",
            "Commodity News": "https://www.bloomberg.com/commodities",
            "Energy Intelligence": "https://www.energyintel.com/",
            "Metal Bulletin": "https://www.fastmarkets.com/mb"
        };
    }

    generateNews(category, count = 40) {
        const news = [];
        const template = this.newsTemplates[category];
        
        if (!template) {
            throw new Error(`Unknown category: ${category}`);
        }

        for (let i = 0; i < count; i++) {
            const titleIndex = i % template.titles.zh.length;
            const sourceIndex = i % template.sources.length;
            const insightIndex = i % template.insights.zh.length;
            const sentiment = this.sentiments[i % this.sentiments.length];
            
            const source = template.sources[sourceIndex];
            const publishDate = this.generateRandomDate();
            const imageCountMap = { monetary: 2, macro: 2, commodities: 1, crypto: 1, stocks: 2 };
            const count = imageCountMap[category] || 1;
            const imgIndex = (i % count) + 1;
            
            const newsItem = {
                id: `${category}-${i + 1}`,
                title: {
                    zh: template.titles.zh[titleIndex] + ` (${i + 1})`,
                    en: template.titles.en[titleIndex] + ` (${i + 1})`
                },
                summary: {
                    zh: `这是关于${this.getCategoryNameCh(category)}的重要新闻，对市场产生了显著影响。该消息发布后，相关资产价格出现了明显波动。`,
                    en: `This is important news about ${category} that has had a significant impact on the market. After the news was released, related asset prices showed obvious fluctuations.`
                },
                source: source,
                // 使用SVG默认图标，避免缺失文件导致404
                sourceIcon: 'default-source.svg',
                originalUrl: this.sourceBaseUrls[source] || `https://www.google.com/search?q=${encodeURIComponent(source + ' ' + template.titles.en[titleIndex])}`,
                category: category,
                publishDate: publishDate,
                // 使用SVG占位图作为默认新闻图片
            imageUrl: null,
                sentiment: sentiment,
                tags: {
                    zh: this.generateTags(category, 'zh'),
                    en: this.generateTags(category, 'en')
                },
                traderInsight: {
                    zh: template.insights.zh[insightIndex],
                    en: template.insights.en[insightIndex]
                },
                translation: {
                    zh: `这条新闻反映了${this.getCategoryNameCh(category)}领域的最新动态，交易员需要密切关注相关影响。`,
                    en: `This news reflects the latest developments in the ${category} field, and traders need to pay close attention to related impacts.`
                }
            };
            
            news.push(newsItem);
        }
        
        return news;
    }

    generateAllNews() {
        const allNews = [];
        
        // 生成各类别新闻
        allNews.push(...this.generateNews('monetary', 40));
        allNews.push(...this.generateNews('macro', 35));
        allNews.push(...this.generateNews('commodities', 30));
        allNews.push(...this.generateNews('crypto', 45));
        allNews.push(...this.generateNews('stocks', 40));
        
        // 按发布日期排序（最新的在前）
        return allNews.sort((a, b) => new Date(b.publishDate) - new Date(a.publishDate));
    }

    generateRandomDate() {
        const now = new Date();
        const daysAgo = Math.floor(Math.random() * 30); // 过去30天内
        const date = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000);
        // 返回本地时区的 YYYY-MM-DD
        const yyyy = date.getFullYear();
        const mm = String(date.getMonth() + 1).padStart(2, '0');
        const dd = String(date.getDate()).padStart(2, '0');
        return `${yyyy}-${mm}-${dd}`;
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

    generateTags(category, lang) {
        const tagMap = {
            monetary: {
                zh: ["央行", "利率", "货币政策", "通胀", "流动性"],
                en: ["Central Bank", "Interest Rate", "Monetary Policy", "Inflation", "Liquidity"]
            },
            macro: {
                zh: ["GDP", "就业", "消费", "投资", "贸易"],
                en: ["GDP", "Employment", "Consumption", "Investment", "Trade"]
            },
            commodities: {
                zh: ["原油", "黄金", "铜", "农产品", "能源"],
                en: ["Oil", "Gold", "Copper", "Agriculture", "Energy"]
            },
            crypto: {
                zh: ["比特币", "以太坊", "区块链", "DeFi", "NFT"],
                en: ["Bitcoin", "Ethereum", "Blockchain", "DeFi", "NFT"]
            },
            stocks: {
                zh: ["美股", "财报", "板块轮动", "成长股", "价值股"],
                en: ["US Stocks", "Earnings", "Sector Rotation", "Growth", "Value"]
            }
        };
        
        return tagMap[category][lang] || [];
    }
}

// 导出生成器
if (typeof module !== 'undefined' && module.exports) {
    module.exports = NewsGenerator;
}

// 全局实例
const newsGenerator = new NewsGenerator();