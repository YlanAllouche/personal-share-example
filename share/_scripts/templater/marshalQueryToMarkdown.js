async function marshall(tp, name, data) {
  let dv = tp.app.plugins.plugins.dataview.api;

  const createAdvancedLink = (filePath, displayText, options = {}) => {
    const encodedPath = encodeURIComponent(filePath);
    let uri = `obsidian://advanced-uri?filepath=${encodedPath}`;

    if (options.line) {
      uri += `&line=${options.line}`;
    }
    if (options.openmode) {
      uri += `&openmode=${options.openmode}`;
    }

    return `[${tp.user.truncate(displayText)}](${uri})`;
  };

  const processedData = data.map((row) => {
    let newRow = { ...row }; // Use object spread instead of array spread

    if (newRow.summary) {
      const linkOptions = {
        openmode: "popover",
      };
      // Add line number if it's a task
      if (row.type === "task") {
        linkOptions.line = row.line + 1;
      }
      // Apply getTypeSymbol to the display text (second field)
      const symbolText = tp.user.getTypeSymbol(newRow.status);
      newRow.status = createAdvancedLink(newRow.file, symbolText, linkOptions);
    }

    // If we have target (3rd element) and display text (4th element)
    if (newRow.file && newRow.summary) {
      const truncatedText = tp.user.truncate(newRow.summary);
      if (row.type === "task") {
        newRow.summary = createAdvancedLink(newRow.file, truncatedText, {
          line: row.line + 1,
          openmode: "tab",
        });
      } else if (row.type === "file") {
        newRow.summary = createAdvancedLink(newRow.file, truncatedText, {
          openmode: "tab",
        });
      } else {
        // Default to file link if type is neither task nor file
        newRow.summary = createAdvancedLink(newRow.file, truncatedText, {
          openmode: "tab",
        });
      }
    }
    delete newRow.type;
    delete newRow.file;
    delete newRow.line;
    return newRow;
  });

  let headers = [...new Set(processedData.flatMap((obj) => Object.keys(obj)))];
  let capHeaders = headers.map(
    (word) => word.charAt(0).toUpperCase() + word.slice(1),
  );
  let tableString = dv.markdownTable(
    capHeaders,
    processedData.map((row) => headers.map((header) => row[header] || "")),
  );

  await app.vault.adapter.write("_tmp/" + name + ".md", tableString);
}
module.exports = marshall;
