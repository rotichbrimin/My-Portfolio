/**
 * Project data and rendering for Brimin Rotich's portfolio.
 *
 * Keep project descriptions factual. Add a real screenshot only after
 * placing it in assets/img/projects/ and updating the image property.
 */
(() => {
  "use strict";

  const projects = [
    {
      title: "Personal Developer Portfolio",
      description:
        "A responsive portfolio website showcasing my projects, technical skills and software development journey.",
      image: "assets/img/projects/Portfolio.png",
      previewClass: "portfolio-preview",
      category: "WEB DEVELOPMENT",
      number: "01",
      icon: "bi-person-workspace",
      features: [
        "Responsive design",
        "Dynamic project display",
        "Custom dark theme",
      ],
      technologies: [
        { name: "HTML", icon: "bi-code" },
        { name: "CSS", icon: "bi-palette" },
        { name: "JavaScript", icon: "bi-code-slash" },
        { name: "Bootstrap", icon: "bi-bootstrap" },
      ],
      github: "https://github.com/rotichbrimin/My-Portfolio",
    },
    {
      title: "Travel-Ease",
      description:
        "A backend-focused travel management web application developed with Django. The project explores server-side application logic, database management and travel booking workflows.",
      image: "assets/img/projects/travel-ease.png",
      previewClass: "travel-preview",
      category: "BACKEND WEB APPLICATION",
      number: "02",
      icon: "bi-airplane",
      features: [
        "Django backend development",
        "Database management with MySQL",
        "Travel booking workflows",
        "M-Pesa payment integration",
        "Automated email notifications"
      ],
      technologies: [
        { name: "Python", icon: "bi-code-slash" },
        { name: "Django", icon: "bi-globe" },
        { name: "MySQL", icon: "bi-database" },
        { name: "HTML", icon: "bi-code" },
        { name: "Bootstrap", icon: "bi-bootstrap" },
      ],
      github: "https://github.com/rotichbrimin/Travel-Ease",
    },
    {
      title: "Expense Tracker",
      description:
        "A Python application project focused on recording and organizing personal expense information.",
      image: "assets/img/projects/expense-tracker.png",
      previewClass: "expense-preview",
      category: "PYTHON APPLICATION",
      number: "03",
      icon: "bi-wallet2",
      features: [
        "Expense recording",
        "Expense categorization",
        "MySQL and SQL data handling",
      ],
      technologies: [
        { name: "Python", icon: "bi-code-slash" },
        { name: "MySQL", icon: "bi-database" },
        { name: "SQL", icon: "bi-server" },
      ],
      github: "https://github.com/rotichbrimin/Expense_tracker",
    },
//     {
//     title: "Expense Tracker with Excel Integration",
//     description:
//         "A spreadsheet-integrated expense management project that connects a Python application with Microsoft Excel, allowing users to view, edit and manage expense records.",
//     image: "assets/img/projects/expense-excel.png",
//     previewClass: "expense-preview",
//     category: "PYTHON & EXCEL",
//     number: "04",
//     icon: "bi-file-earmark-excel",
//     features: [
//         "Python application and Excel integration",
//         "Viewing and editing expense records in Excel",
//         "Spreadsheet-based expense management"
//     ],
//     technologies: [
//         { name: "Python", icon: "bi-code-slash" },
//         { name: "Microsoft Excel", icon: "bi-file-earmark-excel" }
//     ],
//     github: ""
// }
  ];

  const container = document.getElementById("projects-container");
  if (!container) return;

  const escapeHTML = (value) =>
    String(value).replace(
      /[&<>"']/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[char],
    );

  const renderProject = (project) => {
    const preview = project.image
      ? `<img src="${escapeHTML(project.image)}" alt="${escapeHTML(project.title)} project preview" loading="lazy">`
      : `<div class="project-preview-art ${escapeHTML(project.previewClass)}">
           <div class="project-preview-mark"><i class="bi ${escapeHTML(project.icon)}" aria-hidden="true"></i></div>
           <span class="project-preview-code">BR / PROJECT ${escapeHTML(project.number)}</span>
           <span class="project-preview-caption">${escapeHTML(project.category)}</span>
         </div>`;

    const features = project.features
      .map(
        (feature) =>
          `<li><i class="bi bi-check2" aria-hidden="true"></i><span>${escapeHTML(feature)}</span></li>`,
      )
      .join("");

    const technologies = project.technologies
      .map(
        (technology) =>
          `<span><i class="bi ${escapeHTML(technology.icon)}" aria-hidden="true"></i>${escapeHTML(technology.name)}</span>`,
      )
      .join("");

    return `
      <div class="col-lg-6" data-aos="fade-up">
        <article class="project-card h-100">
          <div class="project-preview ${project.image ? "has-image" : ""}">
            ${preview}
            <span class="project-number">${escapeHTML(project.number)}</span>
          </div>
          <div class="project-content">
            <span class="project-category">${escapeHTML(project.category)}</span>
            <h3>${escapeHTML(project.title)}</h3>
            <p>${escapeHTML(project.description)}</p>
            <div class="project-features">
              <h4>Project highlights</h4>
              <ul>${features}</ul>
            </div>
            <div class="project-technologies" aria-label="Technologies used">
              ${technologies}
            </div>
            <div class="project-actions">
              <a href="${escapeHTML(project.github)}" target="_blank" rel="noopener noreferrer">
                <i class="bi bi-github" aria-hidden="true"></i> View Github Source Code
              </a>
              <span class="project-status"><i class="bi bi-code-slash" aria-hidden="true"></i> Project Github repository</span>
            </div>
          </div>
        </article>
      </div>`;
  };

  container.innerHTML = projects.map(renderProject).join("");
})();
