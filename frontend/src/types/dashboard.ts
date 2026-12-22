export interface DashboardStats {
  totalBuildings: number;
  totalFlats: number;
  occupiedFlats: number;
  vacantFlats: number;
  currentMonthCollection: number;
  currentMonthTotal: number;
  currentMonthDue: number;
  totalDue: number;
  monthExpenses: number;
  depositsHeld: number;
  totalInvoices: number;
}

export interface MonthlyCollectionPoint {
  month: number;
  year: number;
  collected: number;
  due: number;
}

export interface RecentPayment {
  id: string;
  amount: number;
  method: string;
  date: string;
  flatName: string;
  transactionId: string | null;
}

export interface UnpaidInvoice {
  id: number;
  invoiceNo: string;
  month: number;
  year: number;
  flatName: string;
  tenantName: string | null;
  tenantPhone: string | null;
  dueAmount: number;
  status: string;
}

export interface DashboardData {
  stats: DashboardStats;
  charts: {
    monthlyCollection: MonthlyCollectionPoint[];
  };
  unpaidInvoices: UnpaidInvoice[];
  recentPayments: RecentPayment[];
}
