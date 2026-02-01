async function newProjectNote(tp) {
  let title = await tp.system.prompt("Enter title for new project:");
  let file = await tp.user.createFile(tp, title);

  await app.fileManager.processFrontMatter(file, (frontmatter) => {
    frontmatter.type = "project";
    frontmatter.class = ["project"];
    frontmatter.status = "pending";
    frontmatter.material = [];
    frontmatter.area = [];
    frontmatter.active = false;
    frontmatter.topic = [];
    frontmatter.children = [];
  });
  let currentContent = await app.vault.read(file);
  await app.vault.modify(
    file,
    currentContent +
      `# Steps 


# Conclusion

`,
  );

  await app.fileManager.renameFile(file, "notes/action/projects/" + file.path);

  tp.user.openNewTab(tp, file);
}

module.exports = newProjectNote;
