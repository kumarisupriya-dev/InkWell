# InkWell

## Overview
I built InkWell because I like mystery stories and choice-based games, and I wanted to make one that
actually feels like reading an old book instead of a plain chat window.

In the game, you play as a detective investigating a case, collecting clues and items, 
and picking what to do next. It comes with a built-in offline mystery story with multiple 
endings, plus an AI mode where you can type any mystery idea and play through a new story on the spot.

## Features
**Curated Classic Story (Offline):** Comes with a complete 15-scene Victorian mystery with locked doors, hidden rooms and 4 endings.
depending on how you handle the investigation.

**AI Chronicler (AI Bot):** Click "New Tale" in the top bar to pick from mystery presets or type your own custom prompt.
The Gemini bot creates a new case and writes a new mystery from scratch and changes the story based on what you pick.

**Journal & Satchel:** There is a side drawer where your clues, collected items like keys or a diary and unlocked
endings are saved. Some choices stay locked until you find the right item first.

**Typing Effect & Sound Effect:** The story text types out line by line and you can click anywhere on the page to skip
the animation if you read faster. Sound effects like quill writing, button clicks and thunder are generated directly through 
Web Audio API.

**Auto-save & Rewind:** Progress in the built-in story saves automatically in your browser so you won't lose your place if you refresh. 
You can also hit "Rewind Page" in the journal to go back one step.

**Light & Dark Mode:** There is a candle button in the top bar to switch between daytime reading and a darker night mode.

## Known Bugs & Limitations
**Sound Permission:** Modern browsers only allow web audio sounds to play after you click somewhere on the page or click the "Ambience" button at least once.

**AI Progress Persistence:** Your classic story progress auto-saves across refreshes via `localStorage`, while AI-generated
chronicler stories currently live only in your active browser session.

## Tech Stack
#### Frontend:
* HTML5 and CSS3 (layout, journal drawer and light/dark themes)
* JavaScript (story flow, item checks, typing effects and saving progress)

#### AI & Sound:
* Google Gemini API (generates custom stories and choices in AI mode)
* Web Audio API (makes sound effects directly in the browser)

## How to use?
1. **Read & Choose:** Read the story on the page and click one of the choices at the bottom.
2. **Check Your Journal:** Click "Journal" at the top right to see your clues and items, or click "Rewind Page" to undo your last choice.
3. **Try AI Stories:** Click "New Tale" in the top bar to pick another mystery or type your own story idea.
4. **Sound & Theme:** Use "Ambience" to mute/unmute sound effects and "Candle" to toggle dark mode.

## How to run locally
1. **Clone the repository:** `git clone https://github.com/kumarisupriya-dev/InkWell`
2. **Open with a local server:** Because of ES6 modules and JSON fetching, open the folder in WebStorm or VS Code and launch 
it with "Live Server" or run `python -m http.server 8000` inside the project folder and visit `http://localhost:8000`.

## AI Usage
* **AI Story Mode:** Used Google Gemini so users can generate endless mystery cases.
* **Debugging Help:** Used Gemini AI to help troubleshoot a few JavaScript and CSS bugs.

## Future Plans
* **Save AI Stories:** Save generated AI chapters into `localStorage` so custom stories also resume after refreshing.
* **Export Case File:** Add a button to download your finished story and clues as a formatted text or PDF file.
* **Difficulty and Clue Hints:** Add an optional hint toggle when a user misses an item needed for a locked door.

## Screenshots of the project
![img.png](img.png)
![img_1.png](img_1.png)
![img_2.png](img_2.png)
