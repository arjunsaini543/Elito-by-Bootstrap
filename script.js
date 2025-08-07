let form = document.querySelector("#form");

form.addEventListener("submit", function (e) {
    let input = document.querySelector(".subscribe-input").value;

    if (input === "") {
        alert("Please fill out all fields!");
        e.preventDefault(); // Prevent form submission
    } else {
        alert("Submit successful");
    }
});

