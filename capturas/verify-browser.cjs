const { spawn } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const browser = String.raw`C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`;
const profile = path.join(__dirname, "capture-cdp-profile");
const baseUrl = "http://127.0.0.1:8000";
const port = 9347;
const edge = spawn(browser, [
  "--headless=new",
  "--disable-gpu",
  `--remote-debugging-port=${port}`,
  "--remote-allow-origins=*",
  `--user-data-dir=${profile}`,
  "--no-first-run",
  "--no-default-browser-check",
  "about:blank"
], { stdio: "ignore" });

let socket;
let nextId = 0;
const pending = new Map();
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url}: ${response.status}`);
  return response.json();
}

async function connect() {
  let target;
  let version;
  for (let attempt = 0; attempt < 80; attempt++) {
    try {
      target = (await getJson(`http://127.0.0.1:${port}/json/list`))
        .find(item => item.type === "page");
      version = await getJson(`http://127.0.0.1:${port}/json/version`);
      if (target) break;
    } catch {}
    await delay(250);
  }
  if (!target) throw new Error("Edge CDP target not found");

  await new Promise((resolve, reject) => {
    socket = new WebSocket(target.webSocketDebuggerUrl);
    socket.addEventListener("open", resolve);
    socket.addEventListener("error", reject);
  });
  socket.addEventListener("message", event => {
    const message = JSON.parse(event.data);
    if (!pending.has(message.id)) return;
    const request = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) request.reject(new Error(JSON.stringify(message.error)));
    else request.resolve(message.result);
  });
  return version;
}

function command(method, params = {}) {
  const id = ++nextId;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });
}

async function evaluate(expression) {
  const result = await command("Runtime.evaluate", {
    expression,
    returnByValue: true,
    awaitPromise: true
  });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
  return result.result.value;
}

async function waitForPage() {
  const ready = await evaluate(`new Promise(resolve => {
    const started = Date.now();
    (function check() {
      if (document.readyState === "complete" && document.querySelector("[data-theme-toggle]")) {
        return resolve(true);
      }
      if (Date.now() - started > 10000) return resolve(false);
      setTimeout(check, 100);
    })();
  })`);
  if (!ready) throw new Error("Page load timed out");
}

async function navigate(url) {
  await command("Page.navigate", { url });
  await waitForPage();
}

async function dispatchKey(key, code, keyCode, type, modifiers = 0, text) {
  const params = {
    type,
    key,
    code,
    windowsVirtualKeyCode: keyCode,
    nativeVirtualKeyCode: keyCode,
    modifiers
  };
  if (text) {
    params.text = text;
    params.unmodifiedText = text;
  }
  await command("Input.dispatchKeyEvent", params);
}

async function pressKey(key, code, keyCode, shift = false) {
  if (shift) await dispatchKey("Shift", "ShiftLeft", 16, "keyDown", 8);
  await dispatchKey(key, code, keyCode, "keyDown", shift ? 8 : 0, key === "Enter" ? "\r" : null);
  await dispatchKey(key, code, keyCode, "keyUp", shift ? 8 : 0);
  if (shift) await dispatchKey("Shift", "ShiftLeft", 16, "keyUp", 0);
}

function assert(condition, message) {
  if (!condition) throw new Error(`FAIL ${message}`);
  console.log(`PASS ${message}`);
}

