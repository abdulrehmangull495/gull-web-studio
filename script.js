// Gull Web Studio v9. GMZ section order, own words. Projects are rendered from this array.
// Labels are honest: "Demo Website", "UI and Design Project", "Real Client Project".
// Adslitics is a UI and design project only. Never claim custom JavaScript logic,
// APIs or dynamic functionality for it.
// The site is a static HTML/CSS/JavaScript + Bootstrap 5 + Tailwind build.
// No React in the build, so it stays light and fast on Surge.

var projects = [
  {
    title: "Arecom",
    label: "React.js E-commerce Frontend",
    labelClass: "",
    description: "Online store frontend. Search, cart and dark mode.",
    tags: ["React.js", "JavaScript", "React Router", "Bootstrap 5", "CSS3"],
    live: "https://arecom.vercel.app/",
    image: "images/arecom.png"
  },
  {
    title: "Elahi Textile",
    label: "Real Client Project",
    labelClass: "tag-client",
    description: "Real client. Products on display. No checkout.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    live: "https://elahitextiles.com/",
    image: "images/elahi textiles.png",
    initial: "I"
  },

  {
    title: "Handyon",
    label: "Handyon Website",
    labelClass: "tag-Handyon",
    description: "Handyman demo. Booking through WhatsApp.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    live: "https://mcleaningservices.surge.sh/",
    image: "images/hydo.png",
    initial: ""
  },
  {
    title: "BrightSmile Dental Studio",
    label: "Dental Studio",
    labelClass: "tag-dental",
    description: "Dental clinic Studio. Online booking with WhatsApp.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    live: "https://brightsmilestudio.surge.sh/",
    image: "images/brightsmile.png"
  },
  {
    title: "Apex School Management",
    label: "School Management Website",
    labelClass: "",
    description: "School website. About page and contact.",
    tags: ["React.js", "CSS3"],
    live: "https://apex-school-ten.vercel.app/",
    image: "images/apex school.jpg"
  },
  {
    title: "Adslitics Dashboard",
    label: "UI and Design Project",
    labelClass: "",
    description: "Dashboard design. Static sample data.",
    tags: ["React.js", "CSS3", "Bootstrap 5"],
    live: "https://adsliticsdash.vercel.app/",
    image: "images/adslitics.png"
  },
  {
    title: "BR Architecture",
    label: "Architecture Landing Page",
    labelClass: "",
    description: "Architecture landing page. HTML, CSS and Bootstrap 5.",
    tags: ["HTML5", "CSS3", "Bootstrap 5"],
    live: "https://brarchitct.surge.sh/",
    image: "images/brarch.jpg"
  },
  {
    title: "Kitemens Landing Page",
    label: "Landing Page",
    labelClass: "",
    description: "Landing page. HTML, CSS and Bootstrap 5.",
    tags: ["HTML5", "CSS3", "Bootstrap 5"],
    live: "https://kitemens.surge.sh/",
    image: "images/kitemens.png"
  },
  {
    title: "Coffee Nest",
    label: "Multi-page Website",
    labelClass: "",
    description: "Multi-page website for a coffee shop.",
    tags: ["HTML5", "CSS3", "Bootstrap 5"],
    live: "https://coffeenest.surge.sh/",
    image: "images/coffeenest.jpg"
  },
  {
    title: "Inkomoko Dashboard",
    label: "Dashboard",
    labelClass: "",
    description: "Dashboard. HTML, CSS and Bootstrap 5.",
    tags: ["HTML5", "CSS3", "Bootstrap 5"],
    live: "https://inkomoko.surge.sh/",
    image: "images/inkomoko.png"
  },
  
  
];
function escapeHtml(text) {
  var div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function projectTagsHtml(project) {
  return project.tags.slice(0, 3).map(function (tag) {
    return "<span>" + escapeHtml(tag) + "</span>";
  }).join("");
}

function projectLinkHtml(project) {
  return project.live
    ? '<a class="text-link" href="' + escapeHtml(project.live) + '" target="_blank" rel="noopener">Live Preview</a>'
    : "";
}

function renderProjects() {
  var grid = document.getElementById("projectGrid");
  if (!grid) { return; }
  // One uniform grid: all 10 projects, 3 per row on desktop.
  // No full-width project rows.
  var html = "";
  projects.forEach(function (project) {
    var tagClass = project.labelClass ? "tag " + project.labelClass : "tag";
    var thumbHtml = project.image
      ? '<img class="work-img" src="' + escapeHtml(project.image) + '" alt="' + escapeHtml(project.title) + ' screenshot" loading="lazy">'
      : '<div class="work-placeholder"><span>' + escapeHtml(project.initial || "?") + "</span></div>";
    html += '<div class="col-md-6 col-lg-4 reveal">'
      + '<article class="card work-card h-100">'
      + thumbHtml
      + '<div class="work-body">'
      + '<span class="' + tagClass + '">' + escapeHtml(project.label) + "</span>"
      + "<h3>" + escapeHtml(project.title) + "</h3>"
      + '<p class="work-desc">' + escapeHtml(project.description) + "</p>"
      + '<p class="work-tags">' + projectTagsHtml(project) + "</p>"
      + projectLinkHtml(project)
      + "</div>"
      + "</article></div>";
  });
  grid.innerHTML = html;
}

(function () {
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  renderProjects();

  // Contact form: honest WhatsApp handoff. No backend, so nothing is
  // sent from this page. Send Message opens WhatsApp with all four
  // fields pre-filled, so the message comes straight to his WhatsApp.
  var form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var name = document.getElementById("contactName").value.trim();
      var email = document.getElementById("contactEmail").value.trim();
      var service = document.getElementById("contactService").value;
      var message = document.getElementById("contactMessage").value.trim();
      var note = document.getElementById("formNote");
      if (!name || !email || !message) {
        if (note) {
          note.textContent = "Please fill in your name, email address and project details first.";
        }
        return;
      }
      var text = "Hi Abdul, I want a website for my business."
        + "\nName: " + name
        + "\nEmail: " + email
        + "\nService Interested In: " + service
        + "\nProject: " + message;
      window.open("https://wa.me/923141458867?text=" + encodeURIComponent(text), "_blank", "noopener");
    });
  }

  var header = document.getElementById("siteHeader");
  if (header) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 10) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    }, { passive: true });
  }

  // Back to top: show only after scrolling down 400px, one click
  // takes the page straight to the top.
  var backToTop = document.getElementById("backToTop");
  if (backToTop) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 400) {
        backToTop.classList.add("visible");
      } else {
        backToTop.classList.remove("visible");
      }
    }, { passive: true });
    backToTop.addEventListener("click", function () {
      var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  // Mobile menu: plain-JavaScript toggle. No Bootstrap JS is loaded any
  // more, so the menu works even on a slow or blocked connection.
  // Desktop shows the menu always (see the #mainNav rules in style.css).
  var navToggle = document.getElementById("navToggle");
  var mainNav = document.getElementById("mainNav");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      var open = mainNav.classList.toggle("menu-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    mainNav.addEventListener("click", function (event) {
      if (event.target.tagName === "A") {
        mainNav.classList.remove("menu-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        mainNav.classList.remove("menu-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 992) {
        mainNav.classList.remove("menu-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Stats count-up: numeric stats (10, 10, 1) count up from 0 once
  // when the stats strip scrolls into view. "Direct" has no number
  // and is left exactly as it is. Reduced-motion users see the
  // final numbers at once, with no animation.
  var statNumbers = document.querySelectorAll(".stat strong[data-count]");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function runCountUp() {
    statNumbers.forEach(function (el) {
      var target = parseInt(el.getAttribute("data-count"), 10);
      var suffix = el.getAttribute("data-suffix") || "";
      if (reduceMotion || !target) {
        el.textContent = String(target) + suffix;
        return;
      }
      var start = null;
      var duration = 1400;
      function step(timestamp) {
        if (start === null) { start = timestamp; }
        var progress = Math.min((timestamp - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = String(Math.round(target * eased)) + suffix;
        if (progress < 1) { window.requestAnimationFrame(step); }
      }
      window.requestAnimationFrame(step);
    });
  }
  var statsStrip = document.querySelector(".stats-strip");
  if (statNumbers.length && statsStrip) {
    if (!("IntersectionObserver" in window)) {
      runCountUp();
    } else {
      var statsObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            runCountUp();
            statsObserver.disconnect();
          }
        });
      }, { threshold: 0.3 });
      statsObserver.observe(statsStrip);
    }
  }


  // Heavy text animation: split every h2 into word spans so each word
  // rises in turn when its section scrolls in (CSS .anim-word). The hero
  // h1 already has its own line spans, so it is left alone. No text is
  // changed: words are re-joined with single spaces, exactly as written.
  function splitHeadings() {
    document.querySelectorAll("h2").forEach(function (heading) {
      var words = heading.textContent.trim().split(/\s+/);
      if (words.length < 2) { return; }
      heading.innerHTML = words.map(function (word) {
        return '<span class="anim-word">' + escapeHtml(word) + "</span>";
      }).join(" ");
    });
  }

  // Staggered children: mark direct children of each .reveal with
  // .anim-child and a growing inline delay, so paragraphs, lists and
  // prices inside a section rise one after another. Cards, buttons,
  // tool chips, forms, figures and rows are skipped: their own hover
  // transforms (or their own reveal) must win.
  function addAnimChildren() {
    document.querySelectorAll(".reveal").forEach(function (el) {
      var index = 0;
      Array.prototype.forEach.call(el.children, function (child) {
        if (child.matches(".card, article, .tool-chip, form, figure, .row, .btn")) { return; }
        child.classList.add("anim-child");
        child.style.transitionDelay = (index * 0.30) + "s";
        index += 1;
      });
    });
  }

  // Footer has no .reveal classes in the HTML: give its columns and
  // bottom bar the same scroll-in animation as every other section.
  function addFooterReveals() {
    document.querySelectorAll(".footer-cols > div, .footer-bottom").forEach(function (el) {
      el.classList.add("reveal");
    });
  }

  // Hero parallax: the hero content drifts up slowly and fades a little
  // as the page scrolls, on a rAF loop. Transform and opacity only, and
  // switched off for reduced-motion users. No timers.
  function heroParallax() {
    var heroContent = document.querySelector(".hero .container");
    if (!heroContent || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { return; }
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) { return; }
      ticking = true;
      window.requestAnimationFrame(function () {
        var y = window.scrollY;
        if (y < 700) {
          heroContent.style.transform = "translateY(" + (y * 0.12) + "px)";
          heroContent.style.opacity = String(Math.max(0.35, 1 - y / 900));
        }
        ticking = false;
      });
    }, { passive: true });
  }

  splitHeadings();
  addFooterReveals();
  addAnimChildren();
  heroParallax();

  var items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("visible"); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var el = entry.target;
        observer.unobserve(el);
        // One by one: cards in the same row get 350ms apart, so they
        // never all appear at once even when they enter the viewport together.
        var siblings = el.parentElement ? el.parentElement.children : [];
        var idx = 0;
        for (var i = 0; i < siblings.length; i++) {
          if (siblings[i] === el) { idx = i; break; }
        }
        var delay = Math.min(idx, 9) * 350;
        setTimeout(function () { el.classList.add("visible"); }, delay);
      }
    });
  }, { threshold: 0.05, rootMargin: "0px 0px -80px 0px" });

  items.forEach(function (el) { observer.observe(el); });
})();
