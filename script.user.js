// ==UserScript==
// @name         Rainbow Wallpaper
// @namespace    https://github.com/hpzh123/Rainbow-Wallpaper
// @version      1.51.3
// @icon         https://gp3e.saobby.com/i/Vx9Ll6pyWHy8DN3j.jpeg
// @description  Make with Hy4-flash, Optimized for Hydro
// @author       hpzh123
// @match        *://*/*
// @match        file:///*
// @exclude      *://ti.luogu.com.cn/*
// @exclude      *://bloxd.io/*
// @exclude      *://dash.cloudflare.com/*
// @exclude      *://geo-fs.com/*
// @exclude      *://github.com/*
// @exclude      *://fontawesome.com/*
// @exclude      *://*.crazygames.com/*
// @exclude      *://www.photopea.com/*
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const OPACITY = 1;   // 彩虹很艳，建议 0.2~0.4 保证文字可读
    const ID = 'tm-wallpaper-layer';

    const GRADIENT =
    'linear-gradient(to bottom right,' +
    'hsl(0,100%,50%) 0%,' +
    'hsl(45,100%,50%) 12.5%,' +
    'hsl(75,100%,50%) 25%,' +
    'hsl(120,100%,50%) 37.5%,' +
    'hsl(180,100%,50%) 50%,' +
    'hsl(225,100%,50%) 62.5%,' +
    'hsl(270,100%,50%) 75%,' +
    'hsl(320,100%,50%) 87.5%,' +
    'hsl(360,100%,50%) 100%)';

    function ensureStyle() {
        if (document.getElementById('tm-wallpaper-style')) return;
        const css = document.createElement('style');
        css.id = 'tm-wallpaper-style';
        css.textContent =
            '#' + ID + '{' +
            'position:fixed!important;top:0!important;left:0!important;' +
            'width:100vw!important;height:100vh!important;' +
            'background:' + GRADIENT + '!important;' +
            'background-size:100% 100%!important;' +
            'opacity:' + OPACITY + '!important;' +
            'z-index:-2147483647!important;' +
            'pointer-events:none!important;' +
            'margin:0!important;padding:0!important;border:none!important;' +
            '}';
        document.documentElement.appendChild(css);
    }

    function ensureTransparent() {
        if (document.getElementById('tm-wallpaper-transparent')) return;
        const s = document.createElement('style');
        s.id = 'tm-wallpaper-transparent';
        s.textContent = `
            html, body { background: transparent !important; background-image: none !important; }
            .slideout-panel,
            .slideout-panel > div,
            .mantine-Paper-root,
            .mantine-AppShell-root,
            .mantine-AppShell-main,
            .columns, .row, .container, .wrapper,
            .large-9, .large-12, .medium-9,
            .site-container, .main-content, #content, #primary,
            #app, #root, #__next, #__nuxt {
                background: transparent !important;
                background-color: transparent !important;
                background-image: none !important;
                box-shadow: none !important;
            }
            /* 毛玻璃：透出彩虹又保住可读性 */
            <-- .slideout-panel {
                background: rgba(255,255,255,0.82) !important;
                backdrop-filter: blur(8px);
            } -->
        `;
        document.documentElement.appendChild(s);
    }

    function ensureNode() {
        ensureStyle();
        ensureTransparent();
        if (document.getElementById(ID)) return;
        const d = document.createElement('div');
        d.id = ID;
        (document.body || document.documentElement).appendChild(d);
        console.log('God bless GPL!', location.href);
    }

    new MutationObserver(() => ensureNode())
        .observe(document.documentElement, { childList: true, subtree: false });

    ensureNode();
    document.addEventListener('DOMContentLoaded', ensureNode);
    window.addEventListener('load', ensureNode);
    setInterval(ensureNode, 2000);
})();
