const menuBtn = document.getElementById("menuBtn");
const siteNav = document.getElementById("siteNav");

/* ── Scroll progress bar + header shadow ─────────── */
const scrollBar = document.getElementById("scroll-progress");
const siteHeader = document.querySelector(".site-header");

window.addEventListener("scroll", () => {
    const scrolled = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollBar) scrollBar.style.width = (max > 0 ? (scrolled / max) * 100 : 0) + "%";
    if (siteHeader) siteHeader.classList.toggle("scrolled", scrolled > 40);
}, { passive: true });

/* ── Active nav link highlight ───────────────────── */
(function () {
    const page = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav > a").forEach((link) => {
        const href = link.getAttribute("href");
        if (href === page || (page === "" && href === "index.html")) {
            link.classList.add("nav-active");
        }
    });
}());
const apiDropdown = document.getElementById("apiDropdown");
const dropdownTrigger = apiDropdown ? apiDropdown.querySelector(".dropdown-trigger") : null;

if (menuBtn && siteNav) {
    menuBtn.addEventListener("click", () => {
        siteNav.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", siteNav.classList.contains("open") ? "true" : "false");
    });

    siteNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            if (link.classList.contains("dropdown-trigger")) {
                return;
            }
            siteNav.classList.remove("open");
            menuBtn.setAttribute("aria-expanded", "false");
        });
    });

    document.addEventListener("click", (event) => {
        if (!siteNav.contains(event.target) && !menuBtn.contains(event.target)) {
            siteNav.classList.remove("open");
            menuBtn.setAttribute("aria-expanded", "false");
            if (apiDropdown && dropdownTrigger) {
                apiDropdown.classList.remove("open");
                dropdownTrigger.setAttribute("aria-expanded", "false");
            }
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 760) {
            siteNav.classList.remove("open");
            menuBtn.setAttribute("aria-expanded", "false");
            if (apiDropdown && dropdownTrigger) {
                apiDropdown.classList.remove("open");
                dropdownTrigger.setAttribute("aria-expanded", "false");
            }
        }
    });
}

if (apiDropdown && dropdownTrigger) {
    dropdownTrigger.addEventListener("click", (event) => {
        event.preventDefault();
        apiDropdown.classList.toggle("open");
        dropdownTrigger.setAttribute("aria-expanded", apiDropdown.classList.contains("open") ? "true" : "false");
    });
}

const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.2 }
);

