# random-password-generate — Random Password Generator

A small practice project: a random password generator that runs in the browser, built with plain HTML, CSS and JavaScript. Clicking "Generate" fills the read-only field with a new random password, and clicking the copy icon copies it, showing a "Password Copied!" alert.

## What it does

- "Generate" button creates a random password in the field
- Copy icon next to the field copies the password
- "Password Copied!" confirmation alert
- Remix Icon icons via CDN

## Tech stack

- HTML5 (`index.html`)
- CSS3 (`style.css`)
- Vanilla JavaScript (`script.js`)
- Remix Icon (CDN)
- No build step or dependencies

## How to run

```bash
git clone https://github.com/ApnaShashank/random-password-generate.git
cd random-password-generate
```

Then open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## Project structure

- `index.html` — generator UI (field, copy icon, Generate button, alert)
- `style.css` — styling
- `script.js` — password generation and copy logic
- `source.txt` — extra source/notes file included in the repo

## Author

**Shashank Gupta** — [GitHub](https://github.com/ApnaShashank) · [Portfolio](https://shashankqoder.vercel.app)
