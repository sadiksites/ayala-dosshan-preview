const ru={ng:"Галерея",galT:"Фотогалерея",galP:"Праздники, занятия и повседневные моменты в нашем детском саду.",galMore:"Больше фото — в Instagram",brand:"Ясли-сад «Аяла»",n1:"О нас",n2:"Группы",n3:"Видео",n4:"Заявка",n5:"Контакты",
tagl:"Забота · Доброта · Развитие",h1:"Ясли-сад «Аяла»",org:"ТОО «DOSSHAN» ясли-сад «Аяла»",
lead:"Ясли-сад нового современного образца в селе Карауылкелды, Байганинский район, Актюбинская область. Удобная и уютная среда для воспитания и будущего детей.",
c1:"🍲 3-разовое питание",c2:"📹 Видеонаблюдение",c3:"👩‍🏫 Опытные специалисты",c4:"💛 Оздоровительные мероприятия",
aT:"О нас",aP:"Ясли-сад «Аяла» открыт 24 апреля 2025 года. Это один из детских садов нового современного образца. Сад рассчитан на 61 место. Здесь создана удобная и уютная среда для воспитания и будущего детей.",
st1:"дата открытия",st2:"мест",st3:"группы",st4v:"Казахский",st4:"язык обучения",
a1:"3-разовое питание",a1d:"Дети получают питание три раза в день.",a2:"Оздоровительные мероприятия",a2d:"Проводятся оздоровительные мероприятия для укрепления здоровья детей.",a3:"Опытные специалисты",a3d:"С детьми работают опытные специалисты.",a4:"Видеонаблюдение",a4d:"Система видеонаблюдения установлена повсюду.",
dirL:"И.о. заведующей",
gT:"Наши группы",gP:"В детском саду три группы, язык обучения — казахский.",
g1:"Младшая группа «Болашақ»",g1a:"2 года",g2:"Средняя группа «Келешек»",g2a:"3 года",g3:"Старшая группа «Жеткіншек»",g3a:"4–5 лет",gl:"Язык обучения: казахский",
hL:"Режим работы",
vT:"Видео",vP:"Повседневная жизнь и мероприятия нашего детского сада — в нашем Instagram.",
vr1:"Группа «Жеткіншек» — День Независимости",vr2:"«Мейірім әлемді құтқарады» — младшая группа",vr3:"Мероприятие ко Дню Независимости",
apT:"Оставить заявку",apP:"Заполните форму — сообщение откроется в WhatsApp уже готовым.",l1:"ФИО родителя",l2:"Телефон",l3:"Имя и возраст ребёнка",l4:"Группа",o0:"Выберите",l5:"Комментарий",send:"Отправить через WhatsApp",
cT:"Контакты",cN:"Официальное название",cA:"Адрес",addr:"Актюбинская область, Байганинский район, с. Карауылкелды, ул. Асау батыра, 8",cP:"Телефон / WhatsApp",
rqT:"Реквизиты",bin:"БИН",lic:"Лицензия",map:"Открыть на карте 2ГИС",brand2:"Ясли-сад «Аяла» · село Карауылкелды"};
const kk={};document.querySelectorAll("[data-i]").forEach(e=>{if(!(e.dataset.i in kk))kk[e.dataset.i]=e.innerHTML});let L="kk";
const titles={kk:"«Аяла» бөбекжай-балабақшасы — Қарауылкелді ауылы",ru:"Ясли-сад «Аяла» — село Карауылкелды"};
function set(l){L=l;const d=l=="ru"?ru:kk;document.documentElement.lang=l;document.querySelectorAll("[data-i]").forEach(e=>{if(d[e.dataset.i]!=null)e.innerHTML=d[e.dataset.i]});document.title=titles[l];document.querySelectorAll(".lang button").forEach(b=>b.classList.toggle("on",b.dataset.l==l));try{localStorage.ayalaLang=l}catch(e){}}
document.querySelectorAll(".lang button").forEach(b=>b.onclick=()=>set(b.dataset.l));
try{const q=new URLSearchParams(location.search).get("lang");if(q=="ru"||q=="kk")set(q);else if(localStorage.ayalaLang=="ru")set("ru")}catch(e){}
document.getElementById("y").textContent=new Date().getFullYear();
const nav=document.getElementById("nav"),tg=document.getElementById("tg");tg.onclick=()=>{const o=nav.classList.toggle("open");tg.setAttribute("aria-expanded",o)};nav.querySelectorAll("a").forEach(a=>a.onclick=()=>nav.classList.remove("open"));
document.getElementById("f").onsubmit=e=>{e.preventDefault();const f=e.target,v=k=>f[k].value.trim();
const gname=f.g.value?(L=="ru"?ru[f.g.value]:kk[f.g.value]).replace(/^(Младшая|Средняя|Старшая) группа /,"Группа ").replace(/ (кіші|ортаңғы|ересек) тобы$/,""):"";
const t=L=="ru"?["Здравствуйте! Хочу оставить заявку в ясли-сад «Аяла».","Родитель","Телефон","Ребёнок","Группа","Комментарий"]:["Сәлеметсіз бе! «Аяла» бөбекжай-балабақшасына өтініш қалдырғым келеді.","Ата-ана","Телефон","Бала","Топ","Пікір"];
let m=`${t[0]}\n${t[1]}: ${v("n")}\n${t[2]}: ${v("p")}\n${t[3]}: ${v("ch")}`+(gname?`\n${t[4]}: ${gname}`:"")+(v("m")?`\n${t[5]}: ${v("m")}`:"");
window.open("https://wa.me/77072802493?text="+encodeURIComponent(m),"_blank")};

const lb=document.getElementById("lb");document.querySelectorAll(".gal img").forEach(i=>i.onclick=()=>{lb.querySelector("img").src=i.src;lb.querySelector("img").alt=i.alt;lb.classList.add("on")});lb.onclick=()=>lb.classList.remove("on");
document.addEventListener("keydown",e=>{if(e.key=="Escape")lb.classList.remove("on")});
const _set=set;set=function(l){_set(l);document.querySelectorAll(".gal img").forEach(i=>{i.alt=l=="ru"?i.dataset.altRu:i.dataset.altKk})};if(L=="ru")set("ru");
