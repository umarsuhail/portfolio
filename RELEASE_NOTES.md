# Release notes

## 2026-12-15

### Portfolio redesign on native-kit
- The home, About and 404 pages are rebuilt with native-kit, my own component library, using its dark gradient theme ("nebula"). Visitors can switch between eight gradient themes from the palette button in the nav; the choice is remembered.
- The homepage now leads with job seeking: an "open to senior frontend roles" badge, Download CV and contact buttons, LinkedIn and GitHub links, and animated stats.
- New sections: a company marquee, an experience timeline, a projects grid with screenshots (EFR dashboard, native-kit, Dotmotion, the macOS-style workspace, the component explorer, Kayan, the insurance platform and the AI chatbots), skills, a short freelance note, an FAQ accordion (still published as FAQ structured data) and a contact form.
- The contact form posts to the existing `/api/callback-request` endpoint (name and phone required) and confirms with a toast.
- "Ask my assistant" opens the existing chatbot. The chatbot now loads on the first interaction on every page and opens even if it is asked for before it has loaded.
- The About page keeps its content (bio, personal details, places, values, hobbies and the photo gallery). If the Drive photos can't load, it shows the local portrait.
- The resume builder keeps its previous navigation, background effects and look.

### Under the hood
- Upgraded to React 19 and Tailwind CSS 4. native-kit's styles are scoped to the new pages, so the resume builder's styles are unaffected.
- Fonts are self-hosted with `next/font/local` instead of being fetched from Google Fonts at build time.
- Removed the old homepage sections that are no longer used.
