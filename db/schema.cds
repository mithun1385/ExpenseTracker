using { cuid } from '@sap/cds/common';
namespace expenseTracker;

entity expenses : cuid {
  amount:Decimal(10,2);
  category:String;
  date:Date;
}

entity totalExpense as select from expenses {
  key 'Total' as ID :String,
  sum(amount) as totalExpense:Decimal(10,2)
}

entity CategoryWiseTotal as select from expenses{
 key  category,
  sum(amount) as total:Decimal(10,2)
}
group by category;