## Datasets

This analysis compares three English literary corpora of roughly equal total size (~840k–928k tokens each).

| Author | Source | Works | Tokens (Analyzed) | Genre / Scope |
| :--- | :--- | :---: | :---: | :--- |
| **William Shakespeare** | GitHub: [`ravexina/shakespeare-plays-dataset-scraper`](https://github.com/ravexina/shakespeare-plays-dataset-scraper) (`shakespeare-db/`, scraped from `shakespeare.mit.edu`) | 36 | 839,565 *(879,044 raw)* | Early Modern English drama (comedies, histories, tragedies) |
| **Henry James** | [Standard Ebooks](https://standardebooks.org/ebooks/henry-james) (6 `standardebooks/henry-james_*` GitHub repos, extracted to plain text) | 6 | 928,269 | 19th/early-20th-century realist novels & novellas |
| **H.P. Lovecraft** | Hugging Face: [`Lla-bas/lovecraft-comprehensive-corpus`](https://huggingface.co/datasets/Lla-bas/lovecraft-comprehensive-corpus) | 315 | 916,196 | Weird fiction, letters, essays, and poetry (1897–1946) |

### 1. William Shakespeare ([`ravexina/shakespeare-plays-dataset-scraper`](https://github.com/ravexina/shakespeare-plays-dataset-scraper))
- **Source & Contents:** 36 full plays from the repository's `shakespeare-db/` folder (originally scraped from MIT's Complete Works of William Shakespeare at `shakespeare.mit.edu`), bundled into `shakespeare-db.zip` as individual UTF-8 `.txt` files (the standard canon minus *The Winter's Tale*), ranging from ~16.5k tokens (*Comedy of Errors*) to ~32.9k tokens (*Hamlet*).
- **Format & Preprocessing:** Texts follow the MIT Shakespeare archive layout (page headers, `**** ACT / SCENE ****` markers, and unindented ALL-CAPS speaker cues). Cleaning strips headers, act/scene markers, and speaker cues (bringing the corpus from 879,044 raw tokens to 839,565 tokens, or 834,486 spoken-only tokens for collocations) so character names do not dominate word frequencies.

### 2. Henry James ([Standard Ebooks](https://standardebooks.org/ebooks/henry-james))
- **Source & Contents:** 6 proofread public-domain works pulled from Standard Ebooks' GitHub repositories and extracted from EPUB XHTML to UTF-8 `.txt` files in `henry-james-db.zip`:
  - [*The Portrait of a Lady*](https://github.com/standardebooks/henry-james_the-portrait-of-a-lady) (~239k tokens)
  - [*The Golden Bowl*](https://github.com/standardebooks/henry-james_the-golden-bowl) (~212k tokens)
  - [*The Wings of the Dove*](https://github.com/standardebooks/henry-james_the-wings-of-the-dove) (~199k tokens)
  - [*The Ambassadors*](https://github.com/standardebooks/henry-james_the-ambassadors) (~169k tokens)
  - [*Washington Square*](https://github.com/standardebooks/henry-james_washington-square) (~65k tokens)
  - [*The Turn of the Screw*](https://github.com/standardebooks/henry-james_the-turn-of-the-screw) (~43k tokens)
- **Format & Notes:** Front/back matter (title page, imprint, colophon, uncopyright) and invisible Unicode word-joiners were stripped during extraction, leaving clean continuous prose. Three novels (*The Ambassadors*, *The Portrait of a Lady*, and *The Wings of the Dove*) include James's New York Edition prefaces. Because the corpus has only 6 long documents, the `MIN_DOCS = 3` dispersion filter requires a candidate word or collocation to appear in at least half of the works.

### 3. H.P. Lovecraft ([`Lla-bas/lovecraft-comprehensive-corpus`](https://huggingface.co/datasets/Lla-bas/lovecraft-comprehensive-corpus))
- **Contents:** Loaded via Hugging Face `datasets` (`train` split) into a 315-row pandas DataFrame (`id`, `category`, `title`, `date`, `source`, `chars`, `text`), compiled from `hplovecraft.com` (163), `github.com` (80), and `en.wikisource.org` (72):
  - **Fiction:** 105 works (~727k tokens)
  - **Letters:** 87 works (~92k tokens)
  - **Essays:** 43 works (~68k tokens)
  - **Poetry:** 80 works (~30k tokens)
- **Format & Notes:** Highly granular compared to the other two corpora (median document length: 734 tokens; range: 5–51,702). Because the dataset includes non-fiction essays/letters—plus a handful of Wikisource rows (8 documents) containing residual copyright/public-domain notices—some non-literary phrases (e.g., *public domain*, *native copyright terms*, *laissez faire capitalism*) appear in the collocation results.
