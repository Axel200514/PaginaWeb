const COLLAB_PROJECTS = [
    { id: 2, title: "The Eminence", tag: "Gaming Tracker", author: "Axel200514", desc: "Tracker y estadisticas en vivo del clan The Eminence en Brawl Stars.", url: "https://the-eminence.pages.dev/" },
    { id: 3, title: "Pro Tasks Dashboard", tag: "Productivity", author: "Axel200514", desc: "Aplicacion web para gestionar tareas diarias, prioridades y categorias.", url: "https://axel200514.github.io/PaginaToDo/" },
    { id: 4, title: "Granja Los Reyes", tag: "Landing Page", author: "Axel200514", desc: "Sitio web informativo sobre crianza y visualizacion de pollos Brahma.", url: "https://axel200514.github.io/PaginaPollo/" }
];

function renderCollaborations() {
    const grid = document.getElementById("collab-grid");
    const template = document.getElementById("collab-card-template");

    if (!grid || !template || grid.dataset.rendered === "true") {
        return;
    }

    const fragment = document.createDocumentFragment();

    for (let i = 0; i < COLLAB_PROJECTS.length; i++) {
        const item = COLLAB_PROJECTS[i];
        const clone = template.content.cloneNode(true);

        const idNode = clone.querySelector(".card-id");
        const tagNode = clone.querySelector(".card-tag");
        const titleNode = clone.querySelector(".card-title");
        const descNode = clone.querySelector(".card-desc");
        const authorNode = clone.querySelector(".card-author");
        const linkNode = clone.querySelector(".card-link");

        if (idNode) idNode.textContent = `#${String(item.id).padStart(2, "0")}`;
        if (tagNode) tagNode.textContent = item.tag;
        if (titleNode) titleNode.textContent = item.title;
        if (descNode) descNode.textContent = item.desc;
        if (authorNode) authorNode.textContent = item.author;
        if (linkNode) linkNode.href = item.url;

        fragment.appendChild(clone);
    }

    grid.dataset.rendered = "true";
    grid.appendChild(fragment);
}

document.addEventListener("DOMContentLoaded", renderCollaborations);
