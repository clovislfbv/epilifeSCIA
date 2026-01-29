// Test file to verify ICS parsing works correctly
// This is not used in the app, just for development/testing

import { parseICS, getEventType } from '../utils/icsParser';

// Sample ICS event for testing
const sampleICS = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Test//Test//EN
BEGIN:VEVENT
UID:test-event-1
SUMMARY:Kick-Off S8
DESCRIPTION:
DTSTART:20260202T090000Z
DTEND:20260202T113000Z
LOCATION:KB003 (amphi 3), KB401 (amphi 401)
SEQUENCE:0
CLASS:PUBLIC
END:VEVENT
BEGIN:VEVENT
UID:test-event-2
SUMMARY:PFEE
DESCRIPTION:
DTSTART:20260204T080000Z
DTEND:20260204T150000Z
LOCATION:KB001 (amphi 1)
SEQUENCE:0
CLASS:PUBLIC
END:VEVENT
END:VCALENDAR`;

export function testICSParsing() {
  try {
    console.log('Testing ICS parsing...');
    const result = parseICS(sampleICS);
    
    console.log('Parsed events:', result.events);
    console.log('Errors:', result.errors);
    
    result.events.forEach((event) => {
      console.log(`Event: ${event.summary}, Type: ${getEventType(event.summary)}`);
    });
    
    return result.events.length === 2 && result.errors.length === 0;
  } catch (err) {
    console.error('Test failed:', err);
    return false;
  }
}
