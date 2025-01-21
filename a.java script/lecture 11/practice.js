let Data = "secret imformation"

class User{
    constructor(name,email){
        this.name = name
        this.email = email
    }

    viewData(){
        console.log("website data",Data)
    }

}

class Admin extends User{
    constructor(name,email){
        super(name,email)
    }
    editData(){
        Data = "some new value"
    }
}

let student1 = new User("KRIS","@GMAIL")
let student2 = new User("KRISSSSS","@GMAWSDASDIL")
let student3 = new User("KRISASSDAWSD","@GFFFFFMAIL")

let admin1 = new Admin("krisu","lol")