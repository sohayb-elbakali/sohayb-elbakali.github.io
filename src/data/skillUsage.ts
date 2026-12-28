import { projects } from './projects'
import { experience } from './resume'

// Skills whose name differs from how projects and jobs mention them.
const patterns: Record<string, RegExp> = {
    'Java 17': /\bJava\b/,
    React: /\bReact\b(?! Native)/,
    AWS: /\bAWS\b/,
    Azure: /\bAzure\b/,
    GCP: /\bGCP\b/,
    'JWT/OAuth2': /\b(JWT|OAuth2)\b/,
    RBAC: /\bRBAC\b|role-based access/,
    'Firebase Auth': /\bFirebase Auth/,
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')

/** Every project and job whose text or tech list mentions the skill. */
export function whereUsed(skill: string) {
    const pattern = patterns[skill] ?? new RegExp(`\\b${escape(skill)}\\b`)
    const mentions = (entry: { context: string; description: string[]; tech: string[] }) =>
        pattern.test([entry.context, ...entry.description, ...entry.tech].join('\n'))

    return {
        projects: projects.filter(mentions),
        jobs: experience.filter(mentions),
    }
}
