(function(){
  window.LL = window.LL || {};
  const now = Date.now();
  const day = 24*60*60*1000;
  LL.Seed = {
    user_profile:{ id:'user_local', name:'LiquidLedger User', email:null, phone:null, profileImagePath:null, profileImageData:null, currency:'INR', language:'en', country:'India', monthlyIncome:85000, theme:'dark', createdAt:now, updatedAt:now },
    wallets:[
      {id:'wallet_cash',name:'Cash Reserve',type:'CASH',balance:8450,currency:'INR',icon:'cash',color:'glass',isDefault:true,isArchived:false,createdAt:now-day*90,updatedAt:now},
      {id:'wallet_bank',name:'Main Bank',type:'BANK',balance:129400,currency:'INR',icon:'bank',color:'glass',isDefault:false,isArchived:false,createdAt:now-day*90,updatedAt:now},
      {id:'wallet_savings',name:'Emergency Fund',type:'EMERGENCY_FUND',balance:65000,currency:'INR',icon:'shield',color:'glass',isDefault:false,isArchived:false,createdAt:now-day*70,updatedAt:now}
    ],
    categories:[
      {id:'cat_salary',name:'Salary',type:'INCOME',icon:'income',color:'glass',parentCategoryId:null,isDefault:true,createdAt:now,updatedAt:now},
      {id:'cat_food',name:'Food',type:'EXPENSE',icon:'food',color:'glass',parentCategoryId:null,isDefault:true,createdAt:now,updatedAt:now},
      {id:'cat_transport',name:'Transport',type:'EXPENSE',icon:'transport',color:'glass',parentCategoryId:null,isDefault:true,createdAt:now,updatedAt:now},
      {id:'cat_rent',name:'Rent',type:'EXPENSE',icon:'home',color:'glass',parentCategoryId:null,isDefault:true,createdAt:now,updatedAt:now},
      {id:'cat_learning',name:'Learning',type:'EXPENSE',icon:'book',color:'glass',parentCategoryId:null,isDefault:true,createdAt:now,updatedAt:now},
      {id:'cat_subs',name:'Subscriptions',type:'EXPENSE',icon:'repeat',color:'glass',parentCategoryId:null,isDefault:true,createdAt:now,updatedAt:now}
    ],
    transactions:[
      {id:'tx_salary_m0',walletId:'wallet_bank',categoryId:'cat_salary',type:'INCOME',title:'Monthly income',amount:85000,note:'Seed salary',tags:['salary'],dateTime:now-day*3,location:null,receiptPath:null,receiptData:null,isRecurring:true,isBusiness:false,syncStatus:'PENDING',createdAt:now-day*3,updatedAt:now-day*3},
      {id:'tx_rent',walletId:'wallet_bank',categoryId:'cat_rent',type:'EXPENSE',title:'Apartment rent',amount:22000,note:'Monthly rent',tags:['home'],dateTime:now-day*2,location:null,receiptPath:null,receiptData:null,isRecurring:true,isBusiness:false,syncStatus:'PENDING',createdAt:now-day*2,updatedAt:now-day*2},
      {id:'tx_food',walletId:'wallet_cash',categoryId:'cat_food',type:'EXPENSE',title:'Groceries and snacks',amount:2450,note:'Weekly supplies',tags:['food'],dateTime:now-day*1,location:null,receiptPath:null,receiptData:null,isRecurring:false,isBusiness:false,syncStatus:'PENDING',createdAt:now-day*1,updatedAt:now-day*1},
      {id:'tx_learning',walletId:'wallet_bank',categoryId:'cat_learning',type:'EXPENSE',title:'Course subscription',amount:1299,note:'Skill upgrade',tags:['learning'],dateTime:now-day*7,location:null,receiptPath:null,receiptData:null,isRecurring:false,isBusiness:false,syncStatus:'PENDING',createdAt:now-day*7,updatedAt:now-day*7},
      {id:'tx_transport',walletId:'wallet_cash',categoryId:'cat_transport',type:'EXPENSE',title:'Metro and cab',amount:780,note:'Travel',tags:['travel'],dateTime:now-day*5,location:null,receiptPath:null,receiptData:null,isRecurring:false,isBusiness:false,syncStatus:'PENDING',createdAt:now-day*5,updatedAt:now-day*5}
    ],
    budgets:[
      {id:'budget_food',name:'Food budget',categoryId:'cat_food',walletId:null,amount:12000,spentAmount:0,startDate:new Date(new Date().getFullYear(),new Date().getMonth(),1).getTime(),endDate:new Date(new Date().getFullYear(),new Date().getMonth()+1,0).getTime(),alertThreshold:80,rolloverEnabled:false,budgetType:'MONTHLY',createdAt:now,updatedAt:now},
      {id:'budget_learning',name:'Learning budget',categoryId:'cat_learning',walletId:null,amount:5000,spentAmount:0,startDate:new Date(new Date().getFullYear(),new Date().getMonth(),1).getTime(),endDate:new Date(new Date().getFullYear(),new Date().getMonth()+1,0).getTime(),alertThreshold:75,rolloverEnabled:false,budgetType:'CATEGORY',createdAt:now,updatedAt:now}
    ],
    goals:[
      {id:'goal_laptop',walletId:'wallet_savings',title:'Creator laptop fund',targetAmount:140000,savedAmount:62000,deadline:now+day*150,priority:1,autoContribution:5000,icon:'laptop',color:'glass',createdAt:now-day*20,updatedAt:now},
      {id:'goal_emergency',walletId:'wallet_savings',title:'Six month emergency shield',targetAmount:250000,savedAmount:65000,deadline:now+day*365,priority:2,autoContribution:8000,icon:'shield',color:'glass',createdAt:now-day*40,updatedAt:now}
    ],
    bills:[
      {id:'bill_electricity',walletId:'wallet_bank',title:'Electricity bill',amount:1800,dueDate:now+day*4,repeatType:'MONTHLY',isPaid:false,categoryId:'cat_rent',reminderEnabled:true,createdAt:now,updatedAt:now},
      {id:'bill_wifi',walletId:'wallet_bank',title:'Wi-Fi bill',amount:999,dueDate:now+day*9,repeatType:'MONTHLY',isPaid:false,categoryId:'cat_subs',reminderEnabled:true,createdAt:now,updatedAt:now}
    ],
    subscriptions:[
      {id:'sub_music',walletId:'wallet_bank',name:'Music streaming',amount:119,billingCycle:'MONTHLY',nextBillingDate:now+day*11,categoryId:'cat_subs',reminderEnabled:false,isActive:true,createdAt:now,updatedAt:now},
      {id:'sub_cloud',walletId:'wallet_bank',name:'Cloud storage',amount:650,billingCycle:'MONTHLY',nextBillingDate:now+day*18,categoryId:'cat_subs',reminderEnabled:true,isActive:true,createdAt:now,updatedAt:now}
    ],
    tags:['salary','food','travel','learning','home'], exchange_rates:[], notifications:[], receipt_media:[], pending_operations:[], conflict_log:[],
    sync_metadata:{ lastLocalUpdate:now, lastDriveSync:null, lastDriveFileId:null, lastBackupFileName:null, syncFrequency:'MANUAL_ONLY', driveBackupLocation:'PRIVATE_BACKUP', driveConnected:false, driveAccountEmail:null, encryptedBackupEnabled:true, wifiOnly:false, retentionCount:5, safetyBackupBeforeRestore:true, lastSyncStatus:'PENDING', lastSyncError:null }
  };
})();
