document.addEventListener("DOMContentLoaded", () => {
    const html = document.documentElement;
    const toggle = document.querySelector(".theme-toggle");

    const saved = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    html.dataset.theme = saved || (prefersDark ? "dark" : "light");

    toggle.addEventListener("click", () => {
        const rect = toggle.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const vw = innerWidth;
        const vh = innerHeight;

        const maxDist = Math.max(
            Math.hypot(cx, cy),
            Math.hypot(vw - cx, cy),
            Math.hypot(cx, vh - cy),
            Math.hypot(vw - cx, vh - cy)
        );

        const scale = (maxDist / (rect.width / 2)) * 1.05;

        toggle.style.transition = "transform 0.8s ease-in-out";
        toggle.style.transformOrigin = "center";
        toggle.style.position = "fixed";
        toggle.style.zIndex = "9999";
        toggle.style.transform = `scale(${scale})`;

        setTimeout(() => {
            const next = html.dataset.theme === "dark" ? "light" : "dark";
            html.dataset.theme = next;
            localStorage.setItem("theme", next);
        }, 400);

        setTimeout(() => {
            toggle.style.transform = "scale(1)";
        }, 800);
    });
});
