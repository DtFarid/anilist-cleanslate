<div align="center">

# AniList CleanSlate

**A fresh start for your anime list.**

A lightweight Tampermonkey userscript to scan and bulk-delete anime entries from an AniList collection.

[![Install CleanSlate](https://img.shields.io/badge/Install-CleanSlate-5865F2?style=for-the-badge&logo=tampermonkey&logoColor=white)](https://raw.githubusercontent.com/DtFarid/anilist-cleanslate/main/anilist-cleanslate.user.js)
[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](https://github.com/DtFarid/anilist-cleanslate/releases/tag/v1.0.0)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

</div>

---

## Overview

AniList CleanSlate adds a small control panel to your AniList anime-list page. It scans the anime collection, displays the number of entries found, and lets you start a confirmed bulk-deletion process.

It is intended for users who want to clear their anime list before importing or rebuilding a collection from another tracking service.

## Features

- **Scan before deleting** — retrieve the anime entries and show the total found.
- **Explicit confirmation** — deletion starts only after you type `DELETE`.
- **Progress feedback** — shows successful and failed deletion counts while processing.
- **Server-response reporting** — counts an entry as successful only when AniList responds with `deleted: true`.
- **Anime-only scope** — requests the AniList `ANIME` collection; manga entries are not targeted.
- **No extra account setup** — works in your existing signed-in AniList browser session.

## Installation

1. Install [Tampermonkey](https://www.tampermonkey.net/) in your browser.
2. Click the **Install CleanSlate** button at the top of this page.
3. Tampermonkey will open the userscript installation page. Review the script and select **Install**.
4. Open your AniList anime list while signed in. The CleanSlate panel will appear on the page.

If the install button opens the source as plain text instead, make sure the Tampermonkey extension is enabled and allow it to handle userscript installation links.

## Usage

1. **Export a backup** of your AniList collection before making changes.
2. Open your AniList anime-list page.
3. Select **Scan Anime List**.
4. Check the number of entries found.
5. Select **Delete All Anime** only if the count and account are correct.
6. Type `DELETE` in the confirmation prompt.
7. Wait for the process to finish and review the successful and failed counts.
8. Reload AniList and scan again to verify the result.

## Important safety notes

- Deleting list entries is a destructive action and may not be reversible. Keep an export backup first.
- Confirm that you are signed into the correct AniList account before using the delete function.
- CleanSlate targets anime list entries only; it does not target manga entries.
- The script uses your existing AniList browser session. Never share your password, cookies, session data, or CSRF token.
- Review the source code before installing any userscript.
- AniList may change its website or API behavior. If an operation fails, stop and review the error rather than repeatedly retrying.

## Compatibility

The userscript matches AniList anime-list pages with this URL pattern:

`https://anilist.co/user/<username>/animelist`

It relies on AniList's current web session and GraphQL interface. Changes to AniList may affect compatibility.

## Contributing

Bug reports and feature suggestions are welcome. Please use the issue templates and include your browser, Tampermonkey version, reproduction steps, and sanitized error messages.

Do not include passwords, cookies, session data, CSRF tokens, or private list exports in issues.

## Disclaimer

AniList CleanSlate is an independent community project. It is not affiliated with, endorsed by, or officially connected to AniList.

Use at your own risk. Always keep a backup of your collection.

## License

Released under the [MIT License](LICENSE).
