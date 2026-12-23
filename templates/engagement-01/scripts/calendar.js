/**
 * RFC 5545 .ics & Google Calendar Helpers — 100% Config-Driven
 */
(function (global) {
  const pad = (n) => String(n).padStart(2, "0");

  function toICSDateUTC(iso) {
    const d = new Date(iso);
    return (
      `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}` +
      `T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`
    );
  }

  const esc = (t) =>
    String(t || "")
      .replace(/\\/g, "\\\\")
      .replace(/\n/g, "\\n")
      .replace(/,/g, "\\,")
      .replace(/;/g, "\\;");

  function buildGoogleCalendarUrl({ title, startISO, endISO, description, location, timezone }) {
    const p = new URLSearchParams({
      action: "TEMPLATE",
      text: title || "Engagement Celebration",
      dates: `${toICSDateUTC(startISO)}/${toICSDateUTC(endISO)}`,
      details: description || "",
      location: location || "",
      ctz: timezone || "Asia/Kolkata",
    });
    return `https://calendar.google.com/calendar/render?${p.toString()}`;
  }

  function downloadICS(events, filename) {
    const cfg = global.INVITATION_CONFIG || {};
    const slug = (cfg.slug || "engagement-invitation").replace(/[^a-z0-9-_]/gi, "-");
    const stamp = toICSDateUTC(new Date().toISOString());
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Invitivals//Engagement Invitation//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
    ];
    events.forEach((ev, i) => {
      lines.push(
        "BEGIN:VEVENT",
        `UID:${slug}-${i}-${Date.now()}@invitivals.local`,
        `DTSTAMP:${stamp}`,
        `DTSTART:${toICSDateUTC(ev.startISO)}`,
        `DTEND:${toICSDateUTC(ev.endISO)}`,
        `SUMMARY:${esc(ev.title)}`,
        `DESCRIPTION:${esc(ev.description || "")}`,
        `LOCATION:${esc(ev.location || "")}`,
        "STATUS:CONFIRMED",
        "END:VEVENT"
      );
    });
    lines.push("END:VCALENDAR");
    const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename || cfg.eventTime?.icsFilename || `${slug}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  global.InvCalendar = { buildGoogleCalendarUrl, downloadICS };
})(window);
