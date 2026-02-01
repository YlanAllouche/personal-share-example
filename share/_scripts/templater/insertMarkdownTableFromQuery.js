async function insertQuery(tp, file, tableString) {
  tp.app.vault.append(file, "\n" + tableString);
}

module.exports = insertQuery;
