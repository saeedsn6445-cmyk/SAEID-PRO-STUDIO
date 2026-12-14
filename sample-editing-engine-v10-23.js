(function (root) {
  "use strict";
  function clamp(value, fallback, min, max) {
    const number = Number(value);
    return Number.isFinite(number) ? Math.max(min, Math.min(max, number)) : fallback;
  }
  function normalize(setting = {}) {
    let trimStart = clamp(setting.sampleTrimStart, 0, 0, 0.95);
    let trimEnd = clamp(setting.sampleTrimEnd, 1, 0.05, 1);
    if (trimEnd - trimStart < 0.01) {
      if (trimStart > 0.94) trimStart = 0.94;
      trimEnd = Math.min(1, trimStart + 0.01);
    }
    return {
      sampleTrimStart: trimStart,
      sampleTrimEnd: trimEnd,
      sampleAttack: clamp(setting.sampleAttack, 0.005, 0, 1),
      sampleDecay: clamp(setting.sampleDecay, 0.08, 0, 2),
      sampleSustain: clamp(setting.sampleSustain, 0.8, 0, 1),
      sampleRelease: clamp(setting.sampleRelease, 0.08, 0, 2)
    };
  }
  function playbackWindow(buffer, setting = {}, playbackRate = 1) {
    if (!buffer || !Number.isFinite(buffer.duration) || buffer.duration <= 0) {
      throw new TypeError("A valid audio buffer is required.");
    }
    const p = normalize(setting);
    const rate = clamp(playbackRate, 1, 0.0625, 16);
    const offset = p.sampleTrimStart * buffer.duration;
    const sourceDuration = (p.sampleTrimEnd - p.sampleTrimStart) * buffer.duration;
    return {
      offset,
      sourceDuration,
      playbackDuration: sourceDuration / rate,
      playbackRate: rate,
      envelope: p
    };
  }
  function scheduleEnvelope(param, when, duration, setting = {}) {
    if (!param || typeof param.setValueAtTime !== "function") return;
    const p = normalize(setting);
    const end = when + Math.max(0.005, duration);
    const attackEnd = Math.min(end, when + p.sampleAttack);
    const decayEnd = Math.min(end, attackEnd + p.sampleDecay);
    const releaseStart = Math.max(decayEnd, end - Math.min(p.sampleRelease, duration));
    param.cancelScheduledValues?.(when);
    param.setValueAtTime(0, when);
    if (attackEnd > when) param.linearRampToValueAtTime(1, attackEnd);
    else param.setValueAtTime(1, when);
    if (decayEnd > attackEnd) param.linearRampToValueAtTime(p.sampleSustain, decayEnd);
    else param.setValueAtTime(p.sampleSustain, attackEnd);
    if (releaseStart > decayEnd) param.setValueAtTime(p.sampleSustain, releaseStart);
    param.linearRampToValueAtTime(0, end);
  }
  function start(source, gain, buffer, setting = {}, when = 0, playbackRate = 1) {
    const window = playbackWindow(buffer, setting, playbackRate);
    source.buffer = buffer;
    source.playbackRate.setValueAtTime(window.playbackRate, when);
    scheduleEnvelope(gain.gain, when, window.playbackDuration, setting);
    source.start(when, window.offset, window.sourceDuration);
    return window;
  }
  const api = { normalize, playbackWindow, scheduleEnvelope, start };
  root.SaeidSampleEditorEngine = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
