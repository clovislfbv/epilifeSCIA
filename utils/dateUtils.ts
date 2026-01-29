import { formatTime, isToday, isTomorrow, differenceInDays } from 'date-fns';
import { fr } from 'date-fns/locale';

export function formatTimeRange(start: Date, end: Date): string {
  return `${formatTime(start, { locale: fr })} - ${formatTime(end, { locale: fr })}`;
}

export function getDayLabel(date: Date): string {
  if (isToday(date)) {
    return "Aujourd'hui";
  } else if (isTomorrow(date)) {
    return "Demain";
  } else {
    const diff = differenceInDays(date, new Date());
    if (diff > 0 && diff < 7) {
      const days = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
      return `${days[date.getDay()]} ${date.getDate()}`;
    }
  }
  return date.toLocaleDateString('fr-FR');
}

export function getEventDuration(start: Date, end: Date): string {
  const durationMs = end.getTime() - start.getTime();
  const hours = Math.floor(durationMs / (1000 * 60 * 60));
  const minutes = Math.floor((durationMs % (1000 * 60 * 60)) / (1000 * 60));

  if (hours === 0) {
    return `${minutes}min`;
  }
  return `${hours}h ${minutes}min`;
}

export function isEventToday(date: Date): boolean {
  return isToday(date);
}

export function isEventUpcoming(date: Date): boolean {
  const now = new Date();
  return date.getTime() > now.getTime();
}

export function isEventPast(date: Date): boolean {
  const now = new Date();
  return date.getTime() < now.getTime();
}

export function groupEventsByDate(events: any[]) {
  const grouped: Record<string, any[]> = {};

  events.forEach((event) => {
    const dateKey = event.dtstart.toISOString().split('T')[0];
    if (!grouped[dateKey]) {
      grouped[dateKey] = [];
    }
    grouped[dateKey].push(event);
  });

  return grouped;
}
