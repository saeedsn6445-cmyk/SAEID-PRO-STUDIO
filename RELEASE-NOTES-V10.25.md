# SAEID PRO STUDIO V10.25

## Virtual Instrument Lab
- Added a dedicated Persian RTL virtual-instrument workspace.
- Added polyphonic electronic patches: warm analog pad, analog lead, pluck, sub-bass, digital keys, and electronic organ.
- Added a two-octave touch keyboard with MIDI note numbering, velocity response, octave selection, and per-note note-on/note-off handling.
- Added filter cutoff/resonance and ADSR envelope controls.
- Added an audio sampler with chromatic multisample zones: users can assign imported recordings to MIDI root notes, load several samples sequentially across adjacent semitones, and let the engine select the nearest root sample while pitch-shifting. This is a user-supplied sample workflow, not a factory acoustic library.
- Added isolated instrument-performance recording through MediaRecorder and automatic handoff to the central recording library and project timeline.
- Added global recording modes: capture the complete studio master mix together with microphone input, or capture microphone-only takes separately. The complete-mix path taps the post-limiter master output and adds the microphone input to the recording bus without feeding it back to the speakers.
- Added local persistence for patch and performance-control settings.

## Important sound-library scope
The built-in patches are synthesized electronic instruments. They are not represented as authentic acoustic piano, rubab, violin, or other sampled instruments. Authentic acoustic libraries require high-quality, legally usable multisamples with velocity layers, round robins, and instrument-specific articulations. The sampler accepts user-provided real recordings while the dedicated multisample instrument library remains a separate development milestone.

## Validation
- Added regression checks for patch inventory, polyphonic note controls, sample decoding, performance capture, and recording-library handoff.
- GitHub Actions Android debug build and full test suite are triggered on push.
- Actual touch response, audio latency, recording quality, and long-session stability still require testing on the Honor X7 / Android 11 device.
