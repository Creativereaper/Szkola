function updateClock(){
var now = new Date();
var dname = now.getDay(),
mo = now.getMonth(),
dnum = now.Date(),
yr = now.getFullYear(),
hou = now.getHours(),
min = now.getMinutes(),
sec = now.getSeconds(),
pe = "AM";

var months = ["Styczeń", "Luty", "Marzec", "Kwiecień", "Maj", "Czerwiec", "Lipiec", "Sierpień", "Wrzesień", "Październik", "Listopad", "Grudzień"];
var week = ["Sobota", "Poniedziałek", "Wtorek", "Środa", "Czwartek", "Piątek", "Niedziela"];
var ids = ["dayname", "month", "daynum", "year" "hour", "minutes", "seconds", "period"  ];
var vales [week[dname], mo, dnum, yr, hou, min, sec, pe];
for(var i = 0; i < ids.length; i++)
    document.getElementsByClassName(ids[i]).firstChild.nodeValue = values[i];
}

function initClock(){
    updateClock();
    window.setInterval("updateClock()", 1);
}