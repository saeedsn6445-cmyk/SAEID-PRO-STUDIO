import {
  RECORDING_CATEGORIES, listRecordings, getRecording,
  updateRecording, deleteRecording, saveRecording
} from "./recording-library-v10-15.js";

(() => {
  const $ = id => document.getElementById(id);
  let currentAudio = null;
  let currentUrl = null;
  const bytes = n => n < 1024 ? n + " B" : n < 1048576 ? (n / 1024).toFixed(1) + " KB" : (n / 1048576).toFixed(1) + " MB";

  async function render() {
    const host = $("recordingList");
    if (!host) return;
    host.replaceChildren();
    try {
      const items = await listRecordings();
      if (!items.length) {
        const empty = document.createElement("p");
        empty.className = "muted";
        empty.textContent = "هنوز ضبطی در کتابخانه ذخیره نشده است. دکمه ضبط بالای استودیو را بزن.";
        host.append(empty);
        return;
      }
      for (const item of items) {
        const row = document.createElement("div");
        row.className = "recording-item";
        const details = document.createElement("div");
        details.className = "recording-details";
        const name = document.createElement("input");
        name.className = "textinput";
        name.value = item.name;
        name.maxLength = 80;
        name.setAttribute("aria-label", "نام ضبط");
        const category = document.createElement("select");
        category.className = "textinput";
        for (const value of RECORDING_CATEGORIES) {
          const option = document.createElement("option");
          option.value = value;
          option.textContent = value;
          category.append(option);
        }
        category.value = item.category;
        const meta = document.createElement("small");
        meta.className = "muted";
        meta.textContent = bytes(item.sizeBytes) + " · " + new Date(item.createdAt).toLocaleString("fa-IR");
        const saveMeta = async () => {
          try {
            await updateRecording(item.id, { name: name.value, category: category.value });
            meta.textContent = "ذخیره شد · " + bytes(item.sizeBytes);
          } catch (error) {
            meta.textContent = error.message || "ذخیره ناموفق بود";
          }
        };
        name.onchange = saveMeta;
        category.onchange = saveMeta;
        details.append(name, category, meta);

        const actions = document.createElement("div");
        actions.className = "recording-actions";
        const play = document.createElement("button");
        play.textContent = "▶ پخش";
        play.onclick = async () => {
          const record = await getRecording(item.id);
          if (!record?.blob) return;
          if (currentAudio) currentAudio.pause();
          if (currentUrl) URL.revokeObjectURL(currentUrl);
          currentUrl = URL.createObjectURL(record.blob);
          currentAudio = new Audio(currentUrl);
          currentAudio.onended = () => {
            if (currentUrl) URL.revokeObjectURL(currentUrl);
            currentUrl = null;
            currentAudio = null;
          };
          await currentAudio.play();
        };
        const add = document.createElement("button");
        add.className = "primary";
        add.textContent = "افزودن به ترک‌ها";
        add.onclick = async () => {
          const record = await getRecording(item.id);
          if (!record?.blob || !window.SaeidStudioRecordingBridge) return;
          await window.SaeidStudioRecordingBridge.addRecording(record.blob, record.name);
        };
        const remove = document.createElement("button");
        remove.className = "danger";
        remove.textContent = "حذف";
        remove.onclick = async () => {
          if (currentAudio) currentAudio.pause();
          if (currentUrl) URL.revokeObjectURL(currentUrl);
          currentAudio = null;
          currentUrl = null;
          await deleteRecording(item.id);
          await render();
        };
        actions.append(play, add, remove);
        row.append(details, actions);
        host.append(row);
      }
    } catch (error) {
      const warning = document.createElement("p");
      warning.className = "muted";
      warning.textContent = error.message || "کتابخانه ضبط‌ها در این مرورگر در دسترس نیست.";
      host.append(warning);
    }
  }

  window.SaeidRecordingLibrary = { saveRecording, listRecordings, getRecording, updateRecording, deleteRecording };
  window.SaeidRecordingLibraryUI = { refresh: render };
  $("refreshRecordings")?.addEventListener("click", render);
  $("importRecording")?.addEventListener("click", () => $("recordingImportFile")?.click());
  $("recordingImportFile")?.addEventListener("change", async event => {
    const file = event.target.files?.[0];
    if (!file) return;
    const status = $("recordingImportStatus");
    try {
      const saved = await saveRecording(file, { name: file.name, category: "ایده" });
      if (status) status.textContent = "وارد شد: " + saved.name;
      await render();
      window.SaeidLoopLauncherUI?.refresh?.();
    } catch (error) {
      if (status) status.textContent = error.message || "واردکردن فایل صوتی ناموفق بود.";
    } finally {
      event.target.value = "";
    }
  });
  render();
})();
