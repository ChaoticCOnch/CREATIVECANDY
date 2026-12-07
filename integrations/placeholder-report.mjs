// Lists content files that still hold placeholder copy at the end of every build,
// so draft text can't slip onto the live site unnoticed.
import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)])),
  );
  return files.flat();
}

export default function placeholderReport() {
  let root;
  return {
    name: 'creative-candy:placeholder-report',
    hooks: {
      'astro:config:done': ({ config }) => {
        root = fileURLToPath(config.root);
      },
      'astro:build:done': async ({ logger }) => {
        const contentDir = join(root, 'src', 'content');
        const files = (await walk(contentDir)).filter((f) => f.endsWith('.md'));
        const flagged = [];
        for (const file of files) {
          const text = await readFile(file, 'utf8');
          const frontmatter = text.match(/^---\n([\s\S]*?)\n---/);
          if (frontmatter && /^placeholder:\s*true\s*$/m.test(frontmatter[1])) {
            flagged.push(relative(root, file));
          }
        }
        if (flagged.length) {
          logger.warn(
            `${flagged.length} content file(s) still contain placeholder copy (placeholder: true):\n  ` +
              flagged.join('\n  '),
          );
        } else {
          logger.info('No placeholder copy left in src/content.');
        }
      },
    },
  };
}
