
function calculate(operation) {

    var num1 = parseFloat(document.getElementById("num1").value);
    var num2 = parseFloat(document.getElementById("num2").value);

    var result;

    if (isNaN(num1) || isNaN(num2)) {
        document.getElementById("answer").innerHTML =
            "Please enter both numbers.";
        return;
    }

    if (operation == "add") {
        result = num1 + num2;
    }

    else if (operation == "subtract") {
        result = num1 - num2;
    }

    else if (operation == "multiply") {
        result = num1 * num2;
    }

    else if (operation == "divide") {

        if (num2 == 0) {
            document.getElementById("answer").innerHTML =
                "Cannot divide by zero.";
            return;
        }

        result = num1 / num2;
    }

    document.getElementById("answer").innerHTML = result;

}
