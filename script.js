const calcButtonList = document.getElementsByClassName("button");
const calcInputData = document.getElementsByClassName("input")[0];



for (let calcButton of calcButtonList){
    calcButton.addEventListener("click", ()=>{
    const data = calcButton.innerText;

    if (data === "C"){
        calcInputData.value = ""
    }
    else if (data === "<"){
        calcInputData.value = calcInputData.value.slice(0, -1);
    }
    else if (data === "="){
        try{
            calcResult = eval(calcInputData.value);
            if (!Infinity(calcResult)){
                calcInputData.value = "Error";
            }
            else{
                calcInputData.value = calcResult;
            }
        }
        catch{
            calcInputData.value = "Error";
        }
    }
    else{
        calcInputData.value += data;
    }

})
}