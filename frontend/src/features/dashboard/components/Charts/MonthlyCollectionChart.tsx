import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from "chart.js";
import type { MonthlyCollectionPoint } from "@/types/dashboard";
import { tokens } from "@/theme";
import { useT } from "@/i18n";
import { formatBDT } from "@/utils/format";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

/** "Still due" bars: a mid grey from the paper ramp, 3:1 against white (WCAG 1.4.11). */
const DUE = "#8A948F";

/** Stacked bars: collected (green) + still due (grey) = what was billed that month. */
export const MonthlyCollectionChart = ({ data }: { data: MonthlyCollectionPoint[] }) => {
  const { t, lang } = useT();
  const month = (m: number) => new Date(2000, m - 1, 1).toLocaleString(lang === "bn" ? "bn-BD" : "en-GB", { month: "short" });
  const font = { family: '"Hind Siliguri", sans-serif', size: 13 };
  const last = data[data.length - 1];
  const summary = last ? t("dash.chartLabel", { month: month(last.month), collected: formatBDT(last.collected, lang), due: formatBDT(last.due, lang) }) : "";

  return (
    <Bar
      role="img"
      aria-label={summary}
      data={{
        labels: data.map((d) => month(d.month)),
        datasets: [
          { label: t("dash.collected"), data: data.map((d) => d.collected), backgroundColor: tokens.green, borderRadius: 4, stack: "m" },
          { label: t("dash.due"), data: data.map((d) => d.due), backgroundColor: DUE, borderRadius: 4, stack: "m" },
        ],
      }}
      options={{
        responsive: true,
        maintainAspectRatio: false,
        // Chart.js defaults to 1s; half that is enough on a cheap phone, none for reduced motion
        animation: { duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 500, easing: "easeOutQuart" },
        plugins: {
          legend: { position: "top", align: "end", labels: { boxWidth: 12, boxHeight: 12, color: tokens.muted, font } },
          tooltip: { callbacks: { label: (c) => `${c.dataset.label}: ${formatBDT(c.parsed.y, lang)}` } },
        },
        scales: {
          x: { stacked: true, grid: { display: false }, ticks: { color: tokens.muted, font, maxRotation: 0, autoSkip: true } },
          y: {
            stacked: true,
            beginAtZero: true,
            border: { display: false },
            grid: { color: tokens.rowLine },
            ticks: { color: tokens.muted, font, maxTicksLimit: 5, callback: (v) => formatBDT(Number(v), lang) },
          },
        },
      }}
    />
  );
};
