// ننتظر حتى يتم تحميل كل عناصر الصفحة قبل تشغيل الكود
document.addEventListener('DOMContentLoaded', () => {

    // ===================================================================
    // =================  1. إعداد معرض الصور (Lightbox) =================
    // ===================================================================

    // تحديد كل العناصر اللازمة لمعرض الصور
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    const closeBtn = document.querySelector('.close-lightbox');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');

    let currentImageIndex;

    // دالة لفتح معرض الصور عند صورة معينة
    function openLightbox(index) {
        currentImageIndex = index;
        lightbox.style.display = 'block';
        lightboxImg.src = portfolioItems[currentImageIndex].href;
    }

    // دالة لإغلاق معرض الصور
    function closeLightbox() {
        lightbox.style.display = 'none';
    }

    // دالة لعرض الصورة التالية
    function showNextImage() {
        currentImageIndex = (currentImageIndex + 1) % portfolioItems.length;
        lightboxImg.src = portfolioItems[currentImageIndex].href;
    }

    // دالة لعرض الصورة السابقة
    function showPrevImage() {
        currentImageIndex = (currentImageIndex - 1 + portfolioItems.length) % portfolioItems.length;
        lightboxImg.src = portfolioItems[currentImageIndex].href;
    }

    // ===================================================================
    // =================  2. ربط الدوال بالأحداث (Events) =================
    // ===================================================================

    // ربط كل صورة في معرض الأعمال بدالة الفتح
    portfolioItems.forEach((item, index) => {
        item.addEventListener('click', (e) => {
            e.preventDefault(); // منع السلوك الافتراضي للرابط
            openLightbox(index);
        });
    });

    // ربط زر الإغلاق بدالة الإغلاق
    closeBtn.addEventListener('click', closeLightbox);

    // ربط أزرار التنقل بدوالها
    nextBtn.addEventListener('click', showNextImage);
    prevBtn.addEventListener('click', showPrevImage);

    // إغلاق المعرض عند الضغط في أي مكان خارج الصورة
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // التنقل بين الصور باستخدام أسهم الكيبورد
    document.addEventListener('keydown', (e) => {
        if (lightbox.style.display === 'block') {
            if (e.key === 'ArrowRight') {
                showNextImage();
            } else if (e.key === 'ArrowLeft') {
                showPrevImage();
            } else if (e.key === 'Escape') {
                closeLightbox();
            }
        }
    });

});
