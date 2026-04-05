import React, { useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import {
  TrendingUp,
  TrendingDown,
  AlertCircle,
  Calendar,
  PieChart as PieChartIcon,
  ArrowUp,
  ArrowDown
} from 'lucide-react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell
} from 'recharts';

export const Insights: React.FC = () => {
  const { transactions } = useFinance();

  // Calculate insights
  const insights = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
    const lastMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear;

    // Current month transactions
    const currentMonthTxns = transactions.filter(t => {
      const date = new Date(t.date);
      return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
    });

    // Last month transactions
    const lastMonthTxns = transactions.filter(t => {
      const date = new Date(t.date);
      return date.getMonth() === lastMonth && date.getFullYear() === lastMonthYear;
    });

    // Calculate totals
    const currentMonthIncome = currentMonthTxns.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
    const currentMonthExpenses = currentMonthTxns.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
    const lastMonthIncome = lastMonthTxns.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
    const lastMonthExpenses = lastMonthTxns.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);

    // Calculate changes
    const incomeChange = lastMonthIncome > 0 ? ((currentMonthIncome - lastMonthIncome) / lastMonthIncome) * 100 : 0;
    const expenseChange = lastMonthExpenses > 0 ? ((currentMonthExpenses - lastMonthExpenses) / lastMonthExpenses) * 100 : 0;

    // Spending by category
    const categorySpending = new Map<string, number>();
    currentMonthTxns.filter(t => t.type === 'expense').forEach(t => {
      categorySpending.set(t.category, (categorySpending.get(t.category) || 0) + t.amount);
    });

    const topSpendingCategory = Array.from(categorySpending.entries())
      .sort((a, b) => b[1] - a[1])[0];

    // Daily average spending
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const dailyAverage = currentMonthExpenses / daysInMonth;

    // Savings rate
    const savingsRate = currentMonthIncome > 0 
      ? ((currentMonthIncome - currentMonthExpenses) / currentMonthIncome) * 100 
      : 0;

    return {
      currentMonthIncome,
      currentMonthExpenses,
      lastMonthIncome,
      lastMonthExpenses,
      incomeChange,
      expenseChange,
      topSpendingCategory,
      dailyAverage,
      savingsRate,
      categorySpending
    };
  }, [transactions]);

  // Monthly comparison data (last 6 months)
  const monthlyComparison = useMemo(() => {
    const months = new Map<string, { income: number; expenses: number; savings: number }>();
    
    transactions.forEach(t => {
      const date = new Date(t.date);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      
      if (!months.has(monthKey)) {
        months.set(monthKey, { income: 0, expenses: 0, savings: 0 });
      }
      
      const data = months.get(monthKey)!;
      if (t.type === 'income') {
        data.income += t.amount;
      } else {
        data.expenses += t.amount;
      }
      data.savings = data.income - data.expenses;
    });

    return Array.from(months.entries())
      .map(([month, data]) => ({
        month: new Date(month + '-01').toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
        income: parseFloat(data.income.toFixed(2)),
        expenses: parseFloat(data.expenses.toFixed(2)),
        savings: parseFloat(data.savings.toFixed(2)),
        savingsRate: data.income > 0 ? parseFloat(((data.savings / data.income) * 100).toFixed(1)) : 0
      }))
      .sort((a, b) => new Date(a.month).getTime() - new Date(b.month).getTime())
      .slice(-6);
  }, [transactions]);

  // Category trends
  const categoryTrends = useMemo(() => {
    const categories = new Map<string, number[]>();
    const monthKeys: string[] = [];
    
    // Get last 3 months
    const now = new Date();
    for (let i = 2; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      monthKeys.push(monthKey);
    }

    // Initialize categories
    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        if (!categories.has(t.category)) {
          categories.set(t.category, [0, 0, 0]);
        }
      });

    // Populate data
    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        const date = new Date(t.date);
        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        const monthIndex = monthKeys.indexOf(monthKey);
        
        if (monthIndex >= 0) {
          const amounts = categories.get(t.category)!;
          amounts[monthIndex] += t.amount;
        }
      });

    return Array.from(categories.entries())
      .map(([category, amounts]) => ({
        category,
        ...amounts.reduce((acc, amount, i) => ({
          ...acc,
          [`month${i + 1}`]: parseFloat(amount.toFixed(2))
        }), {}),
        trend: amounts[2] > amounts[0] ? 'up' : amounts[2] < amounts[0] ? 'down' : 'stable'
      }))
      .sort((a, b) => (b as any).month3 - (a as any).month3)
      .slice(0, 6);
  }, [transactions]);

  const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#ef4444'];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Insights</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Understand your spending patterns and financial health
        </p>
      </div>

      {/* Key Insights Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Income Change */}
        <Card className="hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Income Change</p>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {insights.incomeChange > 0 ? '+' : ''}{insights.incomeChange.toFixed(1)}%
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  vs last month
                </p>
              </div>
              <div className={`p-3 rounded-lg ${
                insights.incomeChange >= 0 
                  ? 'bg-green-100 dark:bg-green-900/20' 
                  : 'bg-red-100 dark:bg-red-900/20'
              }`}>
                {insights.incomeChange >= 0 ? (
                  <ArrowUp className="h-5 w-5 text-green-600 dark:text-green-400" />
                ) : (
                  <ArrowDown className="h-5 w-5 text-red-600 dark:text-red-400" />
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Expense Change */}
        <Card className="hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Expense Change</p>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {insights.expenseChange > 0 ? '+' : ''}{insights.expenseChange.toFixed(1)}%
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  vs last month
                </p>
              </div>
              <div className={`p-3 rounded-lg ${
                insights.expenseChange <= 0 
                  ? 'bg-green-100 dark:bg-green-900/20' 
                  : 'bg-red-100 dark:bg-red-900/20'
              }`}>
                {insights.expenseChange <= 0 ? (
                  <ArrowDown className="h-5 w-5 text-green-600 dark:text-green-400" />
                ) : (
                  <ArrowUp className="h-5 w-5 text-red-600 dark:text-red-400" />
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Daily Average */}
        <Card className="hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Daily Average</p>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  ${insights.dailyAverage.toFixed(2)}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  spending per day
                </p>
              </div>
              <div className="p-3 rounded-lg bg-blue-100 dark:bg-blue-900/20">
                <Calendar className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Savings Rate */}
        <Card className="hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Savings Rate</p>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {insights.savingsRate.toFixed(1)}%
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  of income saved
                </p>
              </div>
              <div className={`p-3 rounded-lg ${
                insights.savingsRate >= 20 
                  ? 'bg-green-100 dark:bg-green-900/20' 
                  : insights.savingsRate >= 10
                  ? 'bg-yellow-100 dark:bg-yellow-900/20'
                  : 'bg-red-100 dark:bg-red-900/20'
              }`}>
                <TrendingUp className={`h-5 w-5 ${
                  insights.savingsRate >= 20 
                    ? 'text-green-600 dark:text-green-400' 
                    : insights.savingsRate >= 10
                    ? 'text-yellow-600 dark:text-yellow-400'
                    : 'text-red-600 dark:text-red-400'
                }`} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Spending Category */}
      {insights.topSpendingCategory && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-orange-600" />
              Highest Spending Category
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {insights.topSpendingCategory[0]}
                </p>
                <p className="text-gray-600 dark:text-gray-400">
                  You spent ${insights.topSpendingCategory[1].toFixed(2)} this month in this category
                </p>
              </div>
              <Badge variant="secondary" className="text-lg px-4 py-2">
                {((insights.topSpendingCategory[1] / insights.currentMonthExpenses) * 100).toFixed(1)}%
              </Badge>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Monthly Comparison Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Monthly Comparison (Last 6 Months)</CardTitle>
        </CardHeader>
        <CardContent>
          {monthlyComparison.length > 0 ? (
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={monthlyComparison}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
                <XAxis 
                  dataKey="month" 
                  className="text-xs fill-gray-600 dark:fill-gray-400"
                />
                <YAxis className="text-xs fill-gray-600 dark:fill-gray-400" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px'
                  }}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="income" 
                  stroke="#10b981" 
                  strokeWidth={2}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="expenses" 
                  stroke="#ef4444" 
                  strokeWidth={2}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="savings" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[350px] flex items-center justify-center text-gray-500 dark:text-gray-400">
              No data available
            </div>
          )}
        </CardContent>
      </Card>

      {/* Category Spending Trends */}
      <Card>
        <CardHeader>
          <CardTitle>Category Spending Trends (Last 3 Months)</CardTitle>
        </CardHeader>
        <CardContent>
          {categoryTrends.length > 0 ? (
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={categoryTrends}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
                <XAxis 
                  dataKey="category" 
                  className="text-xs fill-gray-600 dark:fill-gray-400"
                  angle={-45}
                  textAnchor="end"
                  height={100}
                />
                <YAxis className="text-xs fill-gray-600 dark:fill-gray-400" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px'
                  }}
                />
                <Legend />
                <Bar dataKey="month1" fill="#93c5fd" name="2 months ago" radius={[4, 4, 0, 0]} />
                <Bar dataKey="month2" fill="#60a5fa" name="Last month" radius={[4, 4, 0, 0]} />
                <Bar dataKey="month3" fill="#3b82f6" name="This month" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[400px] flex items-center justify-center text-gray-500 dark:text-gray-400">
              No expense data available
            </div>
          )}
        </CardContent>
      </Card>

      {/* Savings Rate Trend */}
      <Card>
        <CardHeader>
          <CardTitle>Savings Rate Trend</CardTitle>
        </CardHeader>
        <CardContent>
          {monthlyComparison.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyComparison}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
                <XAxis 
                  dataKey="month" 
                  className="text-xs fill-gray-600 dark:fill-gray-400"
                />
                <YAxis 
                  className="text-xs fill-gray-600 dark:fill-gray-400"
                  label={{ value: 'Savings Rate (%)', angle: -90, position: 'insideLeft' }}
                />
                <Tooltip 
                  formatter={(value: number) => `${value}%`}
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="savingsRate" radius={[8, 8, 0, 0]}>
                  {monthlyComparison.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={
                        entry.savingsRate >= 20 
                          ? '#10b981' 
                          : entry.savingsRate >= 10 
                          ? '#f59e0b' 
                          : '#ef4444'
                      } 
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[300px] flex items-center justify-center text-gray-500 dark:text-gray-400">
              No data available
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recommendations */}
      <Card className="border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-900 dark:text-blue-400">
            <TrendingUp className="h-5 w-5" />
            Financial Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {insights.savingsRate < 10 && (
              <div className="flex gap-3 p-3 rounded-lg bg-white dark:bg-gray-800">
                <AlertCircle className="h-5 w-5 text-orange-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Low Savings Rate</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Your current savings rate is {insights.savingsRate.toFixed(1)}%. Consider reducing expenses in high-spending categories.
                  </p>
                </div>
              </div>
            )}
            
            {insights.expenseChange > 15 && (
              <div className="flex gap-3 p-3 rounded-lg bg-white dark:bg-gray-800">
                <AlertCircle className="h-5 w-5 text-orange-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Increasing Expenses</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Your expenses increased by {insights.expenseChange.toFixed(1)}% this month. Review your recent transactions to identify potential savings.
                  </p>
                </div>
              </div>
            )}

            {insights.topSpendingCategory && (insights.topSpendingCategory[1] / insights.currentMonthExpenses) > 0.3 && (
              <div className="flex gap-3 p-3 rounded-lg bg-white dark:bg-gray-800">
                <AlertCircle className="h-5 w-5 text-orange-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">High Category Concentration</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Over 30% of your spending is in {insights.topSpendingCategory[0]}. Consider diversifying or reducing expenses in this category.
                  </p>
                </div>
              </div>
            )}

            {insights.savingsRate >= 20 && insights.expenseChange <= 0 && (
              <div className="flex gap-3 p-3 rounded-lg bg-white dark:bg-gray-800">
                <TrendingUp className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Great Job!</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    You're saving {insights.savingsRate.toFixed(1)}% of your income and keeping expenses under control. Keep up the excellent financial habits!
                  </p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
