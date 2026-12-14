import { listRecordings, getRecording } from "./recording-library-v10-15.js";

(() => {
  const $ = id => document.getElementById(id);
  const active = new Set();
  const bridge = () => window.SaeidStudioLoopBridge;

  function stopPad(index, button) {
    bridge()?.stop(index);
    active.delete(index);
    if (button) button.textContent = "▶ پخش لوپ";
  }

  async function render() {
    const host = $("loopPads");
    if (!host) return;
    host.replaceChildren();
    let recordings = [];
    try {
      recordings = await listRecordings();
    } catch (error) {
      const warning = document.createElement("p");
      warning.className = "muted";
      warning.textContent = error.message || "کتابخانه ضبط‌ها در دسترس نیست.";
      host.append(warning);
      return;
    }
    const slots = bridge()?.getSlots?.() || [];
    for (let index = 0; index < 8; index++) {
      const slot = slots[index] || { recordingId: "", name: "Loop " + (index + 1) };
      const card = document.createElement("div");
      card.className = "loop-pad";
      const title = document.createElement("strong");
      title.textContent = slot.name || ("Loop " + (index + 1));
      const select = document.createElement("select");
      select.setAttribute("aria-label", "انتخاب فایل برای پد " + (index + 1));
      const empty = document.createElement("option");
      empty.value = "";
      empty.textContent = "انتخاب از کتابخانه ضبط‌ها";
      select.append(empty);
      for (const recording of recordings) {
        const option = document.createElement("option");
        option.value = recording.id;
        option.textContent = recording.name + " · " + recording.category;
        select.append(option);
      }
      select.value = slot.recordingId || "";
      select.onchange = () => {
        const item = recordings.find(x => x.id === select.value);
        slot.recordingId = select.value;
        slot.name = item?.name || ("Loop " + (index + 1));
        bridge()?.setSlot(index, slot.recordingId, slot.name);
        title.textContent = slot.name;
        play.disabled = !slot.recordingId;
        add.disabled = !slot.recordingId;
        stopPad(index, play);
      };
      const actions = document.createElement("div");
      actions.className = "loop-pad-actions";
      const play = document.createElement("button");
      play.textContent = active.has(index) ? "■ توقف" : "▶ پخش لوپ";
      play.disabled = !slot.recordingId;
      play.onclick = async () => {
        if (active.has(index)) {
          stopPad(index, play);
          return;
        }
        try {
          const record = await getRecording(slot.recordingId);
          if (!record?.blob) throw new Error("فایل این پد در کتابخانه پیدا نشد؛ فهرست را به‌روزرسانی کن.");
          await bridge()?.play(record.blob, index);
          active.add(index);
          play.textContent = "■ توقف";
        } catch (error) {
          play.textContent = "▶ پخش لوپ";
          const message = document.createElement("small");
          message.className = "muted";
          message.textContent = error.message || "پخش لوپ انجام نشد.";
          card.append(message);
        }
      };
      const add = document.createElement("button");
      add.textContent = "+ تایم‌لاین";
      add.disabled = !slot.recordingId;
      add.onclick = async () => {
        try {
          const record = await getRecording(slot.recordingId);
          if (!record?.blob) throw new Error("فایل لوپ پیدا نشد.");
          await bridge()?.addToTimeline(record.blob, record.name);
        } catch (error) {
          const message = document.createElement("small");
          message.className = "muted";
          message.textContent = error.message || "افزودن لوپ ناموفق بود.";
          card.append(message);
        }
      };
      actions.append(play, add);
      const meta = document.createElement("small");
      meta.className = "muted";
      meta.textContent = recordings.length ? "پد " + (index + 1) + " · صدای اصلی فایل" : "ابتدا یک ضبط یا فایل صوتی به کتابخانه اضافه کن";
      card.append(title, select, actions, meta);
      host.append(card);
    }
  }

  $("refreshLoopPads")?.addEventListener("click", render);
  window.SaeidLoopLauncherUI = { refresh: render, stopAll: () => { for (const index of active) bridge()?.stop(index); active.clear(); render(); } };
  render();
})();
