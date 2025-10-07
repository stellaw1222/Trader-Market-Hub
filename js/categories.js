// DOM加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 初始化语言设置
    initLanguageForCategories();
    // 如果新闻数据尚未生成，确保初始化
    if (!window.mockNewsData || window.mockNewsData.length === 0) {
        if (typeof initializeNewsData === 'function') {
            initializeNewsData();
        }
    }
    
    // 获取URL参数
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('cat');
    
    // 设置分类标题和加载相应的新闻
    setCategoryTitle(categoryParam);
    loadCategoryNews(categoryParam);
    
    // 设置分类筛选按钮事件
    setupFilterButtons();
});

// 初始化语言设置
function initLanguageForCategories() {
    // 获取URL参数中的语言设置
    const urlParams = new URLSearchParams(window.location.search);
    const urlLang = urlParams.get('lang');
    const docLang = (document.documentElement && (document.documentElement.lang === 'zh' || document.documentElement.lang === 'en'))
        ? document.documentElement.lang
        : null;
    
    // 获取当前语言 - 优先使用URL参数中的语言，其次localStorage，再次HTML lang，最后默认英文
    const currentLang = urlLang || localStorage.getItem('language') || docLang || 'en';
    
    // 同步更新localStorage和全局变量
    localStorage.setItem('language', currentLang);
    if (typeof window.currentLang !== 'undefined') {
        window.currentLang = currentLang;
    }
    
    // 更新语言按钮状态
    document.querySelectorAll('.lang-option').forEach(option => {
        option.classList.remove('active');
    });
    const activeOption = document.querySelector(`[data-lang="${currentLang}"]`);
    if (activeOption) {
        activeOption.classList.add('active');
    }
    
    // 应用翻译（如果language.js已加载）
    if (typeof applyTranslations === 'function') {
        applyTranslations();
    }
    
    // 添加语言切换事件
    document.querySelectorAll('.lang-option').forEach(option => {
        option.addEventListener('click', function(e) {
            e.preventDefault();
            const lang = this.dataset.lang;
            switchLanguageForCategories(lang);
        });
    });
}

// 语言切换函数
function switchLanguageForCategories(lang) {
    // 更新localStorage和全局变量
    localStorage.setItem('language', lang);
    if (typeof window.currentLang !== 'undefined') {
        window.currentLang = lang;
    }
    
    // 应用翻译
    if (typeof applyTranslations === 'function') {
        applyTranslations();
    }
    
    // 重新加载页面以应用新语言
    const currentUrl = new URL(window.location);
    currentUrl.searchParams.set('lang', lang);
    window.location.href = currentUrl.toString();
}

// 设置分类标题
function setCategoryTitle(category) {
    const categoryTitle = document.getElementById('category-title');
    
    // 根据分类设置对应的data-i18n属性
    if (category) {
        switch(category) {
            case 'macro':
                categoryTitle.setAttribute('data-i18n', 'macro_title');
                break;
            case 'monetary':
                categoryTitle.setAttribute('data-i18n', 'monetary_title');
                break;
            case 'commodities':
                categoryTitle.setAttribute('data-i18n', 'commodities_title');
                break;
            case 'crypto':
                categoryTitle.setAttribute('data-i18n', 'crypto_title');
                break;
            case 'stocks':
                categoryTitle.setAttribute('data-i18n', 'stocks_title');
                break;
        }
    } else {
        categoryTitle.setAttribute('data-i18n', 'all_categories');
    }
    // 如果传入了未知分类，标题回退到全部
    const validCategories = ['macro', 'monetary', 'commodities', 'crypto', 'stocks'];
    if (category && !validCategories.includes(category)) {
        categoryTitle.setAttribute('data-i18n', 'all_categories');
    }
    
    // 应用翻译
    if (typeof applyTranslations === 'function') {
        applyTranslations();
    }
    
    // 设置对应的筛选按钮为激活状态
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.classList.remove('active');
        if (category) {
            if (button.dataset.category === category) {
                button.classList.add('active');
            }
        } else {
            if (button.dataset.category === 'all') {
                button.classList.add('active');
            }
        }
    });
}

// 加载分类新闻
function loadCategoryNews(category) {
    const newsContainer = document.getElementById('category-news-container');
    
    // 获取当前语言
    const currentLang = window.currentLang || localStorage.getItem('language') || 'en';
    
    // 清除加载状态
    newsContainer.innerHTML = '';
    
    // 筛选新闻
    const validCategories = ['macro', 'monetary', 'commodities', 'crypto', 'stocks'];
    let filteredNews = mockNewsData;
    if (category && category !== 'all') {
        if (validCategories.includes(category)) {
            filteredNews = mockNewsData.filter(news => news.category === category);
        } else {
            // 未知分类回退到全部
            history.replaceState({}, '', 'categories.html');
            filteredNews = mockNewsData;
        }
    }
    
    // 如果没有新闻，显示提示信息
    if (filteredNews.length === 0) {
        const noNewsMessage = document.createElement('div');
        noNewsMessage.className = 'no-news-message';
        noNewsMessage.textContent = currentLang === 'en' ? 'No related news' : '暂无相关新闻';
        newsContainer.appendChild(noNewsMessage);
        return;
    }
    
    // 显示筛选后的新闻，传递语言参数
    filteredNews.forEach(news => {
        const newsCard = createNewsCard(news, currentLang);
        newsContainer.appendChild(newsCard);
    });
}

// 设置筛选按钮事件
function setupFilterButtons() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.dataset.category;
            
            // 更新URL参数
            if (category === 'all') {
                history.pushState({}, '', 'categories.html');
            } else {
                history.pushState({}, '', `categories.html?cat=${category}`);
            }
            
            // 设置分类标题和加载相应的新闻
            setCategoryTitle(category === 'all' ? null : category);
            loadCategoryNews(category === 'all' ? null : category);
        });
    });
}