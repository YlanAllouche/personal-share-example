async function play(id) {
  const { exec } = require("child_process");
  exec("~/.local/bin/jelly_play_yt " + id);
  // exec("capturemd play " + id);
}

module.exports = play;
