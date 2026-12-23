import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import { PRODUCTS } from '../src/data/products';

describe('Image Assets & WebP Optimization Audit', () => {
  const rootDir = path.resolve(__dirname, '..');
  const publicDir = path.join(rootDir, 'public');

  const walkFiles = (dir: string): string[] => {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    const files: string[] = [];
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        files.push(...walkFiles(fullPath));
      } else {
        files.push(fullPath);
      }
    }
    return files;
  };

  it('verifies every product image exists on disk, uses .webp, and stays under 250 KB', () => {
    const imageKeys: Array<keyof (typeof PRODUCTS)[number]['images']> = [
      'hero',
      'profile',
      'top',
      'sole',
      'detail'
    ];

    for (const product of PRODUCTS) {
      for (const key of imageKeys) {
        const relUrl = product.images[key];
        expect(relUrl, `${product.id}.${key}`).toMatch(/\.webp$/);

        const diskPath = path.join(publicDir, relUrl.replace(/^\//, ''));
        expect(fs.existsSync(diskPath), `Missing file: ${diskPath}`).toBe(true);

        const stats = fs.statSync(diskPath);
        expect(stats.size, `Empty image: ${relUrl}`).toBeGreaterThan(0);
        expect(stats.size, `Oversized image (>250KB): ${relUrl}`).toBeLessThanOrEqual(250 * 1024);
      }
    }
  });

  it('verifies zero legacy .jpg/.jpeg/.png raster images remain in public/ or src/', () => {
    const rasterRegex = /\.(jpe?g|png|bmp|gif)$/i;
    const publicRaster = walkFiles(publicDir).filter(f => rasterRegex.test(f));
    const srcRaster = walkFiles(path.join(rootDir, 'src')).filter(f => rasterRegex.test(f));

    expect(publicRaster).toEqual([]);
    expect(srcRaster).toEqual([]);
  });

  it('verifies every /images/ and /videos/ path referenced in src, index.html, and sitemap.xml exists', () => {
    const sourceFiles = [
      path.join(rootDir, 'index.html'),
      path.join(publicDir, 'sitemap.xml'),
      ...walkFiles(path.join(rootDir, 'src')).filter(f => /\.(ts|tsx)$/.test(f))
    ];

    const refs = new Set<string>();
    const mediaPattern = /\/(?:images|videos)\/[A-Za-z0-9_./-]+/g;

    for (const file of sourceFiles) {
      const content = fs.readFileSync(file, 'utf-8');
      const matches = content.match(mediaPattern);
      if (matches) {
        for (const m of matches) {
          refs.add(m);
        }
      }
    }

    expect(refs.size).toBeGreaterThan(0);

    for (const ref of refs) {
      const diskPath = path.join(publicDir, ref.replace(/^\//, ''));
      expect(fs.existsSync(diskPath), `Broken media reference: ${ref}`).toBe(true);
    }
  });
});
