// ملف script.js

// تفعيل التنقل الناعم
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // تحديث القائمة النشطة
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.classList.remove('active');
            });
            this.classList.add('active');
        }
    });
});

// تبديل القائمة على الأجهزة الصغيرة
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        menuToggle.innerHTML = navLinks.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
}

// إغلاق القائمة عند النقر على رابط
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

// تحديث القائمة النشطة أثناء التمرير
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navHeight = 80;
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - navHeight;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// عرض تفاصيل الأجهزة
function showToolDetails(tool) {
    const detailsContainer = document.getElementById('tool-details');
    const detailsContent = document.getElementById('tool-details-content');
    
    let content = '';
    
    switch(tool) {
        case 'level':
            content = `
                <h3><i class="fas fa-tachometer-alt"></i> مكونات جهاز الميزان</h3>
                <div class="tool-details-grid">
                    <div class="detail-item">
                        <h4>التلسكوب (المنظار)</h4>
                        <p>يحتوي على عدسة عينية وعدسة شيئية لتكبير الصورة ورؤية القامة بوضوح.</p>
                    </div>
                    <div class="detail-item">
                        <h4>ميزان التسوية</h4>
                        <p>ميزان فقاعي دائري أو طولي لضبط أفقية الجهاز.</p>
                    </div>
                    <div class="detail-item">
                        <h4>مسامير التسوية</h4>
                        <p>ثلاثة مسامير لضبط استواء الجهاز أفقيًا.</p>
                    </div>
                    <div class="detail-item">
                        <h4>شعيرات القياس</h4>
                        <p>شعيرة أفقية رئيسية وشعيرتين مساعدتين للقياس التفصيلي.</p>
                    </div>
                </div>
                <div class="tool-instructions">
                    <h4><i class="fas fa-list-ol"></i> خطوات الضبط المؤقت</h4>
                    <ol>
                        <li>فتح الحامل ثلاثي الأرجل وضبطه على أرض صلبة</li>
                        <li>تثبيت الميزان على الحامل</li>
                        <li>تحريك أرجل الحامل حتى تكون الفقاعة في منتصف مجراها</li>
                        <li>توجيه الميزان ليصبح موازيًا لاثنين من مسامير التسوية</li>
                        <li>ضبط هذين المسمارين حتى تتحرك الفقاعة إلى المنتصف</li>
                        <li>تدوير الميزان 90 درجة وتكرار الضبط</li>
                    </ol>
                </div>
            `;
            break;
        case 'staff':
            content = `
                <h3><i class="fas fa-ruler-vertical"></i> طريقة قراءة القامة</h3>
                <div class="staff-reading-instructions">
                    <p>يتم قراءة القامة المترية كما يلي:</p>
                    <ol>
                        <li>توضع القامة بشكل رأسي تمامًا على النقطة المطلوب قياس منسوبها</li>
                        <li>يتم توجيه منظار الميزان نحو القامة</li>
                        <li>تُقرأ الأمتار والديسيمترات (كل 10 سم) مباشرة من التدريج</li>
                        <li>تُقرأ السنتيمترات من التقسيمات الأصغر</li>
                        <li>تُقدَّر المليمترات بالعين بين علامتي السنتيمترات</li>
                    </ol>
                </div>
                <div class="reading-example">
                    <h4>مثال:</h4>
                    <p>قراءة 3.247 متر تعني:</p>
                    <ul>
                        <li>3 أمتار كاملة</li>
                        <li>2 ديسيمتر (20 سم)</li>
                        <li>4 سنتيمترات</li>
                        <li>7 مليمترات (تقديرية)</li>
                    </ul>
                </div>
            `;
            break;
        case 'tripod':
            content = `
                <h3><i class="fas fa-tripadvisor"></i> مواصفات الحامل ثلاثي الأرجل</h3>
                <div class="tripod-specs">
                    <div class="spec-item">
                        <h4>المادة</h4>
                        <p>مصنوع من الألمنيوم أو الخشب لمقاومة الصدأ وخفة الوزن.</p>
                    </div>
                    <div class="spec-item">
                        <h4>التصميم</h4>
                        <p>أرجل تلسكوبية قابلة للتمديد والتقصير لتسهيل الضبط.</p>
                    </div>
                    <div class="spec-item">
                        <h4>القاعدة</h4>
                        <p>رأس يحتوي على مسمار كبير لتثبيت جهاز الميزان.</p>
                    </div>
                    <div class="spec-item">
                        <h4>الأقدام</h4>
                        <p>كعب معدني في نهاية كل رجل للتثبيت في الأرض.</p>
                    </div>
                </div>
                <div class="tripod-usage">
                    <h4><i class="fas fa-tips"></i> نصائح للاستخدام</h4>
                    <ul>
                        <li>اختر أرضًا صلبة لوضع الحامل</li>
                        <li>أغلق مسامير تثبيت الأرجل جيدًا</li>
                        <li>تأكد من ثبات الحامل قبل تثبيت الجهاز</li>
                        <li>حافظ على نظافة الحامل وتخزينه بشكل صحيح</li>
                    </ul>
                </div>
            `;
            break;
        case 'benchmark':
            content = `
                <h3><i class="fas fa-map-marker-alt"></i> أنواع الروبيرات</h3>
                <div class="benchmark-types-details">
                    <div class="type-detail">
                        <h4>روبير دائم أولي</h4>
                        <ul>
                            <li>شكل مكعب (سياسي)</li>
                            <li>دقته مقربة إلى أقرب ملليمتر</li>
                            <li>يُنصب في مواقع استراتيجية دائمة</li>
                        </ul>
                    </div>
                    <div class="type-detail">
                        <h4>روبير دائم ثانوي</h4>
                        <ul>
                            <li>شكل دائري</li>
                            <li>دقته مقربة إلى أقرب سنتيمتر</li>
                            <li>يُستخدم في المناطق الأقل أهمية</li>
                        </ul>
                    </div>
                    <div class="type-detail">
                        <h4>روبير أرضي مؤقت</h4>
                        <ul>
                            <li>يُنصب حسب الحاجة</li>
                            <li>يُستخدم في المشاريع المؤقتة</li>
                            <li>قد يكون علامة على صخرة أو مبنى</li>
                        </ul>
                    </div>
                </div>
                <div class="benchmark-info">
                    <h4><i class="fas fa-info-circle"></i> معلومات مهمة</h4>
                    <p>في مصر، أنشأت مصلحة المساحة شبكة من الروبيرات بدءًا من مستوى سطح البحر المتوسط عند الإسكندرية. هذه الروبيرات موثقة في خرائط بمقياس 1:1000 ويمكن الرجوع إليها في أي وقت.</p>
                </div>
            `;
            break;
    }
    
    detailsContent.innerHTML = content;
    detailsContainer.classList.remove('hidden');
    
    // التمرير إلى التفاصيل
    detailsContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function closeToolDetails() {
    document.getElementById('tool-details').classList.add('hidden');
}

// تفعيل التبويبات في قسم المفاهيم
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanes = document.querySelectorAll('.tab-pane');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const tabId = button.getAttribute('data-tab');
        
        // إزالة النشاط من جميع الأزرار
        tabButtons.forEach(btn => btn.classList.remove('active'));
        // إضافة النشاط للزر المحدد
        button.classList.add('active');
        
        // إخفاء جميع المحتويات
        tabPanes.forEach(pane => pane.classList.remove('active'));
        // إظهار المحتوى المحدد
        document.getElementById(tabId).classList.add('active');
    });
});

