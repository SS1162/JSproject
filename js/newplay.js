const light = document.querySelectorAll(".light")
//console.log(light)
//console.log(light[2])
const button = document.querySelector(".button")
//console.log(button)
const life = document.querySelector(".life")
//console.log(life)
const reaspon = document.querySelector(".reaspon")
reaspon.classList.add("loding")
let rubitcount = 0
let res = []
let flag = true
let resindex = 0
let maxresindex = 0
button.addEventListener("click", e => {
    reaspon.classList.remove("loding")
    if (flag === false) {
        reaspon.classList.remove("gameover")
        flag = true
    }
    rubitcount = 3
    life.innerHTML = ''
    for (let i = 0; i < rubitcount; i++) {
        rubit = document.createElement("div")
        rubit.classList.add("rubit")
        life.append(rubit)
        //console.log("add rubit")
    }
    res = []
    const rand = Math.floor(Math.random() * 4)
    //console.log(rand)
    res.push(light[rand])
    //console.log(res)
    let audio3 = new Audio("../audio/buzzer-or-wrong-answer-20582.mp3")
    //console.log(audio3)
    switch (res[0]) {
        case light[0]:
            audio3 = new Audio("../audio/do.mp3")
            audio3.play()
            console.log("1")
            break;
        case light[1]:
            audio3 = new Audio("../audio/fa.mp3")
            audio3.play()
            console.log("2")
            break;

        case light[2]:
            audio3 = new Audio("../audio/mi.mp3")
            audio3.play()
            console.log("3")
            break;

        case light[3]:
            audio3 = new Audio("../audio/re.mp3")
            audio3.play()
            console.log("4")
            break;
    }
    // audio3.play()
    //console.log(audio3)
    res[0].style.filter = "brightness(1.5)"
    setTimeout(() => {
        
        res[0].style.filter = "brightness(1)"
        audio3.pause()
        //console.log(audio3)
    }, 400)
})

for (let i = 0; i < 4; i++) {
    light[i].addEventListener("click", e => {
        //console.log("click"+light[i]+i)
        //console.log(i)
        let audio2 = new Audio("../audio/buzzer-or-wrong-answer-20582.mp3")

        switch (e.currentTarget) {
            case light[0]:
                audio2 = new Audio("../audio/do.mp3")
                audio2.play()
                //console.log("1")
                break;
            case light[1]:
                audio2 = new Audio("../audio/fa.mp3")
                audio2.play()
                //console.log("2")
                break;

            case light[2]:
                audio2 = new Audio("../audio/mi.mp3")
                audio2.play()
                //console.log("3")
                break;

            case light[3]:
                audio2 = new Audio("../audio/re.mp3")
                audio2.play()
                //console.log("4")
                break;
        }

        light[i].style.filter = "brightness(1.5)"
        setTimeout(() => {
            light[i].style.filter = "brightness(1)"
            audio2.pause()
        }, 400)

        setTimeout(() => {
            // console.log("chek timing")
        }, 600)

        if (light[i] === res[resindex]) {
            //console.log("light mach res")
            if (maxresindex < resindex) {
                maxresindex = resindex
            }
            resindex++
            if (resindex === res.length) {
                resindex = 0
                const rand = Math.floor(Math.random() * 4)
                //console.log(rand)
                res.push(light[rand])
                //console.log(res)
                setTimeout(() => {
                    //console.log("chek timing")
                    activateOneByOne(res)
                }, 1600)

            }
        }
        else {



            //console.log("light  dont mach res")
            rubitcount--
            if (rubitcount === -1) {


                const session = JSON.parse(sessionStorage.getItem("currentUser"))
                //console.log(session)
                //console.log(maxresindex)
                if (session["score"] < maxresindex) {
                    //console.log(resindex)
                    session["score"] = maxresindex
                    //console.log(session)
                    sessionStorage.setItem("currentUser", JSON.stringify(session))
                    const local = JSON.parse(localStorage.getItem("users"))
                    const name = session["name"]
                    const map = local.map(obj => {
                        if (obj["name"] === name) {

                            obj["score"] = maxresindex
                            console.log(obj)
                        }
                        console.log(obj)
                        return obj
                    })
                    console.log(map)
                    localStorage.setItem("users", JSON.stringify(map))
                }

                const reaspon = document.querySelector(".reaspon")
                reaspon.classList.add("gameover")
                flag = false
            }
            else {
                const audio = new Audio("../audio/buzzer-or-wrong-answer-20582.mp3")
                audio.play()
                life.innerHTML = ''
                //console.log(life)
                for (let i = 0; i < rubitcount; i++) {
                    rubit = document.createElement("div")
                    rubit.classList.add("rubit")
                    life.append(rubit)
                    //console.log("add rubit")
                }
                setTimeout(() => {
                    //console.log("chek timing")
                    audio.pause()
                    activateOneByOne(res)
                }, 2600)
            }

            resindex = 0


        }








    })
}

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
async function activateOneByOne(res, duration) {
    for (let j = 0; j < res.length; j++) {
        res[j].style.filter = "brightness(1.5)"
        let audio2 = new Audio("../audio/buzzer-or-wrong-answer-20582.mp3")

        switch (res[j]) {
            case light[0]:
                audio2 = new Audio("../audio/do.mp3")
                audio2.play()
                //console.log("1")
                break;
            case light[1]:
                audio2 = new Audio("../audio/fa.mp3")
                audio2.play()
                //console.log("2")
                break;

            case light[2]:
                audio2 = new Audio("../audio/mi.mp3")
                audio2.play()
                //console.log("3")
                break;

            case light[3]:
                audio2 = new Audio("../audio/re.mp3")
                audio2.play()
                //console.log("4")
                break;
        }
        await delay(400);
        res[j].style.filter = "brightness(1)"
        audio2.pause()
        await delay(300);
    }
}