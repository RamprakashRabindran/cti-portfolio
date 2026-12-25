import fs from 'node:fs';
import path from 'node:path';

const slugs = [
  'wireshark', 'python', 'gnubash', 'git', 'docker', 'splunk', 'elastic',
  'elasticsearch', 'virustotal', 'metasploit', 'kalilinux', 'burpsuite',
  'owasp', 'grafana', 'linux', 'github',
  'terraform', 'amazonwebservices', 'microsoftazure', 'figma', 'tableau',
];

const out = {};
for (const slug of slugs) {
  const file = path.join('node_modules', 'simple-icons', 'icons', `${slug}.svg`);
  if (!fs.existsSync(file)) continue;
  const svg = fs.readFileSync(file, 'utf8');
  const paths = [...svg.matchAll(/ d="([^"]+)"/g)].map((m) => m[1]);
  const title = (svg.match(/<title>([^<]+)<\/title>/) || [, slug])[1];
  if (paths.length) out[slug] = { title, paths };
}

const body = `// Generated from Simple Icons (CC0 1.0). Re-run scripts/generate-logos.mjs after upgrading simple-icons.
// Each entry is the official monochrome 24x24 mark, drawn with currentColor.
export const logos = ${JSON.stringify(out, null, 2)};
`;
fs.writeFileSync(path.join('lib', 'logos.js'), body);
console.log('wrote lib/logos.js with', Object.keys(out).length, 'marks:', Object.keys(out).join(', '));
