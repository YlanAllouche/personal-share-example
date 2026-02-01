async function marshalAll(tp) {
  const { exec } = require("child_process");
  const fs = require("fs").promises;
  const path = require("path");

  // NOTE: list as many of your queries here
  let queries = [
    ["querie-future-file-name", tp.user.querryFunction, 1],
    ["personal-calendar", tp.user.personalCalendarQuery, 1],
  ];

  const mergeGroups = [
    {
      name: "\-main",
      sources: [],
    },
  ];

  const processQuery = async (query) => {
    const startTime = Date.now();
    const [name, func, mode] = query;

    try {
      const data = await func(tp);
      const tasks = [];

      if (mode === 1) {
        tasks.push(tp.user.marshalQueryToMarkdown(tp, name, data));
      }
      if (mode === 2) {
        tasks.push(tp.user.marshalQueryToMarkdownList(tp, name, data));
      }
      if (mode === 3) {
        tasks.push(tp.user.marshalQueryToThumbnailList(tp, name, data));
      }

      tasks.push(tp.user.marshalQueryIntoJson(tp, name, data));

      await Promise.all(tasks);

      const endTime = Date.now();
      const duration = endTime - startTime;
      console.log(name, ": ", duration);
      return { name, success: true };
    } catch (error) {
      console.error(`Error processing ${name}:`, error);
      return { name, success: false, error };
    }
  };

  const mergeJsonFiles = async (mergeGroup) => {
    try {
      const vaultPath = tp.app.vault.adapter.basePath;
      const tmpDir = path.join(vaultPath, "_tmp");
      let merged = [];

      for (const sourceName of mergeGroup.sources) {
        const filePath = path.join(tmpDir, `${sourceName}.json`);
        try {
          const content = await fs.readFile(filePath, "utf-8");
          const data = JSON.parse(content);

          if (Array.isArray(data)) {
            merged = merged.concat(data);
          } else if (typeof data === "object" && data !== null) {
            merged.push(data);
          }
        } catch (error) {
          console.warn(`Could not read ${filePath}:`, error.message);
        }
      }

      const mergedPath = path.join(tmpDir, `${mergeGroup.name}.json`);
      await fs.writeFile(mergedPath, JSON.stringify(merged, null, 2));
      console.log(
        `Merged ${mergeGroup.sources.length} files into ${mergeGroup.name}.json`,
      );

      return { name: mergeGroup.name, success: true };
    } catch (error) {
      console.error(`Error merging ${mergeGroup.name}:`, error);
      return { name: mergeGroup.name, success: false, error };
    }
  };

  const results = await Promise.all(queries.map(processQuery));

  await Promise.all(mergeGroups.map(mergeJsonFiles));

  const successful = results.filter((r) => r.success).length;
  const failed = results.filter((r) => !r.success).length;

  exec(
    `notify-send "Obsidian queries" "Done running. ${successful} queries processed successfully${failed > 0 ? ", " + failed + " failed" : ""}."`,
  );
  exec("/home/ylan/.local/bin/obsi-dash"); // NOTE: runs the dashboard so the html is up to date
}

module.exports = marshalAll;
