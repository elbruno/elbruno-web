import { execFileSync } from 'node:child_process';
import { cp, readFile, readdir, writeFile } from 'node:fs/promises';
import { indexingPolicy } from '../src/lib/indexing';

const dist = new URL('../dist/', import.meta.url);
const beta = new URL('beta/', dist);
for (const path of ['_astro', 'assets', 'downloads', 'images', 'theme.js', 'favicon.svg']) {
  await cp(new URL(path, dist), new URL(path, beta), { recursive: true });
}
async function prepareBetaHtml(directory: URL): Promise<void> {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = new URL(`${entry.name}${entry.isDirectory() ? '/' : ''}`, directory);
    if (entry.isDirectory()) await prepareBetaHtml(path);
    else if (entry.name.endsWith('.html')) {
      const html = await readFile(path, 'utf8');
      await writeFile(
        path,
        html.replace(
          /(?<![A-Za-z0-9])\/(_astro\/|assets\/|downloads\/|images\/|theme\.js\b|favicon\.svg\b)/g,
          '/beta/$1',
        ),
      );
    }
  }
}
await prepareBetaHtml(beta);

const policy = indexingPolicy(process.env.SITE_ENV, process.env.SITE_ORIGIN);
const configPath = new URL('../dist/staticwebapp.config.json', import.meta.url);
const config = JSON.parse(await readFile(configPath, 'utf8'));
if (policy.noindex) config.globalHeaders['X-Robots-Tag'] = 'noindex, nofollow';
else delete config.globalHeaders['X-Robots-Tag'];
await writeFile(configPath, `${JSON.stringify(config, null, 2)}\n`);
await writeFile(new URL('../dist/robots.txt', import.meta.url), policy.robots);
const sha = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
const dirty = !!execFileSync('git', ['status', '--porcelain'], { encoding: 'utf8' }).trim();
await writeFile(
  new URL('../dist/build-info.json', import.meta.url),
  `${JSON.stringify({ sha, dirty, environment: policy.environment, builtAt: new Date().toISOString() }, null, 2)}\n`,
);
console.log(`Hosting policy: ${policy.environment}; source ${sha}; dirty=${dirty}`);
