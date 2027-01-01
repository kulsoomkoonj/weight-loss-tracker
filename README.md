# Sehat Companion

Client-side weight-loss and calorie tracker tailored to Pakistani cuisine. Users complete a short onboarding flow, log meals and water, review calorie charts, and optionally scan food photos with Google Gemini.

This project is a static single-page app: HTML, CSS, and vanilla JavaScript, with no build step and no application server.

## Features

- **Onboarding and calorie targets.** Collects age, height, weight, target weight, activity level, typical meals, water intake, and skin type. Estimates BMR and TDEE with the Mifflin-St Jeor equation and sets a daily calorie goal and timeline.
- **Pakistani meal parser.** Matches typed routine meals (for example paratha, chai, biryani) against a built-in food database and estimates current daily intake.
- **Meal and hydration guidance.** Suggests portion-controlled breakfast, lunch, and dinner options, plus water targets based on skin type.
- **Daily logging.** Search the food list or add custom items, track glasses of water, and persist the day’s log in the browser.
- **Progress charts.** Shows today’s calorie balance and a weekly trend with Chart.js.
- **Optional AI food scanner.** With a user-supplied Gemini API key, analyzes an uploaded food photo for dish name, components, and estimated calories. Without a key, the scanner runs in offline demo mode.

## Stack

| Layer | Choice |
| --- | --- |
| Markup and logic | HTML5, CSS3, vanilla JavaScript (ES6) |
| Charts | [Chart.js](https://www.chartjs.org/) 4.6.4 via CDN, pinned with SRI |
| Icons | [Lucide](https://lucide.dev/) 1.96.0 via CDN, pinned with SRI |
| AI (optional) | Google Gemini 1.5 Flash API, called from the browser |
| Persistence | Browser `localStorage` for app data; `sessionStorage` for the Gemini API key |

## Run locally

The app itself has no build step. Tests use Node.js.

1. Clone the repository:

   ```bash
   git clone https://github.com/kulsoomkoonj/weight-loss-tracker.git
   cd weight-loss-tracker
   ```

2. Open `index.html` in a modern browser, or serve the folder:

   ```bash
   python3 -m http.server 8000
   ```

   Then visit [http://localhost:8000](http://localhost:8000).

3. Complete onboarding to reach the dashboard. Theme, profile, food log, water intake, and history stay in `localStorage` across refreshes.

4. Optional live scanning: open the **AI Food Scanner** tab, paste a Gemini API key from [Google AI Studio](https://aistudio.google.com/), and click **Save Key**. Upload a food photo to request a live analysis. Leave the key blank to use demo scanning. The key is kept in `sessionStorage` for the current tab.

5. Run the XSS rendering test:

   ```bash
   npm install
   npm test
   ```

## Deploy to GitHub Pages

The site is static files at the repository root, so GitHub Pages can host it directly.

1. Push this repository to GitHub.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose the `main` branch and the `/ (root)` folder, then save.
5. After GitHub publishes the site, it is available at:

   `https://kulsoomkoonj.github.io/weight-loss-tracker/`

Relative paths (`styles.css`, `app.js`) work on that project URL. No extra build or environment variables are required. Each visitor who wants live AI scanning still supplies their own Gemini API key in the browser.

## Security note: Gemini API key

The Gemini API key is supplied by the user and handled entirely in the browser.

- **Storage.** Clicking **Save Key** writes the key to `sessionStorage` under `sehat_gemini_api_key`. The app reads it back on load and keeps it in memory for the tab. On first load, any existing `localStorage` key is copied into `sessionStorage` and then removed from `localStorage`. Saving an empty field removes the stored key. **Reset Data** clears app `localStorage` and the session key.
- **Use.** Live scans send the key from the browser to Google’s Generative Language API (`generativelanguage.googleapis.com`) as a query parameter, along with the uploaded image. This repository has no backend, so the key is never sent to a server operated by this project.
- **Limits of this model.** `sessionStorage` is not encrypted and lasts only for the current tab. Anyone with access to the open tab, and any script that can run on the page, can read the key. Because the request is made client-side, the key is also visible in the browser’s network traffic. Use a restricted key, avoid shared computers, and do not commit a key to this repository.
- **User content.** Logged food names and scanner result text are rendered with `textContent` and DOM APIs so markup in a food name is shown as text.
- **CDN scripts.** Chart.js and Lucide are loaded from pinned versions with Subresource Integrity hashes.
- **Demo mode.** If no key is saved, photo analysis uses local preset results and does not call Gemini.

Profile data, food logs, water intake, and theme preference are stored in browser `localStorage` and are not uploaded by this app.

## License

[MIT](LICENSE) © 2026 Kulsoom Koonj