// التحقق من الإجابات في التمارين
function checkAnswer(exerciseNum, selectedOption) {
    const resultElement = document.getElementById(`result-${exerciseNum}`);
    const options = document.querySelectorAll(`#exercise-${exerciseNum} .option`);
    
    // إزالة التحديد من جميع الخيارات
    options.forEach(option => {
        option.style.borderColor = '';
        option.style.backgroundColor = '';
    });
    
    // تحديد الخيار المحدد
    const selectedElement = document.querySelector(`#exercise-${exerciseNum} .option:nth-child(${getOptionIndex(selectedOption)})`);
    selectedElement.style.borderColor = '#007bff';
    selectedElement.style.backgroundColor = '#f0f8ff';
    
    // عرض النتيجة
    resultElement.classList.remove('hidden');
    
    // التمرير إلى النتيجة
    resultElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function getOptionIndex(optionLetter) {
    switch(optionLetter) {
        case 'a': return 1;
        case 'b': return 2;
        case 'c': return 3;
        case 'd': return 4;
        default: return 1;
    }
}

// نظام الاختبار
let currentQuestion = 0;
let score = 0;
let userAnswers = [];
let quizTime = 300; // 5 دقائق بالثواني
let timerInterval;

const quizQuestions = [
    {
        question: "ما هو تعريف الميزانية في الهندسة؟",
        options: [
            "قياس المسافات الأفقية بين النقاط",
            "قياس الفروق الرأسية بين النقاط مقارنة بمستوى ثابت",
            "رسم الخرائط الطبوغرافية",
            "تحديد الاتجاهات الجغرافية"
        ],
        correct: 1
    },
    {
        question: "ما هو مستوى المقارنة المستخدم في مصر؟",
        options: [
            "مستوى سطح البحر الأحمر",
            "مستوى سطح البحر الأبيض المتوسط عند الإسكندرية",
            "مستوى منخفض القطارة",
            "مستوى سطح النيل"
        ],
        correct: 1
    },
    {
        question: "إذا كان منسوب نقطة 100 م وقراءة المؤخرة عليها 1.5 م، فما هو م.س.م؟",
        options: [
            "98.5 م",
            "100.0 م",
            "101.5 م",
            "102.5 م"
        ],
        correct: 2
    },
    {
        question: "ما هي القراءة التي تؤخذ عند نقل الميزان إلى موقع جديد؟",
        options: [
            "قراءة متوسطة",
            "قراءة مقدمة ثم مؤخرة",
            "قراءة مؤخرة ثم مقدمة",
            "قراءة مؤخرة فقط"
        ],
        correct: 1
    },
    {
        question: "ما هي معادلة التحقيق الحسابي للميزانية؟",
        options: [
            "مجموع المؤخرات + مجموع المقدمات = فرق المنسوب",
            "مجموع المؤخرات - مجموع المقدمات = منسوب أول نقطة - منسوب آخر نقطة",
            "مجموع المؤخرات - مجموع المقدمات = منسوب آخر نقطة - منسوب أول نقطة",
            "مجموع المؤخرات × مجموع المقدمات = فرق المنسوب"
        ],
        correct: 2
    }
];

function startQuiz() {
    document.getElementById('quiz-container').classList.remove('hidden');
    document.querySelector('.quiz-instructions').style.display = 'none';
    document.querySelector('.quiz-section .primary-btn').style.display = 'none';
    
    currentQuestion = 0;
    score = 0;
    userAnswers = [];
    quizTime = 300;
    
    startTimer();
    loadQuestion();
}

function startTimer() {
    clearInterval(timerInterval);
    
    timerInterval = setInterval(() => {
        quizTime--;
        
        const minutes = Math.floor(quizTime / 60);
        const seconds = quizTime % 60;
        
        document.getElementById('quiz-timer').textContent = 
            `الوقت: ${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        if (quizTime <= 0) {
            clearInterval(timerInterval);
            submitQuiz();
        }
    }, 1000);
}

function loadQuestion() {
    const question = quizQuestions[currentQuestion];
    
    document.getElementById('quiz-question').textContent = question.question;
    document.getElementById('quiz-counter').textContent = `سؤال ${currentQuestion + 1} من ${quizQuestions.length}`;
    
    const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;
    document.getElementById('quiz-progress').style.width = `${progress}%`;
    
    const optionsContainer = document.getElementById('quiz-options');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        optionElement.innerHTML = `
            <span class="option-label">${String.fromCharCode(65 + index)}</span>
            <span class="option-text">${option}</span>
        `;
        optionElement.onclick = () => selectAnswer(index);
        optionsContainer.appendChild(optionElement);
    });
    
    document.getElementById('prev-btn').classList.toggle('hidden', currentQuestion === 0);
    document.getElementById('next-btn').classList.toggle('hidden', currentQuestion === quizQuestions.length - 1);
    document.getElementById('submit-btn').classList.toggle('hidden', currentQuestion !== quizQuestions.length - 1);
}

function selectAnswer(answerIndex) {
    userAnswers[currentQuestion] = answerIndex;
    
    // تظليل الإجابة المحددة
    const options = document.querySelectorAll('#quiz-options .option');
    options.forEach((option, index) => {
        if (index === answerIndex) {
            option.style.borderColor = '#007bff';
            option.style.backgroundColor = '#f0f8ff';
        } else {
            option.style.borderColor = '';
            option.style.backgroundColor = '';
        }
    });
}

function nextQuestion() {
    if (currentQuestion < quizQuestions.length - 1) {
        currentQuestion++;
        loadQuestion();
    }
}

function prevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
}

function submitQuiz() {
    clearInterval(timerInterval);
    
    // حساب النتيجة
    score = 0;
    for (let i = 0; i < quizQuestions.length; i++) {
        if (userAnswers[i] === quizQuestions[i].correct) {
            score++;
        }
    }
    
    const percentage = (score / quizQuestions.length) * 100;
    const timeUsed = 300 - quizTime;
    const minutesUsed = Math.floor(timeUsed / 60);
    const secondsUsed = timeUsed % 60;
    
    // عرض النتائج
    document.getElementById('quiz-container').classList.add('hidden');
    document.getElementById('quiz-results').classList.remove('hidden');
    
    document.getElementById('quiz-score').textContent = percentage.toFixed(0);
    document.getElementById('correct-answers').textContent = score;
    document.getElementById('time-taken').textContent = `${minutesUsed}:${secondsUsed.toString().padStart(2, '0')}`;
    
    let grade = '';
    if (percentage >= 90) grade = 'ممتاز';
    else if (percentage >= 80) grade = 'جيد جدًا';
    else if (percentage >= 70) grade = 'جيد';
    else if (percentage >= 60) grade = 'مقبول';
    else grade = 'ضعيف';
    
    document.getElementById('quiz-grade').textContent = grade;
}

function restartQuiz() {
    document.getElementById('quiz-results').classList.add('hidden');
    startQuiz();
}

function reviewAnswers() {
    alert('هذه الميزة قيد التطوير. يمكنك إعادة الاختبار لمراجعة الأسئلة.');
}

// الأزرار الثابتة
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const themeToggle = document.querySelector('.theme-toggle i');
    
    if (currentTheme === 'dark') {
        document.documentElement.removeAttribute('data-theme');
        themeToggle.className = 'fas fa-moon';
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.className = 'fas fa-sun';
    }
}

// تهيئة التطبيق عند التحميل
document.addEventListener('DOMContentLoaded', () => {
    // تفعيل أول تبويب في قسم المفاهيم
    if (tabButtons.length > 0) {
        tabButtons[0].click();
    }
    
    // إضافة تأثيرات للصور عند التمرير
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // مراقبة العناصر التي نريد إضافة تأثير لها
    document.querySelectorAll('.tool-card, .info-card, .exercise-card').forEach(el => {
        observer.observe(el);
    });
    
    console.log('تم تحميل موقع تعليم الميزانية الهندسية بنجاح!');
});