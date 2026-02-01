function getMenuItems(tp) {
  let menuitems = [
    {
      key: "o",
      name: "open in Nvim",
      action: async () => {
        await tp.user.openInNvim();
        return;
      },
    },
    {
      key: "d",
      name: "Draw on it",
      action: async () => {
        let command = "obsidian-excalidraw-plugin:convert-to-excalidraw";
        app.commands.executeCommandById(command);
        return;
      },
    },
    {
      key: "y",
      name: "Toggle between markdown and drawing",
      action: async () => {
        let command = "obsidian-excalidraw-plugin:toggle-excalidraw-view";
        app.commands.executeCommandById(command);
        return;
      },
    },
    {
      key: "r",
      name: "Run all queries",
      action: async () => {
        tp.user.marshallAllQueries(tp);
        return;
      },
    },
    {
      key: "a",
      name: "Cycle between task and list",
      action: async () => {
        let command = "editor:cycle-list-checklist";
        app.commands.executeCommandById(command);
        return;
      },
    },
    {
      key: "w",
      name: "Toggle task done",
      action: async () => {
        let command = "obsidian-tasks-plugin:toggle-done";
        app.commands.executeCommandById(command);
        return;
      },
    },
    {
      key: "s",
      name: "Edit task",
      action: async () => {
        let command = "obsidian-tasks-plugin:edit-task";
        app.commands.executeCommandById(command);
        return;
      },
    },
    {
      key: "t",
      name: "Add tag to task",
      action: async () => {
        // Helper function to add dataview field
        const addTagProperty = (line, tag) => {
          return `${line.trim()} [tag:: ${tag}]`;
        };

        // Get current line and cursor information
        const editor = app.workspace.activeLeaf.view.editor;
        const cursor = editor.getCursor("from");
        const currentLine = editor.getLine(cursor.line);

        // Get input using Templater's prompt
        const input = await tp.system.prompt("Enter text for tag", "");

        // Only proceed if input isn't empty
        if (input) {
          editor.setLine(cursor.line, addTagProperty(currentLine, input));
        }
      },
    },
    {
      key: "e",
      name: "Change status of task",
      action: async () => {
        const updateCheckbox = (line, newState) => {
          return line.replace(
            /^(\s*)(-|\*|(\d\.))?(\s+\[.\])?\s*/,
            (match, indent, listMarker, numberDot) => {
              const marker = numberDot || listMarker || "-";
              return `${indent}${marker} [${newState}] `;
            },
          );
        };

        // Get current line and cursor information
        const editor = app.workspace.activeLeaf.view.editor;
        const cursor = editor.getCursor("from");
        const currentLine = editor.getLine(cursor.line);

        // Get input using Templater's prompt
        const key = await tp.system.prompt(
          "Press a key for the checkbox state",
          "",
        );

        // Ignore empty input (when cancelled)
        if (key && key.length === 1) {
          editor.setLine(cursor.line, updateCheckbox(currentLine, key));
        }

        return;
      },
    },
    {
      key: "l",
      name: "Switch Darl/Light Themes",
      action: async () => {
        let command = "theme:switch";
        app.commands.executeCommandById(command);
        return;
      },
    },
    {
      key: "n",
      name: "Change completion to now",
      action: async () => {
        const addCompletionDate = (line) => {
          const today = tp.date.now("YYYY-MM-DD");
          return `${line.trim()} [completion:: ${today}]`;
        };

        // Get current line and cursor information
        const editor = app.workspace.activeLeaf.view.editor;
        const cursor = editor.getCursor("from");
        const currentLine = editor.getLine(cursor.line);

        editor.setLine(cursor.line, addCompletionDate(currentLine));
        return;
      },
    },
  ];
  let result = tp.user.hydra(menuitems);
  return result;
}

// app:toggle-left-sidebar
// app:toggle-right-sidebar
module.exports = getMenuItems;
