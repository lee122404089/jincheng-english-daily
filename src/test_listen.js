const fs=require('fs'),vm=require('vm');
const sb={window:{},console,Date,Math,JSON,String,Number,Object,Array,RegExp,Set,Map,Intl,parseInt,parseFloat,isNaN,setTimeout,clearTimeout,localStorage:{getItem:()=>null,setItem:()=>{},removeItem:()=>{}},document:{getElementById:()=>null,querySelectorAll:()=>[]},Blob:function(){},URL:{createObjectURL:()=>'',revokeObjectURL:()=>{}},confirm:()=>false};
vm.createContext(sb);
const html=fs.readFileSync('一课一练.html','utf8');
const blocks=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
for(const b of blocks.filter(b=>(b.includes('TEXTBOOK_DATA')||b.includes('LIANXI_DATA')||b.includes('ZHENTI_DATA'))&&!b.includes("'use strict'")))vm.runInContext(b,sb);
let code=fs.readFileSync('app.js','utf8');code=code.slice(0,code.lastIndexOf('/* ==================== 启动'));
code+='\nglobalThis.T={defaultState,setState:s=>state=s,buildDaily,buildListening,getSection};';vm.runInContext(code,sb);
const T=sb.T,S=T.defaultState();T.setState(S);
let bad=[];
for(let i=0;i<20;i++){
  const qs=T.buildDaily(T.getSection('7A-5-1'),1000+i);
  if(qs.length!==25)bad.push('count='+qs.length);
  const ls=qs.filter(q=>q.type==='listening');
  if(ls.length!==5)bad.push('listening='+ls.length);
  ls.forEach(q=>{if(!q.audioText||!q.answer||!q.stem.includes('______'))bad.push('bad listening');});
}
console.log('20轮校验: 异常',bad.length,bad.slice(0,5).join(','));
const ls=T.buildDaily(T.getSection('7A-5-1'),42).filter(q=>q.type==='listening');
console.log('\n听力题样例:');
ls.slice(0,5).forEach(q=>console.log('  ',q.stem.replace(/<[^>]+>/g,''),'| 朗读:',q.audioText,'→',q.answer));
