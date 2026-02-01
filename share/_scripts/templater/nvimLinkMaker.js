async function generateLinksFromJson(tp, jsonPath) {
  try {
    // Read and parse the JSON file
    const fullPath = `/home/ylan/share/_tmp/${jsonPath}`;
    const jsonContent = JSON.parse(
      tp.app.vault.adapter.fs.readFileSync(fullPath, "utf8"),
    );
    if (!Array.isArray(jsonContent)) {
      throw new Error("JSON content is not an array");
    }
    // Process each item in the array
    const links = jsonContent.map((item) => {
      // Extract needed fields
      const { file, summary, line = 0 } = item;

      // Extract just the filename without extension
      const filename = file.split("/").pop().split(".")[0];

      // Determine if we need to include the line number
      let linkPath = filename;
      if (line !== 0) {
        // Add 1 to the line number as required
        linkPath += `:${line + 1}`;
      }

      // Replace all square brackets with spaces in the summary
      const cleanSummary = summary.replace(/[\[\]]/g, " ");

      // Create the formatted link
      return `- [[${linkPath}|${cleanSummary}]]`;
    });

    // Join all links with newlines
    return links.join("\n");
  } catch (error) {
    console.error(`Error processing JSON file ${jsonPath}:`, error);
    return `Error: ${error.message}`;
  }
}

module.exports = generateLinksFromJson;
