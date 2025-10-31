const steps = document.querySelectorAll('.step');
const prev = document.getElementById('prev');
const next = document.getElementById('next');
const submit = document.getElementById('submit');
const form = document.getElementById('form');
let current = 0;

function show(){
  steps.forEach((s,i)=> s.classList.toggle('hidden', i!==current));
  prev.style.display = current===0 ? 'none' : 'inline-block';
  next.style.display = current===steps.length-1 ? 'none' : 'inline-block';
  submit.classList.toggle('hidden', current!==steps.length-1);
}
next.addEventListener('click', ()=>{
  const inputs = steps[current].querySelectorAll('input');
  for(const inp of inputs) if(!inp.checkValidity()){ inp.reportValidity(); return; }
  current = Math.min(current+1, steps.length-1); show();
});
prev.addEventListener('click', ()=>{ current = Math.max(current-1,0); show(); });
form.addEventListener('submit', (e)=>{ e.preventDefault(); alert('Formulario enviado ✅'); form.reset(); current=0; show(); });
show();
