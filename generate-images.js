const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const srcDir = path.join(__dirname, 'image');
const smallDir = path.join(srcDir, 'small');
const medDir = path.join(srcDir, 'medium');

if (!fs.existsSync(srcDir)) {
  console.error('Source image directory not found:', srcDir);
  process.exit(1);
}

if (!fs.existsSync(smallDir)) fs.mkdirSync(smallDir);
if (!fs.existsSync(medDir)) fs.mkdirSync(medDir);

const sizes = [
  { dir: smallDir, width: 480 },
  { dir: medDir, width: 800 }
];

fs.readdir(srcDir, (err, files) => {
  if (err) throw err;
  files.filter(f => /\.(jpe?g|png|webp)$/i.test(f)).forEach(file => {
    const input = path.join(srcDir, file);
    sizes.forEach(s => {
      const out = path.join(s.dir, file);
      sharp(input)
        .resize({ width: s.width })
        .toFile(out)
        .then(() => console.log('Created', out))
        .catch(e => console.error('Error processing', input, e));
    });
  });
});
