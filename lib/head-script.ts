/**
 * Runs before first paint:
 * 1) hides the language gate when a language was already chosen (no flash),
 * 2) sets Google Consent Mode v2 defaults to "denied" before any tag can load.
 */
export const headScript = `(function(){try{var d=document.documentElement;var c=document.cookie.match(/(?:^|; )rwf_lang=([a-z]{2})/);var l=null;try{l=localStorage.getItem('rwf_lang')}catch(e){}if(c||l){d.setAttribute('data-lang-chosen','1')}window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};window.gtag('consent','default',{ad_storage:'denied',analytics_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500});}catch(e){}})();`;
