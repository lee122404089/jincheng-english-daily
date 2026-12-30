const fs=require('fs'),vm=require('vm');
const sb={window:{},console,Date,Math,JSON,String,Number,Object,Array,RegExp,Set,Map,Intl,parseInt,parseFloat,isNaN,setTimeout,clearTimeout,localStorage:{getItem:()=>null,setItem:()=>{},removeItem:()=>{}},document:{getElementById:()=>null,querySelectorAll:()=>[]},Blob:function(){},URL:{createObjectURL:()=>'',revokeObjectURL:()=>{}},confirm:()=>false};
vm.createContext(sb);
const h=fs.readFileSync('一课一练.html','utf8');
const blocks=[...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
blocks.forEach(b=>{if(b.includes("'use strict'"))return;try{vm.runInContext(b,sb)}catch(e){}});
let code=blocks.find(b=>b.includes("'use strict'")&&b.includes('function buildDaily'));
code=code.slice(0,code.lastIndexOf('/* ==================== 启动'));
code+='\nglobalThis.T={defaultState,setState:s=>state=s,buildDaily,getSection,LESSONS,realChoicePool,dayStatus};';
vm.runInContext(code,sb);
const T=sb.T,S=T.defaultState();T.setState(S);
console.log('默认课时',JSON.stringify(S.settings),'进度索引',S.pace.fromIndex);
console.log('总课时',T.LESSONS.length);
const info=T.getSection('7A-8-1');
console.log('当前课时',info.unit.name,'/',info.section.name,'词数',info.section.words.length);
console.log('该课时真题数',T.realChoicePool('7A-8-1',20,()=>0.5).length);
let bad=[],realTotal=0;
for(let i=0;i<20;i++){
  const qs=T.buildDaily(info,1000+i);
  if(qs.length!==25)bad.push('count='+qs.length);
  const c=qs.filter(q=>q.type==='choice'),b=qs.filter(q=>q.type==='blank'),l=qs.filter(q=>q.type==='listening');
  if(c.length!==10||b.length!==10||l.length!==5)bad.push(c.length+'/'+b.length+'/'+l.length);
  realTotal+=c.filter(q=>q.real).length;
}
console.log('20轮校验异常',bad.length,bad.slice(0,3).join(','),'| 平均每套真题',(realTotal/20).toFixed(1));
const sample=T.buildDaily(info,42);
console.log('\n样例选择题:');
sample.filter(q=>q.type==='choice').slice(0,3).forEach(q=>console.log('  ['+(q.real?'真题':'生成')+']',q.stem.replace(/<[^>]+>/g,'').slice(0,60),'→',q.answer));
