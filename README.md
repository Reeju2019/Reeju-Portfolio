# Reeju Bhattacherji — Portfolio

Responsive, evidence-led portfolio for Reeju Bhattacherji, focused on data analytics, data engineering, supply-chain automation, and applied AI.

Live site: [reeju2019.github.io/Reeju-Portfolio](https://reeju2019.github.io/Reeju-Portfolio)

## Stack

- Next.js Pages Router with static export
- React and Tailwind CSS, with animation in plain CSS
- GitHub Pages deployment through GitHub Actions

## Routes

- `/` — positioning and confirmed impact
- `/about` — experience, education, and skills
- `/services` — skills, each linked to projects that show them
- `/work` — all projects
- `/work/<project>` — one case study per project
- `/credentials` — certification, publications, and recognition
- `/contact` — approved public contact channels

## Change the content

- Profile, experience, education and credentials: `data/portfolioData.js`
- Projects and case studies: `data/projects.js`. Add an entry and its page is created from it. Leave out `repository` when the source is private, and add `images` (imported files with `src` and `alt`) to show screenshots. `demo` adds a button to a page in `public/`.
- Results page of provenbugs: `public/provenbugs/index.html` is generated. To renew it, run `provenbugs site results/*.jsonl --output <this file>` in the [provenbugs repository](https://github.com/Reeju2019/provenbugs).

## Local development

Needs Node.js 20.9 or later.

```bash
npm ci
npm run dev
```

Verification:

```bash
npm run lint
npm run build
```

The production build is exported to `out/`. Project requirements, evidence boundaries, tasks, progress, and decisions are maintained in [`.context`](./.context/).
