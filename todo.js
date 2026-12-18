/*
const form = document.getElementById("todo");
let todoField = document.getElementById("to-do-list");
window.addEventListener('load', (event) => {
  if(!localStorage.getItem('todoList')) {
    populateStorage();
  } else {
    setList();
  }

const slider = document.getElementById('slider-bar');
const sliderValue = document.getElementById('slider-value');
  
  slider.addEventListener('input', () => {
      sliderValue.textContent = slider.value;
  });

  // Add event listeners to buttons
  const addBtn = document.querySelector("#add-item-btn");
  addBtn.addEventListener("click", addItem);

  const saveBtn = document.querySelector("#save-list-btn");
  saveBtn.addEventListener("click", saveList);

  const clearBtn = document.querySelector("#clear-list-btn");
  clearBtn.addEventListener("click", clearList);
});


function populateStorage() {
  localStorage.setItem('todoList', JSON.stringify([]));
}

function setList() {
  // Pull todo list from local storage
  var _toDoList = this.localStorage.getItem("todoList");

  // convert from string to Array
  var _toDos = JSON.parse(_toDoList);

  // Prep HTML
  var _toDoHTML = "";

  // build the fieldset
  // loop through all elements in the Array
  _toDos.forEach(element => {
    const key = Object.keys(element)[0];

    // add checked attribute if it's checked
    if (element[key] == "checked") {
      _toDoHTML += '<div><input type="checkbox" checked>';
    }
    else {
      _toDoHTML += '<div><input type="checkbox">';
    }

    // add key and closing tags
    _toDoHTML += key;
    _toDoHTML += "</input></div>";
  });
  
  // append the updated todo list
  todoField.innerHTML = _toDoHTML;
}

function clearLocalStorage() {
  localStorage.clear();
}

function saveList(event) {
  if (imageLink) {
    localStorage.setItem("backgroundImage", imageLink);
    console.log("Image link saved:", imageLink);
    setBackgroundImage();
  } else {
    console.error("No image link provided!");
  }

  let todoArray = [];

  // Loop through all to-do-list items 
  let inputs = todoField.querySelectorAll("input");
  inputs.forEach(input => {
    let item = input.nextSibling.textContent;
    let status = input.checked ? "checked": "unchecked";
    todoArray.push({[item]: status});
  });
  
  localStorage.setItem("todoList", JSON.stringify(todoArray));
  
  event.preventDefault();
}

function addItem(event) {
    var todo_input = document.getElementById('to_do_input');
    var item = todo_input.value;
    todo_input.value = "";

    todoField.innerHTML += "<div><input type='checkbox'>" + item + "</label></div>";
    
    event.preventDefault();
}

function SaveImageLink(imageLink)
{
  localStorage.setItem("backgroundImage", imageLink)
  console.log(localStorage.getItem("backgroundImage"));
}

function setBackgroundImage() {
  const savedImageLink = localStorage.getItem("backgroundImage");
  if (savedImageLink) {
    document.body.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${savedImageLink})`;
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";
  }
}

function clearList(event) {
  // Clear local storage
  clearLocalStorage();

  // remove inputs from todo list
  todoField.innerHTML = "";
  
  event.preventDefault();
}
  */

// Define todoField
// Define todoField (if used elsewhere in your code)
// Save the image link to localStorage
// Save the image link to localStorage
function SaveImageLink(imageLink) {
  if (imageLink) {
    localStorage.setItem("backgroundImage", imageLink);
    console.log("Image link saved:", imageLink); // Debugging log
  } else {
    console.error("No image link provided!");
    alert("Please enter a valid image URL.");
  }
}

// Set the background image from localStorage
function setBackgroundImage() {
  const savedImageLink = localStorage.getItem("backgroundImage");
  if (savedImageLink) {
    // Combine gradient and image in the background
    document.body.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${savedImageLink})`;
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";
    console.log("Background image set:", savedImageLink); // Debugging log
  } else {
    console.warn("No background image found in localStorage.");
  }
}

// Clear the background image
function clearBackgroundImage() {
  // Remove the image link from localStorage
  localStorage.removeItem("backgroundImage");

  // Reset the background to just the gradient
  document.body.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5))`;
  console.log("Background image cleared.");
}

// Event listeners
document.getElementById("save-list-btn").addEventListener("click", (event) => {
  event.preventDefault(); // Prevent form submission
  const imageLink = document.getElementById("to_do_input").value.trim();
  SaveImageLink(imageLink);
  setBackgroundImage();
});

document.getElementById("clear-list-btn").addEventListener("click", (event) => {
  event.preventDefault(); // Prevent form submission
  clearBackgroundImage();
});

// Set the background image on page load
document.addEventListener("DOMContentLoaded", setBackgroundImage);