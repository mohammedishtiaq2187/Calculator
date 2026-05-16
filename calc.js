const input = document.getElementById('input');
const result = document.getElementById("result");

function handleClickBtn(el){
    console.log(el.innerText);
    const exp = `${input.value}${el.innerText}`;
    input.value = exp;
    if(["+", "-", "*", "/"].includes(el.innerText)) return;
    result.value = eval(exp);
}

function reset(){
    input.value = "";
    result.value = "";
}