/**
 * Bold Swiss Portfolio Application
 * Zero-dependency, file:// & GitHub Pages compatible, WCAG 2.1 AA focused.
 */

(function () {
  "use strict";

  var data = window.PORTFOLIO_DATA;
  if (!data) {
    console.error("PORTFOLIO_DATA not found. Ensure data/portfolio.js loads before js/app.js.");
    return;
  }

  var state = {
    activeFilter: "All",
    activeProjectId: null,
    lastFocusedElement: null,
  };

  /* --------------------------------------------------------------------------
     Safe DOM Helper
     -------------------------------------------------------------------------- */
  function el(tag, props, children) {
    var node = document.createElement(tag);
    if (props) {
      Object.keys(props).forEach(function (key) {
        var val = props[key];
        if (val === null || val === undefined) return;
        if (key === "className") {
          node.className = val;
        } else if (key === "text") {
          node.textContent = val;
        } else if (key === "onclick" && typeof val === "function") {
          node.addEventListener("click", val);
        } else if (key.indexOf("aria-") === 0 || key.indexOf("data-") === 0 || key === "role" || key === "type" || key === "href" || key === "target" || key === "rel" || key === "id") {
          node.setAttribute(key, String(val));
        } else {
          node[key] = val;
        }
      });
    }
    if (children) {
      var list = Array.isArray(children) ? children : [children];
      list.forEach(function (child) {
        if (child === null || child === undefined || child === false) return;
        if (typeof child === "string") {
          node.appendChild(document.createTextNode(child));
        } else {
          node.appendChild(child);
        }
      });
    }
    return node;
  }

  function announce(message) {
    var region = document.getElementById("sr-status");
    if (!region) return;
    region.textContent = "";
    window.requestAnimationFrame(function () {
      region.textContent = message;
    });
  }

  /* --------------------------------------------------------------------------
     Resume CTA Helper (PDF file or clean Print-to-PDF fallback)
     -------------------------------------------------------------------------- */
  function configureResumeLink(linkEl) {
    if (!linkEl) return;
    var resumeUrl = (data.profile.resumeUrl || "").trim();
    var label = data.profile.resumeLabel || "Resume";

    if (!resumeUrl || resumeUrl.toLowerCase() === "print") {
      linkEl.setAttribute("href", "#print-resume");
      linkEl.removeAttribute("target");
      linkEl.removeAttribute("rel");
      linkEl.textContent = label + " (PDF) ↗";
      linkEl.addEventListener("click", function (e) {
        e.preventDefault();
        closeMobileMenu();
        window.print();
      });
    } else {
      linkEl.setAttribute("href", resumeUrl);
      linkEl.setAttribute("target", "_blank");
      linkEl.setAttribute("rel", "noopener noreferrer");
      linkEl.textContent = label + " ↗";
    }
  }

  /* --------------------------------------------------------------------------
     Copy Email with Accessible Feedback + file:// Fallback
     -------------------------------------------------------------------------- */
  function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        resolve();
      } catch (err) {
        reject(err);
      }
    });
  }

  function createCopyEmailButton(defaultLabel) {
    var email = data.profile.email;
    var timer = null;
    var btn = el("button", {
      type: "button",
      className: "btn btn-secondary",
      "aria-label": "Copy email address " + email,
      text: defaultLabel || "Copy Email",
    });

    btn.addEventListener("click", function () {
      copyTextToClipboard(email).then(
        function () {
          btn.textContent = "Copied ✓";
          btn.classList.add("is-copied");
          announce("Email address copied to clipboard: " + email);
          window.clearTimeout(timer);
          timer = window.setTimeout(function () {
            btn.textContent = defaultLabel || "Copy Email";
            btn.classList.remove("is-copied");
          }, 2200);
        },
        function () {
          window.location.href = "mailto:" + email;
        }
      );
    });

    return btn;
  }

  /* --------------------------------------------------------------------------
     Theme Manager (Light Default + Persisted Dark Mode)
     -------------------------------------------------------------------------- */
  function getCurrentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function applyTheme(theme, shouldAnnounce) {
    var isDark = theme === "dark";
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");

    try {
      localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
    } catch (e) {}

    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", isDark ? "#0a0a0a" : "#ffffff");
    }

    var toggleBtn = document.getElementById("theme-toggle");
    var icon = document.getElementById("theme-icon");
    var label = document.getElementById("theme-label");

    if (toggleBtn) {
      toggleBtn.setAttribute("aria-pressed", String(isDark));
      toggleBtn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    }
    if (icon) icon.textContent = isDark ? "☀" : "☾";
    if (label) label.textContent = isDark ? "Light" : "Dark";

    if (shouldAnnounce) {
      announce("Switched to " + (isDark ? "dark" : "light") + " mode");
    }
  }

  function toggleTheme() {
    applyTheme(getCurrentTheme() === "dark" ? "light" : "dark", true);
  }

  /* --------------------------------------------------------------------------
     Mobile Navigation Menu
     -------------------------------------------------------------------------- */
  function closeMobileMenu() {
    var mobileNav = document.getElementById("mobile-nav");
    var menuToggle = document.getElementById("menu-toggle");
    if (!mobileNav || !menuToggle) return;
    mobileNav.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "Menu";
  }

  function setupMobileMenu() {
    var mobileNav = document.getElementById("mobile-nav");
    var menuToggle = document.getElementById("menu-toggle");
    if (!mobileNav || !menuToggle) return;

    menuToggle.addEventListener("click", function () {
      var isOpen = !mobileNav.hidden;
      mobileNav.hidden = isOpen;
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.textContent = isOpen ? "Menu" : "Close";
    });

    var links = mobileNav.querySelectorAll("[data-mobile-link]");
    links.forEach(function (link) {
      link.addEventListener("click", closeMobileMenu);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 768) {
        closeMobileMenu();
      }
    });
  }

  /* --------------------------------------------------------------------------
     Render: Meta, Masthead & Hero
     -------------------------------------------------------------------------- */
  function renderProfile() {
    if (data.meta && data.meta.title) {
      document.title = data.meta.title;
    }
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && data.meta && data.meta.description) {
      metaDesc.setAttribute("content", data.meta.description);
    }

    var brand = document.getElementById("brand-name");
    if (brand) {
      var span = brand.querySelector("span:last-child");
      if (span) span.textContent = data.profile.name;
    }

    configureResumeLink(document.getElementById("header-resume"));
    configureResumeLink(document.getElementById("mobile-resume"));

    var roleEl = document.getElementById("hero-role");
    if (roleEl) roleEl.textContent = data.profile.role;

    var headlineEl = document.getElementById("hero-headline");
    if (headlineEl && Array.isArray(data.profile.headlineLines)) {
      headlineEl.textContent = "";
      data.profile.headlineLines.forEach(function (line, idx) {
        if (idx > 0) headlineEl.appendChild(document.createElement("br"));
        headlineEl.appendChild(document.createTextNode(line));
      });
      headlineEl.appendChild(el("span", { className: "accent-dot", text: "." }));
    }

    var summaryEl = document.getElementById("hero-summary");
    if (summaryEl) summaryEl.textContent = data.profile.summary;

    var availEl = document.getElementById("hero-availability");
    if (availEl) availEl.textContent = data.profile.availability;

    var locEl = document.getElementById("hero-location");
    if (locEl) locEl.textContent = data.profile.location;

    // Quick-Action Bar
    var actionBar = document.getElementById("action-bar");
    if (actionBar) {
      actionBar.textContent = "";
      var resumeBtn = el("a", { className: "btn btn-primary", href: "#resume" });
      configureResumeLink(resumeBtn);
      actionBar.appendChild(resumeBtn);

      actionBar.appendChild(createCopyEmailButton("Copy Email"));

      (data.profile.links || []).forEach(function (link) {
        actionBar.appendChild(
          el("a", {
            className: "btn btn-ghost",
            href: link.url,
            target: "_blank",
            rel: "noopener noreferrer",
            text: link.label + " ↗",
          })
        );
      });

      if (data.profile.email) {
        actionBar.appendChild(
          el("span", {
            className: "action-bar-email-hint",
            text: data.profile.email,
          })
        );
      }
    }
  }

  /* --------------------------------------------------------------------------
     Render: 01 / Selected Projects Index & Filters
     -------------------------------------------------------------------------- */
  function getProjectCategories() {
    var set = ["All"];
    (data.projects || []).forEach(function (proj) {
      (proj.categories || []).forEach(function (cat) {
        if (set.indexOf(cat) === -1) set.push(cat);
      });
    });
    return set;
  }

  function getFilteredProjects(category) {
    if (category === "All") return data.projects || [];
    return (data.projects || []).filter(function (proj) {
      return (proj.categories || []).indexOf(category) !== -1;
    });
  }

  function renderProjectFilters() {
    var container = document.getElementById("project-filters");
    if (!container) return;
    container.textContent = "";

    var categories = getProjectCategories();
    categories.forEach(function (cat) {
      var count = getFilteredProjects(cat).length;
      var isActive = state.activeFilter === cat;
      var btn = el(
        "button",
        {
          type: "button",
          className: "filter-btn",
          "aria-pressed": String(isActive),
          onclick: function () {
            state.activeFilter = cat;
            renderProjectFilters();
            renderProjectsList();
            announce("Showing " + count + " " + cat + " projects");
          },
        },
        [
          el("span", { text: cat }),
          el("span", { className: "filter-count", text: "(" + count + ")" }),
        ]
      );
      container.appendChild(btn);
    });
  }

  function renderProjectsList() {
    var list = document.getElementById("projects-list");
    if (!list) return;
    list.textContent = "";

    var items = getFilteredProjects(state.activeFilter);
    if (!items.length) {
      list.appendChild(
        el("div", {
          className: "empty-state",
          role: "status",
          text: "No projects match this category yet.",
        })
      );
      return;
    }

    items.forEach(function (proj) {
      var row = el(
        "button",
        {
          type: "button",
          className: "project-row",
          "data-project-id": proj.id,
          "aria-label": "Inspect case study for " + proj.title + " — " + proj.subtitle,
          onclick: function () {
            openDrawer(proj.id, row);
          },
        },
        [
          // Col 1: Index (+ mobile year)
          el("div", { className: "project-row-top-mobile" }, [
            el("span", { className: "project-index", text: proj.index }),
            el("span", { className: "project-year-mobile", text: proj.year }),
          ]),

          // Col 2: Title, Italic Subtitle, Summary
          el("div", { className: "project-main" }, [
            el("div", { className: "project-title-line" }, [
              proj.title,
              proj.subtitle ? " — " : "",
              proj.subtitle ? el("span", { className: "project-subtitle", text: proj.subtitle }) : null,
            ]),
            el("p", { className: "project-summary", text: proj.summary }),
          ]),

          // Col 3: Impact + Stack Tags
          el("div", { className: "project-meta-col" }, [
            el("span", { className: "project-impact", text: proj.impact }),
            el(
              "div",
              { className: "project-stack" },
              (proj.stack || []).slice(0, 4).map(function (tech) {
                return el("span", { className: "stack-tag", text: tech });
              })
            ),
          ]),

          // Col 4: Year + Inspect Cue
          el("div", { className: "project-action-col" }, [
            el("span", { className: "project-year-desktop", text: proj.year }),
            el("span", { className: "project-inspect", text: "Case Study ↗" }),
          ]),
        ]
      );

      list.appendChild(row);
    });
  }

  /* --------------------------------------------------------------------------
     Render: 02 / Experience & Education Timeline
     -------------------------------------------------------------------------- */
  function renderExperience() {
    var expList = document.getElementById("experience-list");
    if (expList) {
      expList.textContent = "";
      (data.experience || []).forEach(function (role) {
        var item = el("article", { className: "timeline-item" }, [
          el("div", { className: "timeline-aside" }, [
            el("span", { className: "timeline-period", text: role.period }),
            role.location ? el("span", { className: "timeline-location", text: role.location }) : null,
          ]),
          el("div", { className: "timeline-content" }, [
            el("h3", { className: "timeline-heading" }, [
              role.company,
              " — ",
              el("span", { className: "serif-italic", text: role.role }),
            ]),
            el(
              "ul",
              { className: "timeline-bullets" },
              (role.highlights || []).map(function (bullet) {
                return el("li", { text: bullet });
              })
            ),
          ]),
        ]);
        expList.appendChild(item);
      });
    }

    var eduBlock = document.getElementById("education-block");
    var eduList = document.getElementById("education-list");
    if (eduList && eduBlock) {
      var education = data.education || [];
      if (!education.length) {
        eduBlock.hidden = true;
        return;
      }
      eduList.textContent = "";
      education.forEach(function (edu) {
        var item = el("article", { className: "timeline-item" }, [
          el("div", { className: "timeline-aside" }, [
            el("span", { className: "timeline-period", text: edu.period }),
          ]),
          el("div", { className: "timeline-content" }, [
            el("h4", { className: "timeline-heading" }, [
              edu.institution,
              " — ",
              el("span", { className: "serif-italic", text: edu.credential }),
            ]),
            edu.details ? el("p", { className: "timeline-paragraph", text: edu.details }) : null,
          ]),
        ]);
        eduList.appendChild(item);
      });
    }
  }

  /* --------------------------------------------------------------------------
     Render: 03 / Grouped Technical Skills Matrix
     -------------------------------------------------------------------------- */
  function renderSkills() {
    var grid = document.getElementById("skills-grid");
    if (!grid) return;
    grid.textContent = "";

    (data.skills || []).forEach(function (group) {
      var col = el("div", { className: "skill-column" }, [
        el("h3", { className: "skill-group-title", text: group.group }),
        el(
          "ul",
          { className: "skill-list" },
          (group.items || []).map(function (skill) {
            return el("li", { className: "skill-item" }, [
              el("span", { className: "skill-dash", "aria-hidden": "true", text: "—" }),
              el("span", { text: skill }),
            ]);
          })
        ),
      ]);
      grid.appendChild(col);
    });
  }

  /* --------------------------------------------------------------------------
     Render: 04 / About & Footer
     -------------------------------------------------------------------------- */
  function renderAboutAndFooter() {
    var narrative = document.getElementById("about-narrative");
    if (narrative && data.about) {
      narrative.textContent = "";
      (data.about.narrative || []).forEach(function (para) {
        narrative.appendChild(el("p", { text: para }));
      });
    }

    var facts = document.getElementById("about-facts");
    if (facts && data.about) {
      facts.textContent = "";
      (data.about.facts || []).forEach(function (fact) {
        facts.appendChild(
          el("div", { className: "fact-row" }, [
            el("dt", { className: "fact-label", text: fact.label }),
            el("dd", { className: "fact-value", text: fact.value }),
          ])
        );
      });
    }

    // Footer actions
    var footerActions = document.getElementById("footer-actions");
    if (footerActions) {
      footerActions.textContent = "";
      footerActions.appendChild(createCopyEmailButton("Copy Email"));
      var mailtoBtn = el("a", {
        className: "btn btn-primary",
        href: "mailto:" + data.profile.email,
        text: "Email Directly ↗",
      });
      footerActions.appendChild(mailtoBtn);
    }

    var copyright = document.getElementById("footer-copyright");
    if (copyright) {
      var year = new Date().getFullYear();
      copyright.textContent = "© " + year + " " + data.profile.name;
    }

    var footerLinks = document.getElementById("footer-links");
    if (footerLinks) {
      footerLinks.textContent = "";
      (data.profile.links || []).forEach(function (link) {
        footerLinks.appendChild(
          el("a", {
            className: "footer-link",
            href: link.url,
            target: "_blank",
            rel: "noopener noreferrer",
            text: link.label + " ↗",
          })
        );
      });
      footerLinks.appendChild(
        el("a", {
          className: "footer-link",
          href: "#top",
          text: "Back to Top ↑",
        })
      );
    }
  }

  /* --------------------------------------------------------------------------
     Slide-Over Case-Study Drawer (Accessible Focus Trap + Deep Link Hash)
     -------------------------------------------------------------------------- */
  function getFocusableInDrawer() {
    var panel = document.getElementById("drawer-panel");
    if (!panel) return [];
    return Array.prototype.slice.call(
      panel.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
    );
  }

  function openDrawer(projectId, triggerEl) {
    var project = (data.projects || []).find(function (p) {
      return p.id === projectId;
    });
    if (!project) return;

    var drawer = document.getElementById("case-drawer");
    var kicker = document.getElementById("drawer-kicker");
    var body = document.getElementById("drawer-body");
    var footer = document.getElementById("drawer-footer");
    var closeBtn = document.getElementById("drawer-close");
    if (!drawer || !body || !footer) return;

    state.activeProjectId = project.id;
    state.lastFocusedElement = triggerEl || document.activeElement;

    if (kicker) {
      kicker.textContent = project.index + " · Case Study · " + project.year;
    }

    // Populate body
    body.textContent = "";
    var cs = project.caseStudy || {};

    body.appendChild(
      el("div", null, [
        el("h2", { id: "drawer-title", className: "drawer-title", text: project.title }),
        project.subtitle ? el("p", { className: "drawer-subtitle", text: project.subtitle }) : null,
      ])
    );

    if (Array.isArray(cs.metrics) && cs.metrics.length) {
      body.appendChild(
        el(
          "div",
          { className: "drawer-metrics" },
          cs.metrics.map(function (m) {
            return el("div", null, [
              el("div", { className: "metric-value", text: m.value }),
              el("div", { className: "metric-label", text: m.label }),
            ]);
          })
        )
      );
    }

    if (cs.problem) {
      body.appendChild(
        el("div", { className: "drawer-section" }, [
          el("h3", { className: "drawer-section-label", text: "The Problem" }),
          el("p", { className: "drawer-text", text: cs.problem }),
        ])
      );
    }

    if (Array.isArray(cs.architecture) && cs.architecture.length) {
      body.appendChild(
        el("div", { className: "drawer-section" }, [
          el("h3", { className: "drawer-section-label", text: "Architecture & Execution" }),
          el(
            "ul",
            { className: "timeline-bullets" },
            cs.architecture.map(function (point) {
              return el("li", { text: point });
            })
          ),
        ])
      );
    }

    if (Array.isArray(project.stack) && project.stack.length) {
      body.appendChild(
        el("div", { className: "drawer-section" }, [
          el("h3", { className: "drawer-section-label", text: "Technologies" }),
          el(
            "div",
            { className: "project-stack" },
            project.stack.map(function (tech) {
              return el("span", { className: "stack-tag", text: tech });
            })
          ),
        ])
      );
    }

    if (cs.lessons) {
      body.appendChild(
        el("div", { className: "drawer-section" }, [
          el("h3", { className: "drawer-section-label", text: "Key Takeaway" }),
          el("blockquote", { className: "drawer-lesson", text: cs.lessons }),
        ])
      );
    }

    // Populate footer links
    footer.textContent = "";
    var links = project.links || {};
    if (links.github) {
      footer.appendChild(
        el("a", {
          className: "btn btn-primary",
          href: links.github,
          target: "_blank",
          rel: "noopener noreferrer",
          text: "Source Code ↗",
        })
      );
    }
    if (links.demo) {
      footer.appendChild(
        el("a", {
          className: "btn btn-secondary",
          href: links.demo,
          target: "_blank",
          rel: "noopener noreferrer",
          text: "Live Demo ↗",
        })
      );
    }
    if (!links.github && !links.demo) {
      footer.appendChild(
        el("button", {
          type: "button",
          className: "btn btn-secondary",
          text: "Close Case Study",
          onclick: closeDrawer,
        })
      );
    }

    drawer.hidden = false;
    document.body.classList.add("drawer-open");
    body.scrollTop = 0;

    // Trigger transition on next frame
    window.requestAnimationFrame(function () {
      drawer.classList.add("is-open");
    });

    if (closeBtn) {
      closeBtn.focus();
    }

    // Update URL hash cleanly without scroll jump
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, "", "#project-" + project.id);
    }
  }

  function closeDrawer() {
    var drawer = document.getElementById("case-drawer");
    if (!drawer || drawer.hidden) return;

    drawer.classList.remove("is-open");
    document.body.classList.remove("drawer-open");
    state.activeProjectId = null;

    var reduceMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    window.setTimeout(
      function () {
        drawer.hidden = true;
        if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
          state.lastFocusedElement.focus();
        }
      },
      reduceMotion ? 0 : 220
    );

    if (window.history && window.history.replaceState && window.location.hash.indexOf("#project-") === 0) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }

  function setupDrawerAndKeyboard() {
    var backdrop = document.getElementById("drawer-backdrop");
    var closeBtn = document.getElementById("drawer-close");
    if (backdrop) backdrop.addEventListener("click", closeDrawer);
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);

    document.addEventListener("keydown", function (e) {
      var drawer = document.getElementById("case-drawer");
      var drawerOpen = drawer && !drawer.hidden;

      if (e.key === "Escape") {
        if (drawerOpen) {
          closeDrawer();
          return;
        }
        closeMobileMenu();
        return;
      }

      // Focus trap when drawer is open
      if (drawerOpen && e.key === "Tab") {
        var focusables = getFocusableInDrawer();
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
        return;
      }

      // Keyboard shortcut 'T' toggles theme (when not typing in inputs)
      if (
        !drawerOpen &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        (e.key === "t" || e.key === "T")
      ) {
        var tag = document.activeElement ? document.activeElement.tagName : "";
        if (tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
          toggleTheme();
        }
      }
    });

    // Deep-link support on initial load (#project-<id>)
    if (window.location.hash && window.location.hash.indexOf("#project-") === 0) {
      var targetId = window.location.hash.replace("#project-", "");
      openDrawer(targetId, null);
    }
  }

  /* --------------------------------------------------------------------------
     Active Section Highlighting (Desktop Masthead)
     -------------------------------------------------------------------------- */
  function setupActiveNavObserver() {
    if (!("IntersectionObserver" in window)) return;
    var sections = ["projects", "experience", "skills", "about"];
    var navLinks = {};
    sections.forEach(function (id) {
      var link = document.querySelector('.nav-link[data-nav="' + id + '"]');
      if (link) navLinks[id] = link;
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var id = entry.target.id;
            Object.keys(navLinks).forEach(function (key) {
              navLinks[key].classList.toggle("is-active", key === id);
            });
          }
        });
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
    );

    sections.forEach(function (id) {
      var section = document.getElementById(id);
      if (section) observer.observe(section);
    });
  }

  /* --------------------------------------------------------------------------
     Initialize
     -------------------------------------------------------------------------- */
  function init() {
    applyTheme(getCurrentTheme(), false);

    var themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) themeBtn.addEventListener("click", toggleTheme);

    setupMobileMenu();
    renderProfile();
    renderProjectFilters();
    renderProjectsList();
    renderExperience();
    renderSkills();
    renderAboutAndFooter();
    setupDrawerAndKeyboard();
    setupActiveNavObserver();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
