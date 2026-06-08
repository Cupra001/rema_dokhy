document.addEventListener('DOMContentLoaded', () => {
    const startBtn = document.getElementById('startBtn');
    const passwordInput = document.getElementById('passwordInput');
    const errorMsg = document.getElementById('errorMsg');
    const welcomeOverlay = document.getElementById('welcome-overlay');
    const envelopeContainer = document.getElementById('envelope-container');
    const flowerTitle = document.getElementById('flower-title');
    const catEnvelope = document.getElementById('cat-envelope');
    const bgMusic = document.getElementById('bgMusic');
    const flowerContainers = document.querySelectorAll('.flower-container');

    // دالة التحقق عند الضغط على الزر
    startBtn.addEventListener('click', validateAndPasswordOpen);

    // السماح بالضغط على زر Enter داخل حقل كلمة السر لتسهيل التجربة
    passwordInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            validateAndPasswordOpen();
        }
    });

    function validateAndPasswordOpen() {
        const enteredPassword = passwordInput.value.trim();

        // الرمز السري المطلوب
        if (enteredPassword === '672007') {
            errorMsg.style.display = 'none'; // إخفاء رسالة الخطأ إن وجدت

            // 1. إخفاء واجهة الترحيب بسلاسة
            welcomeOverlay.style.opacity = '0';
            setTimeout(() => {
                welcomeOverlay.style.display = 'none';

                // 2. إظهار حاوية المكتوب والعنوان المضيء
                envelopeContainer.classList.add('show-envelope');
                flowerTitle.classList.add('show-title');

                // 3. تشغيل موسيقى الخلفية المحددة تلقائياً
                if (bgMusic) {
                    bgMusic.play().catch(err => console.log("المتصفح حظر التشغيل التلقائي للموسيقى:", err));
                }

                // 4. تفعيل أنيميشن نمو الورود الطبيعية بالخلفية
                flowerContainers.forEach(container => {
                    container.classList.add('animate');
                });

                // 5. بناء هيكل الوردة الداخلي ديناميكياً
                buildFlowersStructure();

                // 6. فتح المكتوب تلقائياً لتظهر الكلمات وأجنحة الملاك والإنستغرام بعد إدخال الرمز الصحيح
                setTimeout(() => {
                    catEnvelope.classList.add('open');
                    // البدء في إنتاج الفراشات والورود الطائرة المستمرة بالسماء
                    setInterval(createFlyingItem, 300);
                }, 1200);

            }, 1000);
        } else {
            // إظهار رسالة الخطأ إذا كانت كلمة السر خاطئة
            errorMsg.style.display = 'block';
            passwordInput.style.borderColor = '#ff4d6d';
            // تأثير اهتزاز بسيط للخلفية عند الخطأ
            passwordInput.classList.add('shake');
            setTimeout(() => passwordInput.classList.remove('shake'), 500);
        }
    }

    // بناء الورد السحري بالخلفية
    function buildFlowersStructure() {
        flowerContainers.forEach(container => {
            if (container.children.length === 0) {
                const flowerTop = document.createElement('div');
                flowerTop.className = 'flower-top';
                for (let i = 1; i <= 8; i++) {
                    const petal = document.createElement('div');
                    petal.className = `flower-petal flower-petal__${i}`;
                    flowerTop.appendChild(petal);
                }
                const circle = document.createElement('div');
                circle.className = 'flower-circle';
                flowerTop.appendChild(circle);
                container.appendChild(flowerTop);

                for (let i = 1; i <= 8; i++) {
                    const light = document.createElement('div');
                    light.className = `flower-light flower-light__${i}`;
                    container.appendChild(light);
                }

                const flowerBottom = document.createElement('div');
                flowerBottom.className = 'flower-bottom';
                const stem = document.createElement('div');
                stem.className = 'flower-stem';
                flowerBottom.appendChild(stem);
                for (let i = 1; i <= 6; i++) {
                    const leaf = document.createElement('div');
                    leaf.className = `flower-leaf flower-leaf__${i}`;
                    flowerBottom.appendChild(leaf);
                }
                container.appendChild(flowerBottom);

                for (let i = 1; i <= 4; i++) {
                    const grass = document.createElement('div');
                    grass.className = `flower-grass flower-grass__${i}`;
                    container.appendChild(grass);
                }
            }
        });
    }

    // توليد الفراشات والورود المتطايرة في الخلفية الواقعية
    function createFlyingItem() {
        const container = document.getElementById('butterflies-container');
        if (!container) return;

        const item = document.createElement('div');
        item.className = 'flying-item';

        const types = [
            '<i class="fas fa-butterfly"></i>',
            '<i class="fas fa-seedling"></i>',
            '🌸',
            '🌹',
            '✨'
        ];
        item.innerHTML = types[Math.floor(Math.random() * types.length)];

        const startX = Math.random() * window.innerWidth;
        const startY = window.innerHeight + 20;

        item.style.left = `${startX}px`;
        item.style.top = `${startY}px`;

        const size = Math.random() * 20 + 12;
        item.style.fontSize = `${size}px`;
        item.style.color = Math.random() > 0.5 ? '#ff69b4' : '#ffb6c1';

        const duration = Math.random() * 4 + 4;
        item.style.animation = `itemFlyAway ${duration}s linear forwards`;

        const moveX = (Math.random() - 0.5) * 400;
        const moveY = -(window.innerHeight + 100);
        const scale = Math.random() * 1.5 + 0.5;
        const rotate = Math.random() * 360;

        item.style.setProperty('--cx', `${moveX}px`);
        item.style.setProperty('--cy', `${moveY}px`);
        item.style.setProperty('--cs', scale);
        item.style.setProperty('--cr', `${rotate}deg`);

        container.appendChild(item);
        setTimeout(() => item.remove(), duration * 1000);
    }
});