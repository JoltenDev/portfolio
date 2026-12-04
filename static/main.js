const links = document.querySelectorAll("nav a");
const sections = document.querySelectorAll("main section");

function show(id) {
    if (!document.querySelector(`main section#${id}`)) id = "about";

    sections.forEach(s => {
        const active = s.id === id;
        s.classList.toggle("is-hidden", !active);
        s.classList.remove("animate__animated", "animate__fadeIn");

        if (active) {
            void s.offsetWidth;
            s.classList.add("animate__animated", "animate__fadeIn");
        }
    });

    links.forEach(a =>
        a.classList.toggle("is-active", a.getAttribute("href") === "#" + id)
    );
}

links.forEach(a => {
    a.addEventListener("click", e => {
        e.preventDefault();
        const target = a.getAttribute("href");
        history.replaceState(null, "", target);
        show(target.slice(1));
    });
});

show(location.hash.slice(1) || "about");