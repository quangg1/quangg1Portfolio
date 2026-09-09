# Project media

## Images

Put ordered screenshots in these folders:

- `ai-research-agent/01.jpg`, `02.jpg`, ...
- `cosmo-learn/01.jpg`, `02.jpg`, ...

Supported: `.png`, `.jpg`, `.jpeg`, `.webp`, `.gif`. Files are sorted by name.

## YouTube demo

Open `src/app/App.tsx`, find the `PROJECTS` array, then paste the full Cosmo Learn YouTube URL here:

```ts
youtube: "https://www.youtube.com/watch?v=VIDEO_ID",
```

The YouTube demo is inserted at the center of Cosmo Learn's image sequence. Leave Kiln's `youtube` empty to keep it image-only.

## Live website

In the same project object, paste the deployed site URL into `live`:

```ts
live: "https://your-site.example",
```

The **Live website** button only appears when `live` is non-empty.
