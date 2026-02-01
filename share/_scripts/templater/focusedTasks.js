async function queryStatusSlashPlus(tp) {
  let headers = ["type", "status", "file", "summary", "line"];
  let dv = tp.app.plugins.plugins.dataview.api;
  let results = [];

  dv.pages('!"_scripts"')
    .file.tasks.where((t) => t.focus === true && t.status !== "*")
    .forEach((t) => {
      results.push(["task", t.status, t.path, t.text, t.position.start.line]);
    });

  let data = await tp.user.headersAdder(results, headers);
  return data;
}

module.exports = queryStatusSlashPlus;
