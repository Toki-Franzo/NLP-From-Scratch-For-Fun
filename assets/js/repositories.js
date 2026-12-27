(() => {
  const containers = document.querySelectorAll("[data-repository-list]");

  for (const container of containers) {
    loadRepositories(container);
  }

  async function loadRepositories(container) {
    const username = container.dataset.username;
    const status = container.querySelector("[data-repository-status]");
    const list = container.querySelector("[data-repository-results]");
    const repositories = [];

    if (!username || !status || !list) {
      return;
    }

    try {
      let url = `https://api.github.com/users/${encodeURIComponent(username)}/repos?type=owner&sort=updated&per_page=100`;

      while (url) {
        const response = await fetch(url, {
          headers: { Accept: "application/vnd.github+json" },
        });

        if (!response.ok) {
          throw new Error(`GitHub API returned ${response.status}`);
        }

        const page = await response.json();
        if (!Array.isArray(page)) {
          throw new Error("GitHub API returned an unexpected response");
        }
        repositories.push(...page);
        url = getNextPage(response.headers.get("Link"));
      }

      if (repositories.length === 0) {
        status.textContent = "No public repositories found yet.";
        return;
      }

      for (const repository of repositories) {
        list.append(createRepositoryCard(repository));
      }
      status.textContent = `${repositories.length} public ${repositories.length === 1 ? "repository" : "repositories"}`;
    } catch (error) {
      console.error("Unable to load the public repository catalog:", error);
      status.textContent = "The repository list could not be loaded right now. Visit GitHub to browse projects.";
    }
  }

  function getNextPage(linkHeader) {
    if (!linkHeader) {
      return null;
    }

    const nextLink = linkHeader.split(",").find((link) => /rel="next"/.test(link));
    const match = nextLink?.match(/<([^>]+)>/);
    return match ? match[1] : null;
  }

  function createRepositoryCard(repository) {
    const card = document.createElement("article");
    card.className = "repo-card";

    const heading = document.createElement("h3");
    const sourceLink = createExternalLink(repository.name, repository.html_url);
    if (sourceLink) heading.append(sourceLink);
    card.append(heading);

    const description = document.createElement("p");
    description.className = "repo-description";
    description.textContent = repository.description || "No description provided.";
    card.append(description);

    const metadata = [];
    if (repository.language) metadata.push(repository.language);
    if (repository.pushed_at) {
      const date = new Date(repository.pushed_at);
      if (!Number.isNaN(date.getTime())) {
        metadata.push(`Updated ${new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(date)}`);
      }
    }
    if (repository.fork) metadata.push("Fork");
    if (repository.archived) metadata.push("Archived");
    if (metadata.length > 0) {
      const meta = document.createElement("p");
      meta.className = "repo-meta";
      meta.textContent = metadata.join(" · ");
      card.append(meta);
    }

    const links = document.createElement("div");
    links.className = "repo-links";
    const homepageLink = createExternalLink("Live site", repository.homepage);
    if (homepageLink) links.append(homepageLink);
    if (sourceLink) {
      const sourceLinkCopy = createExternalLink("Source code", repository.html_url);
      if (sourceLinkCopy) links.append(sourceLinkCopy);
    }
    card.append(links);

    return card;
  }

  function createExternalLink(label, url) {
    let destination;
    try {
      destination = new URL(url);
    } catch {
      return null;
    }
    if (destination.protocol !== "http:" && destination.protocol !== "https:") {
      return null;
    }

    const link = document.createElement("a");
    link.href = destination.href;
    link.textContent = label;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    return link;
  }
})();
