//fetch API - application programming interface
const URL = "https://cat-fact.herokuapp.com/facts"
const fact = document.querySelector("#fact")
const btn = document.querySelector("#btn")


//Understanding Terms

//Ajax is Asynchronous JS & xml
//JSON is Java Script Object Notation
//json
//AJAJ is Asynchronous JS & JSON


    const getFacts=async()=>{
        
        console.log("getting Data....")
        let response = await fetch(URL)
        console.log(response)//json
        let data = await response.json()
       console.log(data[0].text)
        fact.innerText = data[1].text
    }

function getFacts(){
    fetch(URL).then((response)=>{
        return response.json()
    }).then((data)=>{
        console.log(data)
        fact00.innerText = data[2].text
    })
}


    btn.addEventListener("click",getFacts)
    

        //Requests & Response

//https verbs(get,post,put,head,delete,connect,etc.)




