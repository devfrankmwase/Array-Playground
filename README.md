# Array-Playground
A modern JavaScript application demonstrating arrays, objects, DOM manipulation, search, editing, and persistence state using-UI

# Key features 
- Add items and unique ID and timestamp 
- Edit existing items safely using ID references 
- Delete individual items without breaking filtered or sorted lists 
- Clear the entire list 
- Real-time search filtering 
- Alphabetical sorting (A-Z)
- Data persistence via localStorage 
- Keyboard support : press Enter to add items 

# Concepts Practiced
{
  id: 1700001234567,      // Unique identifier
  name: "Apple",           // Item text
  date: "2/26/2026, 4:45 PM" // Timestamp
}

- Enables stable identity for editing/deleting 
- Supports future features: completed state, categories, etc. 
- Avoids fragile string-only operations 

# Array Operations 
- push() -> Add items 
- filter() -> Search and delete by ID
- find() -> Each item safely 
- sort() -> Alphabetical sorting 
- forEach() -> DOM rendering 

# DOM Manipulation & State-Driven UI 
renderList(filteredItems = items)

- Clears and rebuilds DOM dynamically. 
- Supports filtered or full item redering. 
- Dynamically adds Edit/Delete buttons with event listeners.
- Syncs state with localStorage after every operation. 

# Persistence Storage (localStorage)
localStorage.setItem("items", JSON.stringify(items));
items = JSON.parse(localStorage.getItem("items")) || [];

- Keeps items after page refresh.
- Separates state from UI rendering.
- No backend required. 

# Engineering Best Practices 
ID-Based Operations 
- Replaced index based delete/edit (which breaks with filtering)
- Uses id to uniquely ientify items: 

function removeItem(id) {
  items = items.filter(item => item.id !== id);
  renderList();
}

- Ensures stable and reliable operations 
- Mirrors how modern frameworks (React,Vue) handle keys 

# Tech Stack 
- HTML - semantic structure 
- CSS# - styling and responsive layout 
- JavaScript (ES6+) - DOM manipulation, array/object handling 
- localStorage - persistence state 

# Planned Enhancements 
- Dark/Light mode toggle
- Completed/Checkbox functionality 
- Drag-and-drop reordering 
- Categories & filtering by category 
- Refactor into React component architecture 
- Backend integration with Node.js + Express. 

# Screenshot
![Aray Playground](Screenshot.png)

# Author 
Frank D. Mwase 
BSc(Hons) Computing - Software Engineering 
Aspring Full-Stack Developer 
Focused on building practical, real-world JS applications with attention to state management, state identity, and DOM-driven UI.