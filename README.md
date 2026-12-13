# Quiet Grove

[Open Quiet Grove](https://quiet-grove-daily.vercel.app/) · Pick a mood, then open the weekly view to check today’s entry. Use a sample note when demonstrating the app to others.

A browser-based wellbeing journal with mood check-ins, a seven-day overview, and ten short guided practices. [Open Quiet Grove](https://quiet-grove-daily.vercel.app).

[![Quiet Grove daily check-in](https://github.com/user-attachments/assets/d3453261-053c-4f50-8235-238c74eda1a0)](https://quiet-grove-daily.vercel.app/)

## Using the app

Choose a mood on the Today tab and optionally add a note. Open Journal to write a longer reflection, revisit earlier entries, or delete an entry. In Practices, choose a one-minute breathing timer, a grounding exercise, or one of eight journal practices. **Unpack a thought** revisits an event, **Find a small next step** turns a task into a five-minute action, and **Remember a good moment** records a detail you appreciated. **Put a request into words** lets you draft a specific request for help. In **Give an object a museum label**, you look for a sign of use on an everyday object and write a caption for a visitor. **Find a value in a small choice** invites you to revisit an everyday decision and name what mattered to you at the time. In **Keep a question from today**, you recall a moment of curiosity and save the question it sparked. **Leave a bookmark for tomorrow** helps you record exactly where you paused an unfinished activity. Reflection answers can be saved together as one journal entry.

## Prerequisites and local setup

Use a modern browser with JavaScript and local storage enabled. To run the site on your computer, download or clone the repository, open a terminal in its root, and start a local server with Python 3:

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory public
```

On Windows, you can use `py` in place of `python`. Open [localhost:8000](http://localhost:8000). Press Ctrl+C to stop. All app assets are included. There are no package installation steps, API keys, or database credentials.

## Project files

| Path | Purpose |
| --- | --- |
| public/index.html | App entry point and navigation shell |
| public/app.js | Mood check-ins, journal storage, guided practices, and navigation |
| public/style.css | Responsive layouts and reduced-motion styling |
| public/grove.svg | Illustrated landscape on the dashboard |
| vercel.json | Static hosting configuration |

## Privacy

Entries are saved in local storage for the current browser profile and site address. Anyone with access to that profile can read them. Clearing site data removes them. The repository contains the application code and artwork only.

## Deployment

Serve the public/ folder with a static host. On Vercel, use the repository root as the project root. The included configuration selects public/ as the output directory. No build step is needed.

## AI chat and voice

Choose **Chat with Grove** to start a temporary conversation. Chat uses WebLLM and Llama 3.2 1B Instruct on the device. The first message downloads model files over the internet and requires WebGPU, sufficient storage, and GPU memory. Journal entries are never added to the chat context. Refreshing clears the conversation.

In **Voice settings**, select a male or female voice, preview it, or pick an installed device voice. Playback uses local speech synthesis. When a matching voice cannot be identified, the app offers a local voice with adjusted pitch. Text remains available without speech synthesis. Chat is a reflection tool and can give inaccurate answers.
