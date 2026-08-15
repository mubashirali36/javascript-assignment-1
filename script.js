// document.getElementById("heading3").innerHTML  = '<span class="text-primary">javascript</span>'

document.getElementById("heading3").innerHTML = "<span>javascript</span>";

document.getElementById("heading3").style.color = "red";
document.getElementById("heading3").style.backgroundColor = "orange";
document.getElementById("heading3").style.display = "flex";
document.getElementById("heading3").style.justifyContent = "center";
document.getElementById("heading3").style.marginTop = "50px";


// document.getElementById("heading1").innerText = "Mubashir Ali"
// document.getElementById("heading1").innerHTML = "Mubashir Ali"

// // only changing for style color heading 2
// document.getElementById('heading2').style.color = "green"


const date = new Date()
document.getElementById("btn1").onclick=function(){
document.getElementById("heading1").innerHTML = "Mubashir Ali"
// only changing for style color heading 2
document.getElementById('heading2').style.color = "green"
document.getElementById("heading3").innerHTML = "<span>javascript cours</span>";
document.getElementById("heading4").innerHTML=date
document.getElementById("heading4").style.color="red"
document.getElementById("heading4").style.fontSize="20px"
console.log(date)
// document.write("kahtarnak function ha ")//docoment .wriute 

}

document.getElementById("btn-on").onclick =function(){
    document.getElementById("bulb").src="https://www.w3schools.com/js/pic_bulbon.gif"
    document.body.style.backgroundColor ="white"
    document.getElementById("btn2").style.backgroundColor="green"
}
document.getElementById("btn-of").onclick =function(){
    document.getElementById("bulb").src="https://www.w3schools.com/js/pic_bulboff.gif"
    document.body.style.backgroundColor ="black"
    document.getElementById("btn2").style.backgroundColor="green"
}

document.getElementById("btn2").onclick =function(){
  document.body.style.backgroundColor="green"
  document.getElementById("btn2").style.backgroundColor="black"
}