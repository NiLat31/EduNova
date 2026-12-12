
/* =====================================
   EDUNOVA UNIVERSAL CONTENT PROTECTION
===================================== */

(function () {
    "use strict";

    const protectedArea = document.querySelector("main");

    if (!protectedArea) return;

    protectedArea.classList.add("protected-content");

    // Automatically load the shared protection CSS
    const cssPath = new URL(
        "../css/content-protection.css",
        document.currentScript.src
    ).href;

    if (!document.querySelector(
        'link[href*="content-protection.css"]'
    )) {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = cssPath;
        document.head.appendChild(link);
    }

    function isEditable(element) {
        return element instanceof Element &&
            !!element.closest(
                'input, textarea, select, [contenteditable="true"]'
            );
    }

    // Discourage copying and cutting
    ["copy", "cut"].forEach(eventName => {
        protectedArea.addEventListener(eventName, event => {
            if (isEditable(event.target)) return;
            event.preventDefault();
        });
    });

    // Discourage right-click copying
    protectedArea.addEventListener("contextmenu", event => {
        if (isEditable(event.target)) return;
        if (event.target.closest("a, button")) return;
        event.preventDefault();
    });

    // Discourage common copy shortcuts
    protectedArea.addEventListener("keydown", event => {
        if (isEditable(event.target)) return;

        const key = event.key.toLowerCase();
        const modifier = event.ctrlKey || event.metaKey;

        if (modifier && (key === "c" || key === "x")) {
            event.preventDefault();
        }
    });

})();
