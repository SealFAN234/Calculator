function calculato(operation) {
 let a = parseFloat(document.getElementById('num1').value);
  let b = parseFloat(document.getElementById('num2').value);
   let result;

 if (isNaN(a) || isNaN(b)) {
  result = "Виберіть два числа для того щоб програма змогла використати їх у обчисленнях";   
} else {
    switch (operation) {
        case '+':
            result = a + b;
            break;

            case '-':
            result = a - b;
            break;

            case '*':
            result = a * b;
            break;

            case '/':
            result = b !== 0 ?  a / b : "Ділення на нуль у цьому калькуляторі не можливе будь-ласка виберіть інше число";
            break;

             case '%':
            result = (a * 100) / b;
            break;

           
    }
}
 document.getElementById("result").textContent = "Результат дії:" + result;

}
