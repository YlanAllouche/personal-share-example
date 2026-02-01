async function toggle(tp, id) {
  let dv = tp.app.plugins.plugins["dataview"].api;
  let doc = dv.page(id);
  let path = doc.file.path;
  let file = app.vault.getAbstractFileByPath(path);
  let tags = doc.tags;

  if (tags.includes("inbox")) {
    let index = tags.indexOf("inbox");
    if (index > -1) {
      tags.splice(index, 1);
    }
    await app.fileManager.processFrontMatter(file, (frontmatter) => {
      frontmatter.tags = tags;
    });
  } else {
    let newTags = tags.concat("inbox");
    await app.fileManager.processFrontMatter(file, (frontmatter) => {
      frontmatter.tags = newTags;
    });
  }
}

module.exports = toggle;
