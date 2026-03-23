/* 
    Candela Hotel - AOS Initialization
*/

document.addEventListener('DOMContentLoaded', () => {
    // Check if AOS is available (loaded via CDN in HTML)
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            easing: 'ease-in-out',
            once: true,
            mirror: false
        });
    }
});
