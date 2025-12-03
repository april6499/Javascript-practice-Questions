//Question 1

function change(){
let element=document.getElementsByTagName("h1");
element[0].innerText="new heading";


}

//question 2

function get(){
    let element1=document.getElementById("heading2");
    element1.innerText="this is heading";

}

// Question 3
 function myclock(){
    let date=new Date();
    let h=date.getHours();
    let m=date.getMinutes();
    let s=date.getSeconds();
    let time=h+";"+m+";"+s;

    setTimeout(()=>{
        myclock();

    },1000);


    document.getElementById("clock").innerText=time;

}
myclock(); 

//Question 4

function replace(){
    let element2=document.getElementById("heading3");
    element2.innerText="Welcome to elevation academy";

}

//Question 5

function hide(){
    let element3=document.getElementById("heading4");
    element3.innerText="";
}
