Image resize helper

This repository contains a small Node.js helper to generate resized images for mobile (`image/small`) and medium (`image/medium`).

Usage:

1. Install dependencies:

```bash
npm install
```

2. Place original images in the `image/` folder (JPEG/PNG/WebP).

3. Run the resize script:

```bash
npm run resize-images
```

This will write resized versions into `image/small/` and `image/medium/` with widths 480px and 800px respectively.

After generating images, update `style.js` or templates to include real `srcset` values referencing these folders. The site will attempt a best-effort swap when low-data mode is enabled.
