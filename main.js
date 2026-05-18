let hours=document.querySelector(".hours")
let minutes=document.querySelector(".minutes")
let seconds=document.querySelector(".seconds")

function updateTime() {
    let date=new Date()
    let hoursNow=date.getHours()
    let minutesNow=date.getMinutes()
    let secondsNow=date.getSeconds()
    let hoursDeg=(hoursNow / 12) * 360
    let minutesDeg=(minutesNow / 60) * 360
    let secondsDeg=(secondsNow / 60) * 360
    hours.style.transform=`rotate(${hoursDeg}deg)`
    minutes.style.transform=`rotate(${minutesDeg}deg)`
    seconds.style.transform=`rotate(${secondsDeg}deg)`
}

setInterval(updateTime , 1000);