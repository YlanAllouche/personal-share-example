async function toggle(tp, id, tag) {
  let dv = tp.app.plugins.plugins["dataview"].api;
  let doc = dv.page(id);
  let path = doc.file.path;
  let file = app.vault.getAbstractFileByPath(path);
  let tags = doc.tags;

  if (tags.includes(tag)) {
    let index = tags.indexOf(tag);
    if (index > -1) {
      tags.splice(index, 1);
    }
    await app.fileManager.processFrontMatter(file, (frontmatter) => {
      frontmatter.tags = tags;
    });
  } else {
    let newTags = tags.concat(tag);
    await app.fileManager.processFrontMatter(file, (frontmatter) => {
      frontmatter.tags = newTags;
    });
  }
}

module.exports = toggle;
