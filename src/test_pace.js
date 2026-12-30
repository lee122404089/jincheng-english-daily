const fs=require('fs'),vm=require('vm');
const store={};
const sandbox={console,Date,Math,JSON,String,Number,Object,Array,RegExp,Set,Map,Intl,parseInt,parseFloat,isNaN,setTimeout,clearTimeout,
  window:{},localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]},
  document:{getElementById(){return null},querySelectorAll(){return []}},
  Blob:function(){},URL:{createObjectURL(){return ''},revokeObjectURL(){}},confirm:()=>false};
vm.createContext(sandbox);
const html=fs.readFileSync('一课一练.html','utf8');
const blocks=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
for(const b of blocks.filter(b=>(b.includes('window.TEXTBOOK_DATA')||b.includes('window.LIANXI_DATA')||b.includes('window.ZHENTI_DATA')) && !b.includes("'use strict'"))) vm.runInContext(b,sandbox);
let code=fs.readFileSync('app.js','utf8');
const lines=code.split('\n');
// 去掉最后三行启动代码 state=loadState(); bind(); renderHome();
while(lines.length && /^(state = loadState\(\);|bind\(\);|renderHome\(\);|\s*$)/.test(lines[lines.length-1])) lines.pop();
code=lines.join('\n');
code+='\nglobalThis.__T={defaultState,setState:s=>state=s,getState:()=>state,expectedIndex,expectedLesson,lagCount,syncLessonToExpected,LESSONS,currentIndex};';
vm.runInContext(code,sandbox);
const T=sandbox.__T,S=T.defaultState();
console.log('总课时',T.LESSONS.length);
console.log('默认起点',JSON.stringify(S.pace));
const dayMs=86400000;
for(const days of [0,7,14,30,60]){
  const p=Object.assign({},S.pace,{fromDate:new Date(Date.now()-days*dayMs).toISOString().slice(0,10)});
  const s2=T.defaultState();s2.pace=p;T.setState(s2);
  const ei=T.expectedIndex();
  console.log(`经过${days}天: 应学第${ei+1}课 ${T.LESSONS[ei].label}`);
}
const s3=T.defaultState();
s3.pace={fromDate:new Date(Date.now()-28*dayMs).toISOString().slice(0,10),fromIndex:0,perWeek:3};
s3.settings={book:'7A',unit:6,section:0,speak:true,wrongFirst:true};
T.setState(s3);
console.log('\n落后模拟: 应学第'+(T.expectedIndex()+1)+'课, 当前第'+(T.currentIndex()+1)+'课, 落后'+T.lagCount()+'课');
T.syncLessonToExpected();
console.log('自动同步后: 当前第'+(T.currentIndex()+1)+'课, 落后'+T.lagCount()+'课');
