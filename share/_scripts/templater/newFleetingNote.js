async function newFleetingNote(tp) {
  let title = await tp.system.prompt("Enter title for new fleeting note:");
  let file = await tp.user.createFile(tp, title);

  await app.fileManager.processFrontMatter(file, (frontmatter) => {
    frontmatter.type = "fleeting";
    frontmatter.class = "fleeting";
    frontmatter.area = [];
    frontmatter.topic = [];
  });

  await app.fileManager.renameFile(
    file,
    "notes/record/reference/fleeting/" + file.path,
  );

  tp.user.openNewTab(tp, file);
}

module.exports = newFleetingNote;
