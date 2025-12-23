
const buttomSubmit = document.querySelector("form")
console.log(buttomSubmit)
buttomSubmit.addEventListener("submit", e => {
    console.log("cvfbgnhm,")
    const name = document.querySelector("#name")
    const passwerd = document.querySelector("#password")
    let temp = []
    let flag = false
    temp = localStorage.getItem("users")
    if (temp !== null) {

        temp = JSON.parse(temp)
        for (let i = 0; i < temp.length; i++) {

            if (temp[i]["name"] === name.value) {
                if (temp[i]["passwerd"] === passwerd.value) {
                    e.preventDefault()
                    obj = { name: name.value, score: temp[i]["score"]}
                    sessionStorage.setItem("currentUser", JSON.stringify(obj))
                    window.location.href = "../html/home.html"
                    alert(`ברוך שובך 🤗😍 ${name.value}`)
                    flag = true
                    break
                }
                else{
                    alert("אופססס🙄🙄\n הסיסמה שגויה נסה שוב")
                    flag = true
                    break
                }
            }
        }

    }
    if (flag === false) {
        alert("אופססס😟 \n שם משתמש לא קיים במערכת")
    }

})