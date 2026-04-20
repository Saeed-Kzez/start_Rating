const stars = document.querySelectorAll('.star-wrapper');
const text = document.getElementById('status-text');
let fixedRating = 0; // القيمة الثابتة عند الضغط

stars.forEach(star => {
    // 1. عند تحريك الماوس فوق النجمة
    star.addEventListener('mousemove', (e) => {
        const rect = star.getBoundingClientRect();
        const x = e.clientX - rect.left; // حساب مكان الماوس داخل النجمة
        
        // إذا كان الماوس في النصف الأول تكون نصف نجمة
        const isHalf = x < rect.width / 2;
        let hoverValue = parseInt(star.dataset.star) - (isHalf ? 0.5 : 0);
        
        renderStars(hoverValue); // تحديث الشكل مؤقتاً
    });

    // 2. عند خروج الماوس من النجوم (نعود للتقييم المحفوظ)
    star.addEventListener('mouseleave', () => {
        renderStars(fixedRating);
    });

    // 3. عند الضغط لتثبيت التقييم
    star.addEventListener('click', (e) => {
        const rect = star.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const isHalf = x < rect.width / 2;
        
        fixedRating = parseInt(star.dataset.star) - (isHalf ? 0.5 : 0);
        updateMessage(fixedRating);
    });
});

// وظيفة تلوين النجوم بناءً على الرقم
function renderStars(rating) {
    stars.forEach(star => {
        const starValue = parseInt(star.dataset.star);
        const fillLayer = star.querySelector('.star-filled');
        
        if (starValue <= rating) {
            fillLayer.style.width = "100%"; // تلوين كامل
        } else if (starValue - 0.5 === rating) {
            fillLayer.style.width = "50%";  // تلوين نصف
        } else {
            fillLayer.style.width = "0%";   // إخفاء اللون
        }
    });
}

// وظيفة تحديث الرسالة حسب التقييم
function updateMessage(rating) {
    if (rating === 0) text.innerText = "قيمنا!";
    else if (rating <= 1.5) text.innerText = "سيء جداً 😞";
    else if (rating <= 3) text.innerText = "جيد 🙂";
    else if (rating <= 4.5) text.innerText = "رائع 😍";
    else text.innerText = "أسطوري! 🤩";
}
