const puzzles = [
 {title:"Prvi trag",category:"MESTO",question:"Imam vrh, ali nisam zgrada. Zimi nosim belo, a leti zeleno. Ljudi dolaze kod mene zbog avanture, odmora i čistog vazduha. Šta sam?",answer:["planina"],hint:"Možeš da se penješ na mene, a često me prekriva sneg."},
 {title:"Drugi trag",category:"LOGIKA",question:"Pronađi broj koji nedostaje u nizu:",extra:"2 · 6 · 12 · 20 · 30 · ?",answer:["42"],hint:"Razlike između brojeva su 4, 6, 8, 10…"},
 {title:"Treći trag",category:"PUTOVANJE",question:"Uvek putujem s tobom, ali nikada ne biram destinaciju. Čuvam tvoje stvari, zatvaram se rajsferšlusom i otvaram tek kada stigneš. Šta sam?",answer:["kofer"],hint:"Pakuješ odeću u mene."},
 {title:"Četvrti trag",category:"ŠIFRA",question:"Svako slovo je pomereno za jedno mesto unapred u abecedi. Vrati slova korak unazad: T O F H.",answer:["sneg"],hint:"Reč opisuje ono što se nadamo da ćemo zateći na planini."},
 {title:"Peti trag",category:"ZAVRŠNI KOD",question:"Koliko meseci ima godina? Pomnoži taj broj sa brojem noći u jednom vikendu.",answer:["24"],hint:"Godina ima 12 meseci, a ovde računamo dve noći."}
];
let current=0;
const $=id=>document.getElementById(id);
$("startButton").addEventListener("click",()=>{$("intro").classList.add("hidden");$("game").classList.remove("hidden");render();});
function render(){
 const p=puzzles[current];
 $("stageLabel").textContent=`TRAG ${current+1} OD ${puzzles.length}`;
 $("progressText").textContent=`${Math.round(current/puzzles.length*100)}%`;
 $("progressBar").style.width=`${current/puzzles.length*100}%`;
 $("category").textContent=p.category;
 $("questionTitle").textContent=p.title;
 $("questionText").textContent=p.question;
 $("extra").textContent=p.extra||"";
 $("extra").classList.toggle("hidden",!p.extra);
 $("answer").value="";$("feedback").textContent="";$("hint").textContent="";$("hint").classList.add("hidden");
 $("hintButton").textContent="Treba mi mali nagoveštaj";
}
$("answerForm").addEventListener("submit",e=>{
 e.preventDefault();
 const value=$("answer").value.trim().toLocaleLowerCase("sr-Latn");
 const p=puzzles[current];
 if(p.answer.includes(value)){
   current++;
   if(current===puzzles.length){$("game").classList.add("hidden");$("finish").classList.remove("hidden");}
   else{$("feedback").textContent="Tačno! Otključan je sledeći trag. ✨";setTimeout(render,650);}
 }else{$("feedback").textContent="Nije baš to. Probaj ponovo — ili zatraži nagoveštaj.";}
});
$("hintButton").addEventListener("click",()=>{
 const hint=$("hint");hint.textContent=puzzles[current].hint;hint.classList.remove("hidden");
 $("hintButton").textContent="Nagoveštaj prikazan";
});
