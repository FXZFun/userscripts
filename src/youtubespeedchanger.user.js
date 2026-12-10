// ==UserScript==
// @name         YouTube Speed Changer
// @namespace    https://fxzfun.com/userscripts
// @version      0.4
// @description  Use a url parameter to change the video speed
// @author       FXZFun
// @match        https://www.youtube.com/live/*
// @match        https://www.youtube.com/watch*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=youtube.com
// @grant        none
// @license      MIT
// ==/UserScript==

(function() {
    'use strict';

    const params = new URLSearchParams(location.search);

    for (const t of params.getAll('t')) {
        const [ns, speed] = t?.split(',');

        if (ns !== 'ysc') continue;

        if (speed) document.querySelector("video").playbackRate = speed;
    }
})();
