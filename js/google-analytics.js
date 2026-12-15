// Google Analytics 4 - Di san Mo Trach
(function () {
    const GA_ID = 'G-W89J3H9XR6';

    if (window.location.hostname !== 'disanmotrach.com.vn') return;

    // Khong tai Google Analytics truoc khi khach dong y.
    window['ga-disable-' + GA_ID] = true;

    const allowedPages = new Set([
        '/',
        '/index.html',
        '/pages/gioi-thieu.html',
        '/pages/heritage.html',
        '/pages/danh-nhan.html',
        '/pages/gia-pha.html',
        '/pages/van-hoa.html',
        '/pages/thu-vien.html',
        '/pages/hom-nay.html',
        '/pages/trong-toi.html',
        '/pages/map.html',
        '/pages/map-tour.html',
        '/pages/bai-viet.html',
        '/pages/hoi-dap.html',
        '/pages/lien-he.html',
        '/pages/donate.html'
    ]);

    window.initGoogleAnalytics = function () {
        if (window['ga-disable-' + GA_ID] !== false) return;
        if (!allowedPages.has(window.location.pathname)) return;
        if (window.location.search || window.location.hash) return;
        if (window.__motrachGAInitialized) return;

        window.__motrachGAInitialized = true;
        window.dataLayer = window.dataLayer || [];

        window.gtag = function () {
            window.dataLayer.push(arguments);
        };

        // Consent Mode: khong dong y quang cao; thong ke chi khi dong y.
        gtag('consent', 'default', {
            analytics_storage: 'denied',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied'
        });

        gtag('consent', 'update', {
            analytics_storage: 'granted',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied'
        });

        gtag('js', new Date());

        // Thong nhat hai duong dan cua trang chu.
        const pagePath = window.location.pathname === '/index.html'
            ? '/'
            : window.location.pathname;

        gtag('config', GA_ID, {
            send_page_view: true,
            allow_google_signals: false,
            allow_ad_personalization_signals: false,
            page_location: window.location.origin + pagePath
        });

        const script = document.createElement('script');
        script.async = true;
        script.src =
            'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;

        document.head.appendChild(script);
    };
})();
