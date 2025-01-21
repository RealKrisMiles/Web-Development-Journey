function countVowels(str){
    let count = 0
    
    for (let i = 0; i < str.length; i++) {
        if(str[i]=="a"){
            console.log(str[i])
            count++
        }else if(str[i]=="e"){
            console.log(str[i])
            count++
        }else if(str[i]=="i"){
            console.log(str[i])
            count++
        }else if(str[i]=="o"){
            console.log(str[i])
            count++
        }else if(str[i]=="u"){
            console.log(str[i])
            count++
        }else{
            
        }
    
    } 
        console.log(count)
  }   
   


console.log(countVowels("rajathkrishnaprabhu"))
let count = 0
function countVowels(str){
    for (const key of str ) {
        if(key=="a"||key=="e"||key=="i"||key=="o"||key=="u"){
            console.log(key)
            count++
        }
        
    }
// }
