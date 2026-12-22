import { Alert, Stack } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { orgApi } from "@/api/org";
import { useT } from "@/i18n";
import { formatDate, toBnDigits } from "@/utils/format";

/** Dashboard: plan limit reached / plan expired / SMS credit low. Hidden when all is well. */
export const AccountBanner = () => {
  const { t, lang } = useT();
  const { data: org } = useQuery({ queryKey: ["org-current"], queryFn: orgApi.current });
  if (!org?.planInfo) return null;
  const p = org.planInfo;
  const n = (v: number) => (lang === "bn" ? toBnDigits(v) : v);
  const credits = org.smsCredits ?? 0;
  const notes: { severity: "warning" | "error"; text: string }[] = [];
  if (p.expired) notes.push({ severity: "warning", text: t("banner.expired", { plan: p.name, date: formatDate(p.paidUntil!, lang), limit: n(p.limit) }) });
  if (p.used >= p.limit) notes.push({ severity: "warning", text: t("banner.full", { used: n(p.used), limit: n(p.limit) }) });
  if (credits < 50) notes.push({ severity: credits <= 0 ? "error" : "warning", text: credits <= 0 ? t("banner.smsOut") : t("banner.smsLow", { n: n(credits) }) });
  if (!notes.length) return null;
  return <Stack spacing={1} sx={{ mb: 2 }}>{notes.map((x) => <Alert key={x.text} severity={x.severity}>{x.text}</Alert>)}</Stack>;
};
