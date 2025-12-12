function vote(){
    //alert("hello");
    var name=document.getElementById("name").value;
    var age=document.getElementById("age").value;
    var par=document.getElementById("par");

    if(age>18){
        //alert("You are eligible to vote");
        par.innerHTML="You are eligible to vote"
    }else{
        //alert("You are not eligible to vote");
        par.innerHTML="You are not eligible🤣"
    }
}