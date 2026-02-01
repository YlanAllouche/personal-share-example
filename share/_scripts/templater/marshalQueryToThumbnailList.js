async function marshal(tp, name, data) {
  //  data = data.slice(0, 50); NOTE: sometimes necessary for debuggin queries that return thousands of entries

  const truncate = (text) =>
    text?.length > 50 ? text.substring(0, 70) + "..." : text;

  const createWikiLink = (file, summary) => {
    return `[[${file}|${truncate(summary)}]]`;
  };
  function formatDuration(seconds) {
    if (seconds < 60) {
      const result = seconds + "s";
      return result;
    } else {
      const hours = Math.floor(seconds / 3600);
      const minutes = Math.floor((seconds % 3600) / 60);
      // const remainingSeconds = seconds % 60;
      const result = `${hours}h ${minutes}m`;

      return result;
    }
  }

  function sortByDateDescending(arr) {
    return arr.sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  sortByDateDescending(data);

  const processedData = data.map((row) => {
    let listItems = [];

    // 1. Thumbnail (if exists)
    if (row.thumbnail) {
      listItems.push(`![](${row.thumbnail})`);
    }

    // 2. Wiki Link (file|summary)
    if (row.file && row.summary) {
      listItems.push(`\t- ${createWikiLink(row.file, row.summary)}`);
    }

    if (row.duration) {
      listItems.push(`\t- ${formatDuration(row.duration)}`);
    }

    if (row.id) {
      let URI_play =
        "obsidian://advanced-uri?vault=share&eval=app.plugins.plugins%5B%22templater-obsidian%22%5D.templater.current_functions_object.user.captureMdPlay%28%22" +
        row.locator +
        "%22%29%0A";
      const baseURI = "obsidian://advanced-uri";
      const encodedFunctionWatched = encodeURIComponent(
        `let tp = app.plugins.plugins["templater-obsidian"].templater.current_functions_object; tp.user.toggleInbox(tp, "${row.id}");tp.user.toggleWatched(tp,"${row.id}");`,
      );
      const URI_toggleWatched = `${baseURI}?vault=share&eval=${encodedFunctionWatched}`;
      const encodedFunctionInbox = encodeURIComponent(
        `let tp = app.plugins.plugins["templater-obsidian"].templater.current_functions_object; tp.user.toggleInbox(tp,"${row.id}");`,
      );
      const URI_toggleInbox = `${baseURI}?vault=share&eval=${encodedFunctionInbox}`;

      const watchedToggle = row.watched
        ? ` [Unwatch](${URI_toggleWatched})`
        : ` [ 👀 ](${URI_toggleWatched})`;

      const inboxToggle = row.watched
        ? ` [Not inboxed](${URI_toggleInbox})`
        : ` [ 📤 ](${URI_toggleInbox})`;

      listItems.push(`\t- [ 🎥 ](${URI_play})` + watchedToggle + inboxToggle);
    }

    if (row.tags) {
      function uriTagMaker(id, tag, tags) {
        const encodedFunctionWatched = encodeURIComponent(
          `let tp = app.plugins.plugins["templater-obsidian"].templater.current_functions_object; tp.user.toggleTag(tp,"${id}", "${tag}");`,
        );
        const baseURI = "obsidian://advanced-uri";
        const URI = `${baseURI}?vault=share&eval=${encodedFunctionWatched}`;
        const letter = tag.charAt(0);
        if (tags.includes(tag)) {
          const result = ` [${letter}✅](${URI})`;
          return result;
        } else {
          const result = ` [${letter}❌](${URI})`;
          return result;
        }
      }
      const focus = uriTagMaker(row.id, "focus", row.tags);
      const entertain = uriTagMaker(row.id, "entertain", row.tags);
      const tv = uriTagMaker(row.id, "tv", row.tags);
      const walk = uriTagMaker(row.id, "walk", row.tags);
      const bed = uriTagMaker(row.id, "bed", row.tags);
      const tech = uriTagMaker(row.id, "tech", row.tags);

      listItems.push(`\t- ${focus} ${entertain} ${tv} ${walk} ${bed} ${tech}`);
    }

    // other fields excluding
    for (const key in row) {
      if (
        key !== "type" &&
        key !== "status" &&
        key !== "line" &&
        key !== "file" &&
        key !== "duration" &&
        key !== "summary" &&
        key !== "locator" &&
        key !== "tags" &&
        key !== "id" &&
        key !== "watched" &&
        key !== "cache" &&
        key !== "thumbnail"
      ) {
        if (row[key]) {
          listItems.push(`\t- ${key}: ${row[key]}`);
        }
      }
    }

    return listItems.join("\n"); // Join the list items for each row
  });

  const listString = processedData.join("\n- "); // Join all row's list items with "- " for the list structure.  This is the main change from your original code.  We're building the markdown string directly.

  await tp.app.vault.adapter.write(
    "_tmp/" + name + ".md",
    `---
cssclasses: list-cards
---
- ` + listString, // Prepend with "- " for the first list item
  );
}

module.exports = marshal;
