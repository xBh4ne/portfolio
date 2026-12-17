export const COOKIE_STORAGE_KEY = "jb-cookie-consent-v1";

export const COOKIE_INIT_SCRIPT = `(function(){var d="pending";try{if(localStorage.getItem("${COOKIE_STORAGE_KEY}")!==null)d="set";}catch(e){document.documentElement.dataset.cookieConsent="pending";return;}document.documentElement.dataset.cookieConsent=d;})();`;