async function testKeyboardAndThemePersistence() {
  await command("Emulation.setDeviceMetricsOverride", {
    width: 390, height: 844, deviceScaleFactor: 1, mobile: true,
    screenWidth: 390, screenHeight: 844
  });
  await navigate(`${baseUrl}/inicio.html`);
  await evaluate(`localStorage.setItem("edusdk-theme", "light")`);
  await command("Page.reload", { ignoreCache: true });
  await waitForPage();

  let state = JSON.parse(await evaluate(`JSON.stringify({
    theme: document.documentElement.dataset.theme,
    label: document.querySelector("[data-theme-label]").textContent
  })`));
  assert(state.theme === "light" && state.label === "Modo oscuro", "light theme label");

  await evaluate(`document.querySelector("[data-theme-toggle]").click()`);
  state = JSON.parse(await evaluate(`JSON.stringify({
    theme: document.documentElement.dataset.theme,
    label: document.querySelector("[data-theme-label]").textContent,
    pressed: document.querySelector("[data-theme-toggle]").getAttribute("aria-pressed"),
    stored: localStorage.getItem("edusdk-theme")
  })`));
  assert(state.theme === "dark" && state.label === "Modo claro"
    && state.pressed === "true" && state.stored === "dark", "dark toggle and persistence");

  await navigate(`${baseUrl}/bloques/bloque1/inicio.html`);
  state = JSON.parse(await evaluate(`JSON.stringify({
    theme: document.documentElement.dataset.theme,
    label: document.querySelector("[data-theme-label]").textContent
  })`));
  assert(state.theme === "dark" && state.label === "Modo claro", "theme persists across navigation");
  await command("Page.reload", { ignoreCache: true });
  await waitForPage();
  state = JSON.parse(await evaluate(`JSON.stringify({
    theme: document.documentElement.dataset.theme,
    label: document.querySelector("[data-theme-label]").textContent
  })`));
  assert(state.theme === "dark" && state.label === "Modo claro", "dark theme persists after reload");

  await navigate(`${baseUrl}/inicio.html`);
  await evaluate(`document.querySelector("[data-theme-toggle]").click()`);
  state = JSON.parse(await evaluate(`JSON.stringify({
    theme: document.documentElement.dataset.theme,
    label: document.querySelector("[data-theme-label]").textContent,
    stored: localStorage.getItem("edusdk-theme")
  })`));
  assert(state.theme === "light" && state.label === "Modo oscuro" && state.stored === "light",
    "light inverse action persists");

  let openerFocused = false;
  for (let attempt = 0; attempt < 40; attempt++) {
    await pressKey("Tab", "Tab", 9);
    if (await evaluate(`document.activeElement === document.querySelector("[data-brand-logos-open]")`)) {
      openerFocused = true;
      break;
    }
  }
  assert(openerFocused, "Tab reaches the footer logo opener");
  state = JSON.parse(await evaluate(`JSON.stringify({
    visible: document.querySelector("[data-brand-logos-open]").matches(":focus-visible"),
    outline: getComputedStyle(document.querySelector("[data-brand-logos-open]")).outlineWidth
  })`));
  assert(state.visible && state.outline === "3px", "keyboard focus ring is visible");

  await pressKey("Enter", "Enter", 13);
  let modal = JSON.parse(await evaluate(`JSON.stringify({
    open: document.querySelector("dialog").open,
    inside: document.querySelector("dialog").contains(document.activeElement)
  })`));
  assert(modal.open && modal.inside, "Enter opens the dialog and focuses within it");

  await pressKey("Tab", "Tab", 9);
  modal = JSON.parse(await evaluate(`JSON.stringify({
    open: document.querySelector("dialog").open,
    inside: document.querySelector("dialog").contains(document.activeElement),
    close: document.activeElement.hasAttribute("data-brand-logos-close")
  })`));
  assert(modal.open && modal.inside && modal.close, "Tab reaches the visible close button");

  await pressKey("Tab", "Tab", 9, true);
  modal = JSON.parse(await evaluate(`JSON.stringify({
    open: document.querySelector("dialog").open,
    inside: document.querySelector("dialog").contains(document.activeElement),
    active: document.activeElement.tagName
  })`));
  assert(modal.open && modal.inside, `Shift+Tab remains in the dialog (${modal.active})`);

  await evaluate(`document.querySelector(".cf-brand").focus()`);
  modal = JSON.parse(await evaluate(`JSON.stringify({
    open: document.querySelector("dialog").open,
    inside: document.querySelector("dialog").contains(document.activeElement)
  })`));
  assert(modal.open && modal.inside, "modal prevents focus escape");

  await pressKey("Escape", "Escape", 27);
  await delay(100);
  modal = JSON.parse(await evaluate(`JSON.stringify({
    open: document.querySelector("dialog").open,
    returned: document.activeElement === document.querySelector("[data-brand-logos-open]"),
    visible: document.querySelector("[data-brand-logos-open]").matches(":focus-visible")
  })`));
  assert(!modal.open && modal.returned, "Escape closes and restores focus");
  assert(modal.visible, "keyboard focus remains visible after closing");

  await pressKey("Enter", "Enter", 13);
  await pressKey("Tab", "Tab", 9);
  await pressKey("Enter", "Enter", 13);
  await delay(100);
  modal = JSON.parse(await evaluate(`JSON.stringify({
    open: document.querySelector("dialog").open,
    returned: document.activeElement === document.querySelector("[data-brand-logos-open]")
  })`));
  assert(!modal.open && modal.returned, "Enter on close button closes and restores focus");
}

