async function queryStatusSlashPlus(tp) {
  let results = [];
  let headers = ["type", "status", "file", "summary", "line", "workspace"];
  let dv = tp.app.plugins.plugins.dataview.api;

  dv.pages()
    .where((p) => p.class?.includes("work"))
    .forEach((p) =>
      results.push([
        "work",
        p.focus ? "focus" : p.active ? "active" : p.date || "none",
        p.file.path,
        p.title || p.file.name,
        0,
        p.workspace_path ?? "",
      ]),
    );

  dv.pages()
    .where((p) => p.class?.includes("study"))
    .forEach((p) =>
      results.push([
        "study",
        p.focus ? "focus" : p.active ? "active" : p.date || "none",
        p.file.path,
        p.title || p.file.name,
        0,
        p.workspace_path ?? "",
      ]),
    );

  dv.pages()
    .file.tasks.where((t) => t.class?.includes("study"))
    .forEach((t) =>
      results.push([
        "study",
        t.focus ? "focus" : t.active ? "active" : t.date || "none",
        t.path,
        t.text,
        t.position.start.line,
        t.workspace_path ?? "",
      ]),
    );

  dv.pages()
    .file.tasks.where((t) => t.class?.includes("work"))
    .forEach((t) =>
      results.push([
        "work",
        t.focus ? "focus" : t.active ? "active" : t.date || "none",
        t.path,
        t.text,
        t.position.start.line,
        t.workspace_path ?? "",
      ]),
    );

  // Define status priority
  const statusPriority = {
    focus: 1,
    active: 2,
    none: 4,
  };

  // Date statuses get priority 3 (between active and none)
  const getStatusPriority = (status) => {
    return statusPriority[status] || 3; // dates get 3
  };

  // Define type priority
  const typePriority = {
    work: 1,
    study: 2,
  };

  results.sort((a, b) => {
    // First sort by status priority
    const statusCompare = getStatusPriority(a[1]) - getStatusPriority(b[1]);
    if (statusCompare !== 0) return statusCompare;

    // If status is the same, sort by type
    return typePriority[a[0]] - typePriority[b[0]];
  });

  let data = tp.user.headersAdder(results, headers);
  return data;
}

module.exports = queryStatusSlashPlus;
