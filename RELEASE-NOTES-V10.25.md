# SAEID PRO STUDIO V10.25

## Per-track vocal and audio processing
- Independent processing controls on each audio track.
- High-pass filter (40–180 Hz), low shelf, presence EQ, sibilance attenuation (De-Esser), and compressor amount.
- Raw/bypass mode remains the default; processing is explicitly enabled per track.
- Shared DSP graph is applied consistently to track preview, timeline playback, and offline WAV export.
- Settings are stored in project files and restored with backwards-compatible defaults for older projects.
- New engine is included in offline service-worker cache and Android asset synchronization.

## Validation
- Unit tests cover parameter normalization, safety bounds, processing graph routing, and bypass.
- Project regression tests cover saving/restoring per-track processing and live/offline routing.
- Android CI must pass before this milestone is considered validated.
- Final tonal decisions and microphone performance still require listening tests on real audio and the target phone.
