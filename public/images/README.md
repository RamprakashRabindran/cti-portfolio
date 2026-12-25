# Images

Drop your own files here. The site checks for these paths at build time: if a file is
missing, the matching slot renders a labelled placeholder instead of a broken image.

- `portrait.jpg` - your portrait, 4:5 crop (e.g. 1200 x 1500 px), used on the home page.
- `projects/<project-slug>.jpg` - a screenshot for each project card and detail page, 16:9
  (e.g. 1600 x 900 px). The slug is the markdown filename, e.g.
  `projects/advisory-automation-pipeline.jpg`.
- Anything you upload through the CMS lands in `public/uploads/` and is written into the
  content file automatically, so you can also just upload from `/admin`.

JPG or PNG, under about 400 KB each keeps the site fast.
