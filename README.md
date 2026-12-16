# Denys Chavez Fuentes · Engineering portfolio

[Portfolio](https://denyschavez.github.io/) built with Next.js App Router, React, strict TypeScript and CSS. GitHub Pages serves the static files in `out/`. No API keys or backend are required.

## Local development

Use Node.js 22.x and npm. With nvm installed, run `nvm install` and `nvm use` in this directory to select the version in `.nvmrc`.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Development project routes use extensionless URLs. The production links target exported HTML files directly.

## Update content

- Edit `lib/projects.ts` to add or update a project. Copy an entry, use a unique lowercase hyphenated slug and keep existing slugs stable. Each project needs a title, status, short description, technical details, takeaway and technologies.
- Use `lab` for a completed lab, `investigation` for a completed investigation, `ongoing` for work in progress and `development` for work in development. The status map controls labels and badge colors.
- The same records generate homepage cards, project pages, their metadata and sitemap URLs. Approve claims against actual work and label future milestones explicitly.
- Update public contact links in `lib/profile.ts`. Edit education and engineering notes in `components/Certifications.tsx` and `components/EngineeringNotes.tsx`.
- Replace the PDF at the path in `profile.resume` under `public/`. Review its text, metadata and embedded links before publication. Remove GPS data from photos and redact infrastructure identifiers from screenshots. Everything under `public/` is exported, including unlinked files.
- The production origin and project URL helper live in `lib/site.ts`. Keep the 1200 × 630 sharing image in `public/portfolio-preview.png` consistent with the profile. The metadata targets the root of the current GitHub Pages user site.

## Verify changes

```sh
npm run lint
npm run typecheck
npm run build
npm test
npm audit
npm audit --omit=dev
```

Build immediately before testing. The Node tests inspect the latest export for sitemap coverage, profile data, resume integrity, page metadata, disclosure labels and local links. They do not launch a browser.

For a production preview, serve the exported directory with a static HTTP server. For example, if Python 3 is installed, run `python3 -m http.server 8080 --bind 127.0.0.1 --directory out` and open [localhost:8080](http://localhost:8080). The Next.js server command is incompatible with static export.

Check keyboard navigation, skip-link focus, expandable details, narrow screens, enlarged text, project return links, resume download and external profiles. Review the diff and untracked files before release.

## Continuous integration and GitHub Pages

The workflow in `.github/workflows/deploy.yml` runs **Validate portfolio** on pull requests targeting `main` and on pushes to `main`. A push to a feature branch alone does not publish the site.

1. The read-only build job selects Node from `.nvmrc` and audits the lockfile before installing dependencies. High and critical advisories block the build. Lower severities remain visible for review. If the registry fails, retry the check after service recovers.
2. The job runs `npm ci`, lint, TypeScript, the production build and the export tests. The tests also reject links and common private build inputs inside `out/`.
3. Only a successful push build on `main` uploads `out/`. A separate job with Pages write and OIDC permissions publishes that artifact to the `github-pages` environment. It does not check out code or rebuild the site.

The workflow pins actions to full commit IDs. When updating an action, verify the commit against its official release and update the adjacent version comment. Run `actionlint .github/workflows/deploy.yml` if actionlint is installed.

### Release checklist

- Review `git status --short` for missing new files, unexpected deletions and private assets. Run the checks above from a clean install. Tests check file names and links, not the contents of every public document.
- Verify GitHub Pages uses GitHub Actions as its source. To enforce validation before merging, require **Validate portfolio** in the branch rules for `main`. Restrict the `github-pages` environment to `main` and configure a reviewer if a manual release gate is needed. These are repository settings outside this workflow.
- Obtain release approval before pushing or merging. A push to `main` automatically starts the release workflow. Check the workflow run and verify the live homepage, project links, resume, sitemap and robots file after deployment.
- If validation fails, the deployment job is skipped. For a bad published release, identify the last good revision and prepare a reviewed revert on a branch. Run validation again and obtain approval before merging the revert. Never roll back to a revision that republishes sensitive files.
