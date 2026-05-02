(function(){
  window.LL = window.LL || {};
  const A = {};
  A.summary = function(){
    const wallets=LL.repo.wallets.all().filter(w=>!w.isArchived);
    const txs=LL.repo.transactions.all();
    const start=LL.H.startOfMonth(Date.now()), end=LL.H.endOfMonth(Date.now());
    const monthly=txs.filter(t=>t.dateTime>=start && t.dateTime<=end);
    const income=monthly.filter(t=>t.type==='INCOME'||t.type==='REFUND').reduce((s,t)=>s+Number(t.amount||0),0);
    const expense=monthly.filter(t=>t.type==='EXPENSE').reduce((s,t)=>s+Number(t.amount||0),0);
    const total=wallets.reduce((s,w)=>s+Number(w.balance||0),0);
    const pending=LL.repo.pending_operations.all().filter(o=>!o.synced).length;
    const subs=LL.repo.subscriptions.all().filter(s=>s.isActive).reduce((sum,s)=>sum+A.monthlySubscriptionValue(s),0);
    return {wallets, txs, monthly, total, income, expense, savings:income-expense, pending, subscriptionsMonthly:subs};
  };
  A.monthlySubscriptionValue = function(s){ const amount=Number(s.amount)||0; const c=s.billingCycle; if(c==='WEEKLY') return amount*4.33; if(c==='QUARTERLY') return amount/3; if(c==='YEARLY') return amount/12; return amount; };
  A.cashflowSeries = function(months){
    months=months||6; const txs=LL.repo.transactions.all(); const out=[]; const now=new Date();
    for(let i=months-1;i>=0;i--){ const d=new Date(now.getFullYear(), now.getMonth()-i, 1); const start=d.getTime(); const end=new Date(d.getFullYear(),d.getMonth()+1,0,23,59,59,999).getTime(); const bucket=txs.filter(t=>t.dateTime>=start && t.dateTime<=end); const income=bucket.filter(t=>t.type==='INCOME'||t.type==='REFUND').reduce((s,t)=>s+Number(t.amount||0),0); const expense=bucket.filter(t=>t.type==='EXPENSE').reduce((s,t)=>s+Number(t.amount||0),0); out.push({label:new Intl.DateTimeFormat('en',{month:'short'}).format(d), income, expense}); }
    return out;
  };
  A.categoryBreakdown = function(){
    const start=LL.H.startOfMonth(Date.now()), end=LL.H.endOfMonth(Date.now()); const txs=LL.repo.transactions.all().filter(t=>t.type==='EXPENSE' && t.dateTime>=start && t.dateTime<=end); const map={};
    txs.forEach(t=>{ const name=LL.repo.categoryName(t.categoryId); map[name]=(map[name]||0)+Number(t.amount||0); });
    return Object.entries(map).map(([name,amount])=>({name,amount})).sort((a,b)=>b.amount-a.amount);
  };
  A.budgetProgress = function(){ const txs=LL.repo.transactions.all(); return LL.repo.budgets.all().map(b=>{ const spent=txs.filter(t=>t.type==='EXPENSE' && (!b.categoryId || t.categoryId===b.categoryId) && (!b.walletId || t.walletId===b.walletId) && t.dateTime>=b.startDate && t.dateTime<=b.endDate).reduce((s,t)=>s+Number(t.amount||0),0); return {...b,spentAmount:spent,percent:LL.H.percent(spent,Number(b.amount)||0)}; }); };
  A.goalProgress = function(){ return LL.repo.goals.all().map(g=>({...g,percent:LL.H.percent(Number(g.savedAmount)||0,Number(g.targetAmount)||0),daysLeft:LL.H.daysBetween(Date.now(),Number(g.deadline)||Date.now())})); };
  A.dueBills = function(){ const now=Date.now(); return LL.repo.bills.all().sort((a,b)=>a.dueDate-b.dueDate).map(b=>({...b,daysLeft:LL.H.daysBetween(now,b.dueDate)})); };
  A.insights = function(){
    const s=A.summary(); const cats=A.categoryBreakdown(); const budgets=A.budgetProgress(); const goals=A.goalProgress(); const insights=[];
    if(s.pending>0) insights.push({title:'Pending backup',body:s.pending+' local changes are waiting for backup.',tone:'warn'});
    if(s.savings>0) insights.push({title:'Positive monthly gap',body:'This month is net positive by '+LL.F.currency(s.savings)+'.',tone:'good'}); else insights.push({title:'Expense pressure',body:'Expenses are higher than income this month.',tone:'bad'});
    if(cats[0]) insights.push({title:'Largest category',body:cats[0].name+' leads spending at '+LL.F.currency(cats[0].amount)+'.',tone:'neutral'});
    const hot=budgets.find(b=>b.percent>=b.alertThreshold); if(hot) insights.push({title:'Budget alert',body:hot.name+' is at '+hot.percent+'% of limit.',tone:'warn'});
    const goal=goals.sort((a,b)=>b.percent-a.percent)[0]; if(goal) insights.push({title:'Goal momentum',body:goal.title+' is '+goal.percent+'% complete.',tone:'good'});
    insights.push({title:'Privacy mode',body:'All analytics are calculated locally in this browser.',tone:'neutral'});
    return insights.slice(0,6);
  };
  LL.analytics = A;
})();
