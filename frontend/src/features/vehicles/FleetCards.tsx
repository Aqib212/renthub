import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Button, Card, CardContent, LinearProgress, Stack, Typography } from "@mui/material";
import { jamaApi } from "@/api/vehicles";
import { useT } from "@/i18n";
import { formatBDT, toBnDigits } from "@/utils/format";
import { tokens } from "@/theme";
import { todayBd } from "./JamaSheetPage";

/** Dashboard: today's jama when the workspace has daily leases. Hidden otherwise. (Expiring documents are in the dashboard's "Needs you".) */
export const FleetCards = () => {
  const { t, lang } = useT();
  const navigate = useNavigate();
  const { data: jama } = useQuery({ queryKey: ["jama", todayBd()], queryFn: () => jamaApi.sheet(todayBd()) });
  if (!jama?.rows.length) return null;
  const pct = jama.totals.expected > 0 ? Math.min(100, (jama.totals.collected / jama.totals.expected) * 100) : 0;

  return (
    <Card>
      <CardContent>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h6" component="h2" sx={{ fontSize: "1.0625rem" }}>{t("jama.title")}</Typography>
          <Button size="small" onClick={() => navigate("/jama")}>{t("jama.open")}</Button>
        </Stack>
        <Typography sx={{ mt: 1, fontSize: "1.625rem", fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>
          {formatBDT(jama.totals.collected, lang)}
          <Typography component="span" color="text.secondary" sx={{ fontSize: "0.9375rem" }}> / {formatBDT(jama.totals.expected, lang)}</Typography>
        </Typography>
        <LinearProgress variant="determinate" value={pct} aria-label={t("jama.title")} sx={{ my: 1.5, height: 8, borderRadius: 4, bgcolor: tokens.rowLine, "& .MuiLinearProgress-bar": { borderRadius: 4 } }} />
        <Typography color="text.secondary" sx={{ fontSize: "0.875rem" }}>
          {t("jama.drivers", { n: lang === "bn" ? toBnDigits(jama.rows.length) : jama.rows.length })} · {t("jama.totalOwed")}: <b>{formatBDT(jama.totals.owed, lang)}</b>
        </Typography>
      </CardContent>
    </Card>
  );
};
