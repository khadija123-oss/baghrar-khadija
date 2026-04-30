let alarmTime = "";
let alarmPlaying = false;

// تعمير الدقائق
const minuteSelect = document.getElementById("minute");
for (let i = 0; i < 60; i++) {
  let option = document.createElement("option");
  let val = i < 10 ? "0" + i : i;
  option.value = val;
  option.textContent = val;
  minuteSelect.appendChild(option);
}

// تحديث الساعة
function updateClock() {
  const now = new Date();

  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  let ampm = hours >= 12 ? "PM" : "AM";

  hours = hours % 12;
  if (hours === 0) hours = 12;

  // format
  hours = hours < 10 ? "0" + hours : hours;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;

  const currentTime = hours + ":" + minutes + " " + ampm;

  document.getElementById("clock").innerText =
    hours + ":" + minutes + ":" + seconds + " " + ampm;

  // تحقق من alarm
  if (alarmTime === currentTime && !alarmPlaying) {
    let sound = document.getElementById("alarmSound");
    sound.play();
    alarmPlaying = true;
  }
}

// تشغيل الساعة
setInterval(updateClock, 1000); 
if (alarmTime === currentTime && !alarmPlaying)   
    {
  let sound = document.getElementById("alarmSound");
  sound.play();
  alarmPlaying = true; 
    }

// تعيين alarm
function setAlarm() {
  let hour = document.getElementById("hour").value;
  let minute = document.getElementById("minute").value;
  let ampm = document.getElementById("ampm").value;

  if (hour === "") {
    alert("دخل الساعة!");
    return;
  }

  if (hour < 10) hour = "0" + hour;

  alarmTime = hour + ":" + minute + " " + ampm;
  alarmPlaying = false;

  alert("Alarm set for " + alarmTime);
}

// إيقاف الصوت
function stopAlarm() {
  let sound = document.getElementById("alarmSound");
  sound.pause();
  sound.currentTime = 0;
  alarmPlaying = false;
}