/**
 * Configuración de contacto para Servicios Contables BLF SpA.
 *
 * Para recibir las consultas directamente en tu correo electrónico:
 * 1) Opción más rápida (FormSubmit): cambia `formEndpoint` por:
 *    "https://formsubmit.co/ajax/TU_CORREO@DOMINIO.CL"
 *    (la primera vez te llegará un correo de activación).
 * 2) Opción alternativa (Formspree): crea un formulario en formspree.io
 *    y pega tu URL en `formEndpoint`.
 */
const CONTACT_CONFIG = {
  businessName: "Servicios Contables BLF SpA",
  whatsappNumber: "56921828182",
  displayPhone: "+56 9 2182 8182",
  formEndpoint: "https://formspree.io/f/mrpkrgov",
};

document.addEventListener("DOMContentLoaded", () => {
  initYear();
  initHeaderScroll();
  initMobileMenu();
  initActiveNav();
  initScrollReveal();
  initContactForm();
});

function initYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function initHeaderScroll() {
  const header = document.getElementById("site-header");
  if (!header) return;

  const update = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  update();
  window.addEventListener("scroll", update, { passive: true });
}

function initMobileMenu() {
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("mobile-menu");
  if (!toggle || !menu) return;

  const setOpen = (isOpen) => {
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute(
      "aria-label",
      isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"
    );
    menu.hidden = !isOpen;
  };

  toggle.addEventListener("click", () => {
    const isExpanded = toggle.getAttribute("aria-expanded") === "true";
    setOpen(!isExpanded);
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setOpen(false);
    }
  });

  document.addEventListener("click", (event) => {
    if (
      !menu.hidden &&
      !menu.contains(event.target) &&
      !toggle.contains(event.target)
    ) {
      setOpen(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1024 && !menu.hidden) {
      setOpen(false);
    }
  });
}

function initActiveNav() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  if (!sections.length || !navLinks.length) return;

  const setActive = (id) => {
    navLinks.forEach((link) => {
      const matches = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("active", matches);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visible.length > 0) {
        setActive(visible[0].target.id);
      }
    },
    {
      rootMargin: "-25% 0px -55% 0px",
      threshold: [0.1, 0.35, 0.6],
    }
  );

  sections.forEach((section) => observer.observe(section));
}

