# Market Talk 3D — React + Three.js (V11)

Seven shops, 50 items each, 6 items per page. Real 3D `.glb` scenes (Blender-importable) with animated orbit camera, Chinese with Pinyin, English, TTS, Thai translation, shopping arithmetic, scoring.

## Local run
`npm install` then `npm run dev`. For production `npm run build`.

## GitHub Pages
Upload **contents** of this folder (including hidden `.github/workflows/deploy.yml`) to the root of `Merchant-Simulation-V10` repository, commit on `main`. In Settings > Pages select GitHub Actions. GitHub Actions builds the site and deploys `dist`. Vite `base` is computed automatically from the GitHub repository name.

## Blender
File > Import > glTF 2.0 > `public/models/fruit.glb` (or another shop). Modify and export as `.glb` to the same location. Models were generated as original low-poly meshes. No `.blend` native source is bundled.

## Files
`src/App.jsx`: game; `src/Scene3D.jsx`: Three.js renderer; `src/catalogs.json`: original V9 catalog; `public/models/*.glb`: seven real 3D models; `public/backgrounds/*.svg`: decorative backdrops.
