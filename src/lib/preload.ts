export const PRELOAD_STORAGE_KEY = "kjp-preloaded";

/**
 * Inline script placed in <head> by the root layout. It adds the "preload" class to <html> only when
 * the visitor has not seen the preloader in this browser session, so returning pages never flash.
 */
export const preloadScript = `try{if(!sessionStorage.getItem("${PRELOAD_STORAGE_KEY}")){document.documentElement.classList.add("preload")}}catch(e){}`;
