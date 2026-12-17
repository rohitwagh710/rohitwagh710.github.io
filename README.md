# Rohit Wagh – personal portfolio

A plain HTML/CSS/JS website. No build step, no framework. Works on GitHub Pages and when you double-click `index.html`.

## Folder structure

```
portfolio/
├── index.html            Intro (first screen: photo + introduction)
├── cv.html               CV: experience, education, skills, certificates
├── research.html         Research question and interests
├── projects.html         Projects
├── publications.html     Publications
├── news.html             News cards
├── awards.html           Awards
├── contact.html          Contact
├── data/                 ← ALL YOUR CONTENT LIVES HERE
│   ├── profile.js        name, photo, links, introduction text
│   ├── news.js           news items (newest first)
│   ├── projects.js       projects
│   └── research.js       research, publications, awards
└── assets/
    ├── css/style.css     colours, fonts, layout
    ├── js/main.js        menu and page layout (rarely needs editing)
    ├── img/photo.jpg     your photo
    ├── img/news/         optional pictures for news cards
    └── docs/Rohit_Wagh_CV.pdf
```

## Adding a new achievement (example)

1. Open `data/news.js`.
2. Copy one line and paste it at the **top** of the list, then change it:
   ```js
   { date: "Jan 2027", tag: "IEEE", text: "Won <b>Best Paper</b> at ...", img: "assets/img/news/best-paper.jpg" },
   ```
   `img` is optional. Without it, the card shows the `tag` text.
3. If it is also an award, add a line to `DATA.awards` in `data/research.js`.
4. Save, then commit and push to GitHub. The site updates in about a minute.


## Adding a new menu page
1. Add it to `MENU` at the top of `assets/js/main.js`.
2. Copy any `.html` page, rename it, and change `data-page="..."` and the `<title>`.
3. Add a renderer with the same name in `PAGES` inside `main.js`.

## Colours
Edit the variables at the top of `assets/css/style.css` (`--bg`, `--head`, `--link`...). The first block is the dark (navy) mode, which visitors see first; the second block is the light mode.

## Publish on GitHub Pages
1. Create a repository named `<your-github-username>.github.io`.
2. Upload everything in this folder (keep the folders as they are).
3. Settings → Pages → Branch `main`, folder `/ (root)` → Save.
