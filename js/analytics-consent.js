
// Google Analytics consent - Di san Mo Trach
(function () {
    const KEY = 'motrach-ga-consent';
    const GA_ID = 'G-W89J3H9XR6';

    if (location.hostname !== 'disanmotrach.com.vn') return;
    if (document.getElementById('motrachConsent')) return;

    function readConsent() {
        try {
            return localStorage.getItem(KEY);
        } catch (_) {
            return null;
        }
    }

    function saveConsent(value) {
        try {
            localStorage.setItem(KEY, value);
        } catch (_) {}
    }

    const panel = document.createElement('section');
    panel.id = 'motrachConsent';
    panel.setAttribute('aria-label', 'Quyen rieng tu');

    panel.style.cssText = `
        position:fixed;
        bottom:20px;
        left:20px;
        right:20px;
        max-width:460px;
        z-index:99999;
        background:#fffaf0;
        color:#493820;
        padding:20px;
        border:1px solid #c5a46d;
        border-radius:12px;
        box-shadow:0 4px 20px rgba(0,0,0,.18);
        font-family:Arial,sans-serif;
        font-size:14px;
        line-height:1.6;
    `;

    panel.innerHTML = `
        <strong style="font-size:18px">
            DI SẢN MỘ TRẠCH
        </strong>
        <p><strong>Thông báo quyền riêng tư</strong></p>
        <p>Website sử dụng Google Analytics và cookie
        để thống kê truy cập, phân tích mức độ tương tác
        và cải thiện trải nghiệm. Dữ liệu thống kê
        được gửi tới Google khi bạn đồng ý.</p>
        <button id="motrachAccept">Đồng ý</button>
        <button id="motrachReject">Từ chối</button>
    `;

    document.body.appendChild(panel);

    panel.querySelectorAll('button').forEach(btn => {
        btn.style.cssText = `
            background:#795526;
            color:white;
            border:0;
            padding:10px 18px;
            border-radius:6px;
            margin:4px;
            cursor:pointer;
            font-size:14px;
        `;
    });

    const settings = document.createElement('button');
    settings.textContent = 'Quyền riêng tư';
    settings.style.cssText = `
        position:fixed;
        bottom:5px;
        left:10px;
        z-index:99998;
        background:#795526;
        color:white;
        border:0;
        border-radius:5px;
        padding:6px 10px;
        cursor:pointer;
        font-size:12px;
    `;
    document.body.appendChild(settings);

    function applyConsent(value) {
        saveConsent(value);
        panel.hidden = true;

        window['ga-disable-' + GA_ID] =
            value !== 'granted';

        if (value === 'granted') {
            if (typeof window.initGoogleAnalytics === 'function') {
                window.initGoogleAnalytics();
            }
        } else {
            if (typeof window.gtag === 'function') {
                window.gtag('consent', 'update', {
                    analytics_storage: 'denied',
                    ad_storage: 'denied',
                    ad_user_data: 'denied',
                    ad_personalization: 'denied'
                });
            }
        }
    }

    document.getElementById('motrachAccept').onclick = function () {
        applyConsent('granted');
        if (typeof window.gtag === 'function') {
            window.gtag('consent', 'update', {
                analytics_storage: 'granted'
            });
        }
    };

    document.getElementById('motrachReject').onclick = function () {
        applyConsent('denied');
    };

    settings.onclick = function () {
        panel.hidden = false;
    };

    const saved = readConsent();
    if (saved === 'granted' || saved === 'denied') {
        applyConsent(saved);
    }
})();
