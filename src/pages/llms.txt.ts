import type { APIRoute } from 'astro';
import { site, ui, certificatePath, type Content } from '../i18n/content';

// /llms.txt: a plain Markdown summary of the portfolio for AI agents and LLM tools
// (https://llmstxt.org). Generated from the same content as the pages, so it never drifts.

const home = new URL(import.meta.env.BASE_URL, import.meta.env.SITE).href;

const section = (t: Content) =>
	[
		`## ${t.about.title}`,
		'',
		...t.about.paragraphs.flatMap((p) => [p, '']),
		`## ${t.experience.title}`,
		'',
		...t.experience.roles.flatMap((job) => [
			`### ${job.position} · ${job.company}`,
			'',
			`${job.period}`,
			'',
			...job.bullets.map((b) => `- ${b}`),
			'',
		]),
		`## ${t.skills.title}`,
		'',
		...t.skills.groups.map((g) => `- **${g.name}:** ${g.items.join(', ')}`),
		'',
		`## ${t.projects.title}`,
		'',
		...t.projects.items.flatMap((p) => [
			`### ${p.name}`,
			'',
			p.description,
			'',
			`${p.tech.join(', ')}`,
			'',
		]),
		`## ${t.education.title}`,
		'',
		`- ${t.education.degree}, ${t.education.school} (${t.education.period})`,
		'',
		`## ${t.certifications.title}`,
		'',
		...t.certifications.items.map(
			(c) =>
				`- ${c.name}: ${c.issuer}, ${c.period}. ${t.certifications.numberLabel} ${c.id}. ` +
				`[View](${new URL(certificatePath('en', c.slug), import.meta.env.SITE).href}) · [PDF](${c.url})`,
		),
		'',
	].join('\n');

export const GET: APIRoute = () => {
	const en = ui.en;
	const body = [
		`# ${site.name}`,
		'',
		`> ${en.meta.description}`,
		'',
		`- Role: ${site.role}`,
		`- Location: ${site.location}`,
		`- Email: ${site.email}`,
		`- LinkedIn: ${site.linkedin}`,
		`- GitHub: ${site.github}`,
		'',
		'## Pages',
		'',
		`- [Portfolio (Spanish)](${home}): ${ui.es.meta.description}`,
		`- [Portfolio (English)](${home}en/): ${en.meta.description}`,
		'',
		section(en),
	].join('\n');

	return new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
