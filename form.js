// Display Registered records in the console
const Registered = document.querySelector("form");
Registered.addEventListener("submit", function (event) {
    event.preventDefault();
    let surname = document.getElementsByClassName("sun")[0].value;
    let firstName = document.getElementsByClassName("first")[0].value;
    let LastName = document.getElementsByClassName("Last")[0].value;
    let gender = document.getElementsByClassName("gen")[0].value;
    let religion = document.getElementsByClassName("isl")[0].value;
    let email = document.getElementsByClassName("email")[0].value;
    let Course = document.getElementsByClassName("course")[0].value;

    console.log("STUDENT REGISTRATION DETAILS");
    console.log(`Surname: ${surname}`);
    console.log(`First Name: ${firstName}`);
    console.log(`Last Name: ${LastName}`);
    console.log(`Gender: ${gender}`);;
    console.log(`Religion: ${religion}`);
    console.log(`Email: ${email}`);
    console.log(`Course: ${Course}`);
});

// Show Success message 
const successMessage = document.querySelector(".but2");
successMessage.addEventListener("click", function () {
    let Form = document.getElementsByClassName("sun")[0].value;

     if (Form === "") {
        alert("Please fill the form.");
        return;
    } else {
    alert("Registration Successful!");
    }
});


const addStudent = document.querySelector("form");
addStudent.addEventListener("submit", function (event) {
    event.preventDefault();
    let surname = document.getElementsByClassName("sun")[0].value;
    let firstName = document.getElementsByClassName("first")[0].value;
    let LastName = document.getElementsByClassName("Last")[0].value;
    let gender = document.getElementsByClassName("gen")[0].value;
    let religion = document.getElementsByClassName("isl")[0].value;
    let email = document.getElementsByClassName("email")[0].value;
    let Course = document.getElementsByClassName("course")[0].value;
    const Studentdetails= document.createElement("li");
    List.appendChild(Studentdetails);
    Studentdetails.innerHTML = `Surname: ${surname}, First Name: ${firstName}, Last Name: ${LastName}, Gender: ${gender}, Religion: ${religion}, Email: ${email}, Course: ${Course} <button class="delete-button">Delete</button>`
});

// Add delete functionality to list items

const deleteButton = document.querySelector("#List");
deleteButton.addEventListener("click", function (event) {
    const listItems = document.querySelectorAll("li");
    if (event.target.classList.contains("delete-button")) {
        const listItem = event.target.parentElement;
        console.log(`Delete button clicked for: ${listItem.textContent}`);
        event.target.parentElement.remove();
    }
});