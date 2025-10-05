    let inputBtn = document.querySelector("#inputBtn");
    let buttons = document.querySelectorAll("button");

    let string = "";

    // ✅ Prevent typing directly inside the input
    inputBtn.setAttribute("readonly", true);

    // ✅ Helper: check last char is operator
    function isOperator(char) {
    return ["+", "-", "*", "/", "%", "."].includes(char);
    }

    // Handle button clicks
    buttons.forEach(button => {
    button.addEventListener("click", (e) => {
        e.preventDefault();
        let value = e.target.innerHTML;

        if (value === "=") {
        try {
            string = eval(string.replace(/%/g, "/100")).toString();
            inputBtn.value = string;
        } catch {
            inputBtn.value = "Error";
            string = "";
        }
        } 
        else if (value === "AC") {
        string = "";
        inputBtn.value = "";
        } 
        else if (value === "DEL") {
        string = string.slice(0, -1);
        inputBtn.value = string;
        } 
        else {
        // Prevent double operators
        if (isOperator(value) && (string === "" || isOperator(string.slice(-1)))) {
            return;
        }
        string += value;
        inputBtn.value = string;
        }
    });
    });

    // Handle keyboard input
    document.addEventListener("keydown", (e) => {
    if ((e.key >= "0" && e.key <= "9") || ["+", "-", "*", "/", ".", "%"].includes(e.key)) {
        // Prevent double operators
        if (isOperator(e.key) && (string === "" || isOperator(string.slice(-1)))) {
        return;
        }
        string += e.key;
        inputBtn.value = string;
    } 
    else if (e.key === "Enter") {
        try {
        string = eval(string.replace(/%/g, "/100")).toString();
        inputBtn.value = string;
        } catch {
        inputBtn.value = "Error";
        string = "";
        }
    } 
    else if (e.key === "Backspace") {
        string = string.slice(0, -1);
        inputBtn.value = string;
    } 
    else if (e.key.toLowerCase() === "c") { // Press 'c' to clear
        string = "";
        inputBtn.value = "";
    }
    });
