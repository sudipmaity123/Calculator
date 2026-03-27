// getElementById finds an HTML element using its id
// Here we select the calculator input box
let display_calculation = document.getElementById("calculation");

// querySelectorAll selects ALL elements that match a selector
// "button" means select every button in the calculator
// It returns a NodeList (like an array of buttons)
let buttons = document.querySelectorAll("button");

// This variable stores the calculation the user types
// Example: "5+2*3"
let user_input = "";

// forEach loops through every button one by one
buttons.forEach((button) => {
  // addEventListener listens for events
  // "click" means when the user clicks the button
  button.addEventListener("click", () => {
    // innerText gets the text inside the button
    // Example: button "7" -> innerText = "7"

    // If user presses AC (clear everything)
    if (button.innerText === "AC") {
      // reset the stored calculation
      user_input = "";

      // change the input display to 0
      display_calculation.value = "0";

      // If user presses delete
    } else if (button.innerText === "DEL") {
      // slice removes characters from a string
      // slice(0,-1) removes the last character
      user_input = user_input.slice(0, -1);

      // update the screen with the new value
      display_calculation.value = user_input;

      // If user presses equals
    } else if (button.innerText === "=") {
      try {
        // replace converts characters inside a string
        // /x/g means replace all x with *
        // because JavaScript uses * for multiplication
        let expression = user_input.replace(/x/g, "*");

        // eval evaluates a mathematical expression
        // Example: "5+3*2" → 11
        let result = eval(expression);

        // show result on display
        display_calculation.value = result;

        // convert number result back to string
        // so user can continue calculation
        user_input = result.toString();
      } catch (error) {
        // if calculation is invalid
        display_calculation.value = "Error";

        // reset input
        user_input = "";
      }

      // If user presses any number or operator
    } else {
      // add button value to user input
      // Example: "" + "7" = "7"
      user_input += button.innerText;

      // update calculator display
      display_calculation.value = user_input;
    }
  });
});
