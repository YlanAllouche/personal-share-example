async function createFile(tp, title) {
  const uuid = crypto.randomUUID();
  const newFilePath = `${uuid}.md`;
  let cFile = await app.vault.create(newFilePath, "");
  let today = moment().format("YYYY-MM-DD");
  await app.fileManager.processFrontMatter(cFile, (frontmatter) => {
    frontmatter.title = title;
    frontmatter.id = uuid;
    frontmatter.tags = "inbox";
    frontmatter.date = today;
  });
  let file = app.vault.getAbstractFileByPath(uuid + ".md");
  return file;
}

module.exports = createFile;
