let button = document.getElementById("btn")

button.addEventListener("dblclick",()=>{
    alert("i was clicked")
    document.body.querySelector(".box").innerHTML = "lol you fucked"
})

button.addEventListener("contextmenu",()=>{
    alert("Dont hack us via right click please")
  
})
document.addEventListener("keydown",(e)=>{
    console.log(e, e.key)
  
})