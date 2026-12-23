# True Fortress 2012

The website for True Fortress 2012, a free Team Fortress 2 mod that recreates
the game as it was just before the Mann vs. Machine update (August 15, 2012).

## Pages

- **Home**: news and updates. Add a post by creating a Markdown file in
  `src/content/blog/` with `title`, `date` and `summary` in its frontmatter.
- **Reverts**: weapon reverts by class and slot (`src/data/reverts.yaml`).
  Weapon icons live in `src/assets/icons/weapons/`.
- **Misc Changes**: non-weapon changes (`src/data/misc.yaml`).
- **Servers**: servers in the in-game server browser (`src/data/servers.yaml`).
- **About**: FAQ (`src/data/faq.yaml`).
- **Credits**

## Development

```sh
npm ci
npm run dev      # local preview at http://localhost:4321
npm run check
npm run build
```

Pushing changes under `website/` to `main` builds and deploys the site to GitHub Pages
(`.github/workflows/deploy-website.yml` at the repository root).
Live at https://sydney231231-cmyk.github.io/TrueFortress2012/

## Credits

Site layout by [_Spark](https://sparkhere-sys.github.io), used with permission
(MIT License, see `LICENSE`). See `THIRD_PARTY_NOTICES.md` for third-party assets.
