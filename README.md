
# Assignment 4 – Dynamic Task Dashboard

This project is a Dynamic Task Dashboard developed using **vanilla JavaScript**.  
It demonstrates core JavaScript concepts such as **DOM manipulation**, **asynchronous programming**, **ES6 classes**, **immutability**, and **JSON handling** without using any external libraries or frameworks.

The application runs entirely in the **browser environment**.

## Project Files
- `index.html` – Defines the basic DOM structure  
- `styles.css` – Minimal styling and completed task visualization  
- `taskManager.js` – Task and TaskManager classes with immutable state handling  
- `api.js` – Simulated asynchronous data fetching  
- `main.js` – DOM manipulation, event handling, and rendering logic  

## How It Works
- Click **Load Tasks** to fetch tasks asynchronously.
- Tasks are converted to JSON, parsed back, and stored as Task objects.
- Tasks are rendered dynamically to the DOM.
- Each task can be toggled or deleted using buttons.

## Key Concepts Used
- DOM APIs (`createElement`, `addEventListener`)
- `async/await` and Promises
- ES6 Classes
- Immutable array updates
- JSON serialization and parsing
- Error handling with `try/catch`

## Important Note
This project is designed to run in the **browser**, not in Node.js, because it uses DOM APIs such as `document`.

## Conclusion
This assignment fulfills all requirements and demonstrates a clear understanding of core JavaScript concepts.
