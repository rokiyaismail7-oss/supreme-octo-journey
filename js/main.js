const calculatorcontainr = document.getElementById('calculator_container');
const displayarea = document.getElementById('display_area');
                                                                                                                
calculatorcontainr.addEventListener('click',e =>{
        if(e.target.nodeName == "BUTTON"){
            switch (e.target.textContent){
                case "C":
                    clear();
                    break;
                    case"DEL":
                    deleteOneValue ();
                   break;
                    case'=':
                    evaluate();
                    break;
                    default:
                     addtodisblayarea(e.target.textContent)
            }
        }
} )
function clear() {
    displayarea.textContent =""
}
function addtodisblayarea(value){
        displayarea.textContent  =  displayarea.textContent + value;
}
function deleteOneValue() {
    let currentContant =displayarea.textContent;
displayarea.textContent = currentContant.substring(0, currentContant.length -1)
console.log(currentContant)
}
function evaluate(){
    try{
        let calculation = math.evaluate(displayarea.textContent)
        displayarea.textContent = calculation;
    }catch(error){
        displayarea.textContent = 'Invalid operation';
        console.error(error);
    }
}