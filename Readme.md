# Deep Thought – Frontend Challenge

## 📘 Task 1 – Static UI Implementation

### 📌 Objective
To build the static user interface for the **Deep Thought Frontend Challenge** based on the provided design,.

---

### 🛠 Tech Stack
- React.js  
- Vite  
- Tailwind CSS  
- JavaScript(ES6+)

---

### 📂 Folder Structure

The JSON data is stored locally inside the `public` folder.

```plaintext
public/
 └── DT.json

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
## 🎨 Features Implemented

- Navbar with proper layout  
- Left-side **Journey Board**  
- Right-side **Notes Board**

### 🧩 Main Content Area
- Header with **Submit Task** button  
- Explore box section  
- 4 Asset cards  
- Reusable **AssetCard** component  

- UI developed based on the provided reference design  
- Fully responsive layout using **Tailwind CSS**

---

## 📘 Task 2 – Dynamic Functionality using JSON

### 📌 Objective
To dynamically render task assets using the JSON file, based on the structure created in **Task 1**.

---

### 📄 JSON Source
The JSON data is stored locally inside the `public` folder:

```plaintext
public/DT.json
```

## 🔄Dynamic Logic Implemented

*Fetch JSON data using async/await

Dynamically render:
- Asset title
- Asset description
- YouTube iframe using JSON data

## 🖥Rendered Output:

- Video asset rendered inside reusable AssetCard
- Loading state while fetching data

## ✅ Requirements Covered
✔Created Ui
✔ Dynamic rendering 
✔ Reusable components
✔ Clean and readable code structure

```md
### 👨‍💻 Author
Asif Shaikh
```


