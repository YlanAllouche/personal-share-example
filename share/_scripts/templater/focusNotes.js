async function queryStatusSlashPlus(tp) {
  let headers = ["type", "status", "file", "summary", "line"];
  let dv = tp.app.plugins.plugins.dataview.api;
  let results = [];

  dv.pages('!"_scripts"')
    .where((p) => p.focus === true && p.type == "fleeting")
    .forEach((p) => {
      results.push(["file", p.type, p.file.path, p.title, 0]);
    });

  dv.pages('!"_scripts"')
    .file.tasks.where(
      (t) => t.focus === true && (t.status === "*" || t.status === "w"),
    )
    .forEach((t) => {
      results.push(["task", t.status, t.path, t.text, t.position.start.line]);
    });

  let data = await tp.user.headersAdder(results, headers);
  console.log(data);
  return data;
}

module.exports = queryStatusSlashPlus;
