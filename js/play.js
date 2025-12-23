
const light = document.querySelectorAll(".light")
console.log(light)
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
async function activateOneByOne(res, duration) {
    for (let j = 0; j < res.length; j++) {
        s = "class" + res[j][1].toString()
        res[j][0].classList.add(s)
        await delay(1000);
        res[j][0].classList.remove(s)
        console.log(" res[j][0].classList.remove(s)")
    }
}
// rubit = document.createElement("div")
// rubit.classList.add("rubit")
const life = document.querySelector(".life")
life.innerHTML = ""
let winrub = 0
const button = document.querySelector(".button")
let res = []
button.addEventListener("click", e => {
    winrub = 3
    for (let i = 0; i < winrub; i++) {
        rubit = document.createElement("div")
        rubit.classList.add("rubit")
        life.append(rubit)
    }

    res = []//the light list

    const rand = Math.floor(Math.random() * 4)
    res.push([light[rand], rand])
    s = "class" + rand.toString()
    res[0][0].classList.add(s)
    setTimeout(() => {
        res[0][0].classList.remove(s)
    }, 500)
})
let x = 1000
let count = 0
for (let i = 0; i < 4; i++) {
    light[i].addEventListener("click", e => {
        console.log(count)
        console.log(light[i])
        const temp = light[i]
        console.log('temp.classList.add(s)')
        temp.classList.add(s)
        setTimeout(() => {
            temp.classList.remove(s)
            console.log("bgnhmjhng")
        }, 850)

        setTimeout(() => {
            x = 1000
            if (light[i] === res[count][0]) {

                //  console.log(light[i])
                if (count + 1 === res.length) {
                    // console.log("count=len")
                    count = 0
                    const rand = Math.floor(Math.random() * 4)
                    res.push([light[rand], rand])
                    console.log(res)
                    activateOneByOne(res)
                    count++
                    //another number
                }

            }
            else {
                console.log("const life = document.querySelector(")


                activateOneByOne(res)


            }
        }, x)
        if (light[i] !== res[count][0]) {
            life.innerHTML = ""

            for (let i = 0; i < winrub - 1; i++) {
                rubit = document.createElement("div")
                rubit.classList.add("rubit")
                life.append(rubit)
            }
            winrub--
            if (winrub === 0) {
                alert("game over")
                location.reload();
            }
        }
    })



}


