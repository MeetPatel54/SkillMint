function formatDate(dateValue) {
  if (!dateValue) {
    return 'Not available'
  }

  return new Date(dateValue).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

function getInitials(value = '') {
  return value
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')
}

function titleCase(value = '') {
  return value.replace(/\b\w/g, (char) => char.toUpperCase())
}

function extractKeywords(jobDescription = '', sourceText = '') {
  const source = sourceText.toLowerCase()
  const commonWords = new Set([
    'about',
    'after',
    'build',
    'candidate',
    'company',
    'experience',
    'looking',
    'their',
    'there',
    'these',
    'those',
    'using',
    'with',
    'will',
    'would',
    'your',
  ])

  const words = jobDescription
    .toLowerCase()
    .match(/[a-z][a-z+-]{3,}/g)
    ?.filter((word) => !commonWords.has(word)) ?? []

  const matched = []

  for (const word of words) {
    if (source.includes(word) && !matched.includes(word)) {
      matched.push(titleCase(word))
    }

    if (matched.length === 8) {
      break
    }
  }

  return matched
}

const skillGapMeta = {
  high: {
    level: 'Advanced',
    impact: 'High',
    resources: ['Deep-dive study sprint', 'Mock interview rehearsal'],
  },
  medium: {
    level: 'Intermediate',
    impact: 'Medium',
    resources: ['Focused concept refresher', 'Project storytelling practice'],
  },
  low: {
    level: 'Beginner',
    impact: 'Medium',
    resources: ['Targeted reading list', 'Keyword framing update'],
  },
}

export function normalizeUser(user) {
  if (!user) {
    return null
  }

  const name = user.username

  return {
    id: user.id,
    name,
    username: user.username,
    email: user.email,
    role: 'SkillMint Candidate',
    plan: 'Live Workspace',
    initials: getInitials(name),
  }
}

export function normalizeHistoryItem(item) {
  return {
    id: item._id,
    role: item.title,
    company: 'Target role',
    createdAt: formatDate(item.createdAt),
    score: item.matchScore ?? 0,
  }
}

export function normalizeReport(report) {
  if (!report) {
    return null
  }

  const sourceText = [report.resume, report.selfDescription].filter(Boolean).join(' ')
  const matchedKeywords = extractKeywords(report.jobDescription, sourceText)
  const resumeBefore =
    sourceText
      .split(/\n+/)
      .map((line) => line.trim())
      .filter(Boolean)
      .slice(0, 3) || []

  const skillGaps = (report.skillGaps ?? []).map((gap) => ({
    ...gap,
    ...skillGapMeta[gap.severity],
  }))

  return {
    id: report._id,
    role: report.title,
    company: 'Target role',
    lastUpdated: formatDate(report.updatedAt || report.createdAt),
    matchScore: report.matchScore ?? 0,
    readinessScore: Math.max(0, Math.min(100, (report.matchScore ?? 0) - Math.max(4, skillGaps.length * 3))),
    confidence: report.matchScore >= 80 ? 'High confidence' : report.matchScore >= 65 ? 'Moderate confidence' : 'Early fit',
    missingSkillsCount: skillGaps.length,
    matchedKeywords,
    skillGaps,
    preparationPlan: report.preparationPlan ?? [],
    interviewPrep: {
      technical: report.technicalQuestions ?? [],
      behavioral: report.behavioralQuestions ?? [],
    },
    resumeBefore: resumeBefore.length ? resumeBefore : ['No parsed resume content available.'],
    resumeAfter: [
      `Tailored for ${report.title} with stronger role alignment.`,
      `Highlights match score themes: ${matchedKeywords.slice(0, 4).join(', ') || 'relevant experience'}.`,
      `Refocuses the narrative around the highest-priority skill gaps and interview expectations.`,
    ],
    addedSkills: skillGaps.slice(0, 3).map((gap) => gap.skill),
    raw: report,
  }
}
