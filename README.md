# Finance Dashboard UI

A clean, interactive, and fully responsive finance dashboard built with React, TypeScript, and Tailwind CSS.

## 🎯 Features

### Core Features
- **Dashboard Overview**: Summary cards showing Total Balance, Income, and Expenses with monthly trends
- **Interactive Visualizations**: 
  - Balance trend chart (last 6 months)
  - Spending by category pie chart
  - Income vs Expenses bar chart
- **Transaction Management**: 
  - Complete transaction list with search, filtering, and sorting
  - Add, edit, and delete transactions (Admin only)
  - Export transactions to CSV
- **Insights & Analytics**:
  - Income and expense change percentages
  - Daily average spending
  - Savings rate calculation
  - Category spending trends
  - Personalized financial recommendations
- **Role-Based UI**: 
  - **Viewer**: Can view all data but cannot modify
  - **Admin**: Full CRUD access to transactions
  - Easy role switching via dropdown menu

### Additional Features
- ✅ **Dark Mode**: Toggle between light and dark themes
- ✅ **Local Storage**: All data persists across sessions
- ✅ **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- ✅ **Empty States**: Graceful handling of no data scenarios
- ✅ **Mock Data**: Pre-populated with 120 realistic transactions
- ✅ **Export Functionality**: Download transactions as CSV
- ✅ **Toast Notifications**: User feedback for all actions
- ✅ **Smooth Animations**: Subtle transitions and hover effects

## 🏗️ Project Structure

```
src/app/
├── components/
│   ├── ui/                    # Reusable UI components (shadcn/ui)
│   ├── Layout.tsx             # Main layout with navigation
│   ├── SummaryCard.tsx        # Dashboard summary cards
│   └── TransactionModal.tsx   # Add/Edit transaction dialog
├── context/
│   └── FinanceContext.tsx     # Global state management
├── pages/
│   ├── Dashboard.tsx          # Main dashboard page
│   ├── Transactions.tsx       # Transaction management page
│   └── Insights.tsx           # Analytics and insights page
├── types/
│   └── finance.ts             # TypeScript type definitions
├── utils/
│   └── mockData.ts            # Mock data generator
├── routes.tsx                 # React Router configuration
└── App.tsx                    # App entry point
```

## 🛠️ Technology Stack

- **Framework**: React 18.3.1 with TypeScript
- **Routing**: React Router 7 (Data Mode)
- **Styling**: Tailwind CSS v4
- **Charts**: Recharts 2.15.2
- **UI Components**: Radix UI primitives (shadcn/ui)
- **Icons**: Lucide React
- **State Management**: Context API
- **Notifications**: Sonner
- **Build Tool**: Vite

## 🚀 Getting Started

### Installation
```bash
pnpm install
```

### Development
```bash
pnpm dev
```

### Build
```bash
pnpm build
```

## 📊 Features Breakdown

### 1. Dashboard Overview
- **Summary Cards**: Display key metrics with trend indicators
- **Balance Trend**: Area chart showing financial trajectory
- **Spending Breakdown**: Pie chart of expense categories
- **Income vs Expenses**: Comparative bar chart
- **Recent Transactions**: Quick view of latest activity

### 2. Transactions Page
- **Full Transaction List**: Paginated view with all details
- **Search**: Filter by description or category
- **Filters**: By transaction type and category
- **Sorting**: By date or amount (ascending/descending)
- **CRUD Operations**: Add, edit, delete (admin only)
- **Export**: Download as CSV for external analysis
- **Responsive Tables**: Desktop table view, mobile card view

### 3. Insights Page
- **Key Metrics**:
  - Income change vs last month
  - Expense change vs last month
  - Daily average spending
  - Savings rate
- **Highest Spending Category**: Visual highlight
- **Monthly Comparison**: 6-month trend analysis
- **Category Trends**: 3-month spending patterns
- **Savings Rate Trend**: Visual indicator with color coding
- **Smart Recommendations**: Personalized financial advice

### 4. Role-Based Access
- **Viewer Role**: Read-only access to all data
- **Admin Role**: Full access including:
  - Add new transactions
  - Edit existing transactions
  - Delete transactions
- **Role Switcher**: Dropdown in header for easy testing

### 5. Dark Mode
- System-wide theme toggle
- Persistent preference
- Optimized contrast for readability
- Smooth transitions

## 💾 Data Persistence

All data is stored in browser localStorage:
- **Transactions**: Full transaction history
- **User Role**: Current role preference
- **Dark Mode**: Theme preference

## 📱 Responsive Design

- **Mobile** (< 768px): 
  - Hamburger menu navigation
  - Card-based transaction list
  - Stacked summary cards
  - Touch-optimized controls

- **Tablet** (768px - 1024px):
  - Adaptive grid layouts
  - Optimized chart sizes

- **Desktop** (> 1024px):
  - Full navigation bar
  - Multi-column layouts
  - Enhanced data tables

## 🎨 Design Principles

1. **Clean & Minimal**: Focus on data and functionality
2. **Intuitive Navigation**: Clear page structure
3. **Visual Hierarchy**: Important data stands out
4. **Consistent Spacing**: Tailwind's spacing scale
5. **Accessible Colors**: WCAG AA compliant
6. **Loading States**: Graceful empty states

## 🔐 Role-Based UI Implementation

The role system is implemented entirely on the frontend using Context API:

```typescript
// Check user role
const { role } = useFinance();

// Conditional rendering
{role === 'admin' && (
  <Button onClick={handleAdd}>Add Transaction</Button>
)}

// Action validation
const handleDelete = (id: string) => {
  if (role !== 'admin') {
    toast.error('Only admins can delete transactions');
    return;
  }
  deleteTransaction(id);
};
```

## 📈 Charts & Visualizations

All charts are built with Recharts and include:
- Responsive containers
- Custom tooltips
- Dark mode support
- Smooth animations
- Accessible color palettes

## 🎯 Key Highlights

- **120+ Mock Transactions**: Realistic data spanning 6 months
- **12+ Categories**: Comprehensive classification
- **3 Pages**: Dashboard, Transactions, Insights
- **10+ Chart Types**: Multiple visualization methods
- **Zero External APIs**: Fully frontend-based
- **TypeScript**: Full type safety
- **Component Library**: 40+ shadcn/ui components

## 🔄 State Management

Global state managed via Context API:
- Transactions array
- User role
- Dark mode preference
- CRUD operations

Local state for:
- Filters and search
- Sort preferences
- Modal visibility
- Form inputs

## 🎨 UI/UX Features

- Hover effects on interactive elements
- Smooth page transitions
- Loading skeletons
- Empty state illustrations
- Confirmation dialogs for destructive actions
- Toast notifications for user feedback
- Form validation
- Keyboard navigation support

## 📝 Notes

- This is a **frontend-only** implementation
- No backend or database required
- Data resets when localStorage is cleared
- Mock data generated on first load
- Role switching simulates RBAC without authentication

## 🌟 Optional Enhancements Implemented

- ✅ Dark mode
- ✅ Data persistence (localStorage)
- ✅ Export functionality (CSV)
- ✅ Advanced filtering and sorting
- ✅ Smooth animations

## 📄 License

This project is for evaluation purposes.

---

Built with ❤️ using React, TypeScript, and Tailwind CSS
