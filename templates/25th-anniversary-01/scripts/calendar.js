/**
 * Moonlit Platinum — Valid .ICS Generator & Google Calendar Deep Links
 */
(function (global) {
  function toUtcStamp(isoStr) {
    const d = new Date(isoStr);
    if (isNaN(d.getTime())) return "";
    const p = (n) => String(n).padStart(2, "0");
    return (
      d.getUTCFullYear() +
      p(d.getUTCMonth() + 1) +
      p(d.getUTCDate()) +
      "T" +
      p(d.getUTCHours()) +
      p(d.getUTCMinutes()) +
      p(d.getUTCSeconds()) +
      "Z"
    );
  }

  function escICS(v) {
    return String(v ?? "")
      .replace(/\\/g, "\\\\")
      .replace(/\n/g, "\\n")
      .replace(/,/g, "\\,")
      .replace(/;/g, "\\;");
  }

  function buildGoogleCalendarUrl({ title, startISO, endISO, description, location, timezone }) {
    const s = toUtcStamp(startISO);
    const e = toUtcStamp(endISO || startISO);
    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: title || "25th Silver Jubilee Celebration",
      dates: `${s}/${e}`,
      details: description || "",
      location: location || "",
      ctz: timezone || "Asia/Kolkata",
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }

  function downloadICS(events, filename = "silver-jubilee-25th.ics") {
    const now = toUtcStamp(new Date().toISOString());
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Invitivals//Silver Jubilee 25th//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
    ];
    events.forEach((ev, i) => {
      lines.push(
        "BEGIN:VEVENT",
        `UID:invitivals-sj25-${i}-${Date.now()}@invitivals.com`,
        `DTSTAMP:${now}`,
        `DTSTART:${toUtcStamp(ev.startISO)}`,
        `DTEND:${toUtcStamp(ev.endISO || ev.startISO)}`,
        `SUMMARY:${escICS(ev.title)}`,
        `DESCRIPTION:${escICS(ev.description || "")}`,
        `LOCATION:${escICS(ev.location || "")}`,
        "END:VEVENT"
      );
    });
    lines.push("END:VCALENDAR");
    const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 800);
  }

  global.MoonlitCalendar = { buildGoogleCalendarUrl, downloadICS };
})(window);
