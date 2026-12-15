(function(){
  "use strict";
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  /* появление блоков */
  function reveal(){
    var els=$$(".rv");
    if(!("IntersectionObserver" in window)){els.forEach(function(e){e.classList.add("in")});return}
    var io=new IntersectionObserver(function(en){
      en.forEach(function(x){ if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target);} });
    },{threshold:.12,rootMargin:"0px 0px -8% 0px"});
    els.forEach(function(e){io.observe(e)});
  }

  /* меню */
  function menu(){
    var b=$(".bg"), m=$(".mnav");
    if(!b||!m) return;
    b.addEventListener("click",function(){
      var on=m.classList.toggle("on");
      document.body.style.overflow=on?"hidden":"";
      b.setAttribute("aria-expanded",on?"true":"false");
    });
    $$(".mnav a").forEach(function(a){a.addEventListener("click",function(){m.classList.remove("on");document.body.style.overflow=""})});
  }

  /* типы повреждений */
  var DMG={
    crack:{t:"Трещина",d:"Самое частое повреждение после парковки и небольших ДТП. Трещину не шпаклюют сверху: пластик играет, и шпаклёвка отваливается за сезон. Мы разделываем трещину, спаиваем её по всей длине с армированием изнутри и только потом выводим поверхность.",l:["Разделка и очистка трещины","Пайка пластика с армирующей сеткой","Восстановление геометрии","Шпаклёвка, грунт, покраска в цвет"],img:"crack"},
    split:{t:"Разрыв и разлом",d:"Когда бампер разошёлся на части или не хватает куска. Собираем фрагменты на месте, восстанавливаем форму по посадочным точкам и усиливаем шов изнутри, чтобы разрыв не пошёл снова при первой же нагрузке.",l:["Сборка фрагментов и фиксация геометрии","Двусторонняя пайка и усиление шва","Восстановление утраченной формы","Покраска и сборка"],img:"weld"},
    chip:{t:"Сколы и отломанные крепления",d:"Сколы, отломанные ушки креплений, треснувшие направляющие. Восстанавливаем посадочные элементы, чтобы бампер встал ровно, без зазоров и скрипов на скорости.",l:["Оценка посадочных точек","Восстановление креплений","Проверка зазоров на автомобиле","Грунт и покраска"],img:"putty"},
    deform:{t:"Задиры и деформация",d:"Бампер цел, но есть глубокие задиры, вмятины и потёртости. Снимаем напряжение пластика, выводим поверхность и подбираем цвет, чтобы после ремонта не было видно границы перехода.",l:["Правка формы","Шлифовка и подготовка","Подбор цвета по коду и по факту","Покраска и полировка"],img:"paint"},
    missing:{t:"Утраченный фрагмент",d:"Не хватает части бампера. Восстанавливаем участок по симметрии и посадочным точкам, при необходимости донорский фрагмент от другой детали.",l:["Изготовление фрагмента","Подгонка по месту","Армирование изнутри","Финишная покраска"],img:"done"}
  };
  function dmg(){
    var root=$("#dmg"); if(!root) return;
    var tabs=$$(".dmg__tab",root), body=$("#dmgBody",root);
    function show(k){
      var d=DMG[k]||DMG.crack;
      tabs.forEach(function(t){t.classList.toggle("on",t.getAttribute("data-d")===k)});
      body.innerHTML='<h3>'+d.t+'</h3><p>'+d.d+'</p><ul class="incl" style="margin-top:14px">'+d.l.map(function(x){return "<li>"+x+"</li>"}).join("")+'</ul><div class="dmg__fig"><img src="assets/img/'+d.img+'.jpg" alt="'+d.t+'" loading="lazy"></div>';
    }
    tabs.forEach(function(t){t.addEventListener("click",function(){show(t.getAttribute("data-d"))})});
    show(root.getAttribute("data-first")||"crack");
  }

  /* чек-лист приёмки */
  function chk(){
    var box=$("#chk"); if(!box) return;
    var items=$$("input",box), cnt=$("#chkC",box), bar=$(".chk__bar i",box);
    function upd(){
      var n=items.filter(function(i){return i.checked}).length;
      if(cnt) cnt.textContent=n+" / "+items.length;
      if(bar) bar.style.width=(100*n/items.length)+"%";
    }
    items.forEach(function(i){i.addEventListener("change",upd)});
    upd();
  }

  /* форма заявки */
  function form(){
    $$("form[data-wa]").forEach(function(f){
      f.addEventListener("submit",function(e){
        e.preventDefault();
        var num=f.getAttribute("data-wa");
        var val=function(n){var el=f.querySelector("[name="+n+"]");return el?String(el.value||"").trim():""};
        var lines=["Заявка с сайта — ремонт бамперов, ИП Турко"];
        if(val("name")) lines.push("Имя: "+val("name"));
        if(val("phone")) lines.push("Телефон: "+val("phone"));
        if(val("dmg")) lines.push("Повреждение: "+val("dmg"));
        if(val("car")) lines.push("Автомобиль: "+val("car"));
        if(val("msg")) lines.push("Комментарий: "+val("msg"));
        window.open("https://wa.me/"+num+"?text="+encodeURIComponent(lines.join("\n")),"_blank","noopener");
        var ok=$(".form__ok",f); if(ok) ok.classList.add("on");
      });
    });
  }

  /* активный пункт меню */
  function nav(){
    var here=location.pathname.split("/").pop()||"index.html";
    $$(".nav a,.mnav a").forEach(function(a){
      if(a.getAttribute("href")===here) a.classList.add("on");
    });
  }

  document.addEventListener("DOMContentLoaded",function(){reveal();menu();dmg();chk();form();nav()});
})();
