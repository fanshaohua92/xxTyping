(async () => {
  const log = [];
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const press = ch => document.dispatchEvent(new KeyboardEvent('keydown', { key: ch, bubbles: true }));

  try { localStorage.clear(); } catch (e) {}
  // 建账号
  document.querySelector('.acc-card.add').click();
  document.querySelector('#newName').value = '小宝';
  document.querySelector('#btnAddAcc').click();
  await wait(300);
  log.push('view=' + view + ' lessons=' + document.querySelectorAll('.lesson').length);
  log.push('skin=' + document.documentElement.getAttribute('data-skin'));

  // 第一课
  document.querySelector('.lesson').click();
  await wait(200);
  log.push('lesson=' + ty.lesson.title + ' steps=' + ty.steps.length);

  const all = ty.steps.map(s => s.ch);
  for (const ch of all.slice(0, 10)) press(ch);
  log.push('idx=' + ty.idx + ' err=' + ty.errors + ' acc=' + document.querySelector('#stAcc').textContent);
  press('z');
  log.push('afterWrong err=' + ty.errors + ' acc=' + document.querySelector('#stAcc').textContent);
  for (const ch of ty.steps.slice(ty.idx).map(s => s.ch)) press(ch);
  await wait(300);
  log.push('modal=' + !document.querySelector('#resultModal').classList.contains('hidden'));
  log.push('records=' + db.data[db.current].records.length + ' stars=' + document.querySelector('#resStars').textContent.trim());

  // 下一课按钮
  document.querySelector('#btnBackList').click();
  await wait(100);
  log.push('backView=' + view + ' lessonCards=' + document.querySelectorAll('.lesson').length);

  // 自定义课程
  openCustomSheet(null);
  document.querySelector('#customName').value = '我的第一课';
  document.querySelector('#customText').value = '小小的船儿两头尖\n我在小小的船里坐';
  document.querySelector('#btnCalib').click();
  log.push('calibCells=' + document.querySelectorAll('#calibBox .cell').length);
  document.querySelector('#btnSaveCustom').click();
  await wait(200);
  log.push('customCount=' + db.data[db.current].custom.length);
  const c = db.data[db.current].custom[0];
  log.push('customTokens=' + c.lines.map(l => l.map(t => (t.h || '') + ':' + (t.d || '-')).join(' ')).join(' | '));

  // 记录页
  showView('records'); renderRecords();
  log.push('kpis=' + document.querySelectorAll('#kpiRow .kpi').length + ' bars=' + document.querySelectorAll('#chart .bar').length + ' rows=' + document.querySelectorAll('table.rec tbody tr').length);

  // 打印页
  showView('print'); renderPrint();
  log.push('printOptions=' + document.querySelectorAll('#printLesson option').length + ' paperCells=' + document.querySelectorAll('#paper .p-cell').length);
  document.querySelector('#printLayout').value = 'plain';
  renderPrint();
  log.push('plainCells=' + document.querySelectorAll('#paper .p-cell').length);

  // 皮肤
  document.querySelector('#btnSkin').click();
  document.querySelectorAll('.skins button')[4].click();
  await wait(100);
  log.push('skin2=' + document.documentElement.getAttribute('data-skin') + ' saved=' + acc().skin);
  return log.join('\n');
})()
