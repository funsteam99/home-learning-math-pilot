(()=>{
 const grade=Number(document.currentScript.dataset.grade)
 const panel=document.querySelector('section.panel')
 const find=s=>panel.querySelector(s)
 const seed=find('#seed'),unit=find('select'),repeat=find('#again,#show,#render')
 const title=document.querySelector('h1')
 title.textContent='數學自動學習系統'
 title.insertAdjacentHTML('afterend','<nav class="grade-nav"><a target="_top" href="landing.html#grades">← 回年級選單</a><b>'+ ' 一二三四五六'[grade]+'年級</b></nav>')
 const bar=document.createElement('div')
 bar.className='practice'
 bar.innerHTML='<label>單元</label><label>練習編號</label><div class="practice-actions"></div><div class="tools"></div><small>切換單元或重新出題會清除作答。</small><details><summary>使用說明與試用注意事項</summary></details>'
 const [u,s,actions,tools,,notes]=bar.children
 for(const x of document.querySelectorAll('.wrap>p')){
  if(x.querySelector('a[href^="learning-overview"],a[href="landing.html#grades"]')) x.hidden=true
  else if(x.nextElementSibling===panel&&!x.className) notes.append(x)
 }
 const progress=document.querySelector('.progress-notice')
 if(progress) notes.append(progress)
 u.append(unit)
 s.append(seed)
 actions.append(find('#gen,#new'),repeat)
 if(find('#print')) actions.append(find('#print'),find('#print-key'))
 else {
  for(const keyOnly of [false,true]){
   const button=document.createElement('button')
   button.type='button'
   button.textContent=keyOnly?'列印參考答案':'列印練習'
   button.onclick=()=>{
    const paper=document.querySelector('.paper-practice')
    if(paper&&!find('#showKey')){
     if(!keyOnly)return window.print()
     const answers=new Map(PAPER_DATA.practice.map(q=>[String(q.id),q.answer]))
     const sheet=document.createElement('section')
     sheet.className='paper-key'
     const heading=document.createElement('h2')
     heading.textContent=unit.selectedOptions[0].textContent+'　參考答案　'+paper.querySelector('p').textContent
     sheet.append(heading)
     const list=document.createElement('ol')
     list.style.columns='3'
     for(const item of paper.querySelectorAll('[data-paper-id]')){
      const li=document.createElement('li')
      li.textContent=answers.get(item.dataset.paperId)
      list.append(li)
     }
     sheet.append(list)
     document.body.append(sheet)
     document.body.classList.add('paper-parent')
     try{window.print()}finally{sheet.remove();document.body.classList.remove('paper-parent')}
     return
    }
    const controls=[find('#showAns,#showAnswer'),find('#showKey')]
    const saved=controls.map(c=>c.checked)
    function toggle(values){
     controls.forEach((c,i)=>{c.checked=values[i];c.dispatchEvent(new Event('change'))})
    }
    try{
     toggle([false,keyOnly])
     if(keyOnly){
      const keys=document.querySelectorAll('#keyPage,.g2-key,#practiceKey,.extra-key,#key')
      if(!keys.length) return alert('本單元未找到答案頁')
      for(let key of keys){
       key.classList.add('paper-key')
       for(let p=key.parentElement;p;p=p.parentElement)p.classList.add('paper-parent')
      }
     }
     window.print()
    }finally{
     document.querySelectorAll('.paper-parent,.paper-key').forEach(x=>x.classList.remove('paper-parent','paper-key'))
     toggle(saved)
    }
   }
   actions.append(button)
  }
 }
 for(const x of panel.querySelectorAll('input[type=checkbox],#check,#answers,#total,#summary'))tools.append(x.closest('label')||x)
 for(const x of [...panel.children]){
  if(x.matches('label,.row')&&!x.querySelector('input,button,select,details'))continue
  notes.append(x)
 }
 panel.replaceChildren(bar)
 const style=document.createElement('style')
 style.textContent=`
 @media screen{
 body .wrap{max-width:920px;margin:auto;padding:14px;box-sizing:border-box}
 body .wrap h1{font:700 23px/1.4 system-ui;margin:0}
 .wrap>.lede,.wrap>.print-notice,.wrap>.local-print-notice{display:none!important}
 .grade-nav,.practice>label{display:flex;align-items:center;gap:12px}
 .grade-nav{justify-content:space-between;margin:6px 0 12px;color:#214766}
 .grade-nav a,.practice summary{color:#205987;cursor:pointer}
 body section.panel:has(.practice){display:block;padding:14px;background:white;border:1px solid #ddd9cf;border-radius:10px;margin:0 0 14px}
 .practice{display:grid;gap:9px;font:16px/1.45 system-ui;color:#20354b;grid-template-columns:minmax(0,1fr)}
 .practice>label{font-weight:600;margin:0}
 .practice select,.practice #seed{min-width:0;box-sizing:border-box;flex:1;width:0;height:42px;padding:6px;font:16px system-ui;color:#20354b;background:#f6f5ef;border:1px solid #cacaca;border-radius:6px}
 .practice #seed{max-width:170px}
 .practice-actions{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
 .practice .practice-actions button,.practice .tools button{margin:0;width:auto;min-width:0;min-height:44px;padding:5px 2px;border-radius:7px;font:600 16px/1.4 system-ui;background:white;border:1px solid #245c89;color:#245c89}
 .practice .practice-actions button:first-child{background:#245c89;color:white}
 .practice .tools{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
 .practice .tools label{margin:0;font-size:16px}
 .practice .tools p:empty{display:none}
 .practice small,.practice summary{font-size:14px}
 @media(max-width:720px){
 .practice-actions{grid-template-columns:repeat(2,minmax(0,1fr))}
 body .wrap{padding:8px}
 body section.panel:has(.practice){padding:10px}
 .practice .zy-char{font-size:17px}
 .practice .tools{gap:6px}
 .practice .tools label{display:inline-flex;align-items:center;flex-wrap:wrap}
 }
 }
 @media print{.grade-nav,.practice,.paper-parent>:not(.paper-parent,.paper-key){display:none!important}
 .paper-parent>.paper-key{display:block!important}}
 `
 document.head.append(style)
 if(grade<=2){
  const reset=()=>{seed.value='1';repeat.click()}
  unit.addEventListener('change',reset)
  reset()
 }
})()


