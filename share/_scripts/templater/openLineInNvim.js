function openInNvim(path, line) {
  let nvimLine = line + 1;
  const command = `nvim --server ~/.cache/nvim/share.pipe --remote-expr "execute('edit +${nvimLine} ${path}')"`;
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