function initScrollReveal() {
  const items = Array.from(document.querySelectorAll(".reveal"));
  if (!items.length) return;

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReduced || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const revealVisibleAndAbove = () => {
    const cutoff = window.innerHeight + 60;
    items.forEach((el) => {
      if (el.classList.contains("is-visible")) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < cutoff) {
        el.classList.add("is-visible");
      }
    });
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: "0px 0px 40px 0px" }
  );

  items.forEach((el) => observer.observe(el));
  revealVisibleAndAbove();
  window.addEventListener("hashchange", () => {
    setTimeout(revealVisibleAndAbove, 60);
  });
  window.addEventListener("scroll", revealVisibleAndAbove, { passive: true });
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  const emailBtn = document.getElementById("submit-email-btn");
  const whatsappBtn = document.getElementById("submit-whatsapp-btn");
  const feedback = document.getElementById("form-feedback");

  if (!form || !emailBtn || !whatsappBtn || !feedback) return;

  const fields = {
    nombre: document.getElementById("nombre"),
    correo: document.getElementById("correo"),
    telefono: document.getElementById("telefono"),
    etapa: document.getElementById("etapa"),
    servicio: document.getElementById("servicio"),
    mensaje: document.getElementById("mensaje"),
  };

  const errors = {
    nombre: document.getElementById("error-nombre"),
    correo: document.getElementById("error-correo"),
    telefono: document.getElementById("error-telefono"),
    mensaje: document.getElementById("error-mensaje"),
  };

  const clearError = (key) => {
    if (fields[key]) fields[key].classList.remove("is-invalid");
    if (errors[key]) errors[key].textContent = "";
  };

  const setError = (key, message) => {
    if (fields[key]) fields[key].classList.add("is-invalid");
    if (errors[key]) errors[key].textContent = message;
  };

  ["nombre", "correo", "telefono", "mensaje"].forEach((key) => {
    fields[key]?.addEventListener("input", () => clearError(key));
  });

  const getValues = () => ({
    nombre: fields.nombre.value.trim(),
    correo: fields.correo.value.trim(),
    telefono: fields.telefono.value.trim(),
    etapa: fields.etapa.value,
    servicio: fields.servicio.value,
    mensaje: fields.mensaje.value.trim(),
  });

  const validate = ({ requireEmail = true } = {}) => {
    ["nombre", "correo", "telefono", "mensaje"].forEach(clearError);
    const values = getValues();
    let firstInvalid = null;

    if (values.nombre.length < 2) {
      setError("nombre", "Ingresa tu nombre completo.");
      firstInvalid = firstInvalid || fields.nombre;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (requireEmail || values.correo.length > 0) {
      if (!emailRegex.test(values.correo)) {
        setError("correo", "Ingresa un correo electrónico válido.");
        firstInvalid = firstInvalid || fields.correo;
      }
    }

    if (values.telefono.length > 0) {
      const digitsOnly = values.telefono.replace(/\D/g, "");
      if (digitsOnly.length < 8) {
        setError(
          "telefono",
          "Ingresa un número válido (ej. +56 9 2182 8182)."
        );
        firstInvalid = firstInvalid || fields.telefono;
      }
    }

    if (values.mensaje.length < 10) {
      setError(
        "mensaje",
        "Cuéntanos brevemente tu consulta (mínimo 10 caracteres)."
      );
      firstInvalid = firstInvalid || fields.mensaje;
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return null;
    }

    return values;
  };

  const buildSummaryText = (values) => {
    const lines = [
      `Hola, escribo a ${CONTACT_CONFIG.businessName}.`,
      `Nombre: ${values.nombre}`,
    ];
    if (values.correo) lines.push(`Correo: ${values.correo}`);
    if (values.telefono) lines.push(`Teléfono: ${values.telefono}`);
    lines.push(`Etapa: ${values.etapa}`);
    lines.push(`Servicio de interés: ${values.servicio}`);
    lines.push(`Consulta: ${values.mensaje}`);
    return lines.join("\n");
  };

  const buildWhatsappUrl = (text) =>
    `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      text
    )}`;

  const renderFeedback = ({
    title,
    message,
    isError = false,
    summary = "",
    whatsappUrl = "",
  }) => {
    feedback.classList.toggle("is-error", isError);
    feedback.replaceChildren();

    const titleEl = document.createElement("h3");
    titleEl.className = "feedback-title";
    titleEl.textContent = title;
    feedback.appendChild(titleEl);

    const textEl = document.createElement("p");
    textEl.className = "feedback-text";
    textEl.textContent = message;
    feedback.appendChild(textEl);

    if (summary) {
      const summaryEl = document.createElement("div");
      summaryEl.className = "feedback-summary";
      summaryEl.textContent = summary;
      feedback.appendChild(summaryEl);
    }

    if (whatsappUrl || summary) {
      const actions = document.createElement("div");
      actions.className = "feedback-actions";

      if (whatsappUrl) {
        const waLink = document.createElement("a");
        waLink.className = "btn btn-primary btn-sm";
        waLink.href = whatsappUrl;
        waLink.target = "_blank";
        waLink.rel = "noopener noreferrer";
        waLink.textContent = "Enviar por WhatsApp ahora";
        actions.appendChild(waLink);
      }

      if (summary) {
        const copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.className = "btn btn-outline btn-sm";
        copyBtn.textContent = "Copiar resumen";
        copyBtn.addEventListener("click", async () => {
          try {
            await navigator.clipboard.writeText(summary);
            copyBtn.textContent = "Resumen copiado";
          } catch {
            copyBtn.textContent = "Selecciona y copia el texto";
          }
          setTimeout(() => {
            copyBtn.textContent = "Copiar resumen";
          }, 2600);
        });
        actions.appendChild(copyBtn);
      }

      feedback.appendChild(actions);
    }

    feedback.hidden = false;
    feedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const values = validate({ requireEmail: true });
    if (!values) return;

    const summary = buildSummaryText(values);
    const waUrl = buildWhatsappUrl(summary);

    // Si hay un endpoint configurado (FormSubmit / Formspree), envía directo al correo.
    if (CONTACT_CONFIG.formEndpoint) {
      const originalText = emailBtn.textContent.trim();
      emailBtn.disabled = true;
      emailBtn.textContent = "Enviando...";

      try {
        const response = await fetch(CONTACT_CONFIG.formEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            _subject: `Nueva consulta web — ${values.nombre}`,
            _replyto: values.correo,
            Nombre: values.nombre,
            Correo: values.correo,
            Teléfono: values.telefono || "No indicado",
            Etapa: values.etapa,
            Servicio: values.servicio,
            Consulta: values.mensaje,
          }),
        });

        if (!response.ok) {
          throw new Error("Respuesta no válida del servidor");
        }

        form.reset();
        renderFeedback({
          title: `Gracias, ${values.nombre}. Tu consulta fue enviada.`,
          message:
            "Recibimos tus datos correctamente y nos pondremos en contacto contigo a la brevedad.",
          whatsappUrl: waUrl,
        });
      } catch {
        renderFeedback({
          title: "No pudimos enviar el correo en este momento",
          message: `Puedes enviarnos tu consulta directamente por WhatsApp al ${CONTACT_CONFIG.displayPhone} o copiar el resumen aquí abajo.`,
          isError: true,
          summary,
          whatsappUrl: waUrl,
        });
      } finally {
        emailBtn.disabled = false;
        emailBtn.textContent = originalText;
      }
      return;
    }

    // Sin endpoint de correo configurado todavía: muestra confirmación honesta y acceso directo a WhatsApp.
    renderFeedback({
      title: `Listo, ${values.nombre}. Preparamos tu consulta.`,
      message: `El envío directo por correo se activará al configurar tu casilla en el sitio. Mientras tanto, puedes enviarnos este resumen en un clic por WhatsApp al ${CONTACT_CONFIG.displayPhone} o copiarlo.`,
      summary,
      whatsappUrl: waUrl,
    });
  });

  whatsappBtn.addEventListener("click", () => {
    const values = validate({ requireEmail: false });
    if (!values) return;

    const summary = buildSummaryText(values);
    const waUrl = buildWhatsappUrl(summary);

    window.open(waUrl, "_blank", "noopener,noreferrer");
    renderFeedback({
      title: "Abriendo WhatsApp con tu consulta",
      message: `Si no se abrió automáticamente, usa el botón de abajo para enviarla al ${CONTACT_CONFIG.displayPhone}.`,
      summary,
      whatsappUrl: waUrl,
    });
  });
}
