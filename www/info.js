/* Hadija & Fox Academy — почта для вопросов, адрес сайта с политикой и уведомление родителя перед созданием аккаунта.
   Пустой адрес не показывается. LETTER: адрес скрипта, который присылает родителю копию согласия, пустой: письма нет. Если смысл уведомления меняется, увеличьте ver: номер сохраняется вместе с согласием. */
(function(){
"use strict";
var MAIL = "", POLICY = "https://hadija-academy.web.app/", VER = 1, LETTER = "";
var ROW = {ru:["Вопросы и помощь","Политика конфиденциальности"], uz:["Savollar va yordam","Maxfiylik siyosati"], en:["Questions and help","Privacy policy"], tg:["Саволҳо ва кӯмак","Сиёсати махфият"], kk:["Сұрақтар және көмек","Құпиялық саясаты"], ar:["الأسئلة والمساعدة","سياسة الخصوصية"], fr:["Questions et aide","Politique de confidentialité"], es:["Preguntas y ayuda","Política de privacidad"], pt:["Dúvidas e ajuda","Política de privacidade"]};
/* текст уведомления, редакция 1. На остальных языках меню пока английский: перевод должен проверить носитель */
var N = {
 ru:["Прочитайте, прежде чем согласиться",
  "Аккаунт необязателен, играть можно и без него. Чтобы хранить успехи вашего ребёнка в облаке, нам нужно ваше согласие. Без него мы ничего не отправляем.",
  "Мы получим вашу почту и данные для входа. Они нужны, чтобы вы могли войти.",
  "Мы получим успехи ребёнка: уроки, даты занятий, звёзды, монеты, слова, число верных и неверных ответов, достижения, уровни, вещи и комнаты «Моего мира», открытые сундуки. Они нужны, чтобы перенести их на другой телефон.",
  "Имя, класс и голос ребёнка мы не получаем.",
  "Данные хранит для нас Google: успехи в Германии, почту и вход в США. Мы их не продаём и не публикуем.",
  "Чтобы согласиться, поставьте галочку, создайте аккаунт и подтвердите почту. Отозвать согласие можно в любой момент: удалите аккаунт в приложении", " или напишите на {m}"],
 uz:["Rozilik berishdan oldin o‘qing",
  "Akkaunt majburiy emas, usiz ham o‘ynash mumkin. Farzandingiz yutuqlarini bulutda saqlash uchun roziligingiz kerak. Usiz biz hech narsa yubormaymiz.",
  "Sizning pochtangiz va kirish ma’lumotlaringizni olamiz. Ular akkauntga kirish uchun kerak.",
  "Bolaning yutuqlarini olamiz: darslar, mashg‘ulot sanalari, yulduzlar, tangalar, so‘zlar, to‘g‘ri va noto‘g‘ri javoblar soni, muvaffaqiyatlar, darajalar, «Mening dunyom»dagi narsalar va xonalar, ochilgan sandiqlar. Ular boshqa telefonga o‘tkazish uchun kerak.",
  "Bolaning ismi, sinfi va ovozini olmaymiz.",
  "Ma’lumotlarni biz uchun Google saqlaydi: yutuqlar Germaniyada, pochta va kirish AQShda. Biz ularni sotmaymiz va e’lon qilmaymiz.",
  "Rozi bo‘lsangiz, belgi qo‘ying, akkaunt yarating va pochtangizni tasdiqlang. Rozilikni istalgan payt qaytarib olish mumkin: ilovada akkauntni o‘chiring", " yoki {m} manziliga yozing"],
 en:["Please read before you agree",
  "An account is optional, and the app works without one. We need your consent to keep your child’s progress in the cloud. Without it we send nothing.",
  "We will receive your email and sign-in data, so that you can sign in.",
  "We will receive your child’s progress: lessons, study dates, stars, coins, words, the number of right and wrong answers, achievements, levels, “My world” items and rooms, and opened chests. We use it to move progress to another phone.",
  "We do not receive the child’s name, grade or voice.",
  "Google stores the data for us: progress in Germany, email and sign-in in the USA. We do not sell or publish it.",
  "To agree, tick the box, create the account and confirm your email. You can withdraw consent at any time: delete the account in the app", " or write to {m}"]
};
/* страница политики: русская, узбекская, для остальных языков английская */
function pol(l){ return POLICY && POLICY + (l === "ru" ? "privacy-ru.html" : l === "uz" ? "privacy.html" : "privacy-en.html"); }
function row(l){ return ROW[l] || ROW.en; }
function link(l){ return POLICY ? '<a class="abp" href="' + pol(l) + '">' + row(l)[1] + '</a>' : ""; }
window.Info = {mail:MAIL, policy:POLICY, ver:VER, letter:LETTER, lang:function(l){ return N[l] ? l : "en"; }, link:link,
  notice:function(l){ var k = N[l] ? l : "en", t = N[k]; return '<div class="abn" id="abn" lang="' + k + '" dir="ltr"><b>' + t[0] + '</b>' + t.slice(1, 6).map(function(x){ return '<p>' + x + '</p>'; }).join("") + '<p>' + t[6] + (MAIL ? t[7].replace("{m}", MAIL) : "") + '.</p>' + (POLICY ? '<p>' + link(k) + '</p>' : "") + '</div>'; },
  /* строки внизу раздела «Для родителей» */
  rows:function(l){ return (MAIL ? '<a class="opt abl" data-nt="1" href="mailto:' + MAIL + '"><span>✉️</span><span><b>' + row(l)[0] + '</b><small><bdi>' + MAIL + '</bdi></small></span></a>' : "") + (POLICY ? '<a class="opt abl" data-nt="1" href="' + pol(l) + '"><span>📄</span><b>' + row(l)[1] + '</b></a>' : ""); }};
})();
