async function createGeneric(tp) {
  let title = await tp.system.prompt("Enter title for new project:");
  const folders = app.vault
    .getAllLoadedFiles()
    .filter((i) => i.children)
    .map((folder) => folder.path);
  const folderChoicePath = await tp.system.suggester(folders, folders);
  const uuid = crypto.randomUUID();
  const newFilePath = `${folderChoicePath}/${uuid}.md`;
  let cFile = await app.vault.create(newFilePath, "");
  let today = moment().format("YYYY-MM-DD");
  await app.fileManager.processFrontMatter(cFile, (frontmatter) => {
    frontmatter.title = title;
    frontmatter.id = uuid;
    frontmatter.tags = "inbox";
    frontmatter.date = today;
  });
  tp.user.openNewTab(tp, cFile);
  return cFile;
}

module.exports = createGeneric;
