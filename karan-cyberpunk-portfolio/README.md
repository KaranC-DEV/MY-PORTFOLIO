# Karan Chauhan — Cyberpunk Java Developer Portfolio

A React + Vite portfolio using a cyberpunk visual system, isometric neon-city diorama, digital grid background, interactive Three.js holographic reactor, motion effects, project cards, skills, experience, education, and contact details.

## Requirements
- Node.js 18+ (Node.js 20 LTS recommended)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Personalization

Edit `src/data.js`:
- Profile details and summary
- Skills
- Project descriptions and technology stacks
- Experience and education
- Add your verified project links in each project's `github` and `live` fields.

The resume provided the factual project, skill, education, training, internship, phone, and email content. No project metrics or unverified live URLs have been invented.

## Main technologies
- React 18 + Vite
- Three.js + React Three Fiber + Drei
- Framer Motion
- Lucide React
- CSS animations and responsive layouts

## Notes
- The 3D city diorama and holographic reactor are rendered in the browser. Drag to orbit the city; auto-rotation is enabled. A GPU-enabled browser is recommended.
- Google Fonts are loaded from Google Fonts; the rest of the app is local.
- GitHub and LinkedIn header icons currently point to their platform homepages. Replace those URLs in `src/App.jsx` with your exact profile URLs when confirmed.
- Project GitHub/live links are intentionally not fabricated. Add them in `src/data.js`.


## Personal assets and verified links
- Your supplied portrait is stored at `public/karan-profile.jpeg` and used in the About profile card.
- Palette: `#000000`, `#14213d`, `#fca311`, `#e5e5e5`, `#ffffff`.
- Cinebook and Connectify live URLs and all three project GitHub URLs are taken from embedded PDF hyperlinks.
- Link Forge has no live URL in the supplied resume, so the portfolio intentionally shows that no live demo was provided.
- City signboards use only your project names and technologies from the resume; fictional shop names have been removed.


## Resume
The original supplied resume PDF is included at:
`public/Karan_Chauhan_Java_Developer_Resume.pdf`

The header and hero include View Resume (opens in a new tab) and Download PDF actions.

## Performance changes
- Removed particle/star systems, expensive shadow maps, 3D text geometry, and orbit controls.
- Reduced scene complexity and draw calls.
- Capped device pixel ratio and disabled antialiasing.
- Used low-power WebGL preference and simpler lighting.


## Layout revision
- Rebuilt the hero as a responsive two-column composition: profile content on the left, contained 3D project city on the right.
- Kept the resume actions in the header and hero only; the Contact section no longer repeats the resume.
- Removed fabricated geographic HUD coordinates and replaced them with the actual project names.
