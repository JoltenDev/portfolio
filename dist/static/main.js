const links = document.querySelectorAll("nav a");
const sections = document.querySelectorAll("main section");
const tabs = document.querySelectorAll(".project-tabs [role='tab']");

function setPanelState(panel, active) {
    panel.hidden = !active;
    panel.querySelectorAll("video").forEach(v => {
        if (!active) v.pause();
        else if (v.hasAttribute("autoplay")) v.play().catch(() => {});
    });
}

function selectTab(name, { updateHash = false } = {}) {
    const tab = [...tabs].find(t => t.dataset.tab === name) || tabs[0];
    if (!tab) return;

    tabs.forEach(t => {
        const active = t === tab;
        t.setAttribute("aria-selected", active);
        t.tabIndex = active ? 0 : -1;
        t.parentElement.classList.toggle("is-active", active);
        setPanelState(document.getElementById(t.getAttribute("aria-controls")), active);
    });

    if (updateHash) history.replaceState(null, "", `#projects/${tab.dataset.tab}`);
    return tab;
}

function show(id) {
    if (![...sections].some(s => s.id === id)) id = "about";

    sections.forEach(s => {
        const active = s.id === id;
        s.classList.toggle("is-hidden", !active);
        s.classList.remove("animate__animated", "animate__fadeIn");

        if (active) {
            void s.offsetWidth;
            s.classList.add("animate__animated", "animate__fadeIn");
        } else {
            s.querySelectorAll("video").forEach(v => v.pause());
        }
    });

    links.forEach(a =>
        a.classList.toggle("is-active", a.getAttribute("href") === "#" + id)
    );

    // Resume the visible tab's autoplay videos when returning to Projects
    if (id === "projects") {
        const current = document.querySelector(".project-tabs [aria-selected='true']");
        selectTab(current?.dataset.tab);
    }
}

function route() {
    const [id, sub] = location.hash.slice(1).split("/");
    show(id || "about");
    if (id === "projects") selectTab(sub);
}

// Main nav
links.forEach(a => {
    a.addEventListener("click", e => {
        e.preventDefault();
        const target = a.getAttribute("href");
        history.replaceState(null, "", target);
        show(target.slice(1));
    });
});

// Project tabs
tabs.forEach((tab, i) => {
    tab.addEventListener("click", e => {
        e.preventDefault();
        selectTab(tab.dataset.tab, { updateHash: true });
    });
    tab.addEventListener("keydown", e => {
        const dir = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (!dir) return;
        const next = tabs[(i + dir + tabs.length) % tabs.length];
        selectTab(next.dataset.tab, { updateHash: true }).focus();
    });
});

// Back/forward, manual hash edits, and footer links
window.addEventListener("hashchange", route);

route();