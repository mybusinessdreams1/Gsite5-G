document.documentElement.classList.add('js')
const q=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const menu=q('#menu'),nav=q('#nav')
function toggle(show){nav.classList.toggle('open',show);menu.setAttribute('aria-expanded',show)}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}})
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
let current=0
const slides=all('.slide')
all('.controls button').forEach((b,i)=>b.onclick=()=>{
 current=(current+(i?1:-1)+slides.length)%slides.length
 slides.forEach((s,j)=>s.hidden=j!==current)
 q('.controls span').textContent='0'+(current+1)+' / 04'
})
all('.filters button').forEach(b=>b.onclick=()=>{
 all('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b))
 let count=0
 all('[data-cat]').forEach(x=>{x.hidden=b.textContent!=='All'&&x.dataset.cat!==b.textContent;if(!x.hidden)count++})
 q('#results').textContent=count+(count===1?' project':' projects')
})
const dialog=q('dialog')
if(dialog){
 all('.shot').forEach(a=>a.onclick=e=>{
 if(!dialog.showModal||e.ctrlKey||e.metaKey)return
 e.preventDefault()
 q('dialog img').src=a.href
 q('dialog img').alt=a.firstElementChild.alt.slice(8)
 dialog.showModal()
 })
 q('dialog button').onclick=()=>dialog.close()
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
}
if(q('#quote')){
 const plan=new URLSearchParams(location.search).get('plan')
 if(/^[0-3]$/.test(plan))q('#plan').selectedIndex=Number(plan)
 q('#quote').onsubmit=e=>{
 e.preventDefault()
 const message=['Hi Suhas, please send a quote.',q('#business').value.trim()+' in '+q('#city').value.trim(),q('#plan').value,q('#need').value.trim()].join('\n')
 location.href='https://wa.me/919130030227?text='+encodeURIComponent(message)
 }
}
