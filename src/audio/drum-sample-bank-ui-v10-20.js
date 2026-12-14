import { listRecordings, getRecording, saveRecording } from "./recording-library-v10-15.js";

(() => {
  const $ = id => document.getElementById(id);
  const bridge = () => window.SaeidStudioSampleBankBridge;
  const laneNames = ["Kick", "Snare", "Hi-Hat", "Bass", "Open Hat", "Clap", "Rim", "Percussion"];
  let recordings = [];
  let rendering = false;

  async function hydrate() {
    const api = bridge();
    if (!api) return false;
    const settings = api.getLaneSettings?.() || [];
    await Promise.all(settings.map(async (setting, index) => {
      if (index === 3 || !setting?.sampleRecordingId || api.hasLoadedSample?.(setting.sampleRecordingId)) return;
      const record = await getRecording(setting.sampleRecordingId);
      if (record?.blob) await api.setLaneSample(index, record.id, record.blob, setting.sampleName || record.name);
    }));
    return true;
  }

  async function render() {
    if (rendering) return;
    rendering = true;
    const host = $("drumSamplePads");
    if (!host) { rendering = false; return; }
    host.replaceChildren();
    try {
      recordings = await listRecordings();
    } catch (error) {
      const warning = document.createElement("p");
      warning.className = "muted";
      warning.textContent = error.message || "کتابخانه نمونه‌ها در دسترس نیست.";
      host.append(warning);
      rendering = false;
      return;
    }
    const settings = bridge()?.getLaneSettings?.() || [];
    for (let index = 0; index < laneNames.length; index++) {
      if (index === 3) continue;
      const setting = settings[index] || {};
      const card = document.createElement("div");
      card.className = "drum-sample-pad";
      const title = document.createElement("strong");
      title.textContent = laneNames[index];
      const select = document.createElement("select");
      select.setAttribute("aria-label", "نمونه صوتی لاین " + laneNames[index]);
      const empty = document.createElement("option");
      empty.value = "";
      empty.textContent = "صدای داخلی";
      select.append(empty);
      for (const record of recordings) {
        const option = document.createElement("option");
        option.value = record.id;
        option.textContent = record.name + " · " + record.category;
        select.append(option);
      }
      select.value = setting.sampleRecordingId || "";
      const tuneLabel = document.createElement("label");
      tuneLabel.textContent = "کوک نمونه · " + (Number(setting.sampleTune) || 0) + " نیم‌پرده";
      const tune = document.createElement("input");
      tune.type = "range";
      tune.min = "-12";
      tune.max = "12";
      tune.step = "1";
      tune.value = String(Number(setting.sampleTune) || 0);
      tune.disabled = !setting.sampleRecordingId;
      tuneLabel.append(tune);
      const reverseLabel = document.createElement("label");
      const reverse = document.createElement("input");
      reverse.type = "checkbox";
      reverse.checked = !!setting.sampleReverse;
      reverse.disabled = !setting.sampleRecordingId;
      reverseLabel.append(reverse, document.createTextNode(" پخش معکوس"));
      const status = document.createElement("small");
      status.className = "muted";
      status.textContent = setting.sampleRecordingId
        ? (setting.sampleName || "نمونه سفارشی")
        : "سنتز داخلی";
      tune.oninput = () => {
        tuneLabel.firstChild.textContent = "کوک نمونه · " + tune.value + " نیم‌پرده";
        bridge()?.setSampleParams(index, { sampleTune: Number(tune.value) });
      };
      reverse.onchange = () => bridge()?.setSampleParams(index, { sampleReverse: reverse.checked });
      select.onchange = async () => {
        try {
          if (!select.value) {
            await bridge()?.setLaneSample(index, "", null, "");
            status.textContent = "سنتز داخلی";
            preview.disabled = true;
            clear.disabled = true;
            tune.disabled = true;
            reverse.disabled = true;
            return;
          }
          const record = await getRecording(select.value);
          if (!record?.blob) throw new Error("فایل انتخاب‌شده در کتابخانه پیدا نشد.");
          await bridge()?.setLaneSample(index, record.id, record.blob, record.name);
          status.textContent = record.name;
          preview.disabled = false;
          clear.disabled = false;
          tune.disabled = false;
          reverse.disabled = false;
        } catch (error) {
          status.textContent = error.message || "بارگذاری نمونه ناموفق بود.";
        }
      };
      const actions = document.createElement("div");
      actions.className = "drum-sample-actions";
      const preview = document.createElement("button");
      preview.type = "button";
      preview.textContent = "▶ پیش‌شنوی";
      preview.disabled = !setting.sampleRecordingId;
      preview.onclick = async () => {
        try {
          await hydrate();
          await bridge()?.previewLaneSample(index);
        } catch (error) {
          status.textContent = error.message || "پیش‌شنوی انجام نشد.";
        }
      };
      const clear = document.createElement("button");
      clear.type = "button";
      clear.textContent = "بازگشت به صدای داخلی";
      clear.disabled = !setting.sampleRecordingId;
      clear.onclick = async () => {
        await bridge()?.setLaneSample(index, "", null, "");
        await render();
      };
      actions.append(preview, clear);
      card.append(title, select, tuneLabel, reverseLabel, actions, status);
      host.append(card);
    }
    const note = document.createElement("small");
    note.className = "muted drum-sample-note";
    note.textContent = "لاین بیس برای حفظ هماهنگی گام رزرو شده است. نمونه‌ها از کتابخانه آفلاین استفاده می‌کنند و در پخش زنده و خروجی WAV شنیده می‌شوند.";
    host.append(note);
    rendering = false;
  }

  $("refreshDrumSamples")?.addEventListener("click", async () => {
    await hydrate();
    await render();
  });
  $("importDrumSample")?.addEventListener("click", () => $("drumSampleFile")?.click());
  $("drumSampleFile")?.addEventListener("change", async event => {
    const file = event.target.files?.[0];
    if (!file) return;
    const status = $("drumSampleStatus");
    if (status) status.textContent = "در حال افزودن نمونه به کتابخانه…";
    try {
      await saveRecording(file, { name: file.name, category: "ساز" });
      if (status) status.textContent = "نمونه به کتابخانه اضافه شد؛ از فهرست لاین موردنظر انتخابش کن.";
      await render();
    } catch (error) {
      if (status) status.textContent = error.message || "واردکردن نمونه ناموفق بود.";
    } finally {
      event.target.value = "";
    }
  });
  window.addEventListener("saeid:lanes-changed", async () => {
    try { await hydrate(); await render(); } catch (_) {}
  });
  window.SaeidDrumSampleBankUI = { refresh: render, hydrate };
  hydrate().then(render).catch(error => {
    const status = $("drumSampleStatus");
    if (status) status.textContent = error.message || "بازیابی نمونه‌های درام انجام نشد.";
  });
})();
