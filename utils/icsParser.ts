export interface CalendarEvent {
  uid: string;
  summary: string;
  description: string;
  dtstart: Date;
  dtend: Date;
  location: string;
  sequence: number;
  class: string;
}

export interface ParsedCalendar {
  events: CalendarEvent[];
  errors: string[];
}

export function parseICS(icsContent: string): ParsedCalendar {
  const events: CalendarEvent[] = [];
  const errors: string[] = [];

  try {
    // Split by VEVENT
    const eventMatches = icsContent.match(/BEGIN:VEVENT[\s\S]*?END:VEVENT/g);

    if (!eventMatches) {
      errors.push("No events found in ICS file");
      return { events, errors };
    }

    eventMatches.forEach((eventStr) => {
      try {
        const event = parseEvent(eventStr);
        if (event) {
          events.push(event);
        }
      } catch (err) {
        errors.push(`Error parsing event: ${err instanceof Error ? err.message : String(err)}`);
      }
    });

    // Sort by start date
    events.sort((a, b) => a.dtstart.getTime() - b.dtstart.getTime());

    return { events, errors };
  } catch (err) {
    errors.push(`Critical error parsing ICS: ${err instanceof Error ? err.message : String(err)}`);
    return { events, errors };
  }
}

function parseEvent(eventStr: string): CalendarEvent | null {
  const event: Partial<CalendarEvent> = {};

  // Extract UID
  const uidMatch = eventStr.match(/UID:(.+)/);
  if (uidMatch) {
    event.uid = uidMatch[1].trim();
  }

  // Extract SUMMARY
  const summaryMatch = eventStr.match(/SUMMARY:(.+)/);
  if (summaryMatch) {
    event.summary = unescapeICSText(summaryMatch[1].trim());
  }

  // Extract DESCRIPTION
  const descriptionMatch = eventStr.match(/DESCRIPTION:(.+?)(?=\n[A-Z]|\nEND:VEVENT)/s);
  if (descriptionMatch) {
    event.description = unescapeICSText(descriptionMatch[1].trim());
  } else {
    event.description = "";
  }

  // Extract DTSTART
  const dtstartMatch = eventStr.match(/DTSTART(?:;[^:]*)?:([^\n]+)/);
  if (dtstartMatch) {
    event.dtstart = parseICSDate(dtstartMatch[1].trim());
  }

  // Extract DTEND
  const dtendMatch = eventStr.match(/DTEND(?:;[^:]*)?:([^\n]+)/);
  if (dtendMatch) {
    event.dtend = parseICSDate(dtendMatch[1].trim());
  }

  // Extract LOCATION
  const locationMatch = eventStr.match(/LOCATION:(.+)/);
  if (locationMatch) {
    event.location = unescapeICSText(locationMatch[1].trim());
  } else {
    event.location = "";
  }

  // Extract SEQUENCE
  const sequenceMatch = eventStr.match(/SEQUENCE:(\d+)/);
  event.sequence = sequenceMatch ? parseInt(sequenceMatch[1], 10) : 0;

  // Extract CLASS
  const classMatch = eventStr.match(/CLASS:(.+)/);
  event.class = classMatch ? classMatch[1].trim() : "PUBLIC";

  // Validate required fields
  if (!event.uid || !event.summary || !event.dtstart || !event.dtend) {
    return null;
  }

  return event as CalendarEvent;
}

function parseICSDate(dateStr: string): Date {
  // Format: YYYYMMDDTHHMMSSZ or YYYYMMDD
  const cleanStr = dateStr.replace(/Z$/, "");

  if (cleanStr.includes("T")) {
    // Format: YYYYMMDDTHHMMSS
    const year = parseInt(cleanStr.substring(0, 4), 10);
    const month = parseInt(cleanStr.substring(4, 6), 10) - 1; // JS months are 0-indexed
    const day = parseInt(cleanStr.substring(6, 8), 10);
    const hour = parseInt(cleanStr.substring(9, 11), 10);
    const minute = parseInt(cleanStr.substring(11, 13), 10);
    const second = parseInt(cleanStr.substring(13, 15), 10);

    return new Date(Date.UTC(year, month, day, hour, minute, second));
  } else {
    // Format: YYYYMMDD
    const year = parseInt(cleanStr.substring(0, 4), 10);
    const month = parseInt(cleanStr.substring(4, 6), 10) - 1;
    const day = parseInt(cleanStr.substring(6, 8), 10);

    return new Date(Date.UTC(year, month, day, 0, 0, 0));
  }
}

function unescapeICSText(text: string): string {
  return text
    .replace(/\\,/g, ",")
    .replace(/\\;/g, ";")
    .replace(/\\n/g, "\n")
    .replace(/\\\\/g, "\\");
}

// Extract event type from summary
export function getEventType(summary: string): string {
  const normalizedSummary = summary.toUpperCase();

  // Cours
  if (
    normalizedSummary.includes("CM") ||
    normalizedSummary.includes("TP") ||
    normalizedSummary.includes("EXAMEN") ||
    normalizedSummary.includes("EXAM") ||
    normalizedSummary.includes("INFO8") ||
    normalizedSummary.includes("PYTHON") ||
    normalizedSummary.includes("MANAGEMENT") ||
    normalizedSummary.includes("DROIT") ||
    normalizedSummary.includes("VIDEO") ||
    normalizedSummary.includes("IA SYMBOLIQUE") ||
    normalizedSummary.includes("FONDAMENTAUX") ||
    normalizedSummary.includes("OPTIMISATION") ||
    normalizedSummary.includes("PROGRAMMATION")
  ) {
    return "Cours";
  }

  // Projet
  if (
    normalizedSummary.includes("PFEE") ||
    normalizedSummary.includes("SAE") ||
    normalizedSummary.includes("BUSINESS WEEK") ||
    normalizedSummary.includes("SIMULATION")
  ) {
    return "Projet";
  }

  // Conférence
  if (
    normalizedSummary.includes("CONFÉRENCE") ||
    normalizedSummary.includes("CONFERENCE") ||
    normalizedSummary.includes("KICK-OFF SCIA")
  ) {
    return "Conférence";
  }

  // Atelier
  if (
    normalizedSummary.includes("ATELIER") ||
    normalizedSummary.includes("KICK-OFF") ||
    normalizedSummary.includes("GEPRO") ||
    normalizedSummary.includes("HANDICAP") ||
    normalizedSummary.includes("ADDICTIONS") ||
    normalizedSummary.includes("DISCRIMINATION") ||
    normalizedSummary.includes("NUMÉRIQUE") ||
    normalizedSummary.includes("ECO RESPONSABLE")
  ) {
    return "Atelier";
  }

  return "Autres";
}
