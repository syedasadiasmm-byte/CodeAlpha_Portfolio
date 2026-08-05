function add() {

    let a = document.getElementById("number1").value;
    let b = document.getElementById("number2").value;

    let result = Number(a) + Number(b);

    document.getElementById("answer").innerHTML = 
    "Answer: " + result;

}