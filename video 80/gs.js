class User{
    constructor(name){
        this.name = name
    }
    get name(){
        return this._name
    }

    set name(value){
        if(value.length < 4){
            alert(`name is short`)
            return
        }
        this._name = value
    }
}

let user = new User("kris")
console.log(user.name)

user.name = "harry"
console.log(user.name)