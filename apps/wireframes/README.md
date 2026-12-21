# Website redesign prototype

The Imagine Cities website redesign in brand colour. Copy is a draft, and anything in
[brackets] is still to be confirmed. "Show review notes" brings back the section labels and
D# decisions.

```bash
npm install
npm run dev      # http://localhost:5174  (index at #/, IA diagram at #/ia)
npm run export   # dist-export/wireframes.html, one .wf-export element per page, for Figma
```

- Colour and type come from `src/tokens.css`, generated from `tokens/tokens.json`
  (`npm run build:tokens` at the repo root). Never edit it by hand.
- `public/site/` holds photos and partner logos reused from imaginecities.com, resized.
  Check image licences before launch.
- The page map is `docs/redesign/site-map.md`.
