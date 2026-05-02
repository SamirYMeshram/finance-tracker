(function(){
  window.LL = window.LL || {};
  LL.APP = { name:'LiquidLedger', version:'2.0.0', prefix:'liquidledger_', backupVersion:2 };
  LL.SyncFrequency = { OFF:'OFF', MANUAL_ONLY:'MANUAL_ONLY', DAILY:'DAILY', WEEKLY:'WEEKLY', MONTHLY:'MONTHLY' };
  LL.DriveBackupLocation = { PRIVATE_BACKUP:'PRIVATE_BACKUP', VISIBLE_DRIVE_FOLDER:'VISIBLE_DRIVE_FOLDER' };
  LL.WalletType = { CASH:'CASH', BANK:'BANK', CREDIT_CARD:'CREDIT_CARD', DEBIT_CARD:'DEBIT_CARD', DIGITAL_WALLET:'DIGITAL_WALLET', SAVINGS:'SAVINGS', BUSINESS:'BUSINESS', FAMILY:'FAMILY', INVESTMENT:'INVESTMENT', EMERGENCY_FUND:'EMERGENCY_FUND' };
  LL.TransactionType = { EXPENSE:'EXPENSE', INCOME:'INCOME', TRANSFER:'TRANSFER', REFUND:'REFUND', ADJUSTMENT:'ADJUSTMENT' };
  LL.CategoryType = { INCOME:'INCOME', EXPENSE:'EXPENSE' };
  LL.BudgetType = { DAILY:'DAILY', WEEKLY:'WEEKLY', MONTHLY:'MONTHLY', CATEGORY:'CATEGORY', WALLET:'WALLET', CUSTOM:'CUSTOM', TRAVEL:'TRAVEL', FAMILY:'FAMILY', PROJECT:'PROJECT' };
  LL.RepeatType = { NONE:'NONE', DAILY:'DAILY', WEEKLY:'WEEKLY', MONTHLY:'MONTHLY', YEARLY:'YEARLY' };
  LL.BillingCycle = { WEEKLY:'WEEKLY', MONTHLY:'MONTHLY', QUARTERLY:'QUARTERLY', YEARLY:'YEARLY' };
  LL.SyncStatus = { SYNCED:'SYNCED', PENDING:'PENDING', FAILED:'FAILED', CONFLICT:'CONFLICT' };
  LL.OperationType = { CREATE:'CREATE', UPDATE:'UPDATE', DELETE:'DELETE' };
  LL.Keys = ['user_profile','wallets','transactions','categories','budgets','goals','bills','subscriptions','tags','exchange_rates','notifications','sync_metadata','pending_operations','conflict_log','receipt_media'];
  LL.Pages = [
    {id:'dashboard', label:'Dashboard', href:'index.html'}, {id:'transactions', label:'Transactions', href:'transactions.html'}, {id:'wallets', label:'Wallets', href:'wallets.html'},
    {id:'budgets', label:'Budgets', href:'budgets.html'}, {id:'goals', label:'Goals', href:'goals.html'}, {id:'bills', label:'Bills', href:'bills.html'},
    {id:'subscriptions', label:'Subscriptions', href:'subscriptions.html'}, {id:'analytics', label:'Analytics', href:'analytics.html'}, {id:'reports', label:'Reports', href:'reports.html'},
    {id:'backup', label:'Backup & Sync', href:'backup-sync.html'}, {id:'profile', label:'Profile', href:'profile.html'}, {id:'settings', label:'Settings', href:'settings.html'}
  ];
  LL.Google = { CLIENT_ID:'PASTE_YOUR_GOOGLE_OAUTH_WEB_CLIENT_ID_HERE', SCOPES:'https://www.googleapis.com/auth/drive.appdata https://www.googleapis.com/auth/drive.file' };
})();
