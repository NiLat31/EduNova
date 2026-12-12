
/* =====================================
   EDUNOVA CONTENT PROTECTION
===================================== */

(function () {
    const protectedAreas = document.querySelectorAll(".protected-content");

    protectedAreas.forEach(protectedArea => {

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

        // Discourage right-clicking on protected content
        protectedArea.addEventListener("contextmenu", event => {
            if (isEditable(event.target)) return;
            if (event.target.closest("a, button")) return;
            event.preventDefault();
        });

        // Discourage common copy/cut shortcuts
        protectedArea.addEventListener("keydown", event => {
            if (isEditable(event.target)) return;

            const key = event.key.toLowerCase();
            const modifier = event.ctrlKey || event.metaKey;

            if (modifier && (key === "c" || key === "x")) {
                event.preventDefault();
            }
        });

    });
})();