async function capture(name, width, height, theme, logosOpen) {
  await command("Emulation.setDeviceMetricsOverride", {
    width, height, deviceScaleFactor: 1, mobile: width < 600,
    screenWidth: width, screenHeight: height
  });
  await navigate(`${baseUrl}/capturas/capture-harness.html?theme=${theme}${logosOpen ? "&logos=open" : ""}`);
  await evaluate(`new Promise((resolve, reject) => {
    const started = Date.now();
    (function check() {
      const frame = document.querySelector("iframe");
      const doc = frame && frame.contentDocument;
      const dialog = doc && doc.querySelector("dialog");
      if (doc && doc.documentElement.dataset.theme === "${theme}" && (!${logosOpen} || dialog.open)) {
        return resolve(true);
      }
      if (Date.now() - started > 10000) return reject(new Error("Capture view timed out"));
      setTimeout(check, 100);
    })();
  })`);
  await evaluate(`new Promise((resolve, reject) => {
    const image = document.querySelector("iframe").contentDocument.querySelector(".cf-corp-band__dialog-logo");
    const started = Date.now();
    (function check() {
      if (image.complete && image.naturalWidth) return resolve(true);
      if (Date.now() - started > 5000) return reject(new Error("Institutional image timed out"));
      setTimeout(check, 50);
    })();
  })`);

  const metrics = JSON.parse(await evaluate(`JSON.stringify((() => {
    const frame = document.querySelector("iframe");
    const doc = frame.contentDocument;
    const dialog = doc.querySelector("dialog");
    const image = dialog.querySelector("img");
    const rect = dialog.getBoundingClientRect();
    const imageRect = image.getBoundingClientRect();
    return {
      viewport: [frame.clientWidth, frame.clientHeight],
      theme: doc.documentElement.dataset.theme,
      dialogOpen: dialog.open,
      dialog: [Math.round(rect.x), Math.round(rect.y), Math.round(rect.width), Math.round(rect.height)],
      image: [Math.round(imageRect.x), Math.round(imageRect.y), Math.round(imageRect.width), Math.round(imageRect.height)],
      scrollWidth: doc.documentElement.scrollWidth,
      clientWidth: doc.documentElement.clientWidth,
      bodyScrollWidth: doc.body.scrollWidth,
      source: [image.naturalWidth, image.naturalHeight],
      filter: getComputedStyle(image).filter,
      footerSupport: getComputedStyle(doc.querySelector(".cf-corp-band")).backgroundColor,
      headerSupport: getComputedStyle(doc.querySelector(".cf-brand")).backgroundColor
    };
  })())`));
  assert(metrics.scrollWidth === metrics.clientWidth && metrics.bodyScrollWidth === metrics.clientWidth,
    `${name} has no horizontal overflow`);
  assert(metrics.source[0] === 1010 && metrics.source[1] === 124
    && metrics.filter === "none" && metrics.footerSupport === "rgb(255, 255, 255)",
    `${name} preserves the original footer logo on white support`);
  if (theme === "dark") {
    assert(metrics.headerSupport === "rgb(255, 255, 255)", `${name} keeps the header logo legible`);
  }

  const screenshot = await command("Page.captureScreenshot", {
    format: "png",
    fromSurface: true,
    captureBeyondViewport: false
  });
  fs.writeFileSync(path.join(__dirname, name), Buffer.from(screenshot.data, "base64"));
  console.log(`${name}: ${JSON.stringify(metrics)}`);
}

(async () => {
  let version;
  try {
    version = await connect();
    await command("Page.enable");
    await command("Runtime.enable");
    await testKeyboardAndThemePersistence();
    await capture("evidencia-claro-escritorio.png", 1440, 900, "light", false);
    await capture("evidencia-oscuro-escritorio.png", 1440, 900, "dark", false);
    await capture("evidencia-claro-movil.png", 390, 844, "light", false);
    await capture("evidencia-oscuro-movil.png", 390, 844, "dark", false);
    await capture("evidencia-logos-escritorio.png", 1440, 900, "light", true);
    await capture("evidencia-logos-movil.png", 390, 844, "dark", true);

    const browserSocket = new WebSocket(version.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      browserSocket.addEventListener("open", resolve);
      browserSocket.addEventListener("error", reject);
    });
    browserSocket.send(JSON.stringify({ id: 1, method: "Browser.close" }));
    browserSocket.close();
    console.log("Browser assertions and six screenshots completed.");
  } catch (error) {
    console.error(error.stack || error);
    if (socket && socket.readyState === WebSocket.OPEN) socket.close();
    edge.kill();
    process.exitCode = 1;
  }
})();
