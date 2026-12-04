# InkWell

## Overview
I built InkWell because I enjoy branching mystery stories and old detective books,
but most interactive text games on the web look either like plain terminal boxes or messy screens full of distracting popups.

With InkWell, the screen feels like an antique desk with a parchment sheet in front of you.
You play Detective Arthur Vance investigating mystery cases, picking up clues and items in your satchel,
making branching decisions, and unlocking different endings. You can play the built-in classic story offline, 
or summon the AI Chronicler bot to invent brand new mysteries on the spot.

## Features
**Curated Classic Story (Offline):** Comes with a complete 15-scene Victorian mystery featuring locked paths, hidden rooms, and 4 different endings 
depending on how you handle the investigation.

**AI Chronicler (Infinite Mysteries):** Click "New Tale" in the top bar to pick from mystery presets or type your own custom prompt.
The Gemini bot creates a new case from scratch and adapts the story after every choice you make.

**Investigator's Journal & Inventory:** A slide-out journal tracks every clue you uncover, every item in your satchel such as keys or diaries, and all
case endings you have discovered. Certain story choices stay locked until you actually hold the required item.

**Typewriter Inking & Procedural Sound:** Text appears on the parchment letter by letter with subtle quill scratching sounds, wax stamp clicks on choices, and 
distant thunder when a new scene loads. All sound effects are generated directly inside the browser using the Web 
Audio API without downloading any MP3 files. You can click anywhere on the page to skip the typing animation if you read fast.

**Auto-save & Rewind Page:** Your classic investigation saves automatically in your browser so you can close the tab and pick up right where 
you left off. If you make a choice you regret, open the journal and click "Rewind Page" to step back.

**Daylight and Candlelight Study Themes:** Toggle the candle button at the top to switch between warm daytime parchment and a dark candlelight study look for reading at night.

## Known Bugs & Limitations
**Sound Permission:** Modern browsers only allow web audio sounds to play after you click somewhere on the page or click the "Ambience" button at least once.

**AI Progress Persistence:** Your classic story progress auto-saves across refreshes via `localStorage`, while AI-generated
chronicler stories currently live only in your active browser session.

## Tech Stack
#### Frontend:
* HTML5 (Page structure, journal drawer and case selection dialog)
* CSS3 (Styling, serif typography, antique desk header, and dark candlelight theme)
* JavaScript (Finite state machine engine, inventory checks, typewriter animation and local storage)

#### AI & Sound:
* Google Gemini API (Powers the bot for custom mysteries)
* Web Audio API (Generates quill scratches, wax stamps, thunder sounds directly in code)

## How to use?
1. **Read & Choose:** Read the opening passage on the parchment and pick one of the Roman numeral choices at the bottom.
2. **Check Your Journal:** Click "Journal" in the top right to review your clues, inspect items in your satchel, or click "Rewind Page" to undo your last choice.
3. **Try Custom AI Tales:** Click "New Tale" in the header to pick another mystery preset or type your own custom premise for the AI to run.
4. **Adjust Atmosphere:** Click "Ambience" to turn sound effects on/off and "Candle" to switch between daylight and midnight dark mode.

## How to run locally
1. **Clone the repository:** `git clone https://github.com/kumarisupriya-dev/InkWell`
2. **Open with a local server:** Because of ES6 modules and JSON fetching, open the folder in WebStorm or VS Code and launch 
it with "Live Server" or run `python -m http.server 8000` inside the project folder and visit `http://localhost:8000`.

## AI Usage
* **AI storyteller bot:** Used Google Gemini so users can generate endless mystery cases.
* **Debugging and Guidance:** Used Gemini assistance while planning architecture and some help in debugging.

## Future Plans
* **Save AI Stories:** Save generated AI chapters into `localStorage` so custom stories also resume after refreshing.
* **Export Case File:** Add a button to download your finished story and clues as a formatted text or PDF file.
* **Difficulty and Clue Hints:** Add an optional hint toggle when a user misses an item needed for a locked door.

## Screenshots of the project
![img.png](img.png)
![img_1.png](img_1.png)
![img_2.png](img_2.png)
