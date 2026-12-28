// Lightweight embeddable waitlist widget for Trailblaiz.
// Looks for <script src="/widgets/custom-widget.js" ...data-*> tags
// and renders a small email form in-place that posts to Kit.

(function () {
  var REF_STORAGE_KEY = "trailblaiz_ref";

  function captureReferralFromUrl() {
    try {
      var ref = new URLSearchParams(window.location.search).get("ref");
      if (ref) sessionStorage.setItem(REF_STORAGE_KEY, ref);
    } catch (e) {}
  }

  function getStoredReferral() {
    try {
      return sessionStorage.getItem(REF_STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function createWidget(scriptEl) {
    if (scriptEl.getAttribute("data-tb-widget-mounted")) return;
    scriptEl.setAttribute("data-tb-widget-mounted", "1");
    var dataset = scriptEl.dataset || {};
    var kitDirect = dataset.kitDirect === "true";
    var kitFormId = dataset.kitFormId || "";
    var kitApiKey = dataset.kitApiKey || "";
    var kitFormPost = dataset.kitFormPost === "true";
    var kitFormPostId = dataset.kitFormPostId || "";
    var subscribeUrl = dataset.subscribeUrl || "";
    if (!kitDirect && !kitFormPost && !subscribeUrl) return;
    if (kitDirect && (!kitFormId || !kitApiKey)) return;
    if (kitFormPost && !kitFormPostId) return;

    var referralTagId = (dataset.referralTagId || "").trim();

    var title = dataset.title || "Sign up for waitlist";
    var successTitle = dataset.successTitle || "Successfully signed up!";
    var buttonText = dataset.buttonText || "Sign Up";
    var inputPlaceholder = dataset.inputPlaceholder || "Enter your email";

    var bg = dataset.backgroundColor || "#ffffff";
    var bgOpacity = Number(dataset.backgroundOpacity || "1");
    var borderColor = dataset.borderColor || "#d1d5db";
    var fontColor = dataset.fontColor || "#111827";
    var buttonColor = dataset.buttonColor || "#FF8B38";
    var buttonFontColor = dataset.buttonFontColor || "#ffffff";
    var buttonBorderColor = dataset.buttonBorderColor || "";
    var buttonHoverColor = dataset.buttonHoverColor || "";
    var inputBackgroundColor = dataset.inputBackgroundColor || "";
    var inputFontColor = dataset.inputFontColor || "";
    var boxShadow = dataset.boxShadow || "0 18px 45px rgba(15,23,42,0.35)";
    var borderRadius = (dataset.borderRadius || "8") + "px";

    var wrapper = document.createElement("div");
    wrapper.className = "trailblaiz-waitlist-widget";
    wrapper.style.backgroundColor = bg;
    wrapper.style.opacity = String(bgOpacity);
    wrapper.style.border = "1px solid " + borderColor;
    wrapper.style.borderRadius = borderRadius;
    wrapper.style.padding = "16px";
    wrapper.style.boxSizing = "border-box";
    wrapper.style.color = fontColor;
    wrapper.style.fontFamily =
      '-apple-system, system-ui, BlinkMacSystemFont, "SF Pro Text", sans-serif';
    wrapper.style.boxShadow = boxShadow;

    var heading = document.createElement("div");
    heading.textContent = title;
    heading.style.fontWeight = "600";
    heading.style.fontSize = (dataset.fontSizeTitle || "20") + "px";
    heading.style.marginBottom = "8px";
    wrapper.appendChild(heading);

    var message = document.createElement("div");
    message.style.fontSize = (dataset.fontSizeBody || "14") + "px";
    message.style.opacity = "0.8";
    message.style.marginBottom = "10px";
    message.textContent = "";
    wrapper.appendChild(message);

    var form = document.createElement("form");
    form.style.display = "flex";
    form.style.flexDirection = "row";
    form.style.gap = "8px";

    var input = document.createElement("input");
    input.type = "email";
    input.required = true;
    input.placeholder = inputPlaceholder;
    input.style.flex = "1";
    input.style.height = "40px";
    input.style.padding = "0 10px";
    input.style.borderRadius = borderRadius;
    input.style.border = "1px solid " + borderColor;
    input.style.fontSize = "14px";
    input.style.outline = "none";
    input.style.boxSizing = "border-box";
    if (inputBackgroundColor) input.style.backgroundColor = inputBackgroundColor;
    input.style.color = inputFontColor || fontColor;

    var button = document.createElement("button");
    button.type = "submit";
    button.textContent = buttonText;
    button.style.height = "40px";
    button.style.padding = "0 14px";
    button.style.borderRadius = borderRadius;
    button.style.border = buttonBorderColor ? "1px solid " + buttonBorderColor : "none";
    button.style.cursor = "pointer";
    button.style.backgroundColor = buttonColor;
    button.style.color = buttonFontColor;
    button.style.fontWeight = "600";
    button.style.fontSize = "14px";
    button.style.whiteSpace = "nowrap";

    if (buttonHoverColor) {
      button.addEventListener("mouseenter", function () {
        if (!button.disabled) button.style.backgroundColor = buttonHoverColor;
      });
      button.addEventListener("mouseleave", function () {
        if (!button.disabled) button.style.backgroundColor = buttonColor;
      });
    }

    var honeypot = document.createElement("input");
    honeypot.type = "text";
    honeypot.name = "website";
    honeypot.tabIndex = -1;
    honeypot.autocomplete = "off";
    honeypot.setAttribute("aria-hidden", "true");
    honeypot.style.position = "absolute";
    honeypot.style.left = "-9999px";
    honeypot.style.width = "1px";
    honeypot.style.height = "1px";
    honeypot.style.opacity = "0";

    form.appendChild(input);
    form.appendChild(button);
    form.appendChild(honeypot);

    function shouldApplyReferralTag() {
      return !!(getStoredReferral() && referralTagId);
    }

    var referralTagInput = document.createElement("input");
    referralTagInput.type = "hidden";
    referralTagInput.name = "tags[]";
    referralTagInput.value = referralTagId;
    referralTagInput.style.display = "none";
    if (shouldApplyReferralTag()) form.appendChild(referralTagInput);

    wrapper.appendChild(form);

    var parent = scriptEl.parentNode;
    if (parent) {
      parent.insertBefore(wrapper, scriptEl);
    }

    function setState(type, text) {
      message.textContent = text || "";
      if (!text) {
        message.style.display = "none";
        return;
      }
      message.style.display = "block";
      if (type === "error") {
        message.style.color = "#f97373";
      } else if (type === "success") {
        message.style.color = dataset.successColor || "#16a34a";
      } else {
        message.style.color = fontColor;
      }
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = (input.value || "").trim();
      if (!email) {
        setState("error", "Please enter an email.");
        return;
      }

      button.disabled = true;
      button.style.opacity = "0.7";
      setState("info", "Joining...");

      var request;
      if (kitDirect) {
        var payload = { api_key: kitApiKey, email: email };
        if (shouldApplyReferralTag()) {
          payload.tags = [Number.parseInt(referralTagId, 10)];
        }
        request = fetch(
          "https://api.convertkit.com/v3/forms/" +
            encodeURIComponent(kitFormId) +
            "/subscribe",
          {
            method: "POST",
            headers: { "Content-Type": "application/json; charset=utf-8" },
            body: JSON.stringify(payload),
          },
        );
      } else if (kitFormPost) {
        var params = new URLSearchParams();
        params.append("email_address", email);
        if (shouldApplyReferralTag()) params.append("tags[]", referralTagId);
        request = fetch(
          "https://app.kit.com/forms/" +
            encodeURIComponent(kitFormPostId) +
            "/subscriptions",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/x-www-form-urlencoded",
              Accept: "application/json",
            },
            body: params.toString(),
          },
        );
      } else {
        request = fetch(subscribeUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: email,
            website: honeypot.value || "",
          }),
        });
      }

      request
        .then(function (res) {
          return res.json().catch(function () {
            return {};
          });
        })
        .then(function (data) {
          var ok = false;
          if (kitDirect) {
            ok = !!(data && data.subscription);
          } else if (kitFormPost) {
            ok = !!(data && data.status === "success");
          } else {
            ok = !!(data && data.ok);
          }
          if (ok) {
            setState("success", successTitle);
            input.value = "";
            try {
              window.dispatchEvent(new CustomEvent("trailblaiz:joined"));
            } catch (e) {}
          } else {
            var msg =
              (data && data.error) ||
              (data && data.message) ||
              "Something went wrong. Please try again.";
            setState("error", msg);
          }
        })
        .catch(function () {
          setState("error", "Network error. Please try again.");
        })
        .finally(function () {
          button.disabled = false;
          button.style.opacity = "1";
        });
    });
  }

  function init() {
    captureReferralFromUrl();
    var scripts = document.querySelectorAll('script[src*="custom-widget.js"]');
    for (var i = 0; i < scripts.length; i++) {
      createWidget(scripts[i]);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
