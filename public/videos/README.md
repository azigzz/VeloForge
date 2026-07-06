Engine reveal frame export

The engine scroll experience no longer seeks through an MP4 with `video.currentTime`.
It renders image frames on a canvas for smoother scrolling.

Current frame sequence:

`public/engine-frames/frame_0001.jpg` through `frame_0121.jpg`

Regenerate the frames from `public/videos/1.mp4` with:

```bash
ffmpeg -y -i public/videos/1.mp4 -vf "fps=24,scale=1280:-2" -q:v 3 public/engine-frames/frame_%04d.jpg
```

If you change FPS or duration, update `ENGINE_FRAME_COUNT` in:

`src/components/EngineRevealSection.jsx`
