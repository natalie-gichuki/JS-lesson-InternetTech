function greetings(){
    alert("Hello Natalie!")
}

function greetings2(){
    document.getElementById("text").innerHTML=("<p style='text-transform:uppercase; color: purple;'>Meet Natalie. A software engineer majoring in Web Development</p>");
}


let count = 0;
function counter(){
    alert("You have clicked the button " + count + " times!");
    count ++;
}

// when you want to use a special character in a string, you need to use an escape character (\)
let count2 = 0;
function counter2(){
    document.getElementById("hey").innerHTML = "Jessica said \"Hey! \"" + count2 + " times.";
    count2 ++;
}


function naming(){
    let name = prompt("Enter your name");
    let age = prompt("Enter your age.")
    document.getElementById("Name").innerHTML = `<h2 style='color: red;' >My name is ${name}. I am ${age} years old.</h2>`;
}


function js(){
    const par = document.querySelector("#java");
    if (par.innerHTML === "Javascript"){
        par.innerHTML = "Web Development";
    }
}