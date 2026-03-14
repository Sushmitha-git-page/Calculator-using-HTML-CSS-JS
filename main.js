const buttonsel=document.querySelectorAll("button")
const resultvalue=document.getElementById("result")
for(let i=0;i<buttonsel.length;i++){
    buttonsel[i].addEventListener("click",()=>{
        const buttonvalue=buttonsel[i].textContent;
        if(buttonvalue=="C"){
            clearresult();
        }else if(buttonvalue=="="){
            calculationresult();
        }else{
            appendvalue(buttonvalue);
        }
    });
}
function clearresult(){
     resultvalue.value=" ";
}
function calculationresult(){
     resultvalue.value=eval(resultvalue.value)
}
function appendvalue(buttonvalue){
     resultvalue.value+=buttonvalue
}