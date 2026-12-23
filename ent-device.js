(function () {
  const DEV_KEY = "ls_ent_device_id_v1";
  const WORKER_HOST = "ent-worker" + "." + "aakauntov85" + "." + "workers.dev";

  function getDeviceId() {
    try {
      let id = localStorage.getItem(DEV_KEY) || "";
      if (!/^[A-Za-z0-9_-]{12,64}$/.test(id)) {
        const bytes = new Uint8Array(16);
        crypto.getRandomValues(bytes);
        id = "dev_" + Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
        localStorage.setItem(DEV_KEY, id);
      }
      return id;
    } catch {
      return "dev_fallback_000000000000";
    }
  }

  const origFetch = window.fetch.bind(window);
  window.fetch = async function (input, init) {
    const url = typeof input === "string" ? input : (input && input.url ? input.url : "");
    if (url.indexOf(WORKER_HOST) === -1) {
      return origFetch(input, init);
    }

    const nextInit = Object.assign({}, init || {});
    try {
      const payload = nextInit.body ? JSON.parse(String(nextInit.body)) : {};
      payload.device = getDeviceId();
      nextInit.body = JSON.stringify(payload);
    } catch {}

    const res = await origFetch(input, nextInit);
    try {
      const cloned = res.clone();
      const data = await cloned.json();
      if (data && data.error === "used") {
        setTimeout(function () {
          const errBox = document.getElementById("errBox");
          const langSel = document.getElementById("lang");
          const kk = Boolean(langSel && langSel.value === "kk");
          if (errBox) {
            errBox.textContent = kk
              ? "Бұл код басқа құрылғыда белсендірілген."
              : "Этот код уже активирован на другом устройстве.";
          }
        }, 0);
      }
    } catch {}
    return res;
  };
})();
