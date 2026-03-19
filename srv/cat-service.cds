using { expenseTracker as db } from '../db/schema';

service expenseService {
    entity expense as projection on db.expenses;
    entity totalExpense as projection on db.totalExpense;
    entity CategoryWiseTotal as projection on db.CategoryWiseTotal;   
}