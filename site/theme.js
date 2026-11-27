// Thème choisi à la main (bouton en haut à droite), sinon celui du système. Chargé dans <head> pour éviter un flash.
try { var t = localStorage.getItem('tomarea.theme'); if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t; } catch (e) {}
