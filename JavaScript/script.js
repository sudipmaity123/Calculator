let display_calculation = document.getElementById("calculation");

let buttons = document.querySelectorAll("button");

let user_input = "";

buttons.forEach((button) => {

  button.addEventListener("click", () => {
  
    if (button.innerText === "AC") {
      user_input = "";

      display_calculation.value = "0";

    } else if (button.innerText === "DEL") {

      user_input = user_input.slice(0, -1);

      display_calculation.value = user_input;

    } else if (button.innerText === "=") {
      try {
        let expression = user_input.replace(/x/g, "*");

        let result = eval(expression);

        display_calculation.value = result;

        user_input = result.toString();
      } catch (error) {

        display_calculation.value = "Error";

        user_input = "";
      }

    } else {

      user_input += button.innerText;

      display_calculation.value = user_input;
    }
  });
});
