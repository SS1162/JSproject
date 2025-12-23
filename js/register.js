const buttomSubmit = document.querySelector("form")

buttomSubmit.addEventListener("submit", e => {

    const name = document.querySelector("#name")
    const passwerd = document.querySelector("#password")
    const confrimPasswerd = document.querySelector("#confrime_password")
    if (passwerd.value !== confrimPasswerd.value) {
        alert("אופס הסיסמאות לא תואמות😉")

    }
    else {
        let temp = []
        temp = localStorage.getItem("users")
        if (temp !== null) {
            temp = JSON.parse(temp)
        }
        else {
            temp = []
        }
        console.log(temp)
        let flag = false
        for (let i = 0; i < temp.length; i++) {
            if (temp[i]["name"] === name.value) {
                alert("אופססססס🥴\n המשתמש קיים במערכת \n החלף שם משתמש או העבור לכניסה")
                flag = true
                break
            }
        }
        if (flag === false) {
            alert(`שלום ${name.value} נרשמת בהצלחה😁😀`)
            obj = { name: name.value, passwerd: passwerd.value, score: 0 }
            console.log(obj)
            console.log(temp)
            temp.push(obj)
            localStorage.setItem("users", JSON.stringify(temp))
        }
    }



}
)