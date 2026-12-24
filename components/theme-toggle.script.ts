export const THEME_KEY = "zufar-theme";

/** Kept apart from the toggle so the server layout can inline it. Day unless night was chosen. */
export const themeScript = `try{if(localStorage.getItem("${THEME_KEY}")==="dark")document.documentElement.dataset.theme="dark"}catch{}`;
