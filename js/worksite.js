/* The worksite: a friendly password gate for projects still in progress.
   It keeps casual visitors out. It is not real security: this is a static
   site, so the content still ships with the page code.
   Once the password is entered, every locked project stays open for the
   rest of the visit. */
window.Worksite = (() => {
  // SHA-256 of "worksite:" + the password in lowercase, so the password
  // itself isn't sitting in the code in plain text
  const HASH = "6d3a3ca9e7aad6ab354c8f45ec040959dab764ffe3e8c4a9a14bff611fb090a5";
  const KEY = "worksite-open";

  const isOpen = () => {
    try { if (sessionStorage.getItem(KEY) === "1") return true; } catch (e) { /* storage blocked */ }
    return window.name === KEY; // survives a reload in the same tab, even without storage
  };
  const remember = () => {
    try { sessionStorage.setItem(KEY, "1"); } catch (e) { /* storage blocked */ }
    window.name = KEY;
  };

  async function check(pw) {
    const text = "worksite:" + pw.trim().toLowerCase();
    if (window.crypto && crypto.subtle) {
      const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
      const hex = [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
      return hex === HASH;
    }
    return false;
  }

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  /* Draws the gate into `container`; calls onOpen() after the right password. */
  function gate(container, title, onOpen, about = {}) {
    const box = el("section", "worksite");
    box.setAttribute("aria-labelledby", "worksite-title");
    const tape = el("div", "worksite-tape");
    tape.setAttribute("aria-hidden", "true");
    const sign = el("div", "worksite-sign");
    sign.append(
      el("p", "worksite-kicker", "🚧 Hard hats on"),
      Object.assign(el("h1", "worksite-title", "Work in progress"), { id: "worksite-title" }),
    );
    // a small teaser of the idea, so visitors know what's being built
    if (about.teaser) {
      const card = el("div", "worksite-about");
      if (about.kind) card.append(el("p", "worksite-kind", about.kind));
      card.append(el("p", "worksite-name", title || ""), el("p", "worksite-teaser", about.teaser));
      sign.append(card);
    }
    sign.append(el("p", "worksite-text", title ? `${title} is still under construction. Enter the password to enter the worksite.` : "Enter the password to enter the worksite."));
    const form = el("form", "worksite-form");
    const input = el("input", "worksite-input");
    input.type = "password";
    input.placeholder = "password";
    input.autocomplete = "off";
    input.setAttribute("aria-label", "Password");
    const btn = el("button", "worksite-btn", "Enter worksite →");
    btn.type = "submit";
    const msg = el("p", "worksite-msg");
    msg.setAttribute("role", "status");
    form.append(input, btn);
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!input.value.trim()) { msg.textContent = "Type the password first."; return; }
      if (await check(input.value)) {
        remember();
        msg.textContent = "Welcome to the worksite ✓";
        box.classList.add("open");
        setTimeout(onOpen, 450);
      } else {
        msg.textContent = "Not quite. Hard hats and passwords required.";
        box.classList.remove("shake"); void box.offsetWidth; box.classList.add("shake");
        input.select();
      }
    });
    input.addEventListener("input", () => { msg.textContent = ""; });
    sign.append(form, msg);
    box.append(tape, sign, tape.cloneNode());
    container.append(box);
    setTimeout(() => input.focus(), 50);
  }

  return { isOpen, gate };
})();
