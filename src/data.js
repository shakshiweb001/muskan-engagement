// All invitation details live here — edit this file to change text on the site.
export const EVENT = {
  groom: 'Manish Dhiman',
  bride: 'Muskan',
  monogram: ['M', 'M'],
  // 5 Dec 2026, 12:00 PM India time
  dateISO: '2026-12-05T12:00:00+05:30',
  dateLabel: 'Saturday, 5th December 2026',
  timeLabel: '12:00 PM Onwards',
  venueLines: ['Village Galahi', 'PO Hatwar, Tehsil Ghumarwin', 'Distt. Bilaspur (H.P.)'],
  mapsQuery: 'Galahi, Hatwar, Ghumarwin, Bilaspur, Himachal Pradesh',
}

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(EVENT.mapsQuery)}`

export const calendarUrl = (() => {
  const start = new Date(EVENT.dateISO)
  const end = new Date(start.getTime() + 5 * 60 * 60 * 1000)
  const fmt = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
  const p = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Engagement Ceremony · ${EVENT.groom} & ${EVENT.bride}`,
    dates: `${fmt(start)}/${fmt(end)}`,
    location: EVENT.venueLines.join(', '),
    details: 'Your presence will make our celebration even more special.',
  })
  return `https://calendar.google.com/calendar/render?${p.toString()}`
})()
