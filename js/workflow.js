// Workflow页面的JavaScript功能

document.addEventListener('DOMContentLoaded', function() {
    // 初始化语言设置
    if (typeof initLanguage === 'function') {
        initLanguage();
    }
    
    // 添加步骤展开/收起功能
    const workflowSteps = document.querySelectorAll('.workflow-step');
    
    workflowSteps.forEach(step => {
        const stepContent = step.querySelector('.step-content');
        const stepTitle = step.querySelector('h4');
        
        if (stepTitle && stepContent) {
            stepTitle.style.cursor = 'pointer';
            stepTitle.addEventListener('click', function() {
                stepContent.style.display = stepContent.style.display === 'none' ? 'block' : 'none';
            });
        }
    });
    
    // 添加工具提示功能
    const tipItems = document.querySelectorAll('.tip-item');
    
    tipItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
            this.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
    });
});