reveals.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index * 70, 420)}ms`;
    observer.observe(item);
});

const heroImage = document.getElementById("heroImage");
const heroPrev = document.getElementById("heroPrev");
const heroNext = document.getElementById("heroNext");
const heroDots = document.getElementById("heroDots");

if (heroImage && heroPrev && heroNext && heroDots) {
    const slides = [
        "https://images.unsplash.com/photo-1579389083046-e3df9c2b3325?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1554224155-1696413565d3?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=900&q=80"
    ];

    let index = 0;
    let autoTimer;

    const dotNodes = slides.map((_, dotIndex) => {
        const dot = document.createElement("span");
        dot.className = "hero-dot";
        dot.setAttribute("role", "button");
        dot.setAttribute("aria-label", `Go to slide ${dotIndex + 1}`);
        dot.addEventListener("click", () => {
            index = dotIndex;
            renderSlide();
            restartAuto();
        });
        heroDots.appendChild(dot);
        return dot;
    });

    const renderSlide = () => {
        heroImage.src = slides[index];
        dotNodes.forEach((dot, dotIndex) => {
            dot.classList.toggle("active", dotIndex === index);
        });
    };

    const restartAuto = () => {
        window.clearInterval(autoTimer);
        autoTimer = window.setInterval(() => {
            index = (index + 1) % slides.length;
            renderSlide();
        }, 4500);
    };

    heroPrev.addEventListener("click", () => {
        index = (index - 1 + slides.length) % slides.length;
        renderSlide();
        restartAuto();
    });

    heroNext.addEventListener("click", () => {
        index = (index + 1) % slides.length;
        renderSlide();
        restartAuto();
    });

    renderSlide();
    restartAuto();
}

const apiFilterButtons = document.querySelectorAll("[data-api-filter]");
const apiCards = document.querySelectorAll(".api-card");

if (apiFilterButtons.length > 0 && apiCards.length > 0) {
    apiFilterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const selected = button.getAttribute("data-api-filter");

            apiFilterButtons.forEach((btn) => {
                const isActive = btn === button;
                btn.classList.toggle("active", isActive);
                btn.setAttribute("aria-pressed", isActive ? "true" : "false");
            });

            apiCards.forEach((card) => {
                const group = card.getAttribute("data-api-group");
                const showCard = selected === "all" || group === selected;
                card.classList.toggle("is-hidden", !showCard);
            });
        });
    });
}

const keyValueSections = document.querySelectorAll("section");

keyValueSections.forEach((section) => {
    const cards = section.querySelectorAll("[data-kv-card]");
    const summary = section.querySelector("[data-kv-summary]");
    if (cards.length === 0 || !summary) {
        return;
    }

    const summaryTitle = summary.querySelector("[data-kv-title]");
    const summaryText = summary.querySelector("[data-kv-text]");

    const activateCard = (card) => {
        cards.forEach((item) => {
            const isActive = item === card;
            item.classList.toggle("active", isActive);
            item.setAttribute("aria-pressed", isActive ? "true" : "false");
        });

        if (summaryTitle) {
            summaryTitle.textContent = card.querySelector("h3")?.textContent || "";
        }

        if (summaryText) {
            summaryText.textContent = card.querySelector("p")?.textContent || "";
        }
    };

    cards.forEach((card) => {
        card.addEventListener("click", () => {
            activateCard(card);
        });

        card.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                activateCard(card);
            }
        });
    });
});

/* ── Request Demo Modal ──────────────────────────── */
(function () {
    const overlay = document.getElementById("demo-modal");
    const openBtn = document.getElementById("open-demo-modal");
    const closeBtn = document.getElementById("close-demo-modal");
    const cancelBtn = document.getElementById("cancel-demo-modal");
    const form = document.getElementById("demo-form");
    const mobileInput = document.getElementById("demo-mobile");

    if (!overlay || !openBtn) return;

    function openModal() {
        overlay.removeAttribute("hidden");
        document.body.style.overflow = "hidden";
        const firstInput = form.querySelector("input");
        if (firstInput) setTimeout(() => firstInput.focus(), 60);
    }

    function closeModal() {
        overlay.setAttribute("hidden", "");
        document.body.style.overflow = "";
        form.reset();
        form.querySelectorAll(".input-error").forEach((el) => el.classList.remove("input-error"));
    }

    openBtn.addEventListener("click", openModal);
    closeBtn.addEventListener("click", closeModal);
    cancelBtn.addEventListener("click", closeModal);

    overlay.addEventListener("click", (e) => {
        if (e.target === overlay) closeModal();
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !overlay.hasAttribute("hidden")) closeModal();
    });

    // Mobile number — digits only
    mobileInput.addEventListener("input", () => {
        mobileInput.value = mobileInput.value.replace(/\D/g, "").slice(0, 10);
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        let valid = true;

        form.querySelectorAll("[required]").forEach((input) => {
            input.classList.remove("input-error");
            if (!input.value.trim()) {
                input.classList.add("input-error");
                valid = false;
            }
        });

        // Validate 10-digit mobile
        if (mobileInput.value.length !== 10) {
            mobileInput.classList.add("input-error");
            valid = false;
        }

        if (!valid) return;

        // Success — close modal (backend integration can be wired here)
        closeModal();
        alert("Thank you! Your request has been submitted. We will get back to you shortly.");
    });
}());

/* ── Animated stat counters ──────────────────────── */
(function () {
    const counters = document.querySelectorAll("[data-count]");
    if (!counters.length) return;

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const target = parseFloat(el.dataset.count);
            const suffix = el.dataset.suffix || "";
            const decimal = parseInt(el.dataset.decimal || "0", 10);
            const duration = 1600;
            const start = performance.now();
            function step(now) {
                const progress = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                el.textContent = (target * eased).toFixed(decimal) + suffix;
                if (progress < 1) requestAnimationFrame(step);
            }
            requestAnimationFrame(step);
            counterObserver.unobserve(el);
        });
    }, { threshold: 0.6 });

    counters.forEach((c) => counterObserver.observe(c));
}());

/* ── Code tab language switcher ──────────────────── */
(function () {
    const tabs = document.querySelectorAll(".code-tab[data-lang]");
    const panels = document.querySelectorAll(".code-panel[data-lang]");
    if (!tabs.length || !panels.length) return;

    tabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            tabs.forEach((t) => t.classList.remove("active"));
            tab.classList.add("active");
            const lang = tab.dataset.lang;
            panels.forEach((panel) => {
                panel.hidden = panel.dataset.lang !== lang;
            });
        });
    });
}());

/* ── Login submit redirect ───────────────────────── */
(function () {
    const loginForm = document.getElementById("loginForm");
    const nameInput = document.getElementById("login-name");
    const identifierInput = document.getElementById("login-email");
    const passwordInput = document.getElementById("login-password");

    if (!loginForm || !identifierInput || !passwordInput) return;

    loginForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const enteredName = nameInput ? nameInput.value.trim() : "";
        const hasIdentifier = identifierInput.value.trim().length > 0;
        const hasName = enteredName.length > 0;
        const hasPassword = passwordInput.value.trim().length > 0;

        if (!hasName || !hasIdentifier || !hasPassword) {
            if (!hasName && nameInput) nameInput.focus();
            else if (!hasIdentifier) identifierInput.focus();
            else passwordInput.focus();
            return;
        }

        localStorage.setItem("vlinkUserName", enteredName);
        localStorage.setItem("vlinkUserIdentifier", identifierInput.value.trim());

        window.location.href = "dashboard.html";
    });
}());

/* ── Dashboard user binding ──────────────────────── */
(function () {
    const headerName = document.getElementById("dashboardUserDisplay");
    const heroName = document.getElementById("dashboardUserName");
    if (!headerName && !heroName) return;

    const storedName = localStorage.getItem("vlinkUserName");
    const storedIdentifier = localStorage.getItem("vlinkUserIdentifier");
    const finalName = storedName || (storedIdentifier ? storedIdentifier.split("@")[0] : "User");

    if (headerName) headerName.textContent = finalName;
    if (heroName) heroName.textContent = finalName;
}());

/* ── Dashboard sidebar API list interactivity ────── */
(function () {
    // API database with details
    const apiDatabase = [
        {
            name: "PAN-GST Link Verification",
            path: "/api/SearchByPan",
            category: "Verification",
            description: "Verify PAN and link GST status. Check if a PAN is linked to one or more GSTs and retrieve detailed linkage information with verification status."
        },
        {
            name: "GST Number Search",
            path: "/api/SearchByGst",
            category: "Verification",
            description: "Fetch complete GST details including legal name, status, and registration type. Perform fast and accurate GST number verification."
        },
        {
            name: "Email Verification",
            path: "/api/EmailValidation",
            category: "Verification",
            description: "Validates email authenticity to reduce fraud, improve communication reliability, and enhance data quality."
        },
        {
            name: "Name Similarity Match",
            path: "/api/CompareNames",
            category: "Verification",
            description: "Compare and match names with intelligent similarity algorithms. Detect name variations and phonetic matches across datasets."
        },
        {
            name: "PAN Verification",
            path: "/api/VerifyPan",
            category: "Verification",
            description: "Validate PAN numbers and retrieve holder details. Verify authenticity and check activation status of Permanent Account Numbers."
        },
        {
            name: "Company Name Search",
            path: "/api/SearchCompany",
            category: "Verification",
            description: "Search company information by name or registration number. Get detailed business profiles including registration date and status."
        },
        {
            name: "PAN OCR",
            path: "/api/OcrPan",
            category: "OCR",
            description: "Extract data from PAN card images using advanced OCR technology. Automatically read names, numbers, and other details with high accuracy."
        },
        {
            name: "Aadhaar OCR",
            path: "/api/OcrAadhaar",
            category: "OCR",
            description: "Process Aadhaar card images to extract text and data. Supports both front and back side extraction with multi-language support."
        },
        {
            name: "Udyam OCR",
            path: "/api/OcrUdyam",
            category: "OCR",
            description: "Extract information from Udyam registration certificates. Automatically identify business details and registration numbers from documents."
        },
        {
            name: "GST Certificate OCR",
            path: "/api/OcrGst",
            category: "OCR",
            description: "Process GST certificate documents to extract data. Retrieve GSTIN, business name, and registration details automatically."
        },
        {
            name: "Bank Statement Extraction",
            path: "/api/ExtractBankStatement",
            category: "Verification",
            description: "Extract financial data from bank statements. Identify transactions, balances, and account details with intelligent table parsing."
        }
    ];

    const apiItems = document.querySelectorAll(".dashboard-api-list li");
    if (!apiItems.length) return;

    const detailsPanel = document.getElementById("dashboardApiDetails");
    const emptyState = document.getElementById("dashboardEmptyState");
    const closeBtn = document.querySelector(".api-details-close");

    function displayApiDetails(apiName) {
        const api = apiDatabase.find(a => a.name === apiName);
        if (!api) return;

        // Update details panel content
        document.querySelector(".api-details-name").textContent = api.name;
        document.querySelector(".api-details-description").textContent = api.description;
        document.querySelector(".path-value").textContent = api.path;

        const methodBadge = document.querySelector(".method-badge");
        methodBadge.innerHTML = '<button class="post-btn post-btn-post">POST</button>';

        const categoryBadge = document.querySelector(".category-badge");
        const categoryClass = api.category === "OCR" ? "post-btn-ocr" : "post-btn-verify";
        categoryBadge.innerHTML = `<button class="post-btn ${categoryClass}">${api.category}</button>`;

        // Show details, hide carousel
        detailsPanel.style.display = "block";
        const carousel = document.querySelector(".dashboard-api-cards-section");
        if (carousel) carousel.style.display = "none";
    }

    function hideApiDetails() {
        detailsPanel.style.display = "none";
        const carousel = document.querySelector(".dashboard-api-cards-section");
        if (carousel) carousel.style.display = "block";
    }

    apiItems.forEach((item) => {
        item.addEventListener("click", (e) => {
            const apiName = item.querySelector("span").textContent;
            apiItems.forEach((i) => i.classList.remove("api-active"));
            item.classList.add("api-active");
            displayApiDetails(apiName);
        });
    });

    if (closeBtn) {
        closeBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            hideApiDetails();
            apiItems.forEach((i) => i.classList.remove("api-active"));
        });
    }
}());

/* ── Dashboard API card icons ───────────────────── */
(function () {
    const nameElements = document.querySelectorAll(".dashboard-api-card .api-card-name");
    if (!nameElements.length) return;

    const iconMap = [
        { key: "PAN-GST", icon: "🧾" },
        { key: "GST Number", icon: "🔎" },
        { key: "Email", icon: "✉️" },
        { key: "Name Similarity", icon: "🧠" },
        { key: "PAN Verification", icon: "🪪" },
        { key: "Company Name", icon: "🏢" },
        { key: "PAN OCR", icon: "📄" },
        { key: "Aadhaar", icon: "🆔" },
        { key: "Udyam", icon: "🏭" },
        { key: "GST Certificate", icon: "📜" },
        { key: "Bank Statement", icon: "🏦" }
    ];

    nameElements.forEach((nameEl) => {
        if (nameEl.querySelector(".api-card-icon")) return;

        const label = nameEl.textContent || "";
        const match = iconMap.find((entry) => label.includes(entry.key));
        const icon = document.createElement("span");
        icon.className = "api-card-icon";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = match ? match.icon : "⚙️";
        nameEl.prepend(icon);
    });
}());

/* ── Dashboard API carousel controls ────────────── */
(function () {
    const carousel = document.getElementById("dashboardApiCarousel");
    if (!carousel) return;

    const track = carousel.querySelector(".dashboard-api-cards");
    const prevButton = carousel.querySelector(".dashboard-carousel-prev");
    const nextButton = carousel.querySelector(".dashboard-carousel-next");
    if (!track || !prevButton || !nextButton) return;

    const cards = Array.from(track.querySelectorAll(".dashboard-api-card"));
    if (!cards.length) return;

    let currentIndex = 0;

    function getCardsPerView() {
        if (window.matchMedia("(max-width: 760px)").matches) return 1;
        if (window.matchMedia("(max-width: 1080px)").matches) return 2;
        return 3;
    }

    function updateCarousel() {
        const cardsPerView = getCardsPerView();
        const maxIndex = Math.max(0, cards.length - cardsPerView);
        currentIndex = Math.min(currentIndex, maxIndex);

        const trackStyles = window.getComputedStyle(track);
        const gap = parseFloat(trackStyles.gap || trackStyles.columnGap || "0") || 0;
        const cardWidth = cards[0].getBoundingClientRect().width;
        const offset = currentIndex * (cardWidth + gap);

        track.style.transform = `translateX(-${offset}px)`;
        prevButton.disabled = currentIndex === 0;
        nextButton.disabled = currentIndex >= maxIndex;
    }

    prevButton.addEventListener("click", () => {
        const cardsPerView = getCardsPerView();
        currentIndex = Math.max(0, currentIndex - cardsPerView);
        updateCarousel();
    });

    nextButton.addEventListener("click", () => {
        const cardsPerView = getCardsPerView();
        const maxIndex = Math.max(0, cards.length - cardsPerView);
        currentIndex = Math.min(maxIndex, currentIndex + cardsPerView);
        updateCarousel();
    });

    window.addEventListener("resize", updateCarousel);
    updateCarousel();
}());

/* ── API Testing Navigation Handler ─────────────── */
(function () {
    function navigateToApiTesting(apiName) {
        if (!apiName) return;
        window.location.href = `api-testing.html?api=${encodeURIComponent(apiName)}`;
    }

    // Click handlers for Verification buttons in the carousel
    const carouselVerifyButtons = document.querySelectorAll(".dashboard-api-card .post-btn-verify");
    carouselVerifyButtons.forEach((button) => {
        button.addEventListener("click", (e) => {
            e.preventDefault();
            const card = button.closest(".dashboard-api-card");
            const apiName = card?.querySelector(".api-card-name")?.textContent.trim();
            navigateToApiTesting(apiName);
        });
    });

    // Click handlers for Verification buttons in the sidebar
    const sidebarVerifyButtons = document.querySelectorAll(".dashboard-api-list .post-btn-verify");
    sidebarVerifyButtons.forEach((button) => {
        button.addEventListener("click", (e) => {
            e.preventDefault();
            const listItem = button.closest("li");
            const apiName = listItem?.querySelector("span")?.textContent.trim();
            navigateToApiTesting(apiName);
        });
    });
}());
