# Hossein Shahverdi, personal site

One page in English and German: research, publications, software, experience and contact.

**Stack:** Next.js 15 (static export), TypeScript, Tailwind CSS, Framer Motion. Fonts (Geist, Syne) are self-hosted.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # writes the static site to out/
```

Vercel builds and publishes the `main` branch automatically.

## Edit content

| To change | Edit |
| --- | --- |
| Projects, publications, experience, tools, links | `lib/data.ts` |
| German versions of projects and experience | `lib/i18n/content.ts` |
| Headings, buttons and short texts, in both languages | `lib/i18n/dict.ts` |
| Colours | the variables at the top of `app/globals.css` |

- **Ongoing projects and research interests:** `ongoingProjects` and `interestDetails` in `lib/data.ts`. Add the German text under the same `id` in `lib/i18n/content.ts`.
- **Research:** `figure` picks a study's sketch from `components/site/Figure.tsx`.
- **Software:** a project with a `demo` or `github` link is shown as finished work. Without one, it goes in the "In progress and ideas" list. Add an `image` from `public/images` to show it large.

Sections are in `components/site/`. The hero characters are drawn in `components/site/Sprite.tsx` and move in `components/site/Crew.tsx`; what they say is under `crew` in `lib/i18n/dict.ts`. Motion helpers are in `components/site/motion.tsx`, with their styles at the bottom of `app/globals.css`. Visitors who ask for reduced motion get none of it, and the page is complete without JavaScript.
