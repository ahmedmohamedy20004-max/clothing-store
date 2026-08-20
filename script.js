const addButtons = document.querySelectorAll(".add-cart");

const cartCount = document.getElementById("cart-count");

let count = 0;


addButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        if (button.innerText === "NOT AVAILABLE") {

            alert("This product is coming soon!");

            return;

        }


        count++;

        cartCount.innerText = count;


        button.innerText = "ADDED ✓";


        setTimeout(function () {

            button.innerText = "ADD TO BAG";

        }, 1500);

    });

});



const subscribeButton = document.querySelector(".email-box button");

const emailInput = document.querySelector(".email-box input");


subscribeButton.addEventListener("click", function () {

    if (emailInput.value === "") {

        alert("Please enter your email");

    } else {

        alert("Welcome to VOID!");

        emailInput.value = "";

    }

});
