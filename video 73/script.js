function createCard(title, cName, views, monthsOld, duration, thumbnail){
    // Finish this function
}

function createCard(title,cName, views, monthsOld, duration, thumbnail){
    // title = "Installing VS Code & How the website Works | Sigma Webdevelopment Course - Tutorial #1";
 
    // cName = "CodeWithHarry"
 
    // monthsOld = "7 months ago"
    // thumbnail = "https://i.ytimg.com/vi/tVzUXW6siu0/hqdefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLACwWOixJVrKLFindK92kYMgTcQbw"
    views = 90000
    if(views < 999){
        views = views
    } else if (views <= 900000 ) {
        views = Math.floor((views / 1000)) + "K"
    } else if (views >1000000){
        views = Math.floor(views / 1000000) + "M"
    }

    let html = `<div class="container">
    <div class="box">
     <img src="${thumbnail}">
     <span></span>
    </div>
    <div class="content">
        <h1 class = "title">${title}</h1>
        <h3 class = "cName">${cName}</h3>
        <h3>|</h3>
        <h3 class="views">${views}</h3>
        <h3>|</h3>
        <h3 class = "monthsOld">${monthsOld}</h3>
    </div>
    
</div>`
    document.querySelector("body").innerHTML = document.querySelector("body").innerHTML + html
}






createCard("Installing VS Code & How the website Works | Sigma Webdevelopment Course - Tutorial #1", "CodeWithHarry", 560000, 7, "31:22", "https://i.ytimg.com/vi/tVzUXW6siu0/hqdefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLACwWOixJVrKLFindK92kYMgTcQbw")