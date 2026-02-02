# Personal Share Example

This repository serves as test data and a working example for tools that integrate with Obsidian/Dataview/Markdown based personal knowledge management systems.  
It demonstrates the practical structure for organizing notes that I often cannot show in the context of a narrower script/tool.  

Keep in mind this is very emacs/orgmode inspired and is part of an effort to find the same features without relying on a single implementation/runtime.  

The example data (the markdown/jsons) is all LLM-generated, so focus on the structure and scripts rather than the content details.

## Related Tools


- **[capturemd](https://github.com/YlanAllouche/capturemd)** — A markdown-first web content capture tool that downloads videos via yt-dlp and syncs content from mobile (Wallabag) and RSS feeds (FreshRSS) into structured markdown notes with metadata.

- **[dv-tui](https://github.com/YlanAllouche/dv-tui)** — A TUI tool for displaying Obsidian Dataview data.

- **[dashboard-md](https://github.com/YlanAllouche/dashboard-md)** — Generates interactive HTML dashboards from Obsidian Dataview query outputs, rendering videos, tasks, and notes with deep linking for browser → Obsidian → Neovim communication.

- **[jelly_play](https://github.com/YlanAllouche/jelly_play_scripts)** — Play capturemd-cached youtube videos from your Jellyfin server in jellyfin-mpv-shim without having to access the tUI

## How It Works

The scripts in this repository leverage Obsidian's Templater plugin to run custom ES modules that access the Obsidian API, enabling a code-as-configuration approach to:

- Query markdown files using Dataview-style patterns
- Generate dynamic content (tables, lists, JSON exports)
- Create new notes with templates
- Integrate with external tools and workflows

## Quick Start

### Prerequisites

- Obsidian (https://obsidian.md)
- Templater plugin (https://github.com/SilentVoid13/Templater)
- Dataview plugin (https://github.com/blacksmithgu/obsidian-dataview) 


### Setup

1. Clone or copy the scripts into your Obsidian vault, 
2. Place `.js` files in your Templater scripts directory (configured in Templater settings I use `./_scripts/templater`)
4. Adjust file paths and queries in scripts to match your vault structure

## Scripts and Utilities by Category

### Query Runner and Renderer
- marshalQueryToThumbnailList.js
- marshalAllQueries.js
- marshalQueryToMarkdownList.js
- marshalQueryToMarkdown.js
- marshalQueryIntoJson.js
- markdownList.js
- makeTableStringFromQuery.js
- insertMarkdownTableFromQuery.js

### File Creation
- createGeneric.js
- createFile.js
- newProject.js
- newMaterial.js
- newFleetingNote.js

### Queries
- tvVideos.js
- techVideos.js
- tasks.js
- entertainVideos.js
- initiatives.js
- focusedTasks.js
- focusNotes.js
- newsVideos.js

### Utilities and Helpers

Repetitive actions and deeplink-friendly utilities:

- toggleWatched.js
- openLineInNvim.js
- truncate.js
- toggleTag.js
- toggleInbox.js
- openNewTab.js
- openInNvim.js
- nvimLinkMaker.js
- headersAdder.js
- getTypeSymbol.js
- captureMdPlay.js

### Menu and Integration Examples

Examples using the HydraShard pattern for dynamic menus:

- menuFile.js
- menuEditor.js
- hydra.js
- fileMenu.md
- editorMenu.md

