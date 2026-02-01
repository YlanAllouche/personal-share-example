async function query(tp) {
  let results = [];
  let headers = [
    "type",
    "status",
    "file",
    "summary",
    "line",
    "date",
    "channel",
    "duration",
    "thumbnail",
    "id",
    "watched",
    "tags",
    "locator",
  ];
  let dv = tp.app.plugins.plugins.dataview.api;

  dv.pages("")
    .where(
      (p) =>
        p.tags?.includes("inbox") &&
        p.tags?.includes("entertain") &&
        p.scope === "youtube" &&
        // p.cache === true &&
        p.watched === false,
    )
    .forEach((p) =>
      results.push([
        "Note",
        p.scope,
        p.file.path,
        p.title,
        0,
        p.date.toISODate(),
        p.channel,
        p.duration,
        p.thumbnail,
        p.id,
        p.watched,
        p.tags,
        p.locator,
      ]),
    );

  let data = await tp.user.headersAdder(results, headers);

  return data;
}
module.exports = query;
