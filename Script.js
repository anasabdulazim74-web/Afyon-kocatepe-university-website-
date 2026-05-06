// كود JavaScript لموقع جامعة أفيون كوجاتيبي
document.addEventListener('DOMContentLoaded', function() {
    // تهيئة عناصر واجهة المستخدم
    initMobileMenu();
    initDropdowns();
    initSearch();
    initBackToTop();
    initAccessibilityMenu();
    initCookieBanner();
    initVirtualAssistant();
});

// تهيئة القائمة المتنقلة للهواتف
function initMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const closeMenu = document.getElementById('close-menu');
    const mainNav = document.getElementById('main-nav');
    const overlay = document.getElementById('menu-overlay');
    
    if (menuToggle && closeMenu && mainNav && overlay) {
        // فتح القائمة
        menuToggle.addEventListener('click', function() {
            mainNav.classList.add('active');
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
        
        // إغلاق القائمة
        closeMenu.addEventListener('click', function() {
            closeMainMenu();
        });
        
        // إغلاق القائمة عند النقر على الطبقة الخلفية
        overlay.addEventListener('click', function() {
            closeMainMenu();
        });
        
        // وظيفة إغلاق القائمة
        function closeMainMenu() {
            mainNav.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
    
    // إضافة وظائف القوائم المنسدلة على الهاتف
    const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
    
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', function(e) {
            // فقط على الشاشات الصغيرة
            if (window.innerWidth <= 768) {
                e.preventDefault();
                const parent = this.parentElement;
                
                // التحقق مما إذا كانت القائمة مفتوحة بالفعل
                const isOpen = parent.classList.contains('open');
                
                // إغلاق جميع القوائم المنسدلة المفتوحة
                document.querySelectorAll('.dropdown').forEach(item => {
                    item.classList.remove('open');
                });
                
                // افتح/أغلق القائمة المنسدلة الحالية
                if (!isOpen) {
                    parent.classList.add('open');
                }
            }
        });
    });
}

// تهيئة القوائم المنسدلة
function initDropdowns() {
    // عند التمرير بالماوس فوق القوائم المنسدلة على الكمبيوتر
    const dropdowns = document.querySelectorAll('.dropdown');
    
    dropdowns.forEach(dropdown => {
        // حدث mouseenter
        dropdown.addEventListener('mouseenter', function() {
            if (window.innerWidth > 768) {
                this.querySelector('.dropdown-menu').style.display = 'block';
            }
        });
        
        // حدث mouseleave
        dropdown.addEventListener('mouseleave', function() {
            if (window.innerWidth > 768) {
                this.querySelector('.dropdown-menu').style.display = 'none';
            }
        });
    });
}

// تهيئة البحث
function initSearch() {
    const searchToggle = document.getElementById('search-toggle');
    const searchDropdown = document.querySelector('.search-dropdown');
    
    if (searchToggle && searchDropdown) {
        let isSearchOpen = false;
        
        searchToggle.addEventListener('click', function(e) {
            e.preventDefault();
            isSearchOpen = !isSearchOpen;
            
            if (isSearchOpen) {
                searchDropdown.style.display = 'block';
                setTimeout(() => {
                    searchDropdown.querySelector('input').focus();
                }, 100);
            } else {
                searchDropdown.style.display = 'none';
            }
        });
        
        // إغلاق البحث عند النقر خارج مربع البحث
        document.addEventListener('click', function(e) {
            if (isSearchOpen && !searchToggle.contains(e.target) && !searchDropdown.contains(e.target)) {
                searchDropdown.style.display = 'none';
                isSearchOpen = false;
            }
        });
    }
}

// تهيئة زر العودة للأعلى
function initBackToTop() {
    const backToTop = document.getElementById('backToTop');
    
    if (backToTop) {
        // إظهار/إخفاء الزر عند التمرير
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTop.classList.add('active');
            } else {
                backToTop.classList.remove('active');
            }
        });
        
        // حدث النقر للعودة إلى الأعلى
        backToTop.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// تهيئة قائمة الوصول
