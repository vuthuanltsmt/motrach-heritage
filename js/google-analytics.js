
// Google Analytics 4 - Di san Mo Trach
(function () {
    const GA_ID = 'G-W89J3H9XR6';

    window.initGoogleAnalytics = function () {
        if (window.location.hostname !== 'disanmotrach.com.vn') return;

        // Chi theo doi cac trang cong khai da duoc chon.
        const allowedPages = [
            '/',
            '/index.html',
            '/pages/gioi-thieu.html',
            '/pages/heritage.html',
            '/pages/danh-nhan.html',
            '/pages/thu-vien.html',
            '/pages/hom-nay.html',
            '/pages/bai-viet.html'
        ];

        if (!allowedPages.includes(window.location.pathname)) return;
        if (window.location.search || window.location.hash) return;
        if (window.__motrachGAInitialized) return;

        window.__motrachGAInitialized = true;
        window.dataLayer = window.dataLayer || [];

        window.gtag = function () {
            window.dataLayer.push(arguments);
        };

        gtag('js', new Date());

        gtag('config', GA_ID, {
            send_page_view: true,
            allow_google_signals: false,
            allow_ad_personalization_signals: false,
            page_location: window.location.origin +
                window.location.pathname
        });

        const script = document.createElement('script');
        script.async = true;
        script.src =
            'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;

        document.head.appendChild(script);
    };
})();
