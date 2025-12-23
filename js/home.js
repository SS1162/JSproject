const gif = document.querySelectorAll(".gif")
for (let i = 0; i < gif.length; i++) {
    if (i !== 2) {
        gif[i].addEventListener("mouseenter", (e) => {
            gif[i].innerHTML = ""
            const div = document.createElement("div")
            div.classList.add("comingSoon")
            gif[i].append(div)



        })
        gif[i].addEventListener("mouseleave", e => {
            gif[i].innerHTML = ""
            const button = document.createElement("button")
            button.textContent = "שחק"
            gif[i].append(button)
        })
    }
}
gif[2].addEventListener("mouseenter", e => {
    const session = JSON.parse(sessionStorage.getItem("currentUser"))
   
    const score = session["score"]
    const name = session["name"]
    gif[2].innerHTML = ""
    const div = document.createElement("div")
    div.classList.add("simonBord")
    div.textContent = `hi ${name}\n your max score is:\n${score}`
    gif[2].append(div)
    

})
gif[2].addEventListener("mouseleave", e => {

    gif[2].innerHTML = ""
    const button = document.createElement("button")
    button.textContent = "שחק"
    gif[2].append(button)

})