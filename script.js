const skills = ["Html", "Css", "Javascript", "React", "Node.js", "Mongodb", "Git", "Express"];
const skillslist = document.getElementById("skills-list");
skills.forEach(skill => {
    const div = document.createElement("div");
    div.className = "skill";
    div.textContent = skill;
    skillslist.appendChild(div);
});

const projects = [
    { title: "Portfolio website", desc: "personal portfolio built with html, css, js.", url: "#" },
    { title: "E-commerce store", desc: "an online shop using mern stack.", url: "#" },
    { title: "Blog platform", desc: "dynamic blog app with node.js & mongodb.", url: "#" }
];
const projectslist = document.getElementById("projects-list");
projects.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<h3>${p.title}</h3><p>${p.desc}</p><a href="${p.url}" target="_blank">view project</a>`;
    projectslist.appendChild(card);
});

document.getElementById("year").textContent = new Date().getFullYear();