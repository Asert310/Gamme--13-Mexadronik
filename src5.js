(() => {
  "use strict";

  const KEY = "website_autosave_v1";
  const fields = 'input:not([type="password"]):not([type="file"]), textarea, select';

  function save() {
    const data = {};

    document.querySelectorAll(fields).forEach((el, i) => {
      if (el.type === "checkbox" || el.type === "radio") {
        data[i] = { type: el.type, checked: el.checked };
      } else {
        data[i] = { value: el.value };
      }
    });

    try {
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch (e) {
      console.warn("Automatisches Speichern nicht möglich:", e);
    }
  }

  function restore() {
    try {
      const data = JSON.parse(localStorage.getItem(KEY) || "{}");
      document.querySelectorAll(fields).forEach((el, i) => {
        if (!(i in data)) return;

        if (el.type === "checkbox" || el.type === "radio") {
          el.checked = Boolean(data[i].checked);
        } else if ("value" in data[i]) {
          el.value = data[i].value;
        }
      });
    } catch (e) {
      console.warn("Gespeicherte Daten konnten nicht geladen werden:", e);
    }
  }

  restore();

  document.addEventListener("input", save);
  document.addEventListener("change", save);

  window.addEventListener("pagehide", save);
})();