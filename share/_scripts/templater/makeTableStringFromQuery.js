async function insertQuery(tp, data, headers) {
  let dv = tp.app.plugins.plugins.dataview.api;
  let tableString = dv.markdownTable(headers, data);
  return tableString;
}

module.exports = insertQuery;
