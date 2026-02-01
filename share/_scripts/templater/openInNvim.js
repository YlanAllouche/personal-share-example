function openInNvim() {
  const path = app.workspace.getActiveFile().path;
  const vault = app.vault.adapter.basePath;

  const command = `kitty --class nvim-obsidian nvim --cmd "cd ${vault}" "${vault}/${path}"`;
  console.log(command);
  require("child_process").exec(command, (error, stdout, stderr) => {
    if (error) {
      console.error(`Error: ${error.message}`);
      return;
    }
    if (stderr) {
      console.error(`stderr: ${stderr}`);
      return;
    }
    console.log(`File opened in Neovim: ${path}`);
  });
}

module.exports = openInNvim;
