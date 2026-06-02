# My Blog

Personal blog built with [Astro](https://astro.build) + [Decap CMS](https://decapcms.org), hosted free on [Netlify](https://netlify.com).

**Tech stack:** Astro · MDX · Decap CMS · Netlify Identity · Netlify Git Gateway

---

## ✍️ Writing a post (after deploy)

1. Go to `https://YOUR-SITE.netlify.app/admin`
2. Log in with your Netlify Identity account
3. Click **New Blog Posts**
4. Fill in Title, body text, upload a Cover Image
5. Add photos to the **Photo Gallery** list — they appear as a clickable lightbox gallery
6. Paste a YouTube/Vimeo URL into **Video URL** — a player embeds automatically
7. Click **Publish** — the site rebuilds in ~60 seconds

---

## 🚀 One-time deploy to Netlify (~10 minutes)

### Step 1 — Push to GitHub

```bash
cd ~/my-blog
git init
git add .
git commit -m "initial blog setup"
```

Create a new **empty** repo at [github.com/new](https://github.com/new), then:

```bash
git remote add origin https://github.com/YOUR_USERNAME/my-blog.git
git push -u origin main
```

### Step 2 — Connect to Netlify

1. Go to [app.netlify.com](https://app.netlify.com) → **Add new site → Import an existing project**
2. Choose **GitHub**, authorise, select your `my-blog` repo
3. Build settings are pre-filled from `netlify.toml` — click **Deploy site**
4. Wait ~2 min → your blog is live at a `*.netlify.app` URL

### Step 3 — Enable the CMS login

1. Netlify dashboard → **Site configuration → Identity** → **Enable Identity**
2. **Registration** → set to **Invite only**
3. **Services → Git Gateway** → **Enable Git Gateway**
4. **Identity tab → Invite users** → invite your own email
5. Open the invite email → set a password
6. Visit `/admin` on your live site → log in → start writing!

### Step 4 — (Optional) Custom domain

Netlify dashboard → **Domain management → Add a domain** → follow DNS instructions.

---

## 🛠 Local development

```bash
npm run dev      # http://localhost:4321
npm run build    # build → dist/
npm run preview  # preview the build
```

---

## 📁 Project structure

```
my-blog/
├── public/
│   ├── admin/
│   │   ├── index.html      ← CMS admin UI
│   │   └── config.yml      ← CMS fields (title, cover, gallery, video…)
│   └── uploads/            ← uploaded images saved here
├── src/
│   ├── content/posts/      ← your .md post files live here
│   ├── components/
│   │   ├── Gallery.astro   ← photo grid + lightbox
│   │   └── VideoEmbed.astro← YouTube/Vimeo embed
│   ├── layouts/BaseLayout.astro
│   ├── pages/
│   │   ├── index.astro     ← home
│   │   ├── about.astro     ← about
│   │   └── blog/           ← list + single post pages
│   └── styles/global.css
├── astro.config.mjs
├── netlify.toml
└── package.json
```

---

## ✏️ Customising your blog

| What | Where |
|---|---|
| Blog name in header | `src/layouts/BaseLayout.astro` → `siteTitle` |
| Site URL (for sitemap) | `astro.config.mjs` → `site:` |
| Hero headline & intro text | `src/pages/index.astro` → `<section class="hero">` |
| About page text | `src/pages/about.astro` |
| Accent colour, fonts | `src/styles/global.css` → `:root { --accent: ... }` |
| Add CMS fields | `public/admin/config.yml` → add under `fields:` |
