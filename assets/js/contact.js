/* =====================================================
   NexusForge Studio — Contact form
   ===================================================== */

(function () {
  "use strict";

  const LL = window.LL;
  const $ = LL.$;
  const site = window.SITE;
  const t = (key, vars) => (LL.i18n ? LL.i18n.t(key, vars) : key);

  const init = () => {
    const form = $("[data-contact-form]");
    if (!form) return;

    const status = $("[data-contact-status]");

    const showStatus = (message, type) => {
      if (!status) return;
      status.textContent = message;
      status.className = `contact-status is-${type}`;
      status.hidden = false;
    };

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const topic = String(data.get("topic") || "General");
      const message = String(data.get("message") || "").trim();

      if (!site.formEndpoint) {
        const subject = `[${site.brand}] ${topic} — ${name}`;
        const body = `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}\n`;
        window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        showStatus(t("contact.toastOpening"), "success");
        LL.ui.toast(t("contact.toastOpeningShort"));
        return;
      }

      const submit = $('button[type="submit"]', form);
      const submitLabel = submit ? $("[data-contact-submit-label]", submit) : null;
      if (submit) {
        submit.disabled = true;
        if (submitLabel) submitLabel.textContent = t("contact.sending");
      }

      try {
        const response = await fetch(site.formEndpoint, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: data,
        });

        if (!response.ok) throw new Error("Request failed");

        form.reset();
        showStatus(t("contact.sentStatus"), "success");
        LL.ui.toast(t("contact.toastSent"));
      } catch (error) {
        showStatus(t("contact.toastError", { email: site.email }), "error");
      } finally {
        if (submit) submit.disabled = false;
        if (submitLabel) submitLabel.textContent = t("contact.form.submit");
      }
    });

    const copyButton = $("[data-copy-email]");
    if (copyButton) {
      copyButton.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(site.email);
          LL.ui.toast(t("contact.toastCopied"));
        } catch (error) {
          LL.ui.toast(site.email);
        }
      });
    }
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
