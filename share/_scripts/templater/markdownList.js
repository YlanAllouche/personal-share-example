async function markdownList(input) {
  let listString = input
    .map((row) => {
      let values = Object.values(row);
      return (
        `- ${values[0]}\n` +
        values
          .slice(1)
          .map((v) => `  - ${v}`)
          .join("\n")
      );
    })
    .join("\n");
  return listString;
}

module.exports = markdownList;
