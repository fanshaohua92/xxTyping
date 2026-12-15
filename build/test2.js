(async()=>{const log=[];const w=ms=>new Promise(r=>setTimeout(r,ms));
const press=ch=>document.dispatchEvent(new KeyboardEvent('keydown',{key:ch,bubbles:true}));
try{localStorage.clear()}catch(e){}
// 账号 A
document.querySelector('.acc-card.add').click();document.querySelector('#newName').value='姐姐';document.querySelector('#btnAddAcc').click();
await w(250);
document.querySelectorAll('.lesson')[0].click();await w(200);
for(const ch of ty.steps.map(s=>s.ch)) press(ch);
await w(200);document.querySelector('#btnBackList').click();await w(150);
log.push('A records='+db.data[db.current].records.length);
// 账号 B
document.querySelector('#btnAccount').click();await w(150);
document.querySelector('#newName').value='弟弟';document.querySelector('#btnAddAcc').click();await w(250);
log.push('B view='+view+' records='+db.data[db.current].records.length+' tabs='+document.querySelectorAll('.tab').length);
// B 换皮肤
document.querySelector('#btnSkin').click();document.querySelectorAll('.skins button')[2].click();await w(100);
log.push('B skin='+acc().skin);
// 切回 A
document.querySelector('#btnAccount').click();await w(150);
document.querySelectorAll('#sheetAccGrid .acc-card')[0].click();await w(250);
log.push('back A='+acc().name+' skin='+acc().skin+' records='+db.data[db.current].records.length);
// 导出
let blob=null; const oldCreate=URL.createObjectURL;
URL.createObjectURL=(b)=>{blob=b;return 'blob:test';};
document.querySelector('#btnAccount').click();await w(120);
document.querySelector('#btnExport').click();await w(200);
log.push('export blob='+(blob?blob.size:0));
URL.createObjectURL=oldCreate;
// 模拟导入
const data=JSON.parse(JSON.stringify(db));
db.accounts=[];db.data={};db.current=null;saveDB();
await w(50);
importData(new File([JSON.stringify(data)],'b.json',{type:'application/json'}));
confirm=()=>true;
await w(400);
log.push('after import accounts='+db.accounts.length+' current='+(acc()&&acc().name));
// 打印（文字课）
showView('print');printLessonId='up13';renderPrint();await w(200);
log.push('paper cells='+document.querySelectorAll('#paper .p-cell').length+' tian='+document.querySelectorAll('#paper .p-cell.grid').length);
document.querySelector('#printLayout').value='plain';renderPrint();
log.push('plain cells='+document.querySelectorAll('#paper .p-cell').length);
return log.join('\n');})()
