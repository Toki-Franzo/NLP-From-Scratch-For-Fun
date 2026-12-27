# Toki-Franzo's project site

A Jekyll-powered GitHub Pages site that automatically lists public repositories owned by [Toki-Franzo](https://github.com/Toki-Franzo). Add or update repositories on GitHub; the catalog refreshes from the GitHub API when visitors load the page.

## Local development

Install Jekyll, then run:

```sh
jekyll serve
```

## Publishing

In the repository's **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/ (root)`, and save. The site will be available at <https://toki-franzo.github.io> after the first build.

The repository catalog includes public repositories, including forks and this site. GitHub API rate limits may temporarily affect loading for visitors who have made many unauthenticated API requests.

## Adding project write-ups

Add Markdown pages under `projects/` with front matter such as `title` and `description`. Jekyll applies the shared `default` layout automatically. The repository catalog itself does not require manual entries.
