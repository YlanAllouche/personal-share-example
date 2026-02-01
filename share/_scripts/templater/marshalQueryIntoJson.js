async function marshall(tp, name, data) {
  let json = JSON.stringify(data);
  await tp.app.vault.adapter.write("_tmp/" + name + ".json", json);
}

module.exports = marshall;
