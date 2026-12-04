import {GEMINI_API_KEY} from "./config.js";

export class AIChronicler {
    constructor() {
        this.premise = "";
        this.history = [];
        this.chapterCount = 1;
        this.maxChapters = 5;
    }
    async callGemini(systemPrompt, userPrompt) {
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;
        const payload = {
            contents: [
                {
                    role: "user",
                    parts: [{text: userPrompt}]
                }
            ],
            systemInstruction: {
                parts: [{text: systemPrompt}]
            },
            generationConfig: {
                temperature: 0.8,
                maxOutputTokens: 900,
                responseMimeType: "application/json"
            }
        };
        let response = await fetch(endpoint, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(payload)
        });
        if (response.status === 503) {
            await new Promise(resolve => setTimeout(resolve, 1200));
            response = await fetch(endpoint, {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(payload)
            });
        }
        if (!response.ok) {
            const errData = await response.json().catch(() => ({}));
            throw new Error(errData.error?.message || `Gemini API error (Status ${response.status})`);
        }
        const data = await response.json();
        const rawJsonText = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!rawJsonText) {
            throw new Error("The Chronicler returned an empty manuscript.");
        }
        const cleanJson = rawJsonText.replace(/^```json\s*/, '').replace(/\s*```$/, '').trim();
        return JSON.parse(cleanJson);
    }
    async startStory(premise) {
        this.premise = premise;
        this.history = [];
        this.chapterCount = 1;
        const systemPrompt = `You are "The Chronicler", an atmospheric, master Victorian storyteller and interactive fiction game master.
        You write in vivid, literary, suspenseful prose reminiscent of Arthur Conan Doyle, Edgar Allan Poe, and classic gaslight mysteries.
        You MUST output ONLY valid JSON matching this exact schema:
        {
        "chapter": "Prologue",
        "title": "A captivating, evocative scene title",
        "text": [
        "First evocative paragraph introducing the protagonist arriving at the scene, setting atmospheric tone and sensory details.",
        "Second paragraph introducing the core urgency, mystery, or strange discovery.",
        "Third paragraph posing the immediate dilemma."
        ],
        "item": {
        "id": "short_unique_id",
        "name": "Antique Item Name",
        "description": "Sensory description of what this item looks like and how it might help."
        },
        "clue": "A short, sharp deductive observation discovered in the room/grounds.",
        "choices": [
        {"text": "First proactive investigation choice"},
        {"text": "Second cautious or stealthy investigation choice"}
        ],
        "isEnding": false,
        "endingType": ""
        }
        Rules: 
        1. Do NOT use emojis anywhere in the text or choices.
        2. The item and clue are optional (can be null if nothing found, but recommend for opening).
        3. Provide exactly 2 distinct, intriguing choices.`;
        const userPrompt = `Inscribe the opening prologue for this mystery premise: "${premise}".
        Introduce the scene and present the initial choices.`;
        const scene = await this.callGemini(systemPrompt, userPrompt);
        this.history.push({
            chapter: scene.chapter,
            title: scene.title,
            summary: scene.text.join(" ")
        });
        return scene;
    }
    async advanceStory(choiceText, currentInventory = [], currentClues = []) {
        this.chapterCount++;
        const isClimax = this.chapterCount >= this.maxChapters;
        const inventoryList = currentInventory.map(i => i.name).join(", ") || "Empty satchel";
        const cluesList = currentClues.join("; ") || "No prior clues";
        const systemPrompt = `You are "The Chronicler", an atmospheric Victorian interactive fiction game master.
        The ongoing premise is: "${this.premise}".
        Current investigation chapter count: ${this.chapterCount} of ${this.maxChapters}.
        Player Satchel Items: [${inventoryList}].
        Logged Clues: [${cluesList}].
        Previous story events: ${JSON.stringify(this.history.slice(-2))}.
        You MUST output ONLY valid JSON matching this exact schema:
        {
        "chapter": "${isClimax ? 'Epilogue' : 'Chapter ' + (this.chapterCount === 2 ? 'I' : this.chapterCount === 3 ? 'II' : 'III')}",
        "title": "A captivating scene title",
        "text": [
        "First paragraph describing the immediate consequence of the player's choice.",
        "Second paragraph escalating tension, revealing secrets, or concluding the case."
        ],
        "item": null,
        "clue": null,
        "choices": [
        {"text": "Choice A"},
        {"text": "Choice B"}
        ],
        "isEnding": ${isClimax},
        "endingType": "${isClimax ? 'Master Detective / Dramatic Resolution' : ''}"
        }
        Rules: 
        1. Do NOT use emojis anywhere.
        2. If this is the Epilogue (isEnding: true), resolve the case based on how the player acted, give 1
        choice: "Reopen your journal and begin a new case.", and set endingType to a fitting title.
        3. If not ending, provide 2 compelling choices and occasionally an item or clue if appropriate.`;
        const userPrompt = `The player chose: "${choiceText}". Advance the narrative with the direct consequences and next dilemma.`;
        const scene = await this.callGemini(systemPrompt, userPrompt);
        this.history.push({
            choiceChosen: choiceText,
            chapter: scene.chapter,
            title: scene.title,
            summary: scene.text.join(" ")
        });
        return scene;
    }
}
export const chronicler = new AIChronicler();