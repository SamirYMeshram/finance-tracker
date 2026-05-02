(function(){
  function render(){
    const s=LL.analytics.summary();
    LL.H.qs('#summaryCards').innerHTML = [
      LL.ui.stat('Total balance', LL.F.currency(s.total), s.wallets.length+' active wallets'),
      LL.ui.stat('Monthly income', LL.F.currency(s.income), 'Current month'),
      LL.ui.stat('Monthly expense', LL.F.currency(s.expense), 'Current month'),
      LL.ui.stat('Savings gap', LL.F.currency(s.savings), s.savings>=0?'Positive month':'Needs attention')
    ].join('');
    const meta=LL.repo.sync.get();
    LL.H.qs('#syncWidget').innerHTML = '<div class="section-title"><div><h2>LiquidLedger Backup</h2><p>Your data is saved locally first.</p></div><span class="pill"><span class="status-dot '+(meta.lastSyncStatus==='SYNCED'?'good':meta.lastSyncStatus==='FAILED'?'bad':'warn')+'"></span>'+LL.H.escape(LL.H.capitalize(meta.lastSyncStatus))+'</span></div><div class="list"><div class="list-item"><div class="list-main"><strong>Last Google Drive backup</strong><span>'+LL.F.dateTime(meta.lastDriveSync)+'</span></div></div><div class="list-item"><div class="list-main"><strong>Sync frequency</strong><span>'+LL.H.capitalize(meta.syncFrequency)+'</span></div><a class="soft-button" href="backup-sync.html">Settings</a></div><div class="list-item"><div class="list-main"><strong>Pending local changes</strong><span>'+s.pending+' operations waiting</span></div></div></div>';
    const series=LL.analytics.cashflowSeries(6); const max=Math.max(1,...series.flatMap(x=>[x.income,x.expense])); LL.H.qs('#cashflowChart').innerHTML=series.map(x=>'<div class="bar-group"><div class="bar-pair"><span class="bar" title="Income" style="height:'+Math.round(x.income/max*100)+'%"></span><span class="bar expense" title="Expense" style="height:'+Math.round(x.expense/max*100)+'%"></span></div><div class="bar-label">'+x.label+'</div></div>').join('');
    LL.H.qs('#monthPill').textContent=LL.F.month(Date.now());
    LL.H.qs('#insightStrip').innerHTML=LL.analytics.insights().slice(0,3).map(i=>'<div class="mini-kpi"><span>'+LL.H.escape(i.title)+'</span><strong>'+LL.H.escape(i.body)+'</strong></div>').join('');
    const recent=LL.repo.transactions.all().slice().sort(LL.H.byDateDesc).slice(0,6);
    LL.H.qs('#recentTransactions').innerHTML=recent.length?recent.map(t=>'<div class="list-item"><div class="list-main"><strong>'+LL.H.escape(t.title)+'</strong><span>'+LL.F.date(t.dateTime)+' - '+LL.repo.walletName(t.walletId)+'</span></div><strong class="money '+(t.type==='EXPENSE'?'amount-negative':'amount-positive')+'">'+(t.type==='EXPENSE'?'-':'+')+LL.F.currency(t.amount)+'</strong></div>').join(''):LL.ui.empty('No transactions yet.');
    const budgets=LL.analytics.budgetProgress().slice(0,3).map(b=>'<div class="list-item"><div class="list-main"><strong>'+LL.H.escape(b.name)+'</strong><span>'+LL.F.currency(b.spentAmount)+' of '+LL.F.currency(b.amount)+'</span>'+LL.ui.progress(b.percent)+'</div><span class="pill">'+b.percent+'%</span></div>');
    const goals=LL.analytics.goalProgress().slice(0,3).map(g=>'<div class="list-item"><div class="list-main"><strong>'+LL.H.escape(g.title)+'</strong><span>'+LL.F.currency(g.savedAmount)+' of '+LL.F.currency(g.targetAmount)+'</span>'+LL.ui.progress(g.percent)+'</div><span class="pill">'+g.percent+'%</span></div>');
    LL.H.qs('#budgetGoalList').innerHTML=[...budgets,...goals].join('') || LL.ui.empty('Create budgets and goals to see progress.');
  }
  document.addEventListener('DOMContentLoaded', render);
})();
