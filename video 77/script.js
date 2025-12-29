function createCard(title, cName, views, monthsOld, duration, thumbnail) {
    let viewstr
    if (views < 100000) {
        let viewstr = views / 1000 + "K"
    }
    else if (views < 100000) {
        let viewstr = views / 1000000 + "M"

    }
    else {
        let viewstr = views / 1000 + "K"

    }

    let html = ` <div class="card">
        <div class="image">
            <img src="${thumbnail}"
                alt="">
                <div class="capsule">${duration}</div>
        </div>
        <div class="text">
            <h1>${title} <h1>
            <p>${cName} . ${viewstr} views . ${monthsOld} month ago</p>
        </div>
    </div>`
    document.querySelector(".container").innerHTML = document.querySelector(".container").innerHTML + html
}

createCard("Introduction to backend | sigma web dev video #2", "codeWithHarry", 56000, 7, "31.22", "https://i.ytimg.com/vi/tVzUXW6siu0/hqdefault.jpg?sqp=-oaymwEmCKgBEF5IWvKriqkDGQgBFQAAiEIYAdgBAeIBCggYEAIYBjgBQAE=&rs=AOn4CLB6VzxANxt3dHm91HW9lLfDlxvmuA")