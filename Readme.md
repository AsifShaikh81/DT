#Deep Thought 

📘Task 1 – Static UI Implementation

📌 Objective:
To build the static user interface for the Deep Thought Frontend Challenge based on the provided design, without any dynamic data rendering.

🛠 Tech Stack

React.js
Vite
Tailwind CSS
JavaScript (ES6+)

📂 Folder Structure
```
The JSON data is stored locally inside the public folder:
public/DT.json
src/
 ├── components/
 │    ├── Navbar.jsx
 │    ├── JourneyBoard.jsx
 │    ├── AssetCard.jsx
 │    ├── NotesBoard.jsx
 │    ├── FloatingIcons.jsx
 │    └── MainContent.jsx
 ├── App.jsx
 └── main.jsx
 ```

🎨 Features Implemented

Navbar with proper layout
Left-side Journey Board
Right-side Notes Board

Main content area with:
*Header and submit button
*Explore box
*4 Asset cards
*Reusable AssetCard component

UI based on provided reference
Fully responsive layout using Tailwind CSS
--------------------------------------Task 2---------------------------------------------------
📘Task 2 – Dynamic Functionality using JSON

📌 Objective
To dynamically render task assets using the JSON file, based on the structure created in Task 1.


The JSON data is stored locally inside the public folder:
public/DT.json

🔄Dynamic Logic Implemented

*Fetch JSON data using async/await
*Extract the first task from the tasks array

Dynamically render:
*Asset title
*Asset description
*YouTube iframe using JSON data

🖥 Rendered Output:

*Video asset rendered inside reusable AssetCard
*Loading state while fetching data

✅ Requirements Covered
✔Created Ui
✔ Dynamic rendering 
✔ Reusable components
✔ Clean and readable code structure
