(()=>{
// Keep all changes inside the sample workspace. Never forward credentials.
const protect=()=>document.querySelectorAll('input[type=password]').forEach(el=>{
 el.disabled=true;el.autocomplete='off';el.placeholder='演示页不接收凭据';
});
new MutationObserver(protect).observe(document.documentElement,{subtree:true,childList:true});
const query=new URLSearchParams(location.search), mode=({project:'agent',quality:'data',process:'data',lineage:'data',studio:'slides'})[query.get('demo')]||query.get('demo')||'slides';
const names={slides:'演示文稿',accounts:'账号管理',data:'数据清洗',chart:'图表',report:'报告',agent:'应用开发'};
const now=Math.floor(Date.now()/1000);
const profiles=[['Lin','个人空间','personal','plus','个人项目'],['Studio','设计团队','workspace','business','季度汇报']];
const accounts=profiles.map(([label,name,kind,plan,note],i)=>({
 id:'demo_0'+i,label,email:label.toLowerCase()+'@example.invalid',name:label,note,model:'gpt-6.3-astra',backend:'codex',has_credentials:true,connection_revision:'sample-'+i,connected_at:now-260000,
 workspace_id:'example-space-'+i,workspace_kind:kind,workspace_name:name,user_key:'example-'+i,plan_type:plan,status:'ready',inference_verified:false
}));
let active=accounts[0];
function list(){return {accounts,active_account_id:active.id,selected_model:'chatgpt',auto_switch:false,model:active.model,rotation_order:accounts.map(a=>a.id),metadata_revision:'demo'}}
function usage(a){return {account_id:a.id,workspace_id:a.workspace_id,connection_revision:a.connection_revision,available:true,source:'codex',status:'ready',checked_at:now,windows:[300,10080].map((minutes,i)=>({limit_id:'codex',window_duration_mins:minutes,remaining_percent:(a===accounts[0]?[82,63]:[48,91])[i],resets_at:now+[12840,322200][i]}))}}
function models(){return {...window.clarityDemo.fixtureBody('/api/models'),selected:'chatgpt',has_key:true,supported_providers:['api','chatgpt'],chatgpt:{...active,account_id:active.id,chatgpt_workspace_id:active.workspace_id,account_name:active.label,account_revision:active.connection_revision}}}
const deck=()=>window.clarityDemo.fixtureBody('/api/presentations/presentation_demo_sales').presentation;
let local;
window.clarityShowcase=({route,url,body,method,json,state})=>{
 if(route==='/api/models'&&method==='GET')return json(models());
 if(route==='/api/accounts/chatgpt')return json(list());
 if(route==='/api/accounts/chatgpt/select'){
   const val=accounts.find(a=>a.id===body?.account_id);if(val)active=val;
   return json(list())
 }
 if(route.startsWith('/api/accounts/chatgpt/')){
   const a=accounts.find(a=>route.split('/')[4]===a.id);
   if(a&&route.endsWith('/usage'))return json(usage(a));
   if(a&&route.endsWith('/models'))return json({models:[{slug:a.model,display_name:'GPT-6.3 Astra'}]});
   if(a&&route.includes('/workspace'))return json({account_id:a.id,connection_revision:a.connection_revision,current_workspace_id:a.workspace_id,workspaces:[{id:a.workspace_id,name:a.workspace_name,kind:a.workspace_kind,is_current:true,usage:usage(a)}]});
   return window.clarityDemo.demoError('这里只展示示例账号。请在桌面版通过官方页面登录。')
 }
 if(route==='/api/presentations')return json({presentations:state.presentations});
 if(route==='/api/presentations/presentation_demo_sales')return json({presentation:local||deck()});
 if(route.endsWith('/events')&&route.startsWith('/api/presentations/'))return json({events:[],sequence:(local||deck()).sequence});
 if(route==='/api/presentations/action'){
  let doc=structuredClone(local||deck());
  const x=body?.arguments||body?.args||body||{},slide=doc.slides.find(s=>s.id===x.slide_id);
  if(body.action==='select'||body.action==='set_selection')doc.selection=x.selection||x;
  else if(slide&&body.action==='update_element'&&slide.elements.some(e=>e.id===x.element_id)){
   const target=slide.elements.find(e=>e.id===x.element_id);
   const patch=x.patch||x.changes||x.element||{};
   for(const k of ['text','fontSize','x','y','width','height','bold','italic','color','fill'])if(typeof patch[k]==='number'||typeof patch[k]==='boolean'||typeof patch[k]==='string')target[k]=patch[k];
  }else return window.clarityDemo.demoError('请在桌面版保存演示文稿。这里可试用翻页与放映。');
  doc.revision++;doc.sequence++;local=doc;return json({presentation:local})
 }
};
window.clarityDemoReady.then(({state})=>{
 state.selected_model='chatgpt';
 const view=state.view_state;
 const canvas=({slides:'presentation',accounts:'presentation',report:'report',chart:'chart'})[mode]||'table';
 const values={'nav:canvas':canvas,'nav:presentationId':'presentation_demo_sales','nav:assistant':true,'nav:sidebar':true,'nav:sideWidth':224,'nav:threadWidth':486,'nav:genericResourceBySurface':{}};
 Object.assign(view,values);
 for(const [k,v] of Object.entries(values)){
    try{localStorage.removeItem('campus-view-v1:'+(state.view_namespace||'legacy')+':'+state.workspace_id+':'+k)}catch{}
 }
 const style=document.createElement('style');style.textContent='.chatgpt-accounts:before{content:"在线演示 · 下方账号、套餐和额度均为示例，仅在本页体验切换";display:block;font-size:13px;color:var(--accent);padding:4px 0}#showcase{height:42px;display:flex;position:relative;align-items:center;gap:6px;background:#0b2122;color:#def1ee;overflow-x:auto;scrollbar-width:none;padding:0 15px;box-sizing:border-box;font:13px "Segoe UI","Microsoft YaHei",sans-serif;white-space:nowrap}#showcase a,#showcase b{color:inherit;font:inherit;text-decoration:none;padding:4px 10px;flex:none}#showcase b{font-weight:600;color:#8edcc5;padding-left:0}#showcase a:hover,#showcase a[aria-current]{background:#254848;border-radius:6px}#showcase a:last-child{margin-left:auto;background:#93dbc6;color:#123031;border-radius:6px}html body #root,html body #root>div:first-child{height:calc(100dvh - 42px)!important;min-height:0!important}';
 document.head.append(style);
 const bar=document.createElement('nav');bar.id='showcase';bar.innerHTML='<b>Clarity 0.6.0　/　交互预览 · 示例数据</b>'+Object.entries(names).map(([id,name])=>'<a href="?demo='+id+'" '+(mode===id?'aria-current="page"':'')+'>'+name+'</a>').join('')+'<a href="https://github.com/lixi210/Clarity-Release/releases/tag/v0.6.0" target="_blank" rel="noopener">Windows 桌面版 ↗</a>';
 const start=()=>{if(!document.body){requestAnimationFrame(start);return}document.body.prepend(bar);
 // The last message is below the live artifact. When opened from the gallery,
 // position the example once after layout without moving the whole page.
 function centerExample(){
   const listener=new AbortController(), signal=listener.signal;
   let deadline, settle, frame;
   const watch=new MutationObserver(find);
   function stop(){
     clearTimeout(deadline);clearTimeout(settle);watch.disconnect();listener.abort();
   }
   function place(){
     if(signal.aborted || !frame?.isConnected)return;
     const panel=frame.closest('.thread-scroll');
     if(!panel || !panel.clientHeight)return;
     const box=frame.getBoundingClientRect(), view=panel.getBoundingClientRect();
     if(box.height<=0 || view.height<=0)return;
     panel.scrollTop+=(box.top+box.height/2-view.top-view.height/2)*panel.clientHeight/view.height;
   }
   function ready(){
     requestAnimationFrame(()=>requestAnimationFrame(()=>{
       place();
       clearTimeout(settle);settle=setTimeout(()=>{place();stop()},300);
     }));
   }
   function find(){
     frame=document.querySelector('.thread-scroll .resource-html-frame');
     if(!frame)return;
     watch.disconnect();
     frame.addEventListener('load',ready,{once:true,signal});
     requestAnimationFrame(()=>requestAnimationFrame(place));
   }
   for(const type of ['wheel','pointerdown','keydown','touchstart'])window.addEventListener(type,stop,{capture:true,passive:true,signal});
   deadline=setTimeout(stop,30000);
   watch.observe(document.body,{childList:true,subtree:true});
   find();
 }
 if(mode==='agent')centerExample();
 const action=({quality:'数据质量',process:'处理规则',lineage:'历史与来源'})[query.get('demo')];
 if(action){let i=0;const id=setInterval(()=>{const b=[...document.querySelectorAll('.subtabs button')].find(b=>b.textContent===action);if(b){b.click();clearInterval(id)}if(++i>80)clearInterval(id)},150)}
 if(mode==='accounts'){
   let retries=0;const wait=setInterval(()=>{if(++retries>120){clearInterval(wait);return}
    const btn=[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='ChatGPT 账号');
    if(btn){btn.click();clearInterval(wait);return}
    if(!document.querySelector('[role="dialog"]'))document.querySelector('button[title="模型配置"],button[aria-label="模型配置"]')?.click()
   },150)
 }};start()
});
})();