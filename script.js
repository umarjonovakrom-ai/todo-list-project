// let box = document.getElementById("box");

// let todo = ["NOTE #1", "NOTE #2", "NOTE #3"];

// function renderData(todo) {
//   box.innerHTML = "";

//   todo.forEach((item, index) => {
//     let div = document.createElement("div");

//     div.className = "flex justify-between w-[500px] mx-auto";

//     div.innerHTML = `
//      <div>
//         <input type="checkbox"/>
//         <span>${item}</span>
//       </div>
//       <div>
//         <button class="edit">✏️</button>
//         <button class="delete">❌</button>
//       </div>
//     `;

//     let deleteBtn = div.querySelector(".delete");
//     let editBtn = div.querySelector(".edit");

//     deleteBtn.addEventListener("click", () => {
//       let filteredTodo = todo.filter((todoItem, indexTodo) => {
//         if (indexTodo !== index) {
//           return todoItem;
//         }
//       });
//       renderData(filteredTodo);
//     });


//    box.appendChild(div);
//   });
// }
// renderData(todo); 





let box = document.getElementById("box");

let todo = ["JavaScript", "HTML", "style.css", "Tailwind"];

let dark = false;

box.innerHTML = `
    <div id="card" class="max-w-[550px] mx-auto mt-8 bg-white border p-4">

        <div class="flex justify-between items-center mb-5">
            <h1 class="text-2xl font-bold text-blue-600">MY NOTES</h1>
            <button id="theme" class="text-xl">🌙</button>
        </div>

        <div class="flex gap-2 mb-4">
            <input id="noteInput" class="border p-2 w-full outline-none" placeholder="Write a new note...">
            <button id="add" class="bg-blue-500 text-white px-4">ADD</button>
        </div>

        <input id="search" class="border p-2 w-full outline-none mb-4" placeholder="Search notes...">

        <div id="list"></div>

    </div>
`;

let list = document.getElementById("list");
let noteInput = document.getElementById("noteInput");
let search = document.getElementById("search");
let add = document.getElementById("add");
let theme = document.getElementById("theme");
let card = document.getElementById("card");

function renderData() {
    list.innerHTML = "";

    let filteredTodo = todo.filter((item) => {
        return item.toLowerCase().includes(search.value.toLowerCase());
    });

    filteredTodo.forEach((item) => {
        let index = todo.indexOf(item);

        let div = document.createElement("div");

        div.className = "flex justify-between items-center border-b p-3";

        div.innerHTML = `
            <div class="flex items-center gap-3">
                <input type="checkbox" class="check">
                <span>${item}</span>
            </div>

            <div class="flex gap-3">
                <button class="edit">✏️</button>
                <button class="delete">🗑️</button>
            </div>
        `;

        let check = div.querySelector(".check");
        let span = div.querySelector("span");

        check.addEventListener("change", () => {
            span.classList.toggle("line-through");
            span.classList.toggle("opacity-40");
        });

        let editBtn = div.querySelector(".edit");

        editBtn.addEventListener("click", () => {
            let newText = prompt("Edit note:", item);

            if (newText !== null && newText.trim() !== "") {
                todo[index] = newText;
                renderData();
            }
        });

        let deleteBtn = div.querySelector(".delete");

        deleteBtn.addEventListener("click", () => {
            todo.splice(index, 1);
            renderData();
        });

        list.appendChild(div);
    });
}

add.addEventListener("click", () => {
    if (noteInput.value.trim() !== "") {
        todo.push(noteInput.value);
        noteInput.value = "";
        renderData();
    }
});

search.addEventListener("input", () => {
    renderData();
});

theme.addEventListener("click", () => {
    dark = !dark;

    if (dark) {
        card.classList.remove("bg-white");
        card.classList.add("bg-slate-800", "text-white");
        theme.innerText = "☀️";
    } else {
        card.classList.remove("bg-slate-800", "text-white");
        card.classList.add("bg-white");
        theme.innerText = "🌙";
    }
});

renderData();
