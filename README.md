# Dynamic Task Dashboard

This project is a dynamic task management dashboard built using vanilla JavaScript.

## Project Structure

- index.html  
  Contains the basic DOM structure of the application.

- styles.css  
  Provides minimal styling for tasks and completed states.

- taskManager.js  
  Includes Task and TaskManager classes with immutable state management.

- api.js  
  Simulates an asynchronous server request using Promise and setTimeout.

- main.js  
  Handles DOM manipulation, event listeners, rendering logic, and async orchestration.

## Features

- Asynchronous task loading using async/await
- Simulated server delay with setTimeout
- Dynamic DOM rendering
- Immutable state updates
- Task toggle and delete functionality
- JSON stringify and parse handling
- No external libraries or frameworks

## Challenges

- Managing immutable state updates without mutating arrays
- Re-rendering the DOM efficiently after each state change
- Coordinating asynchronous data fetching with UI updates
