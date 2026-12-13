// NS5 Drużyna 6.0.0-beta.6 — Roll20 Mod. Jedna kopia w kampanii.
// Dane magazynu i rejestracji są wspólne w obrębie jednej gry.
// Własność źródła i odbiorca są sprawdzani również przy wykonaniu.
(function () {
 "use strict";
 var ver="6.0.0-beta.6", db, menus={}, timers={}, seq=0;
 function err(text){throw new Error(text);}
 function has(a,k){return Object.prototype.hasOwnProperty.call(a,k);}
 function list(type,params){return findObjs(Object.assign({_type:type},params||{}));}
 function all(id){var v=Object.create(null);list("attribute",{_characterid:id}).forEach(function(a){v[a.get("name")]=a;});return v;}
 function val(v,k,d){var x=v[k]&&v[k].get("current");return x==null||x===""?d:x;}
 function num(x){var n=Number(String(x).replace(",","."));return isFinite(n)?n:0;}
 function flag(x){return /^(1|true|on)$/i.test(String(x));}
 function write(id,v,k,value,worker){
  var a=v[k];
  if(!a){a=createObj("attribute",{characterid:id,name:k,current:worker?"":String(value)});if(!a)err("Nie udało się utworzyć pola.");v[k]=a;if(!worker)return;}
  if(String(a.get("current"))===String(value))return;
  if(worker&&typeof a.setWithWorker==="function")a.setWithWorker({current:String(value)});
  else a.set("current",String(value));
 }
 function touch(id,v){try{write(id,v,"ns_stock_refresh",Date.now()+"_"+(++seq),true);}catch(e){log("NS5 · przelicz obciążenie po otwarciu karty.");}}
 function esc(t){return String(t).replace(/[&<>"'@%{}[\]()|#\r\n]/g,function(m){return "&#"+m.charCodeAt(0)+";";});}
 function link(label,cmd){return '<a style="color:#fffaf0;background:#1d685b;padding:3px 6px;border-radius:2px;margin:2px 3px 2px 0;display:inline-block" href="!ns5 '+cmd+'">'+esc(label)+'</a>';}
 function whisper(pid,body){
  var user=getObj("player",pid);if(!user)return;
  var name=String(user.get("_displayname")||"");
  if(!name||/["\r\n{}[\]]/.test(name))return;
  if(!playerIsGM(pid)&&list("player").filter(function(p){return p.get("_displayname")===name;}).length!==1)return;
  sendChat("NS5",'/w '+(playerIsGM(pid)?'gm':'"'+name+'"')+' <div style="background:#f1ede1;color:#222020;border-left:4px solid #1d685b;padding:8px;line-height:1.45">'+body+'</div>',null,{noarchive:true});
 }
 function auth(pid,id){
  var c=getObj("character",id);if(!c||c.get("archived"))err("Brak aktywnej postaci.");
  var rights=String(c.get("controlledby")||"").split(",");
  if(!playerIsGM(pid)&&rights.indexOf(pid)<0&&rights.indexOf("all")<0)err("Nie sterujesz tą postacią.");
  return c;
 }
 function targets(pid,from){
  return list("character").filter(function(c){return c.id!==from&&!c.get("archived")&&(playerIsGM(pid)||db.party.indexOf(c.id)>=0);})
  .sort(function(a,b){return String(a.get("name")).localeCompare(b.get("name"));});
 }
 function rows(v){
  var result=[];
  Object.keys(v).forEach(function(k){
   var m=k.match(/^repeating_(plecak|juki)_([-A-Za-z0-9]+)_\1_przedmiot$/);
   if(!m)return;
   var p=k.slice(0,-9),name=String(val(v,k,"")).trim(),q=num(val(v,p+"szt",1));
   if(!name||!Number.isSafeInteger(q)||q<0)return;
   result.push({name:name,p:p,loc:m[1],q:q,kg:Math.max(0,num(val(v,p+"waga",0))),g:Math.max(0,num(val(v,p+"gamble",0)))});
  });return result;
 }
 function same(a,b){return a&&b&&a.name===b.name&&a.kg===b.kg&&a.g===b.g;}
 function clone(r){return {name:r.name,kg:r.kg,g:r.g,q:r.q,p:r.p};}
 function stamp(){return "-Ns"+Date.now().toString(36)+randomInteger(9999999).toString(36)+(++seq).toString(36);}
 function dest(id,v,item,q){
  var r=rows(v).filter(function(a){return a.loc==="plecak"&&same(a,item);})[0];
  var p=r?r.p:"repeating_plecak_"+stamp()+"_plecak_",count=(r?r.q:0)+q;
  if(!Number.isSafeInteger(count))err("Za duża liczba sztuk.");
  var made=[];
  try{
   if(!r){
    // Wiersz bez nazwy nie jest widoczny jako towar. Najpierw zapisz stan zerowy.
    [["szt",0],["waga",item.kg],["gamble",item.g],["przedmiot",item.name]].forEach(function(a){
     write(id,v,p+a[0],a[1]);made.push(v[p+a[0]]);
    });
   }
   write(id,v,p+"szt",count);
  }catch(e){made.forEach(function(a){a.remove();});throw e;}
 }
 function move(pid,session,to,q){
  var id=session.id,src=auth(pid,id),bank=session.bank,item=session.item;
  if(!Number.isSafeInteger(q)||q<1||q>99999)err("Podaj całkowitą liczbę sztuk od 1 do 99999.");
  if(!item||!item.name||item.name.length>240||/[\r\n]/.test(item.name))err("Sprawdź nazwę pozycji.");
  var v=all(id),r;
  if(bank){
   if(to!==id)err("Wybierz własną kartę.");
   r=db.stock.filter(function(x){return x.p===item.p;})[0];
  }else{
   if(to===id||to!=="bank"&&!targets(pid,id).some(function(c){return c.id===to;}))err("Odbiorca jest niedostępny.");
   r=rows(v).filter(function(x){return x.p===item.p;})[0];
  }
  if(!same(r,item)||r.q!==item.q||r.q<q)err("Stan zmienił się lub brakuje sztuk. Otwórz listę ponownie.");
  if(bank){
   dest(id,v,r,q);r.q-=q;if(!r.q)db.stock=db.stock.filter(function(x){return x!==r;});touch(id,v);
  }else{
   var w=to==="bank"?null:all(to);
   write(id,v,r.p+"szt",r.q-q);
   try{
    if(w)dest(to,w,r,q);else{
     var entry=db.stock.filter(function(x){return same(x,r);})[0];
     if(entry)entry.q+=q;else db.stock.push({name:r.name,g:r.g,kg:r.kg,q:q,p:stamp()});
    }
   }catch(e){write(id,v,r.p+"szt",r.q);throw e;}
   touch(id,v);if(w)touch(to,w);
  }
  var where=to==="bank"?"Magazyn":getObj("character",to).get("name");
  db.history.unshift({at:Date.now(),by:pid,src:bank?"Magazyn":src.get("name"),to:where,q:q,name:r.name});
  db.history=db.history.slice(0,40);
  return esc(q+" × "+r.name+" → "+where)+".";
 }
 function menu(pid,id,bank,pg){
  var c=auth(pid,id),arr=(bank?db.stock:rows(all(id))).filter(function(r){return r.q>0;});
  var page=Math.max(0,Math.min(Math.floor(num(pg)),Math.ceil(arr.length/9)-1)),cmd=(bank?"bank ":"bag ")+id;
  var subset=arr.slice(page*9,page*9+9),key=stamp();
  menus[pid]={id:id,bank:bank,key:key,until:Date.now()+600000,items:subset.map(clone)};
  var html="<b>"+(bank?"Magazyn drużyny":"Przekaż lub odłóż")+" · "+esc(c.get("name"))+"</b><br>";
  if(!arr.length)html+=bank?"Magazyn jest pusty.":"Plecak i juki są puste.";
  subset.forEach(function(r,i){
   html+=link(r.q+" × "+r.name,"pick "+key+" "+i)+"<br><small>"+(bank?"":r.loc+" · ")+esc(r.kg+" kg / "+r.g+" G za szt.")+"</small><br>";
  });
  if(page)html+=link("‹",cmd+" "+(page-1));
  if(arr.length>(page+1)*9)html+=link("›",cmd+" "+(page+1));
  html+="<hr>"+link(bank?"Odłóż / przekaż":"Magazyn",(bank?"bag ":"bank ")+id);
  if(!bank)html+="<br>"+link(db.party.indexOf(id)>=0?"Ukryj na liście odbiorców":"Pokaż drużynie jako odbiorcę","join "+id);
  whisper(pid,html);
 }
 function transfer(pid,a){
  var s=menus[pid];if(!s||s.key!==a[1]||s.until<Date.now())err("Menu wygasło. Wróć do Ekwipunku i otwórz je ponownie.");
  auth(pid,s.id);
  if(a[0]==="pick"){
   if(!/^\d+$/.test(a[2])||!s.items[a[2]])err("Odśwież listę.");
   s.item=s.items[a[2]];s.key=stamp();
   var title=""+s.item.name+" · maks. "+s.item.q;
   function send(label,id){return link(label,"give "+s.key+" "+id+" ?{Liczba sztuk|1}");}
   var out='<b>'+esc(title)+'</b><br>';
   if(s.bank)out+=send("Pobierz do plecaka",s.id);
   else{
    out+=send("Do magazynu","bank")+"<br>Odbiorcy<br>";
    var cs=targets(pid,s.id);
    cs.forEach(function(c){out+=send(c.get("name")||"Bez nazwy",c.id);});
    if(!cs.length)out+="Inny gracz musi włączyć widoczność odbiorcy w menu Przekaż.";
   }
   whisper(pid,out);return;
  }
  delete menus[pid];
  var info=move(pid,s,a[2],Number(a[3]));
  whisper(pid,info+"<br>"+link("Wróć do listy",(s.bank?"bank ":"bag ")+s.id));
 }
 // Własne znaczniki są przypisane do konkretnych tokenów, łącznie z numerem.
 var icons=["sleepy","ninja-mask","interdiction","half-haze","pummeled","bleeding-eye","grab","back-pain","screaming","frozen-orb","fishing-net","chemical-bolt","chained-heart"];
 var labels=["Nieprzytomność","Niewidoczność","Obezwładnienie","Ogłuchnięcie","Ogłuszenie","Oślepienie","Pochwycenie","Powalenie","Przerażenie","Sparaliżowanie","Unieruchomienie","Zatrucie","Zauroczenie"];
 function wanted(v){
  var bits=[],text=[],npc=val(v,"sheet_mode","")==="statblock";
  function add(marker,name){if(bits.indexOf(marker)<0){bits.push(marker);text.push(name);}}
  var fatigue=Math.max(0,Math.min(6,Math.floor(num(val(v,npc?"npc_fatigue":"wyczerpanie",0)))));
  var dead=fatigue>=6||(!npc&&flag(val(v,"smierc_martwy",0)));
  if(dead)add("dead","Śmierć");
  if(!dead&&num(val(v,"pw_max",0))>0&&num(val(v,"pw",1))<=0)add("sleepy","0 PW");
  icons.forEach(function(m,i){if(flag(val(v,"ns_cond_"+i,0)))add(m,labels[i]);});
  if(fatigue)add("snail@"+fatigue,"Wyczerpanie "+fatigue);
  var injury=0;
  if(!npc)["lekki","znaczny","powazny","krytyczny"].forEach(function(k,i){if(flag(val(v,"zranienie_"+k,0)))injury=i+1;});
  if(injury)add("half-heart@"+injury,"Zranienie "+injury);
  return {bits:bits,names:text};
 }
 function mark(token,need){
  var old=String(token.get("statusmarkers")||"").split(",").filter(Boolean);
  var last=db.owned[token.id]||[],kept=old.filter(function(k){return last.indexOf(k)<0;}),mine=[];
  need.forEach(function(k){if(!kept.some(function(j){return j.split("@")[0]===k.split("@")[0];}))mine.push(k);});
  var next=kept.concat(mine).join(",");
  if(next!==old.join(","))token.set("statusmarkers",next);
  if(mine.length)db.owned[token.id]=mine;else delete db.owned[token.id];
 }
 function sync(id){
  if(!getObj("character",id))return;
  var v=all(id),w=wanted(v),ts=list("graphic",{represents:id,_subtype:"token"});
  ts.forEach(function(t){mark(t,w.bits);});
  write(id,v,"ns_status_info",(w.names.join(" · ")||"Bez stanów")+"  /  "+(ts.length?"Tokeny · "+ts.length:"Brak połączonego tokenu"));
 }
 function later(id){
  if(!db||!id||timers[id])return;
  timers[id]=setTimeout(function(){delete timers[id];sync(id);},300);
 }
 function attr(a){
  if(/^(?:ns_cond_\d+|zranienie_\w+|wyczerpanie|npc_fatigue|smierc_martwy|pw|pw_max|sheet_mode)$/.test(a.get("name")))later(a.get("_characterid"));
 }
 function order(text){try{var o=JSON.parse(text||"[]");return Array.isArray(o)?o:[];}catch(e){return [];}}
 function now(){return order(Campaign().get("turnorder"));}
 function keys(o){return o.map(function(r){return String(r.id)+(String(r.id)==="-1"?"#"+String(r.custom||""):"");});}
 function refresh(o,start){
  var used=[],n=0;
  o.forEach(function(turn){
   var t=getObj("graphic",turn.id),id=t&&t.get("represents");
   if(!id||used.indexOf(id)>=0||!getObj("character",id))return;
   used.push(id);
   var v=all(id),npc=val(v,"sheet_mode","")==="statblock",count=0;
   function renew(p,field,maximum){
    var mx=Math.min(99999,Math.floor(num(maximum)));
    if(mx>0&&num(val(v,p+field,0))<mx){write(id,v,p+field,mx);count++;n++;}
   }
   Object.keys(v).forEach(function(k){
    if(npc?!/^repeating_npc(?:traits|actions|bonus|reactions)_[-A-Za-z0-9]+_npc_(?:trait|action|bonus|reaction)_reset$/.test(k):!/^repeating_talents2?_[-A-Za-z0-9]+_talent2?_odnowienie$/.test(k))return;
    if(val(v,k,"")!=="round"&&!(start&&val(v,k,"")==="fight"))return;
    var p=k.replace(/(reset|odnowienie)$/,"");renew(p,npc?"current":"akt",val(v,p+"max",0));
   });
   if(npc&&v.npc_legendary_current)renew("npc_legendary_","current",val(v,"npc_legendary_max",3));
   if(!npc)write(id,v,"round_info","Runda "+db.round+" · odnowiono "+count+" zasobów.");
  });
  log("NS5 · runda "+db.round+" · kart "+used.length+" · odnowień "+n);
  return n;
 }
 function arm(o){db.anchor=keys(o)[0]||"";db.steps=0;db.round=1;db.size=o.length;}
 function rotate(c,prev){
  var before=order(prev.turnorder),after=order(c.get("turnorder")),a=keys(before),b=keys(after);
  if(!b.length){arm([]);return;}
  if(a.length===b.length&&a.every(function(k,i){return k===b[i];}))return;
  if(a.length<2||a.length!==b.length||!b.every(function(k,i){return k===a[(i+1)%a.length];})){arm(after);return;}
  if(!db.anchor||db.size!==a.length||a.indexOf(db.anchor)<0)arm(before);
  db.steps++;
  if(b[0]===db.anchor&&db.steps>=b.length){db.round++;db.steps=0;refresh(after,false);}
 }
 on("ready",function(){
  db=state.NS5Druzyna=state.NS5Druzyna||{stock:[],party:[],owned:{},history:[]};
  if(!db.anchor||keys(now()).indexOf(db.anchor)<0)arm(now());
  on("change:campaign:turnorder",rotate);
  ["add:attribute","change:attribute:current","destroy:attribute"].forEach(function(k){on(k,attr);});
  on("add:graphic",function(t){later(t.get("represents"));});
  on("change:graphic:represents",function(t,prev){mark(t,[]);later(prev&&prev.represents);later(t.get("represents"));});
  on("destroy:graphic",function(t){delete db.owned[t.id];later(t.get("represents"));});
  // Napraw także powiązania zmienione podczas przerwy w działaniu Modu.
  Object.keys(db.owned).forEach(function(k){if(!getObj("graphic",k))delete db.owned[k];});
  list("attribute",{name:"ns_status_info"}).forEach(function(a){later(a.get("_characterid"));});
  on("chat:message",function(m){
   if(m.type!=="api"||!/^!ns5(?:\s|$)/.test(m.content)||!getObj("player",m.playerid))return;
   var pid=m.playerid,a=m.content.trim().split(/\s+/).slice(1),key=a[0],id=a[1],gm=playerIsGM(pid);
   try{
    if(key==="bank"||key==="bag")return menu(pid,id,key==="bank",a[2]);
    if(key==="join"){
     var c=auth(pid,id),idx=db.party.indexOf(id);
     if(idx>=0)db.party.splice(idx,1);else db.party.push(id);
     return whisper(pid,esc(c.get("name"))+(idx>=0?" · ukryto na liście.":" · widoczny odbiorca w drużynie."));
    }
    if(key==="pick"||key==="give")return transfer(pid,a);
    if(!gm)return;
    if(key==="sync"){
     if(id)sync(auth(pid,id).id);else (m.selected||[]).forEach(function(t){var g=getObj("graphic",t._id);if(g)later(g.get("represents"));});
     return;
    }
    if(key==="start"||key==="runda"){
     var o=now();if(!o.length)err("Najpierw wypełnij kolejkę inicjatywy.");
     if(key==="start")arm(o);else {db.round++;db.steps=0;db.anchor=keys(o)[0];}
     var count=refresh(o,key==="start");return whisper(pid,"Runda "+db.round+" · odnowiono "+count+" zasobów.");
    }
    if(key==="historia")return whisper(pid,db.history.slice(0,10).map(function(r){return esc(r.src+" → "+r.to+" · "+r.q+" × "+r.name);}).join("<br>")||"Brak przekazań.");
    whisper(pid,"NS5 · "+ver+"<br>Magazyn · "+db.stock.length+" wpisów. Runda "+db.round+".<br>!ns5 start · !ns5 runda · !ns5 sync · !ns5 historia");
   }catch(e){whisper(pid,esc(e.message||"Nie wykonano operacji."));}
  });
  log("NS5 Drużyna "+ver+" OK · magazyn "+db.stock.length+" · tokeny i inicjatywa aktywne");
 });
}());
