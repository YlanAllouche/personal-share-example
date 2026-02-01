async function toggle(tp, id) {
  let dv = tp.app.plugins.plugins["dataview"].api;
  let doc = dv.page(id);
  let path = doc.file.path;
  let file = app.vault.getAbstractFileByPath(path);

  if (doc.watched === false) {
    await app.fileManager.processFrontMatter(file, (frontmatter) => {
      frontmatter.watched = true;
      frontmatter.watched_on_date = moment().format("YYYY-MM-DD");
    });
  }

  if (doc.watched === true) {
    await app.fileManager.processFrontMatter(file, (frontmatter) => {
      frontmatter.watched = false;
    });
  }
}

module.exports = toggle;
