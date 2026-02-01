async function marshall(tp, name, data) {
  const truncate = (text) =>
    text?.length > 50 ? text.substring(0, 70) + "..." : text;

  const createAdvancedLink = (filePath, displayText, options = {}) => {
    const encodedPath = encodeURIComponent(filePath);
    let uri = `obsidian://advanced-uri?filepath=${encodedPath}`;

    if (options.line) {
      uri += `&line=${options.line}`;
    }
    if (options.openmode) {
      uri += `&openmode=${options.openmode}`;
    }

    return `[${truncate(displayText)}](${uri})`;
  };

  const processedData = data.map((row) => {
    // Instead of spreading row, just create a new object
    let newRow = { ...row }; // Use object spread instead of array spread

    // Create popover link in second field with type symbol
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
      const truncatedText = truncate(newRow.summary);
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

  let listString = await tp.user.markdownList(processedData);
  await tp.app.vault.adapter.write(
    "_tmp/" + name + ".md",
    `---
cssclasses: list-cards
---

` + listString,
  );
}

module.exports = marshall;
