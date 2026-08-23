import fs from 'fs';
import path from 'path';

function copyImages(dir, outDir) {
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    const fullPath = path.join(dir, e.name);
    if (e.isDirectory()) {
      copyImages(fullPath, outDir);
    } else if (/\.(jpg|jpeg|png)$/i.test(e.name)) {
      const parent = path.basename(dir);
      const cleanName = (parent + '_' + e.name).replace(/[^a-zA-Z0-9._-]/g, '_');
      fs.copyFileSync(fullPath, path.join(outDir, cleanName));
      console.log('Copied:', cleanName);
    }
  }
}

copyImages('stitch_ref', 'public/images');
console.log('All image assets copied.');
