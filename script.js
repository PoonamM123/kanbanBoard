const show = document.querySelector(".show");
const popup = document.querySelector(".popup");
let dragTask = null;
changeCount();
function task() {
    let tasks = document.querySelectorAll(".task");
    let boxes = document.querySelectorAll(".box");
    [...tasks].map((task) => {
        task.addEventListener("dragstart", (e) => {
            dragTask = task;
        });
    })
    boxes.forEach((box) => {
        console.log(box);
        box.addEventListener("dragover", (e) => {
            e.preventDefault();
        })
        box.addEventListener("drop", (e) => {
            if (dragTask) {
                box.children[1].appendChild(dragTask);
                changeCount()
                console.log("Dropped in:");
                dragTask = null;
            }
        })
    })
}
task();


function showData() {
    popup.classList.toggle('add');
}

function deleteData(element) {
    element.remove();
    changeCount();
}

function create(e) {
    console.log(e)
    const task = document.getElementById("taskname");
    const taskwork = document.getElementById("taskwork");
    const fragment = document.createElement("div");
    fragment.setAttribute("draggable", "true")
    fragment.classList.add("task")

    const html = `
                    <div>
                        <h1>${task.value}</h1>
                        <p>${taskwork.value}</p>
                    </div>
                    <button class="btn">delete</button>
                
    `
    fragment.innerHTML = html;

    fragment.querySelector('.btn').addEventListener('click', () => {
        deleteData(fragment);
    })

    fragment.addEventListener("dragstart", (e) => {
        dragTask = fragment;
    })
    const pending = document.querySelector(".pending");
    pending.appendChild(fragment);
    task.value = "";
    taskwork.value = "";
    popup.classList.remove("add")
}

function changeCount() {
    document.querySelector('.count1').textContent = document.querySelector(".pending").children.length;

    document.querySelector('.count2').textContent = document.querySelector(".Progress").children.length;

    document.querySelector('.count3').textContent = document.querySelector(".Completed").children.length;
}