function initAccessibilityMenu() {
    const accessibilityToggle = document.getElementById('accessibilityToggle');
    const accessibilityMenu = document.getElementById('accessibilityMenu');
    const closeAccessibility = document.getElementById('closeAccessibility');
    
    if (accessibilityToggle && accessibilityMenu && closeAccessibility) {
        let isAccessibilityOpen = false;
        
        // فتح/إغلاق قائمة الوصول
        accessibilityToggle.addEventListener('click', function() {
            isAccessibilityOpen = !isAccessibilityOpen;
            accessibilityMenu.style.display = isAccessibilityOpen ? 'block' : 'none';
        });
        
        // إغلاق قائمة الوصول
        closeAccessibility.addEventListener('click', function() {
            accessibilityMenu.style.display = 'none';
            isAccessibilityOpen = false;
        });
        
        // زيادة حجم النص
        document.getElementById('increaseText').addEventListener('click', function() {
            changeFontSize(1);
        });
        
        // إنقاص حجم النص
        document.getElementById('decreaseText').addEventListener('click', function() {
            changeFontSize(-1);
        });
        
        // إعادة تعيين حجم النص
        document.getElementById('resetText').addEventListener('click', function() {
            document.body.style.fontSize = '';
            localStorage.removeItem('font-size');
        });
        
        // تبديل وضع التباين العالي
        document.getElementById('highContrast').addEventListener('click', function() {
            document.body.classList.toggle('high-contrast');
            
            // حفظ الإعداد في التخزين المحلي
            if (document.body.classList.contains('high-contrast')) {
                localStorage.setItem('high-contrast', 'true');
            } else {
                localStorage.removeItem('high-contrast');
            }
        });
        
        // تبديل خط عسر القراءة
        document.getElementById('dyslexiaFont').addEventListener('click', function() {
            document.body.classList.toggle('dyslexia-font');
            
            // حفظ الإعداد في التخزين المحلي
            if (document.body.classList.contains('dyslexia-font')) {
                localStorage.setItem('dyslexia-font', 'true');
            } else {
                localStorage.removeItem('dyslexia-font');
            }
        });
        
        // استرجاع الإعدادات المحفوظة
        if (localStorage.getItem('font-size')) {
            document.body.style.fontSize = localStorage.getItem('font-size');
        }
        
        if (localStorage.getItem('high-contrast') === 'true') {
            document.body.classList.add('high-contrast');
        }
        
        if (localStorage.getItem('dyslexia-font') === 'true') {
            document.body.classList.add('dyslexia-font');
        }
    }
    
    // وظيفة تغيير حجم الخط
    function changeFontSize(direction) {
        const body = document.body;
        let currentSize = parseFloat(window.getComputedStyle(body, null).getPropertyValue('font-size'));
        
        // الحد من حجم الخط للقيم المنطقية
        if ((direction > 0 && currentSize < 24) || (direction < 0 && currentSize > 12)) {
            const newSize = currentSize + direction;
            body.style.fontSize = newSize + 'px';
            localStorage.setItem('font-size', newSize + 'px');
        }
    }
}

// تهيئة شريط ملفات تعريف ال 

// إضافة هذا في ملف script.js أو في نهاية الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // تأثيرات التحويم للقوائم المنسدلة
    const dropdowns = document.querySelectorAll('.dropdown');
    
    dropdowns.forEach(dropdown => {
        // تأخير ظهور واختفاء القائمة المنسدلة لتجربة أفضل
        let timer;
        
        dropdown.addEventListener('mouseenter', () => {
            clearTimeout(timer);
            
            // إزالة الفئة النشطة من جميع القوائم المنسدلة الأخرى
            dropdowns.forEach(item => {
                if (item !== dropdown) {
                    item.classList.remove('active');
                }
            });
            
            // إضافة الفئة النشطة للقائمة الحالية
            dropdown.classList.add('active');
        });
        
        dropdown.addEventListener('mouseleave', () => {
            timer = setTimeout(() => {
                dropdown.classList.remove('active');
            }, 200); // تأخير قصير قبل الإخفاء
        });
    });
    
    // إضافة تأثيرات ظهور متدرجة لعناصر القائمة المنسدلة
    const megaMenuColumns = document.querySelectorAll('.mega-menu-column');
    
    megaMenuColumns.forEach((column, index) => {
        column.style.transitionDelay = `${index * 50}ms`;
    });
    
    // تحسين التنقل على الموبايل
    const menuToggle = document.getElementById('menu-toggle');
    const closeMenu = document.getElementById('close-menu');
    const mainNav = document.getElementById('main-nav');
    const menuOverlay = document.getElementById('menu-overlay');
    
    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.add('open');
            document.body.style.overflow = 'hidden';
            if (menuOverlay) menuOverlay.classList.add('active');
        });
    }
    
    if (closeMenu && mainNav) {
        closeMenu.addEventListener('click', () => {
            mainNav.classList.remove('open');
            document.body.style.overflow = '';
            if (menuOverlay) menuOverlay.classList.remove('active');
        });
    }
    
    if (menuOverlay) {
        menuOverlay.addEventListener('click', () => {
            mainNav.classList.remove('open');
            document.body.style.overflow = '';
            menuOverlay.classList.remove('active');
        });
    }
    
    // إضافة تأثير نقر للقوائم المنسدلة على الموبايل
    const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
    
    if (window.innerWidth <= 768) {
        dropdownToggles.forEach(toggle => {
            toggle.addEventListener('click', function(e) {
                e.preventDefault();
                
                const parent = this.parentElement;
                
                if (parent.classList.contains('expanded')) {
                    parent.classList.remove('expanded');
                } else {
                    // إغلاق جميع الأقسام المفتوحة الأخرى
                    dropdownToggles.forEach(item => {
                        if (item !== toggle) {
                            item.parentElement.classList.remove('expanded');
                        }
                    });
                    
                    parent.classList.add('expanded');
                }
            });
        });
    }
});