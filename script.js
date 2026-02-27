"use strict";

const input = document.getElementById("ItemInput");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const list = document.getElementById("itemList");
const message = document.getElementById("message");
const searchInput = document.getElementById('searchInput');

let items=JSON.parse(localStorage.getItem("items"))||[];

function renderList(filteredItems = items){
    list.innerHTML = "";
    
    filteredItems.forEach((item) => {
        const li = document.createElement('li');

        li.innerHTML = `<span>
        <strong>${item.name}</strong>
        <small>${item.date}</small>
        </span>`;

        const delBtn = document.createElement('button');
        delBtn.textContent = "X";
        delBtn.addEventListener("click", () => {
            removeItem(item.id);
        }); 

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.style.background = "orange";
        editBtn.addEventListener("click", () => {
            editItem(item.id);
        });

        li.appendChild(editBtn);
        li.appendChild(delBtn);
        list.appendChild(li);
    })

    saveToLocalStorage();
}

//Add new item
addBtn.addEventListener('click', ()  => {
    const value = input.value.trim();
    if (value === ''){
        alert('Please enter an item!');
        return;
    } 

    if(value !== ''){
        const newItem = {
            id: Date.now(),
            name: value, 
            date: new Date().toLocaleString()
        };

        items.push(newItem);
    input.value = '';
    renderList();
    }

});


function removeItem(id){
    items = items.filter(item => item.id !== id);
    renderList();
}

function editItem(id){
    const item =items.find(item => item.id === id);

    newName = prompt("Edit item:", item.name);

    if(newName !== null && newName.trim() !==""){
        item.name = newName.trim();
        renderList();
    }
}
    sortBtn.addEventListener("click", () => {
        items.sort((a,b) => {
            return a.name.localeCompare(b.name);
        });
        renderList();
    });


function saveToLocalStorage(){
    localStorage.setItem('items', JSON.stringify(items));
}

clearBtn.addEventListener('click', () => {
    items = [];
    localStorage.removeItem("items");
    renderList();
});

input.addEventListener('keypress', (e) => {
    if(e.key === "Enter"){
        addBtn.click();
    }
    
});

searchInput.addEventListener("input", () => {
    const searchValue = searchInput.value.toLowerCase();

    const filtered = items.filter(item => 
        item.name.toLowerCase().includes(searchValue)
);

renderList(filtered);
});