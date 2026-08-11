// Sona Darshan Portfolio - Vanilla JavaScript / DOM

const projects = [
    {
        title: "AI-Powered GitHub Dev Assistant",
        image: "images/github-dev.svg",
        description: "AI-powered developer productivity platform that analyses GitHub commits, identifies security risks and bug patterns, and supports automated patch and pull-request workflows.",
        technologies: ["AI", "LLM", "GitHub API", "Streamlit"],
        github: "https://github.com/sonadarshan99/ai-github-dev-assistant",
        category: "AI"
    },
    {
        title: "AI-Powered HDL Design & Optimization Assistant",
        image: "images/hdl-optimizer.svg",
        description: "AI-powered HDL optimisation platform for analysing multi-file Verilog designs, visualising architecture, and generating testbench support.",
        technologies: ["AI", "Verilog", "Streamlit", "Graphviz"],
        github: "https://github.com/sonadarshan99/ai-hdl-optimizer",
        category: "Hardware"
    },
    {
        title: "Healthcare Cost Prediction",
        image: "images/healthcare.svg",
        description: "Machine-learning analytics platform that estimates medical expenses through data analysis, feature engineering, model training and an interactive application.",
        technologies: ["Python", "Machine Learning", "Streamlit", "Data Analysis"],
        github: "https://github.com/sonadarshan99/health-app",
        category: "ML"
    },
    {
        title: "Network Intrusion Detection using ANN",
        image: "images/network.svg",
        description: "Artificial Neural Network based system for detecting malicious network activity with preprocessing, model evaluation and visual analytics.",
        technologies: ["ANN", "Python", "Flask", "Cybersecurity"],
        github: "https://github.com/sonadarshan99/network-intrusion-detection-ann",
        category: "ML"
    },
    {
        title: "FPGA-Based Hardware Acceleration System",
        image: "images/fpga.svg",
        description: "FPGA acceleration project comparing sequential and parallel execution to improve throughput and reduce latency through hardware-level optimisation.",
        technologies: ["FPGA", "Verilog", "Xilinx ISE", "Parallel Computing"],
        github: "https://github.com/sonadarshan99",
        category: "Hardware"
    },
    {
        title: "Smart Aquarium Monitoring System",
        image: "images/aquarium.svg",
        description: "IoT monitoring platform using ESP32, sensors and AWS cloud connectivity for real-time aquarium environmental tracking and alerts.",
        technologies: ["IoT", "ESP32", "AWS", "Sensors"],
        github: "https://github.com/sonadarshan99",
        category: "IoT"
    }
];

const projectGrid = document.querySelector("#projectGrid");
const filterControls = document.querySelector("#filterControls");

const categories = ["All", ...new Set(projects.map(({ category }) => category))];

const createFilterButtons = () => {
    filterControls.innerHTML = categories.map((category, index) =>
        `<button class="filter-btn ${index === 0 ? "active" : ""}" data-filter="${category}">${category}</button>`
    ).join("");
};

const renderProjects = (items) => {
    projectGrid.innerHTML = items.map(({ title, image, description, technologies, github }) => `
        <article class="project-card">
            <img src="${image}" alt="${title} project illustration" loading="lazy">
            <div class="project-body">
                <h3>${title}</h3>
                <p>${description}</p>
                <div class="tags">
                    ${technologies.map((technology) => `<span class="tech-tag">${technology}</span>`).join("")}
                </div>
                <div class="project-links">
                    <a href="${github}" target="_blank" rel="noopener">Repository ↗</a>
                    <a href="#contact">Discuss ↗</a>
                </div>
            </div>
        </article>
    `).join("");
};

createFilterButtons();
renderProjects(projects);

filterControls.addEventListener("click", (event) => {
    const button = event.target.closest(".filter-btn");
    if (!button) return;

    document.querySelectorAll(".filter-btn").forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;
    const filteredProjects = filter === "All"
        ? projects
        : projects.filter(({ category }) => category === filter);

    renderProjects(filteredProjects);
});

// Mobile navigation
const navToggle = document.querySelector("#navToggle");
const navLinks = document.querySelector("#navLinks");

navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navLinks.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open navigation");
    }
});

// Theme preference with localStorage
const themeToggle = document.querySelector("#themeToggle");
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
    themeToggle.textContent = isDark ? "☀️" : "🌙";
});

// Contact form validation using regular expressions
const contactForm = document.querySelector("#contactForm");
const fields = {
    name: {
        input: document.querySelector("#name"),
        error: document.querySelector("#nameError"),
        regex: /^[A-Za-z][A-Za-z\s.'-]{2,49}$/,
        message: "Enter a valid name (at least 3 letters)."
    },
    email: {
        input: document.querySelector("#email"),
        error: document.querySelector("#emailError"),
        regex: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
        message: "Enter a valid email address."
    },
    message: {
        input: document.querySelector("#message"),
        error: document.querySelector("#messageError"),
        regex: /^[\s\S]{10,1000}$/,
        message: "Message must contain at least 10 characters."
    }
};

const validateField = ({ input, error, regex, message }) => {
    const value = input.value.trim();
    const valid = regex.test(value);
    input.classList.toggle("invalid", !valid);
    error.textContent = valid ? "" : message;
    return valid;
};

Object.values(fields).forEach((field) => {
    field.input.addEventListener("input", () => validateField(field));
});

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const valid = Object.values(fields).every(validateField);
    const formSuccess = document.querySelector("#formSuccess");

    if (!valid) {
        formSuccess.textContent = "";
        return;
    }

    formSuccess.textContent = "Thanks! Your message passed validation. In a real deployment, connect this form to a backend/email service.";
    contactForm.reset();
    Object.values(fields).forEach(({ input }) => input.classList.remove("invalid"));
});

// Current year
document.querySelector(".footer p").textContent =
    `© ${new Date().getFullYear()} Sona Darshan. Built with Vanilla HTML5, CSS3 & JavaScript.`;
