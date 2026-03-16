const schedule = {

1:{

"Понедельник":[
{time:"09:40 - 11:10",subject:"Бухгалтерский учет",teacher:"Бахмарева Н.В.",room:"Л607",icon:"📊"},
{time:"11:30 - 13:00",subject:"Бухгалтерский учет",teacher:"Бахмарева Н.В.",room:"Л607",icon:"📊"},
{time:"13:30 - 15:00",subject:"Интернет-программирование",teacher:"Шуткина Е.В.",room:"Н503",icon:"💻"},
{time:"15:10 - 16:40",subject:"Физическая культура",teacher:"Лозовая М.А.",room:"Спортзал",icon:"🏃"}
],

"Вторник":[
{time:"13:30 - 15:00",subject:"Интернет-программирование",teacher:"Шуткина Е.В.",room:"С3 602",icon:"💻"},
{time:"15:10 - 16:40",subject:"Интернет-программирование",teacher:"Шуткина Е.В.",room:"С3 602",icon:"💻"}
],

"Среда":[
{time:"13:30 - 15:00",subject:"Проектный практикум",teacher:"Шуткина Е.В.",room:"С3 602",icon:"🛠"},
{time:"15:10 - 16:40",subject:"Проектный практикум",teacher:"Шуткина Е.В.",room:"С3 602",icon:"🛠"}
],

"Четверг":[
{time:"15:10 - 16:40",subject:"Разработка программных приложений",teacher:"Вайтекунене Е.Л.",room:"Л517",icon:"🧑‍💻"},
{time:"16:50 - 18:20",subject:"Разработка программных приложений",teacher:"Вайтекунене Е.Л.",room:"Л517",icon:"🧑‍💻"}
],

"Пятница":[
{time:"08:00 - 09:30",subject:"Проектный практикум",teacher:"Романов К.В.",room:"Н512",icon:"🛠"},
{time:"09:40 - 11:10",subject:"Проектный практикум",teacher:"Романов К.В.",room:"Н512",icon:"🛠"},
{time:"11:30 - 13:00",subject:"Проектный практикум",teacher:"Шуткина Е.В.",room:"Л611",icon:"🛠"},
{time:"13:30 - 15:00",subject:"Проектный практикум",teacher:"Шуткина Е.В.",room:"Л611",icon:"🛠"}
]

},

2:{

"Понедельник":[
{time:"11:30 - 13:00",subject:"Интернет-программирование",teacher:"Масюк М.А.",room:"Л517",icon:"💻"},
{time:"13:30 - 15:00",subject:"Деловой иностранный язык",teacher:"Хворостова К.М.",room:"Н504",icon:"🌍"},
{time:"15:10 - 16:40",subject:"Физическая культура",teacher:"Лозовая М.А.",room:"Спортзал",icon:"🏃"}
],

"Вторник":[
{time:"18:30 - 20:00", subject:"Проектирование информационных систем (лаб.)",teacher:"Слюнина А.Ю.",room:"Н605",icon:"🗂"},
{time:"20:10 - 21:40", subject:"Проектирование информационных систем (лаб.)",teacher:"Слюнина А.Ю.",room:"Н605",icon:"🗂"}
],

"Среда":[
{time:"09:40 - 11:10",subject:"Проектный практикум",teacher:"Филюшина Е.В.",room:"С3 603",icon:"🛠"},
{time:"11:30 - 13:00",subject:"Проектный практикум",teacher:"Филюшина Е.В.",room:"С3 603",icon:"🛠"}
],

"Четверг":[
{time:"09:40 - 11:10",subject:"Бухгалтерский учет",teacher:"Бахмарева Н.В.",room:"Л607",icon:"📊"},
{time:"11:30 - 13:00",subject:"Бухгалтерский учет",teacher:"Бахмарева Н.В.",room:"Л607",icon:"📊"},
{time:"13:30 - 15:00",subject:"Деловой иностранный язык",teacher:"Хворостова К.М.",room:"Л604",icon:"🌍"}
],

"Пятница":[
{time:"16:50 - 18:20", subject:"Разработка программных приложений в экономике (лаб.)",teacher:"Болсуновский К.К.",room:"Н503",icon:"🧑‍💻"},
{time:"18:30 - 20:00", subject:"Разработка программных приложений в экономике (лаб.)",teacher:"Болсуновский К.К.",room:"Н503",icon:"🧑‍💻"},
{time:"20:10 - 21:40", subject:"Разработка и стандартизация программных средств и ИТ (лаб.)",teacher:"Антамошкин О.А.",room:"Н503",icon:"📚"}
]

}

};


function getCurrentDay(){
const days=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"];
return days[new Date().getDay()];
}

function showWeek(week){

document.querySelectorAll("button").forEach(btn=>btn.classList.remove("active"));
document.querySelectorAll("button")[week-1].classList.add("active");

const container=document.getElementById("schedule");
container.innerHTML="";

const today=getCurrentDay();

const days=schedule[week];

for(let day in days){

let todayClass=day===today?"day today":"day";

let html=`<div class="${todayClass}">
<h2>${day}</h2>`;

days[day].forEach(lesson=>{

let now=new Date();
let start=lesson.time.split(" - ")[0];
let end=lesson.time.split(" - ")[1];

let startTime=new Date();
let endTime=new Date();

startTime.setHours(start.split(":")[0],start.split(":")[1]);
endTime.setHours(end.split(":")[0],end.split(":")[1]);

let currentClass="lesson";

if(now>=startTime && now<=endTime){
currentClass="lesson current";
}

html+=`
<div class="${currentClass}">
<div class="icon">${lesson.icon}</div>

<div class="lesson-info">
<div class="subject">${lesson.subject}</div>
<div class="teacher">${lesson.teacher}</div>
<div class="room">${lesson.room}</div>
</div>

<div class="time">${lesson.time}</div>
</div>
`

})

html+="</div>";

container.innerHTML+=html;

}

}

showWeek(1);


if('serviceWorker' in navigator){
navigator.serviceWorker.register('sw.js');
}