
// Google Analytics 4 - Di san Mo Trach
(function () {
    const GA_ID = 'G-W89J3H9XR6';

    if (window.location.hostname !== 'disanmotrach.com.vn') return;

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

        const campaignKeys = new Set([
            'utm_source', 'utm_medium', 'utm_campaign',
            'utm_content', 'utm_term', 'utm_id'
        ]);

        for (const [key, value] of new URLSearchParams(window.location.search)) {
            if (!campaignKeys.has(key) ||
                !/^[a-z0-9._~-]{1,100}$/i.test(value)) return;
        }

        const fragment = window.location.hash;
        if (fragment && !/^#[a-z][a-z0-9_-]{0,79}$/i.test(fragment)) return;

        if (window.__motrachGAInitialized) return;

        window.__motrachGAInitialized = true;
        window.dataLayer = window.dataLayer || [];

        window.gtag = function () {
            window.dataLayer.push(arguments);
        };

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
