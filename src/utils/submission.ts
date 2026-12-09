import { BUILDX_META } from '../data/productsData';

export type SubmissionKind = 'project' | 'blog';

export interface ProjectSubmissionInput {
  name: string;
  tagline: string;
  category: string;
  repoUrl: string;
  authorHandle: string;
  platforms: string[];
  installCommand: string;
  summary: string;
}

export interface BlogSubmissionInput {
  title: string;
  category: 'Community' | 'Engineering' | 'Notes';
  authorHandle: string;
  projectUrl: string;
  tags: string;
  excerpt: string;
  content: string;
  codeSnippet: string;
}

function cleanHandle(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return 'Not provided';
  return trimmed.startsWith('@') ? trimmed : `@${trimmed}`;
}

export function formatProjectSubmission(input: ProjectSubmissionInput): {
  issueTitle: string;
  emailSubject: string;
  body: string;
} {
  const name = input.name.trim() || 'Untitled Project';
  const tagline = input.tagline.trim() || '—';
  const platforms = input.platforms.length > 0 ? input.platforms.join(', ') : 'Not specified';
  const install = input.installCommand.trim();

  const lines = [
    '### Project Submission (Pending Build x Review)',
    '',
    `- **Project Name:** ${name}`,
    `- **Tagline:** ${tagline}`,
    `- **Category:** ${input.category}`,
    `- **Repository / Release URL:** ${input.repoUrl.trim() || 'Not provided'}`,
    `- **Platforms:** ${platforms}`,
    `- **Contributor:** ${cleanHandle(input.authorHandle)}`,
    ...(install ? ['', '**Install / Quick Command:**', '```bash', install, '```'] : []),
    '',
    '### Summary & Highlights',
    input.summary.trim() || '—',
  ];

  return {
    issueTitle: `[Project] ${name}`,
    emailSubject: `[Build x Project Review] ${name}`,
    body: lines.join('\n'),
  };
}

export function formatBlogSubmission(input: BlogSubmissionInput): {
  issueTitle: string;
  emailSubject: string;
  body: string;
} {
  const title = input.title.trim() || 'Untitled Post';
  const snippet = input.codeSnippet.trim();

  const lines = [
    '### Blog Post Submission (Pending Build x Review)',
    '',
    `- **Title:** ${title}`,
    `- **Category:** ${input.category}`,
    `- **Author:** ${cleanHandle(input.authorHandle)}`,
    `- **Related Project URL:** ${input.projectUrl.trim() || 'None'}`,
    `- **Tags:** ${input.tags.trim() || 'None'}`,
    '',
    '### Excerpt',
    input.excerpt.trim() || '—',
    '',
    '### Article Content',
    input.content.trim() || '—',
    ...(snippet ? ['', '### Code / Command Snippet', '```', snippet, '```'] : []),
  ];

  return {
    issueTitle: `[Blog] ${title}`,
    emailSubject: `[Build x Blog Review] ${title}`,
    body: lines.join('\n'),
  };
}

export function buildGitHubSubmissionUrl(
  kind: SubmissionKind,
  issueTitle: string,
  body: string
): string {
  const labels = kind === 'project' ? 'submission,project,pending-review' : 'submission,blog,pending-review';
  const params = new URLSearchParams({
    title: issueTitle,
    body,
    labels,
  });
  return `${BUILDX_META.repoSubmitUrl}?${params.toString()}`;
}

export function buildMailtoSubmissionUrl(subject: string, body: string): string {
  return `mailto:${BUILDX_META.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
