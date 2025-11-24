let ask = document.querySelector(".questions");
let haveAcc = document.querySelector(".haveaccount");
let noAcc = document.querySelector(".noaccount");
let loginForm = document.querySelector(".loginform");
let signForm = document.querySelector(".signform");
let home = document.querySelector(".gotohome")

document.addEventListener("DOMContentLoaded", () => {
  ask.style.display = "block";
});

haveAcc.addEventListener("click", () => {
  ask.style.display = "none";
  loginForm.classList.remove("hidden");
});

noAcc.addEventListener("click", () => {
  ask.style.display = "none";
  signForm.classList.remove("hidden");
});

home.addEventListener("click" , () => {
    signForm.classList.add("hidden")
    loginForm.classList.add("hidden")
    ask.style.display = "block"
})


function validateCountry() {
    const input = document.getElementById("country").value.trim();
    const datalist = document.querySelectorAll("#countries option");
    const error = document.getElementById("error");

    let isValid = false;

    datalist.forEach(option => {
        if (option.value.toLowerCase() === input.toLowerCase()) {
            isValid = true;
        }
    });

    if (!isValid) {
        error.textContent = "Please select a valid country from the list.";
    } else {
        error.textContent = "";
        alert("Country is valid!");
    }
}

