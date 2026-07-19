const codes=["SAM-101","OMB-202","NAV-303","SEA-404","FIN-505"];
let unlocked=+localStorage.u||0,done=JSON.parse(localStorage.d||"[]");
let end=+localStorage.t||Date.now()+45*60*1000;localStorage.t=end;
function timer(){let s=Math.max(0,Math.floor((end-Date.now())/1000));let m=String(Math.floor(s/60)).padStart(2,"0");let ss=String(s%60).padStart(2,"0");timerEl.textContent=`⏳ ${m}:${ss}`;if(!s)alert("Waktu habis!");}
const timerEl=document.getElementById("timer");setInterval(timer,1000);timer();
function render(){missions.innerHTML="";fill.style.width=(done.length/5*100)+"%";codes.forEach((c,i)=>{let d=document.createElement("div");d.className="card "+((i>unlocked)?"lock":"");if(done.includes(i)){d.innerHTML=`<h3>✅ Misi ${i+1}</h3>`}else if(i===unlocked){d.innerHTML=`<h3>Misi ${i+1}</h3><p>Masukkan kode yang ditemukan di lokasi.</p><input id=in${i}><button onclick="cek(${i})">Verifikasi</button>`}else{d.innerHTML=`<h3>🔒 Misi ${i+1}</h3>`}missions.appendChild(d);});if(done.length===5)missions.innerHTML+="<div class='card'><h2>🎉 Selamat!</h2><p>Semua misi selesai. Temui panitia untuk mendapatkan stempel.</p></div>";}
window.cek=(i)=>{let v=document.getElementById("in"+i).value.trim().toUpperCase();if(v===codes[i]){alert("Benar!");done.push(i);unlocked++;localStorage.d=JSON.stringify(done);localStorage.u=unlocked;render();}else alert("Kode salah.");}
render();