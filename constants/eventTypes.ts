export interface EventTypeConfig {
  name: string;
  keywords: string[];
  color: string;
  icon: string;
}

export const EVENT_TYPES: Record<string, EventTypeConfig> = {
  COURS: {
    name: 'Cours',
    keywords: ['CM', 'TP', 'Examen', 'exam', 'INFO8', 'PYTHON', 'Management', 'Droit', 'Video', 'IA symbolique', 'Fondamentaux', 'Optimisation', 'Programmation'],
    color: '#3B82F6',
    icon: 'school',
  },
  PROJET: {
    name: 'Projet',
    keywords: ['PFEE', 'SAE', 'Business Week', 'Simulation', 'Création d\'entreprise', 'Fresque'],
    color: '#10B981',
    icon: 'assignment',
  },
  CONFERENCE: {
    name: 'Conférence',
    keywords: ['Conférence', 'Kick-Off SCIA', 'Workshop'],
    color: '#8B5CF6',
    icon: 'forum',
  },
  ATELIER: {
    name: 'Atelier',
    keywords: ['Atelier', 'Kick-Off', 'GEPRO', 'Handicap', 'Addictions', 'Discrimination', 'Ecocitoyenneté'],
    color: '#F59E0B',
    icon: 'build',
  },
  AUTRES: {
    name: 'Autres',
    keywords: [],
    color: '#6B7280',
    icon: 'event',
  },
};

export function classifyEventType(summary: string): string {
  const normalizedSummary = summary.toUpperCase();

  for (const [key, config] of Object.entries(EVENT_TYPES)) {
    if (key === 'AUTRES') continue;
    if (config.keywords.some((keyword) => normalizedSummary.includes(keyword.toUpperCase()))) {
      return config.name;
    }
  }

  return EVENT_TYPES.AUTRES.name;
}

export function getEventTypeConfig(typeName: string): EventTypeConfig {
  for (const config of Object.values(EVENT_TYPES)) {
    if (config.name === typeName) {
      return config;
    }
  }
  return EVENT_TYPES.AUTRES;
}
