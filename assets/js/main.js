// Mobile nav
const burger = document.getElementById("burger");
const panel = document.getElementById("mobile-panel");

if (burger && panel) {
  burger.addEventListener("click", () => {
    const isOpen = panel.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(isOpen));
  });

  panel.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      panel.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    });
  });
}

// Year
const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());

// Modals
const MODALS = {
  download: document.getElementById("waitlist-modal"),
  partner: document.getElementById("partner-modal"),
  contact: document.getElementById("contact-modal"),
};

function openModal(modal) {
  if (!modal) return;
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeModal(modal) {
  if (!modal) return;
  modal.classList.add("hidden");
}

function closeAllModals() {
  Object.values(MODALS).forEach((m) => m && m.classList.add("hidden"));
  document.body.style.overflow = "";
}

// Close + Open actions
document.addEventListener("click", (e) => {
  const el = e.target instanceof Element ? e.target : null;
  if (!el) return;

  // Close actions (overlay, X button, cancel buttons)
  const closeEl = el.closest("[data-close]");
  if (closeEl) {
    e.preventDefault();
    const id = closeEl.getAttribute("data-close");
    const modal = id ? document.getElementById(id) : null;
    closeModal(modal);

    const anyOpen = Object.values(MODALS).some(
      (m) => m && !m.classList.contains("hidden")
    );
    if (!anyOpen) document.body.style.overflow = "";
    return;
  }

  // Modal open actions
  const actionEl = el.closest("[data-action]");
  if (!actionEl) return;

  const action = actionEl.getAttribute("data-action");
  if (!action) return;

  // Only handle our modals (do not block other actions like legal)
  if (!["download", "partner", "contact"].includes(action)) return;

  e.preventDefault();
  closeAllModals();
  openModal(MODALS[action]);
});

// ESC closes modals
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeAllModals();
});

// ---------- Formspree submit (AJAX, no redirect) ----------
async function submitToFormspree(form, noteEl) {
  const endpoint = form.getAttribute("action");
  if (!endpoint) {
    if (noteEl) noteEl.textContent = "Fehler: Form action fehlt.";
    return { ok: false };
  }

  if (noteEl) noteEl.textContent = "Sende…";

  const submitBtn = form.querySelector('button[type="submit"]');
  if (submitBtn) submitBtn.disabled = true;

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    });

    if (res.ok) return { ok: true };

    // Attempt to read Formspree error message
    let msg = "Senden fehlgeschlagen. Bitte später erneut versuchen.";
    try {
      const data = await res.json();
      if (data?.errors?.length)
        msg = data.errors.map((e) => e.message).join(" ");
    } catch {}
    return { ok: false, msg };
  } catch {
    return { ok: false, msg: "Netzwerkfehler. Bitte Verbindung prüfen." };
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
}

function bindForm(formId, noteId, successText, modalKey) {
  const form = document.getElementById(formId);
  const note = document.getElementById(noteId);
  const modal = MODALS[modalKey];

  if (!form || !modal) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const result = await submitToFormspree(form, note);

    if (result.ok) {
      if (note) note.textContent = successText;
      form.reset();

      setTimeout(() => {
        closeModal(modal);
        const anyOpen = Object.values(MODALS).some(
          (m) => m && !m.classList.contains("hidden")
        );
        if (!anyOpen) document.body.style.overflow = "";
      }, 900);
    } else {
      if (note) note.textContent = result.msg || "Senden fehlgeschlagen.";
    }
  });
}

bindForm(
  "waitlist-form",
  "waitlist-note",
  "Danke! Du bist auf der Warteliste 🎉",
  "download"
);
bindForm(
  "partner-form",
  "partner-note",
  "Danke! Wir melden uns in Kürze ✅",
  "partner"
);
bindForm(
  "contact-form",
  "contact-note",
  "Danke! Nachricht wurde gesendet ✅",
  "contact"
);
