function getTypeSymbol(type) {
  const typeMap = {
    "+": "➕",
    "?": "❓",
    "/": "◐",
    n: "🗒️",
    "*": "📒",
    project: "📋",
    " ": "✅",
    todo: "✅",
    Todo: "✅",
    "-": "❌",
    l: "📝",
    schedule: "🗓️",
    Schedule: "🗓️",
    Scheduled: "🗓️",
    scheduled: "🗓️",
    calendar: "🗓️",
    Calendar: "🗓️",
    due: "🕒",
    deadline: "🕒",
    Deadline: "🕒",
    fleeting: "📄",
    w: "🖼️",
  };
  return typeMap[type] || type;
}

module.exports = getTypeSymbol;
