# Animated Cosmic Sky — Runnable Project

Recreation of the uploaded **“ANIMATED COSMIC SKY — HTML | CSS”** video.

## What the video shows

- A laptop mockup with a dark navy cosmic-sky display.
- Glowing diagonal cyan and green meteor/light streaks moving across the screen.
- Subtle twinkling stars in the background.
- HTML/CSS source-code panels below the laptop.
- A “Thanks for Watching / Follow for More CSS Magic” footer and subscribe button.

## Readable source code transcribed from the video

### HTML

```html
<div class="cosmic-sky">
  <div class="sky-flow"></div>
</div>
```

### CSS — cosmic star layer

```css
.cosmic-sky::before {
  background-image:
    radial-gradient(circle,
      rgba(255,255,255,.9) 1px,
      transparent 1.5px),
    radial-gradient(circle,
      rgba(255,255,255,.5) 1px,
      transparent 1.5px);

  animation:
    starTwinkle 6s
    ease-in-out infinite;
}
```

### CSS — streak layer (legible portion)

```css
.sky-flow::before {
  background-image:
    radial-gradient(3px 90px at 0px 180px,
      #3cff78, #0000),
    radial-gradient(3px 90px at 220px 180px,
      #3cff78, #0000),
    radial-gradient(3px 90px at 60px 48px,
      #32d8ff, #0000),
    radial-gradient(3px 90px at 280px 48px,
      #32d8ff, #0000);
  filter:
    drop-shadow(0 0 2px #3cff78)
    drop-shadow(0 0 6px #32d8ff);
  animation:
    skyDrift 18s linear infinite;
}
```

## Run locally

No packages or build step required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Project structure

```text
animated-cosmic-sky-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Accuracy note

The HTML and CSS fragments above are transcribed from the legible source panels. The full
animation, laptop mockup, responsive styling and small subscribe interaction are reconstructed
to match the video and make the project runnable. This is not a byte-for-byte extraction of
the creator's complete original source.
