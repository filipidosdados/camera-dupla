const API='https://qiqrckyexxofesvfufzc.supabase.co/functions/v1/camera-dupla';
const CHECKOUT=''; // https://pay.cakto.com.br/... entra aqui quando o produto existir na Cakto
const $=i=>document.getElementById(i);
const guarda={ler(){try{return JSON.parse(localStorage.getItem('fc-compras'))||[]}catch{return[]}},por(t){try{localStorage.setItem('fc-compras',JSON.stringify([t,...this.ler()].slice(0,5)))}catch{}}};
async function pede(b){const r=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({acao:'meu_serial',...b})});const j=await r.json();if(!r.ok)throw Object.assign(Error(j.mensagem||'Não deu certo. Tente de novo.'),{codigo:j.erro});return j.chave}
function mostra(c){$('serial').textContent=c;$('achou').hidden=false;$('busca').hidden=true;$('aviso').textContent=''}
if($('comprar')){
  $('comprar').disabled=!CHECKOUT;if(!CHECKOUT)$('comprar').textContent='Vendas em breve';
  $('comprar').onclick=()=>{const t=[...crypto.getRandomValues(new Uint8Array(32))].map(x=>x.toString(16).padStart(2,'0')).join('');guarda.por(t);window.open(CHECKOUT+'?callback='+t,'_blank','noopener');location.href='meu-serial.html'};
}
if($('busca')){
  let vezes=0;
  const tenta=async()=>{for(const t of guarda.ler())try{return mostra(await pede({retorno:t}))}catch(e){if(e.codigo==='bloqueada'){$('aviso').textContent=e.message;return}}
    if(guarda.ler().length&&++vezes<90){$('aviso').textContent='Esperando a confirmação do pagamento. O serial aparece aqui sozinho.';setTimeout(tenta,vezes<20?6000:20000)}else $('aviso').textContent=''};
  tenta();
  $('busca').onsubmit=async e=>{e.preventDefault();const b=e.submitter;b.disabled=true;$('aviso').textContent='Procurando...';try{mostra(await pede({email:$('email').value.trim(),codigo:$('codigo').value.trim()}))}catch(x){$('aviso').textContent=x.codigo?x.message:'Sem conexão. Tente de novo.'}finally{b.disabled=false}};
  $('copiar').onclick=async()=>{try{await navigator.clipboard.writeText($('serial').textContent);$('copiar').textContent='Copiado'}catch{getSelection().selectAllChildren($('serial'))}};
}
