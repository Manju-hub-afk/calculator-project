let string = "";
let buttons = document.querySelectorAll('.button');
Array.from(buttons).forEach((button)=> {
    button.addEventListener('click', (e)=> {
        if (e.target.innerHTML == '=') {
            string = eval(string);
            document.querySelector('input').value = string;
        }
        else if (e.target.innerHTML == 'C') {
          string = ""
          document.querySelector("input").value = string;
        } 
        else if (e.target.innerHTML == 'M+') {
          let increment = eval(string); 
          string = (Number(increment) + 1).toString(); 
          document.querySelector("input").value = string;
        }
        else if (e.target.innerHTML == 'M-') {
          let decrement = eval(string); 
          string = (Number(decrement) - 1).toString(); 
          document.querySelector("input").value = string;
        } else {
          console.log(e.target);
          string = string + e.target.innerHTML;
          document.querySelector("input").value = string;
        }
    })
})