import { prisma } from "../../shared/prisma";
import { toNumberId } from "../../shared/utils/helpers";
import { invoiceNo } from "../invoice/invoice.service";
import { assetVehicle, unitName } from "../../shared/utils/asset";
import { rawInvoiceScope } from "../../shared/scope";
import { depositBalance } from "../../shared/utils/rental";

function toNumber(val: unknown): number {
  if (val === null || val === undefined) return 0;
  if (typeof val === "bigint") return Number(val);
  if (typeof val === "object" && "toNumber" in (val as any)) {
    return (val as any).toNumber();
  }
  return Number(val);
}

const OPEN = { carriedForward: false, status: { not: "PAID" as const } };

export class DashboardService {
  /** Everything the owner dashboard shows: this month's money, open bills, deposits, the last 6 months. */
  async getOverview(orgId: string) {
    const org = toNumberId(orgId);
    const now = new Date();
    const currentMonth = now.getMonth() + 1;
    const currentYear = now.getFullYear();
    // the last 6 months, oldest first, crossing the year boundary when needed
    const last6 = Array.from({ length: 6 }, (_, i) => {
      const d = new Date(currentYear, currentMonth - 6 + i, 1);
      return { month: d.getMonth() + 1, year: d.getFullYear() };
    });

    const [
      totalBuildings,
      totalFlats,
      occupiedFlats,
      currentMonthStats,
      openDue,
      monthExpenses,
      depositGroups,
      unpaid,
      latestPayments,
      collectionRows,
    ] = await Promise.all([
      prisma.building.count({ where: { orgId: org } }),
      prisma.flat.count({ where: { floor: { building: { orgId: org } } } }),
      prisma.flat.count({ where: { floor: { building: { orgId: org } }, status: "OCCUPIED" } }),
      prisma.invoice.aggregate({
        where: { orgId: org, month: currentMonth, year: currentYear },
        _sum: { totalAmount: true, paidAmount: true, dueAmount: true },
        _count: true,
      }),
      prisma.invoice.aggregate({ where: { orgId: org, ...OPEN }, _sum: { dueAmount: true } }),
      prisma.expense.aggregate({
        where: { orgId: org, date: { gte: new Date(currentYear, currentMonth - 1, 1), lt: new Date(currentYear, currentMonth, 1) } },
        _sum: { amount: true },
      }),
      prisma.depositEntry.groupBy({
        by: ["type"],
        where: { agreement: { orgId: org } },
        _sum: { amount: true },
      }),
      // the largest open debts, whatever their month
      prisma.invoice.findMany({
        where: { orgId: org, ...OPEN },
        orderBy: { dueAmount: "desc" },
        take: 5,
        include: {
          flat: { select: { name: true } },
          asset: assetVehicle,
          tenant: { select: { firstName: true, lastName: true, phone: true } },
        },
      }),
      prisma.payment.findMany({
        where: { orgId: org },
        orderBy: { date: "desc" },
        take: 5,
        include: { invoice: { select: { flat: { select: { name: true } }, asset: assetVehicle } } },
      }),
      prisma.$queryRawUnsafe<any[]>(
        `SELECT i.year as yr, i.month as mn, SUM(i.paidAmount) as col, SUM(i.dueAmount) as due
         FROM invoices i
         WHERE i.orgId = ? AND (i.year * 12 + i.month) >= ?${rawInvoiceScope()}
         GROUP BY i.year, i.month`,
        org,
        last6[0].year * 12 + last6[0].month,
      ),
    ]);

    return {
      stats: {
        totalBuildings,
        totalFlats,
        occupiedFlats,
        vacantFlats: totalFlats - occupiedFlats,
        currentMonthCollection: toNumber(currentMonthStats._sum.paidAmount),
        currentMonthTotal: toNumber(currentMonthStats._sum.totalAmount),
        currentMonthDue: toNumber(currentMonthStats._sum.dueAmount),
        totalDue: toNumber(openDue._sum.dueAmount),
        monthExpenses: toNumber(monthExpenses._sum.amount),
        depositsHeld: depositBalance(depositGroups.map((g) => ({ type: g.type, amount: toNumber(g._sum.amount) }))),
        totalInvoices: currentMonthStats._count,
      },
      charts: {
        monthlyCollection: last6.map(({ month, year }) => {
          const r = collectionRows.find((x) => Number(x.mn) === month && Number(x.yr) === year);
          return { month, year, collected: r ? toNumber(r.col) : 0, due: r ? toNumber(r.due) : 0 };
        }),
      },
      unpaidInvoices: unpaid.map((i) => ({
        id: i.id,
        invoiceNo: invoiceNo(i),
        month: i.month,
        year: i.year,
        flatName: unitName(i),
        tenantName: i.tenant ? `${i.tenant.firstName} ${i.tenant.lastName}` : null,
        tenantPhone: i.tenant?.phone ?? null,
        dueAmount: toNumber(i.dueAmount),
        status: i.status,
      })),
      recentPayments: latestPayments.map((p) => ({
        id: p.id,
        amount: toNumber(p.amount),
        method: p.method,
        date: p.date,
        flatName: unitName(p.invoice),
        transactionId: p.transactionId,
      })),
    };
  }
}
