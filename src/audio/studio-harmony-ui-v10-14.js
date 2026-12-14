import { runStudioHarmonyPass } from "./studio-harmony-adapter-v10-14.js";

(() => {
  const $ = id => document.getElementById(id);
  const bridge = () => window.SaeidStudioHarmonyBridge;
  let pending = null;

  function report(message) {
    const node = $("harmonyReport");
    if (node) node.textContent = message;
  }

  function run() {
    const api = bridge();
    if (!api) {
      report("اتصال موتور استودیو هنوز آماده نیست؛ صفحه را یک‌بار تازه‌سازی کن.");
      return;
    }
    const snapshot = api.getSnapshot();
    const mode = $("harmonyMode").value;
    const scale = $("harmonyScale").value;
    const rootNames = { C: 0, "C#": 1, D: 2, E: 4, F: 5, "F#": 6, G: 7, A: 9, B: 11 };
    const result = runStudioHarmonyPass(snapshot, { mode, scale, root: rootNames[snapshot.key] ?? 0 });
    if (mode === "manual") {
      pending = null;
      report("حالت دستی فعال است؛ هیچ نتی تغییر نکرد. برای هماهنگ‌سازی، حالت نیمه‌خودکار یا خودکار را انتخاب کن.");
      return;
    }
    if (mode === "semi") {
      pending = result;
      report(`پیش‌نمایش آماده شد: ${result.changeCount} تغییر پیشنهادی در لاین بیس. BPM، زمان شروع و طول نت‌ها تغییر نکرده‌اند. برای اعمال، «اعمال پیش‌نمایش» را بزن.`);
      return;
    }
    api.setBassHarmony(result.bassMap, { mode, ...result.context });
    pending = null;
    report(`هماهنگ‌سازی خودکار انجام شد: ${result.changeCount} نت بیس با گام پروژه سازگار شد. سرعت و زمان‌بندی ثابت ماند.`);
  }

  $("harmonyAnalyze")?.addEventListener("click", run);
  $("harmonyApply")?.addEventListener("click", () => {
    if (!pending) {
      report("پیش‌نمایش معتبری وجود ندارد؛ ابتدا تحلیل و هماهنگ‌سازی را اجرا کن.");
      return;
    }
    bridge().setBassHarmony(pending.bassMap, { mode: "semi", ...pending.context });
    report(`پیش‌نمایش اعمال شد: ${pending.changeCount} تغییر نت بیس ذخیره شد.`);
    pending = null;
  });
  $("harmonyReset")?.addEventListener("click", () => {
    pending = null;
    bridge()?.clearBassHarmony();
    report("نت‌های بیس به الگوی اصلی برگشتند؛ هیچ تغییری در پترن درام یا BPM ایجاد نشد.");
  });
})();
