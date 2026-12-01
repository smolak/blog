# Jacek Smolak Blog

Source of [jaceksmolak.dev](https://jaceksmolak.dev), where I write about programming: what I do, how I do it, and what I think about it.

Built with Next.js, Tailwind CSS and Contentlayer, on top of [Tailwind Nextjs Starter Blog](https://github.com/timlrx/tailwind-nextjs-starter-blog). Deployed to Vercel on every push to `main`.

## Running locally

```bash
yarn
yarn dev
```

The site runs at http://localhost:3000. `yarn build` makes a production build, the same one Vercel runs.

Analytics (PostHog) need `NEXT_PUBLIC_POSTHOG_KEY` and `NEXT_PUBLIC_POSTHOG_HOST`; see `.env.example`.

## Writing

- Posts live in `data/blog/` as `.mdx` files. The front matter needs `title`, `date`, `tags`, `summary` and `draft`.
- Add `images: ['/static/images/<file>']` to give a post its own preview image on LinkedIn and X. Without it, the post uses `public/static/images/twitter-card.png`.
- Images go in `public/static/images/`.
- Projects on `/projects` come from `data/projectsData.ts`.
- Site name, links and socials are in `data/siteMetadata.js`.

## Updating the engine

The repo shares history with the starter, so updates come in as a merge:

```bash
git remote add upstream https://github.com/timlrx/tailwind-nextjs-starter-blog.git  # once
git fetch upstream
git merge upstream/main
```

Keep `trailingSlash: false` in `next.config.js` when merging, so existing post URLs don't change.

## License

[MIT](LICENSE)
