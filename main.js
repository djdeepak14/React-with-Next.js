const title = document.getElementById("title");
console.log(title);




const button = document.querySelector("button");
button.addEventListener("click", () => {
    title.style.color = "blue";
    title.innerText = "You clicked the button!";
    title.style.border = "2px solid red";
    title.style.backgroundColor = "yellow";
    
});

const students = ["Ram","Shyam","Hari","Rohan"];

const listElement = document.getElementById("list");

for (const student of students){
    const listItem = document.createElement("li") ; //<li>student</li>
    listItem.innerText = student;
    listElement.appendChild(listItem); // <ul> id ="list"</ul>

}

button.addEventListener("dblclick", () => {
   // window.alert("Button was double clicked!");
    window.confirm("Are your sure?") ;

});

