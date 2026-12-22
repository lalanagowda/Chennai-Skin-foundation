(function () {
    const phone = '919381122225';
    // The visitor sends this short opener. The clinic's WhatsApp Business
    // greeting then sends the full welcome menu from the clinic number.
    const message = 'Hi, I would like assistance from Chennai Skin Foundation.';

    window.openWhatsAppBooking = function () {
        const encodedMessage = encodeURIComponent(message);
        const appLink = `whatsapp://send?phone=${phone}&text=${encodedMessage}`;
        const webFallback = `https://api.whatsapp.com/send/?phone=${phone}&text=${encodedMessage}&type=phone_number&app_absent=0`;
        let fallbackTimer;

        const cancelFallback = function () {
            if (document.hidden && fallbackTimer) window.clearTimeout(fallbackTimer);
        };

        document.addEventListener('visibilitychange', cancelFallback, {once: true});
        window.addEventListener('pagehide', function () {
            if (fallbackTimer) window.clearTimeout(fallbackTimer);
        }, {once: true});

        fallbackTimer = window.setTimeout(function () {
            window.location.href = webFallback;
        }, 1400);

        window.location.href = appLink;
    };

    document.addEventListener('click', function (event) {
        const link = event.target.closest('a[href*="wa.me/919381122225"]');
        if (!link) return;
        event.preventDefault();
        window.openWhatsAppBooking();
    });
})();
