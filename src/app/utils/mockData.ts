import { Transaction } from '../types/finance';

export const generateMockTransactions = (): Transaction[] => {
  const categories = {
    income: ['Salary', 'Freelance', 'Investment'],
    expense: ['Groceries', 'Dining', 'Transportation', 'Entertainment', 'Shopping', 'Healthcare', 'Bills', 'Education', 'Other']
  };

  const descriptions = {
    Salary: ['Monthly Salary', 'Bonus Payment', 'Annual Increment'],
    Freelance: ['Client Project', 'Consulting Work', 'Design Project'],
    Investment: ['Stock Dividend', 'Rental Income', 'Interest'],
    Groceries: ['Supermarket', 'Whole Foods', 'Local Market'],
    Dining: ['Restaurant', 'Cafe', 'Food Delivery'],
    Transportation: ['Uber', 'Gas Station', 'Metro Card'],
    Entertainment: ['Netflix', 'Concert Tickets', 'Movie Theater'],
    Shopping: ['Amazon', 'Clothing Store', 'Electronics'],
    Healthcare: ['Pharmacy', 'Doctor Visit', 'Insurance'],
    Bills: ['Electricity', 'Internet', 'Phone Bill'],
    Education: ['Online Course', 'Books', 'Workshop'],
    Other: ['Miscellaneous', 'Gift', 'Donation']
  };

  const transactions: Transaction[] = [];
  const now = new Date();

  // Generate transactions for the last 6 months
  for (let i = 0; i < 120; i++) {
    const daysAgo = Math.floor(Math.random() * 180);
    const date = new Date(now);
    date.setDate(date.getDate() - daysAgo);

    const type = Math.random() > 0.3 ? 'expense' : 'income';
    const categoryList = categories[type];
    const category = categoryList[Math.floor(Math.random() * categoryList.length)];
    
    let amount: number;
    if (type === 'income') {
      amount = category === 'Salary' 
        ? 4500 + Math.random() * 1500 
        : 500 + Math.random() * 2000;
    } else {
      amount = category === 'Bills' || category === 'Healthcare'
        ? 100 + Math.random() * 300
        : 10 + Math.random() * 200;
    }

    const descList = descriptions[category as keyof typeof descriptions];
    const description = descList[Math.floor(Math.random() * descList.length)];

    transactions.push({
      id: `txn_${Date.now()}_${i}`,
      date: date.toISOString().split('T')[0],
      amount: parseFloat(amount.toFixed(2)),
      category: category as any,
      type,
      description
    });
  }

  return transactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};
