const input = document.querySelector("#inp");
const btn = document.querySelector("button");
const listitem = document.querySelector(".text");

btn.addEventListener("click", () => {
  if (input.value === "") {
    alert("Enter the task");
  } else {
    let tasktext = input.value;
    let newel = document.createElement("ul");
    newel.innerHTML = `${tasktext} <img src="./assest/delete (1).png" alt="">`;
    listitem.appendChild(newel);
    input.value = "";

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(tasktext);
    localStorage.setItem("tasks", JSON.stringify(tasks));
     
  newel.addEventListener("click", ()=>{
    if(newel.style.textDecoration === "line-through"){
        newel.style.textDecoration = "none"
    }else{
        newel.style.textDecoration = "line-through"
    }
  })

    let img = newel.querySelector("img");
    img.addEventListener("click", () => {
      listitem.removeChild(newel);
      let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
      tasks = tasks.filter((t) => t !== tasktext);
      localStorage.setItem("tasks", JSON.stringify(tasks));
    });
  }
});

//
const loadtask = () => {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach((task) => {
    let newel = document.createElement("ul");
    newel.innerHTML = `${task} <img src="./assest/delete (1).png" alt="">`;
    listitem.appendChild(newel);

    newel.addEventListener("click", ()=>{
        if(newel.style.textDecoration === "line-through"){
            newel.style.textDecoration = "none"
        }else{
            newel.style.textDecoration = "line-through"
        }
    })

    let img = newel.querySelector("img");
    img.addEventListener("click", () => {
      listitem.removeChild(newel);
      let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
      tasks = tasks.filter((d) => d !== task);
      localStorage.setItem("tasks", JSON.stringify(tasks));
    });
  });
};
loadtask();

input.addEventListener("keypress", (evt) => {
  if (evt.key === "Enter") {
    btn.click();
  }
});
