// ==========================
// Part 1: Variables & Conditionals
// ==========================
let age = 20;
let isStudent = true;

if(age >= 18) {
    console.log("You are an adult.");
} else {
    console.log("You are a minor.");
}

if(isStudent) {
    console.log("You get a student discount!");
} else {
    console.log("No student discount available.");
}

// ==========================
// Part 2: Custom Functions
// ==========================
function greetUser(name) {
    return `Hello, ${name}! Welcome to my fun page.`;
}

function addNumbers(a, b) {
    return a + b;
}

// ==========================
// Part 3: Loops
// ==========================
function showNumbers() {
    let output = "";
    for(let i = 1; i <= 5; i++) {
        output += i + " ";
    }
    document.getElementById('loopOutput').textContent = output;
}

function populateList() {
    const list = document.getElementById('itemList');
    list.innerHTML = "";
    let i = 1;
    while(i <= 5) {
        let li = document.createElement('li');
        li.textContent = `Item ${i}`;
        list.appendChild(li);
        i++;
    }
}

// ==========================
// Part 4: DOM Interactions
// ==========================
document.getElementById('greetBtn').addEventListener('click', function() {
    const name = document.getElementById('nameInput').value.trim();
    if(name) {
        document.getElementById('greeting').textContent = greetUser(name);
    } else {
        document.getElementById('greeting').textContent = "Please enter your name.";
    }
});

document.getElementById('populateBtn').addEventListener('click', populateList);
document.getElementById('loopBtn').addEventListener('click', showNumbers);
