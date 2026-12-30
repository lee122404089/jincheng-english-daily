const fs=require('fs'),vm=require('vm');
const sb={window:{},console,Date,Math,JSON,String,Number,Object,Array,RegExp,Set,Map,Intl,parseInt,parseFloat,isNaN,setTimeout,clearTimeout,localStorage:{getItem:()=>null,setItem:()=>{},removeItem:()=>{}},document:{getElementById:()=>null,querySelectorAll:()=>[]},Blob:function(){},URL:{createObjectURL:()=>'',revokeObjectURL:()=>{}},confirm:()=>false};
vm.createContext(sb);
const h=fs.readFileSync('一课一练.html','utf8');
const blocks=[...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
blocks.forEach(b=>{if(b.includes("'use strict'"))return;try{vm.runInContext(b,sb)}catch(e){}});
let code=fs.readFileSync('app.js','utf8');code=code.slice(0,code.lastIndexOf('/* ==================== 启动'));
code+='\nglobalThis.T={defaultState,setState:s=>state=s,buildDaily,getSection};';vm.runInContext(code,sb);
const T=sb.T,S=T.defaultState();T.setState(S);
console.log('模式',S.settings.reviewScope,'默认课时',JSON.stringify(S.settings));
const info=T.getSection('7A-8-1');
let bad=[],wordSet=new Set();
for(let i=0;i<20;i++){
  const qs=T.buildDaily(info,1000+i);
  if(qs.length!==25)bad.push('count='+qs.length);
  const c=qs.filter(q=>q.type==='choice'),b=qs.filter(q=>q.type==='blank'),l=qs.filter(q=>q.type==='listening');
  if(c.length!==10||b.length!==10||l.length!==5)bad.push(c.length+'/'+b.length+'/'+l.length);
  qs.forEach(q=>{if(q.word)wordSet.add(q.word)});
}
console.log('20轮异常',bad.length,bad.slice(0,3).join(','),'| 覆盖不同单词',wordSet.size);
