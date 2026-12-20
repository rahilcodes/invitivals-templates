# Invitivals Templates

Reusable master digital invitation templates for **Invitivals** (`https://invitivals.com/`), structured for fast team collaboration and **Claude** editing.

## Included Templates
| Folder | Description | Status |
| :--- | :--- | :--- |
| `templates/25th-anniversary-01/` | **Moonlit Platinum (v5)** — 25th Silver Jubilee invitation with carved marble arch, unrolling royal scroll, scratch foil, symmetric double-gatefold event folios, RSVP ticket, wishes ribbon, side-lane petals, 3-piece butterflies & local Web Audio foley | Ready |

*(More master templates will be pushed here as they are completed.)*

## Local Preview
Requires Node.js (zero npm install needed):

```powershell
# Windows PowerShell
$env:DEFAULT_TEMPLATE="25th-anniversary-01"; node serve.mjs
```

```bash
# macOS / Linux
DEFAULT_TEMPLATE=25th-anniversary-01 node serve.mjs
```

Open `http://127.0.0.1:4173/`.

## Editing With Claude
- **Claude Code / AI Agent:** Clone this repo and open it directly — Claude automatically reads [`CLAUDE.md`](./CLAUDE.md) for customization rules, exact hardcoded lines, and v5 design guardrails.
- **Claude.ai Projects:** Connect this GitHub repo inside your Project (**Add content → GitHub**) and include `CLAUDE.md` + the template folder you are customizing. Click **Sync** after new templates are pushed.

## Team Workflow
- Keep `main` strictly for clean master templates.
- Create a branch per client (e.g. `git checkout -b client/meera-vikram-25th`) or copy a template folder into your separate client repo before customizing.
- Never commit client secrets (`*.secret.php`, `admin/`), `.zip` backups, or large screenshot archives (`research/`). See `.gitignore`.

## Key Docs
- [`CLAUDE.md`](./CLAUDE.md) — Instructions & customization checklist for Claude
- [`AUDIT.md`](./AUDIT.md) — Invitivals studio template system & design-family audit
- [`templates/25th-anniversary-01/CUSTOMIZATION-GUIDE.md`](./templates/25th-anniversary-01/CUSTOMIZATION-GUIDE.md) — Client setup guide
- [`templates/25th-anniversary-01/QA-REPORT.md`](./templates/25th-anniversary-01/QA-REPORT.md) — Verified desktop/tablet/mobile QA log
- [`templates/25th-anniversary-01/assets/ASSET-SOURCES.md`](./templates/25th-anniversary-01/assets/ASSET-SOURCES.md) — Asset provenance & licenses
