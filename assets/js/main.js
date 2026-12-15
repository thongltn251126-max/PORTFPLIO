const projectData = {
  "if-only": {
    eyebrow: "PROJECT 01 / PERSONAL GAME PROJECT",
    title: "IF ONLY",
    subtitle: "Character Design · World Building · Game Design",
    description: "A cinematic 3D adventure game concept inspired by a story about memory, connection and the boundary between life and death. The project explores how character, environment and narrative can work as one visual world.",
    role: "Personal project — design, narrative development and visual direction as described in the project documentation.",
    tools: "Adobe Photoshop · Adobe InDesign",
    work: [
      "Developed the project concept, premise and central character relationships.",
      "Prepared character profiles describing appearance, personality and individual color direction.",
      "Developed the world and key locations: Russian Hill, Memorial Hospital, Sutter Street and Carmel Beach.",
      "Structured the Game Design Document, game flow, gameplay loop, story outline and storyboard.",
      "Defined visual direction through mood, palette, lighting and material references."
    ],
    files: ["if-only-cover.jpg", "arthur-character.jpg", "lauren-character.jpg", "if-only-moodboard.jpg"]
  },
  "environment": {
    eyebrow: "PROJECT 02 / PERSONAL GAME PROJECT",
    title: "IF ONLY — ENVIRONMENTS",
    subtitle: "3D Environment Development",
    description: "Environment development for IF ONLY, exploring cinematic spaces and the contrast between warm, nostalgic architecture and cooler, supernatural atmosphere.",
    role: "Personal project — 3D environment development.",
    tools: "Blender · Autodesk Maya · Adobe Illustrator",
    work: [
      "Developed 3D environments for the IF ONLY project.",
      "Worked from the project's location and visual direction references.",
      "Explored Victorian architectural forms and atmosphere across key story locations."
    ],
    files: ["environment-cover.jpg", "russian-hill.jpg", "memorial-hospital.jpg", "sutter-street.jpg", "carmel-beach.jpg"]
  },
  "triple-moon": {
    eyebrow: "PROJECT 03 / PERSONAL PROJECT",
    title: "TRIPLE MOON",
    subtitle: "Product Advertising Video",
    description: "A product advertising video developed as a 3D and motion project.",
    role: "Personal project — 3D / video production.",
    tools: "Blender · Cinema 4D · Adobe After Effects",
    work: [
      "Created 3D visuals for a product advertising project.",
      "Combined 3D production and post-production to complete the video."
    ],
    files: ["triple-moon-cover.jpg"]
  },
  "mi-zone": {
    eyebrow: "PROJECT 04 / TEAM PROJECT",
    title: "MÌ ZONE",
    subtitle: "Brand Identity Design",
    description: "A group project focused on arranging content and designing catalogue and motif materials in alignment with the shared visual direction.",
    role: "Team member — content arrangement, editing and design.",
    tools: "Adobe InDesign · Adobe Photoshop",
    work: [
      "Edited and organized project content.",
      "Contributed to catalogue layout and motif design.",
      "Worked with the team to maintain visual consistency."
    ],
    files: ["mi-zone-cover.jpg"]
  }
};

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuToggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
}));

document.querySelectorAll(".filter-button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".project-card").forEach(card => {
      const categories = card.dataset.category || "";
      card.classList.toggle("is-hidden", filter !== "all" && !categories.split(" ").includes(filter));
    });
  });
});

const dialog = document.getElementById("project-dialog");
const dialogContent = document.getElementById("dialog-content");
document.querySelectorAll(".project-open").forEach(button => {
  button.addEventListener("click", () => {
    const project = projectData[button.dataset.project];
    if (!project || !dialog || !dialogContent) return;
    dialogContent.innerHTML = `
      <p class="eyebrow">${project.eyebrow}</p>
      <h2>${project.title}</h2>
      <p style="color:var(--accent);font-family:'DM Mono',monospace;font-size:10px;letter-spacing:.12em">${project.subtitle}</p>
      <p>${project.description}</p>
      <h3>ROLE & CONTRIBUTION</h3>
      <p>${project.role}</p>
      <h3>SELECTED WORK</h3>
      <ul class="dialog-list">${project.work.map(item => `<li>${item}</li>`).join("")}</ul>
      <h3>TOOLS</h3>
      <p>${project.tools}</p>
      <h3>ARTWORK FILES TO ADD</h3>
      <p>Upload your images into <code>assets/images/projects/</code> or the relevant folder. Suggested filenames:</p>
      <div class="dialog-media">${project.files.map(file => `<div class="mini-art">${file}</div>`).join("")}</div>
    `;
    dialog.showModal();
  });
});
document.querySelector(".dialog-close")?.addEventListener("click", () => dialog?.close());
dialog?.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});
