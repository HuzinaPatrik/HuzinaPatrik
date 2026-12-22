// Everything the profile says lives here. Edit, then run `npm run build` inside tools/.

// Where the committed SVGs are served from. Absolute on purpose: the GitHub mobile apps do not
// resolve relative image paths inside <picture>. Change it if the repo or default branch is renamed.
export const assetBase = 'https://raw.githubusercontent.com/HuzinaPatrik/HuzinaPatrik/main/assets';

export const profile = {
  name: 'Patrik Huzina',
  roles: ['Full-stack engineer', 'Systems administrator', 'AI engineer'],
  alt: 'Patrik Huzina. Full-stack engineer, systems administrator and AI engineer.',
  email: 'patrikhuzina@gmail.com',
};

// The images have no background, so they sit on every GitHub canvas (light #ffffff, dark #0d1117,
// dimmed #22272e, high contrast #010409). Triples are the faces of a box: [top, left, right].
export const themes = {
  dark: {
    ink: '#f3f6fb', sub: '#adb7c6', line: '#4a5870', edge: '#5a6880', led: '#7fb0ff',
    slab: ['#262f3d', '#171d27', '#10151d'], item: ['#45526a', '#2c3647', '#1f2735'],
    strong: ['#eef2f8', '#aab5c6', '#7f8ba0'], accent: ['#5b95ff', '#2f6bf0', '#1d4bbd'],
  },
  light: {
    ink: '#0b1018', sub: '#4a5463', line: '#a3afbf', edge: '#c3ccd8', led: '#1c5be0',
    slab: ['#ffffff', '#d3dae4', '#b3bdca'], item: ['#e3e9f1', '#b9c4d2', '#98a5b7'],
    strong: ['#2a3342', '#1a212c', '#10151d'], accent: ['#3f82ff', '#1c5be0', '#1244ad'],
  },
};

export const disciplines = [
  {
    id: 'build',
    title: 'Full-stack engineering',
    cards: [
      { id: 'languages', title: 'Languages',
        chips: ['TypeScript', 'JavaScript', 'Python', 'Java', 'C#', 'C / C++', 'PHP', 'Rust', 'Ruby', 'Lua'] },
      { id: 'frontend', title: 'Frontend',
        chips: ['React', 'Next.js', 'Vue', 'Svelte', 'Tailwind CSS', 'HTML', 'CSS / SCSS'] },
      { id: 'backend', title: 'Backend & APIs',
        chips: ['Node.js', 'Express', 'Laravel', 'Spring', 'Django', 'Flask', 'REST APIs'] },
      { id: 'databases', title: 'Databases',
        chips: ['PostgreSQL', 'MySQL', 'MariaDB', 'MongoDB', 'Redis', 'Schema design', 'Query tuning'] },
      { id: 'game-servers', title: 'Game servers',
        chips: ['FiveM', 'MTA:SA', 'alt:V', 'Lua', 'NUI / HUDs'] },
      { id: 'tooling', title: 'Design & tooling',
        chips: ['Figma', 'Photoshop', 'Git', 'GitHub', 'Postman'] },
    ],
  },
  {
    id: 'run',
    title: 'Systems & infrastructure',
    cards: [
      { id: 'linux', title: 'Linux servers',
        chips: ['Ubuntu', 'Debian', 'Nginx', 'Apache', 'systemd', 'Bash', 'SSH hardening', 'Firewalls', 'Backups'] },
      { id: 'virtualization', title: 'Virtualization & hardware',
        chips: ['Proxmox', 'VMware', 'Hyper-V', 'NAS & storage', 'Server hardware', 'Homelab'] },
      { id: 'windows', title: 'Windows & Microsoft 365',
        chips: ['Windows Server', 'Active Directory', 'Group Policy', 'PowerShell', 'Microsoft 365', 'Exchange'] },
      { id: 'networking', title: 'Networking',
        chips: ['MikroTik', 'Cisco', 'Ubiquiti', 'VLANs', 'WireGuard', 'OpenVPN', 'DNS / DHCP', 'pfSense', 'OPNsense'] },
      { id: 'containers', title: 'Containers & CI/CD',
        chips: ['Docker', 'Kubernetes', 'Jenkins', 'GitHub Actions', 'GitLab CI'] },
      { id: 'cloud', title: 'Cloud & hosting',
        chips: ['AWS', 'Azure', 'Google Cloud', 'Hetzner', 'DigitalOcean', 'OVH', 'Cloudflare', 'Vercel'] },
      { id: 'monitoring', title: 'Monitoring',
        chips: ['Grafana', 'Prometheus', 'Zabbix', 'Uptime Kuma', 'Logging', 'Alerting'] },
      { id: 'automation', title: 'Automation & identity',
        chips: ['Ansible', 'Terraform', 'Keycloak', 'SSO', 'Reverse proxies', 'SSL / TLS'] },
    ],
  },
  {
    id: 'ai',
    title: 'AI engineering',
    cards: [
      { id: 'llm', title: 'LLM applications',
        chips: ['OpenAI API', 'Claude API', 'Gemini API', 'Prompt engineering', 'Structured output', 'Streaming', 'ElevenLabs'] },
      { id: 'ml', title: 'ML & local models',
        chips: ['PyTorch', 'TensorFlow', 'Hugging Face', 'Ollama', 'Fine-tuning', 'NLP', 'Computer vision'] },
      { id: 'rag', title: 'RAG & search',
        chips: ['Embeddings', 'pgvector', 'Pinecone', 'Qdrant', 'Semantic search', 'Source-cited chat'] },
      { id: 'agents', title: 'Agents & MCP',
        chips: ['Custom agents', 'Tool use', 'MCP servers', 'Claude Code', 'n8n', 'Automation'] },
    ],
  },
];
