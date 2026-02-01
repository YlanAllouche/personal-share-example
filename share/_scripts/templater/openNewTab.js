async function openNewTab(tp, file) {
  const newLeaf = app.workspace.getLeaf("tab");
  await newLeaf.openFile(file);
  return uuid;
}

module.exports = openNewTab;
