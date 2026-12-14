# SAEID PRO STUDIO V10.24

## Studio recording console
- Select among available microphone input devices.
- Raw studio capture disables browser echo cancellation, noise suppression, and automatic gain control; optional processed mode requests system processing.
- Select MediaRecorder target bitrate from 128 to 320 kbps and choose a supported browser codec.
- Optional one- or two-bar count-in uses the current project BPM.
- Optional live input monitoring with an explicit headphone/feedback warning.
- Stop and cleanup paths release microphone tracks and monitoring nodes.
- Recording continues to save into the central offline library and adds the take to project audio tracks.

## Validation
- Added deterministic checks for capture constraints, bitrate selection, count-in, monitoring setup, and cleanup wiring.
- Android CI tests and debug APK build must pass before this milestone is considered validated.
- Real-device microphone quality, codec support, monitoring latency, and feedback behavior still require testing on the target phone.
