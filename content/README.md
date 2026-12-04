# Editing the website content

Every word, picture and link on the website lives in this folder, one JSON file per section.
You never need to open the code to change text or photos.

## Which file do I edit?

| What you want to change | File |
|---|---|
| Phone, email, address, RC number, TIN, company profile PDF, copyright year, Google description | `company.json` |
| Top menu links and the menu buttons | `navigation.json` |
| Home page: big top section, its photo, the spinning circle, the scrolling strip | `hero.json` |
| "Who we are", the About page, the registration section | `about.json` |
| The six services: cards, Services page, each service's own page | `services.json` |
| Home page "Major service" section (petroleum and trucking) | `petroleum-spotlight.json` |
| "Why M.B.A Concept" section | `why-mba.json` |
| HSE & Quality section and page | `hse-quality.json` |
| "Who we support" industries | `sectors.json` |
| Portfolio cards and page | `portfolio.json` |
| Partners section and page | `partners.json` |
| Contact page, contact panel and the enquiry form | `contact.json` |
| The red "Let's talk" box near the bottom of pages | `call-to-action.json` |
| Footer | `footer.json` |
| The "page not found" page | `not-found.json` |
| "How we work" (hidden for now) | `how-we-work.json` |

## The `_comment` lines

JSON files cannot contain normal comments, so explanations are written as `"_comment": "..."`.
The website ignores anything whose name starts with `_comment`. Read them, but you don't need to change them.

## JSON rules (most mistakes come from these)

1. Text always goes inside **double quotes**: `"title": "Our Services"`.
2. Put a **comma** between items, but **not after the last one** in a list or block.
   ```json
   "points": [
     "First point",
     "Second point",
     "Last point"
   ]
   ```
3. To use a double quote inside text, write it as `\"`. Curly quotes (“ ” ’) are fine as they are.
4. Only change the part **after** the colon. The name before it (`"title"`) must stay exactly as it is.
5. `true` and `false` have no quotes: `"showOnHomePage": true`.

If the site shows an error after an edit, the message usually names the file and line. Check that line for a missing or extra comma or quote.
Your code editor (e.g. VS Code) also underlines JSON mistakes in red.

## Changing a picture

1. Put your new photo in `public/images/` (for example `public/images/our-truck.jpg`).
   Use JPG, keep it under about 500 KB, and use a landscape photo for wide sections.
2. In the JSON file, change the path to `"/images/our-truck.jpg"`.
   The path starts with `/images/...` and **does not** include the word `public`.
3. If there is a matching `imageAlt`, describe the new photo in a few words (this helps blind visitors and Google).

## Icons

Some items have an `"icon"`. Use one of these names exactly:

`flame`, `bolt`, `anchor`, `factory`, `crane`, `building`, `hanger`, `briefcase`, `truck`,
`shield`, `badge`, `layers`, `target`, `users`, `box`, `check`, `chat`, `phone`, `mail`, `mapPin`

A misspelt name won't break the page; the icon just won't show.

## Adding a service, portfolio card, partner type...

Copy a whole `{ ... }` block in the list, paste it after the last block, put a comma between the two blocks, then change the text.
For a new service, give it a new, unique `slug` (lowercase-words-with-dashes). The new service gets its own page automatically.
