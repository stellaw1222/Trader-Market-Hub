// Glossary 页面的语言支持
document.addEventListener('DOMContentLoaded', function() {
    initLanguageForGlossary();
});

function initLanguageForGlossary() {
    // 从URL参数获取语言设置
    const urlParams = new URLSearchParams(window.location.search);
    const langFromUrl = urlParams.get('lang');
    const docLang = (document.documentElement && (document.documentElement.lang === 'zh' || document.documentElement.lang === 'en'))
        ? document.documentElement.lang
        : null;
    
    // 从localStorage获取语言设置
    const langFromStorage = localStorage.getItem('language');
    
    // 确定当前语言（URL > localStorage > HTML lang > 默认英文）
    let currentLang = langFromUrl || langFromStorage || docLang || 'en';
    
    // 同步全局变量
    window.currentLang = currentLang;
    
    // 应用翻译
    applyTranslations();
    
    // 初始化语言切换器
    initLanguageSwitcher();
}

function switchLanguageForGlossary(lang) {
    // 更新localStorage（统一键）
    localStorage.setItem('language', lang);
    
    // 同步全局变量
    window.currentLang = lang;
    
    // 应用翻译
    applyTranslations();
}

function initLanguageSwitcher() {
    const langOptions = document.querySelectorAll('.lang-option');
    
    langOptions.forEach(option => {
        option.addEventListener('click', function(e) {
            e.preventDefault();
            const lang = this.getAttribute('data-lang');
            switchLanguageForGlossary(lang);
        });
    });
}