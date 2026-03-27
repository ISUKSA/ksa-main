const fs = require('fs');
const path = require('path');

const distDir = path.resolve(__dirname, '..', 'dist');
const indexPath = path.join(distDir, 'index.html');
const notFoundPath = path.join(distDir, '404.html');

if (fs.existsSync(indexPath)) {
  fs.copyFileSync(indexPath, notFoundPath);
  // eslint-disable-next-line no-console
  console.log('Created dist/404.html for GitHub Pages SPA fallback');
} else {
  // eslint-disable-next-line no-console
  console.warn('dist/index.html not found. Run "npm run build" first.');
}

