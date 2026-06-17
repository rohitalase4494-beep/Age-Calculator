const btnE1 = document.getElementById("btn")
const birthdayE1 = document.getElementById("birthday")
const resultE1 = document.getElementById("result")

function calculateAge() {
    const birthdayvalue = birthdayE1.value
    if (birthdayvalue === "") {
        alert("please enter your birth date")
    }
    else {
        const age = getAge(birthdayvalue)
        resultE1.innerText = `your Age is ${age} ${age > 1 ? "years" : "year"} old`;
    }
}

function getAge(birthdayvalue) {
    const currentDate = new Date()
    const birthDate = new Date(birthdayvalue)
    let Age = currentDate.getFullYear() - birthDate.getFullYear();
    const month = currentDate.getMonth() - birthDate.getMonth()
    if (month < 0 || (month == 0 && currentDate.getDate() < birthDate.getDate())) {
        Age--
    }
    return Age;
}
btnE1.addEventListener("click", calculateAge)