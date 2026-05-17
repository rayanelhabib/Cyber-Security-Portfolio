# Hero Image Generation — Nano Banana

## Option 1: Gemini CLI (if installed)

```bash
/generate "abstract studio hero, dark background, magenta neon, cyan accent light, volumetric lighting, cinematic, geometric shapes floating, premium editorial, 8k" --count=4 --styles="photorealistic,modern" --preview

/pattern "subtle geometric grid on dark background, premium texture, tech aesthetic" --type="seamless" --style="geometric" --colors="mono" --preview

/icon "minimalist abstract geometric studio badge, premium logo mark" --sizes="64,128" --type="favicon" --style="modern" --preview
```

## Option 2: Node script

```bash
set NANOBANANA_API_KEY=your_gemini_api_key_here
node generate-hero-image.js
```

Generated images go to `./nanobanana-output/`. Copy your favorite to `public/hero.jpg`.

## Design Reference

- **Mood**: Dark editorial, premium, cinematic
- **Colors**: Deep charcoal background, magenta (#ec4899) accent, cyan (#06b6d4) secondary
- **Style**: Minimalist composition, volumetric lighting, 3D depth
- **Format**: 1920x1080 or 1920x1200 for hero background
