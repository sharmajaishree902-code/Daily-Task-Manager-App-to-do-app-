// Select Dom Element
const input= document.getElementById('todo-input')
const addbtn = document.getElementById('add-btn')
const list = document.getElementById('todo-list')

// try to load saved todos from localstorage (if any)
const saved = localStorage.getItem('todos');
const todos = saved? JSON.parse(saved) : [];



function saveTodos(){
    // Save Current todos array to localStorage
    localStorage.setItem('todos',JSON.stringify(todos));
}

//create a dom node for a todo object and append it to the list
function createTodoNode(todo, index){
    const li = document.createElement('li');

    //checkbox to toggle completion
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = !!todo.completed;
    checkbox.addEventListener("change", ()=>{
        todo.completed = checkbox.checked;

        //TODO: visual feedback: strick-through when completed
        textspan.style.textDecoration =
        todo.completed ? "line-through" : "";
        saveTodos();
    })

    //Text of Todo 
    const textspan = document.createElement("span");
    textspan.textContent = todo.text;
    textspan.style.margin = '0 8px';
    if(todo.completed){
        textspan.style.textDecoration = 'line-through';
    }
        //add double-click event listener to edit todo
        textspan.addEventListener("dblclick", ()=>{
            const newText = prompt("Edit Todo", todo.text);
            if(newText !== null && newText.trim() !== ""){

            todo.text = newText.trim();
            textspan.textContent = todo.text;
            saveTodos();
}
        } )
        
        // Complete Button
        const tickBtn = document.createElement("button");
        tickBtn.innerHTML = "✔";
        tickBtn.classList.add("tick-btn");

        tickBtn.addEventListener("click", () => {
          todo.completed = true;
          render();
          saveTodos();
        });

       // Delete Button
       const crossBtn = document.createElement("button");
       crossBtn.innerHTML = "✖";
       crossBtn.classList.add("cross-btn");

       crossBtn.addEventListener("click", () => {
        todos.splice(index,1);
        render();
        saveTodos();
        });

       // Button Container
       const btnContainer = document.createElement("div");
       btnContainer.classList.add("btn-container");

       btnContainer.appendChild(tickBtn);
       btnContainer.appendChild(crossBtn);

       li.appendChild(checkbox);
       li.appendChild(textspan);
       li.appendChild(btnContainer);

       return li;
       
         }

 


//render the whole todo list from todos array
function render() {
    list.innerHTML = "";

    todos.forEach((todo, index) => {
        const node = createTodoNode(todo, index);
        list.appendChild(node);
    });

    updateStats();
    updateProgress();
}

function addTodo(){
    const text = input.value.trim();
    if(!text){
        return
    }

    //push a new todo object
    todos.push({
    text: text,
    completed: false
});
    input.value = '';
    render()
    saveTodos()
}

addbtn.addEventListener("click", addTodo);
input.addEventListener('keydown', (e)=>{
    if(e.key==="Enter"){
        addTodo();
    }
})
render();

const date = new Date();

document.getElementById("today-date").textContent =
    date.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

function updateStats(){

document.getElementById("total").textContent=todos.length;

document.getElementById("completed").textContent=
todos.filter(t=>t.completed).length;

document.getElementById("pending").textContent=
todos.filter(t=>!t.completed).length;

}
render()
updateStats();

const search=document.getElementById("search");

search.addEventListener("keyup",()=>{

const value=search.value.toLowerCase();

document.querySelectorAll("#todo-list li").forEach(li=>{

li.style.display=
li.textContent.toLowerCase().includes(value)
? "flex"
: "none";

});

});

function updateProgress(){

let total=todos.length;

let completed=todos.filter(t=>t.completed).length;

let percent=total===0?0:(completed/total)*100;

document.getElementById("progress-fill").style.width=percent+"%";

}
render()