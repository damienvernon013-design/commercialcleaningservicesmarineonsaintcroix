(function () {
  "use strict";

  var UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];
  var STORAGE_KEY = "qm_utm_params";

  function captureUtm() {
    var params = new URLSearchParams(window.location.search);
    var found = {};
    var hasAny = false;
    UTM_KEYS.forEach(function (key) {
      var value = params.get(key);
      if (value) {
        found[key] = value;
        hasAny = true;
      }
    });
    if (hasAny) {
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(found));
      } catch (e) {}
    }
  }

  function getStoredUtm() {
    try {
      var raw = sessionStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function buildUtmSource(stored) {
    if (!stored || !stored.utm_source) return "";
    var parts = [stored.utm_source];
    if (stored.utm_medium) parts.push(stored.utm_medium);
    if (stored.utm_campaign) parts.push(stored.utm_campaign);
    return parts.join(" / ").slice(0, 255);
  }

  function showStatus(form, message, isError) {
    var status = form.querySelector(".form-status");
    if (!status) {
      status = document.createElement("p");
      status.className = "form-status";
      form.appendChild(status);
    }
    status.textContent = message;
    status.style.color = isError ? "#c94a1e" : "#1a7a3c";
    status.style.marginTop = "10px";
    status.style.fontSize = "0.88rem";
  }

  function handleSubmit(event) {
    var form = event.target;
    if (!form.matches('form[action="/request-a-quote/"]')) return;

    event.preventDefault();

    var button = form.querySelector('button[type="submit"]');
    var originalLabel = button ? button.textContent : "";
    if (button) {
      button.disabled = true;
      button.textContent = "Sending...";
    }

    var formData = new FormData(form);
    var utm = getStoredUtm();

    var payload = {
      name: formData.get("name") || "",
      business: formData.get("business") || "",
      phone: formData.get("phone") || "",
      email: formData.get("email") || "",
      sqft: formData.get("sqft") || "",
      message: formData.get("message") || "",
      utm_source: buildUtmSource(utm),
    };

    fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then(function (res) {
        return res.json().then(function (data) {
          return { ok: res.ok, data: data };
        });
      })
      .then(function (result) {
        if (result.ok && result.data.ok) {
          form.reset();
          showStatus(form, "Thanks — we will call you back the next business day.", false);
        } else {
          showStatus(form, "Something went wrong. Please call (866) 958-8773.", true);
        }
      })
      .catch(function () {
        showStatus(form, "Something went wrong. Please call (866) 958-8773.", true);
      })
      .finally(function () {
        if (button) {
          button.disabled = false;
          button.textContent = originalLabel;
        }
      });
  }

  captureUtm();
  document.addEventListener("submit", handleSubmit, true);
})();
