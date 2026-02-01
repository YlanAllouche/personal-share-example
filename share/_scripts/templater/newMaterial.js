async function newMaterial(tp) {
  let title = await tp.system.prompt("Enter title for new Material Note:");
  let file = await tp.user.createFile(tp, title);

  await app.fileManager.processFrontMatter(file, (frontmatter) => {
    frontmatter.type = "material";
    frontmatter.class = ["material"];
    frontmatter.project = [];
    frontmatter.area = [];
    frontmatter.topic = [];
    frontmatter.children = [];
  });
  let currentContent = await app.vault.read(file);
  await app.fileManager.renameFile(
    file,
    "notes/record/reference/material/" + file.path,
  );

  tp.user.openNewTab(tp, file);
}

module.exports = newMaterial;
