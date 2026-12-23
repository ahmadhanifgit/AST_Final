# Playwright MCP Setup

MCP means **Model Context Protocol**. It is a standard way for an AI assistant to use outside tools.
The Playwright MCP server gives the AI a real browser to control.

Official page: https://github.com/microsoft/playwright-mcp

## Editor used

Claude Code (inside the Claude desktop app). It supports MCP servers and the official Playwright agents.

## Installation steps

1. Install Node.js 20 or newer. This project uses Node.js 26.
2. Open the project folder `D:\Downloads\AhmadHanifASTFinal`.
3. Create the agents and their MCP server:

   ```powershell
   npx.cmd playwright init-agents --loop=claude --project=chromium
   ```

4. Add the `playwright` server to `.mcp.json` (shown below).
5. Open the project in Claude Code and allow both servers when it asks.

The standard command for the server is `npx @playwright/mcp@latest`.

## Actual configuration (`.mcp.json`)

```json
{
  "mcpServers": {
    "playwright-test": {
      "command": "cmd",
      "args": ["/c", "npx", "playwright", "run-test-mcp-server"]
    },
    "playwright": {
      "command": "cmd",
      "args": ["/c", "npx", "-y", "@playwright/mcp@latest", "--isolated", "--headless",
               "--viewport-size", "1280x720", "--output-dir", "evidence/ai/mcp"]
    }
  }
}
```

| Server | Used by | Tools found |
| --- | --- | --- |
| `playwright` | The MCP demonstration in this document | 25 |
| `playwright-test` | Planner, Generator and Healer agents | 92 |

- `cmd /c` is needed to start `npx` on Windows.
- `--isolated` starts with an empty browser, so no cookies or logins are saved.
- `--headless` hides the browser window. Remove it to watch the browser.
- There was no older `.mcp.json` in this project, so nothing was overwritten.

## Main MCP tools

| Tool | What it does |
| --- | --- |
| `browser_navigate` | Opens a page |
| `browser_snapshot` | Lists the elements of the page as text |
| `browser_find` | Searches for text in the page |
| `browser_type` | Types into a box |
| `browser_click` | Clicks an element |
| `browser_wait_for` | Waits for text |
| `browser_take_screenshot` | Saves a picture |
| `browser_close` | Closes the browser |

## Demonstration (run on 2026-12-23)

| Step | MCP tool | Real result | Evidence in `evidence/ai/mcp/` |
| --- | --- | --- | --- |
| Open the homepage | `browser_navigate` | Title "Automation Exercise" | `01-homepage.png` |
| Inspect the homepage | `browser_snapshot`, `browser_find` | Products, Cart and Login links found | `01-homepage-snapshot.md` |
| Open products | `browser_navigate` | Title "Automation Exercise - All Products" | `02-products-snapshot.md` |
| Search "Blue Top" | `browser_type`, `browser_click` | One product found, Rs. 500 | `03-search-result.png` |
| View details | `browser_navigate`, `browser_snapshot` | Blue Top, In Stock, brand Polo | `04-product-details.png` |
| Add to cart | `browser_click`, `browser_wait_for` | "Your product has been added to cart." | `mcp-session-log.md` |
| Check the cart | `browser_snapshot` | Blue Top, Rs. 500, quantity 1 | `05-cart.png` |

`mcp-session-log.md` contains all 22 real tool calls with their time, input and result.
The `page-*.yml` and `console-*.log` files were saved automatically by the server.

## Example

The AI sends this tool call:

```json
{ "element": "Search Product box", "target": "#search_product", "text": "Blue Top" }
```

The server runs this Playwright code and sends the result back:

```js
await page.locator('#search_product').fill('Blue Top');
```

## Limitations

- The website dropped the first two connections (`ERR_QUIC_PROTOCOL_ERROR` and `ERR_CONNECTION_RESET`). The page loaded after a retry. Both errors are in the log.
- MCP does not create a test report. It is for exploring, not for repeated testing.
- `@latest` can change over time. The version used here called itself 1.67.0-alpha-2026-12-17.
