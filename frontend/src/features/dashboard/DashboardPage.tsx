import { useEffect, useState, type ReactNode } from "react";
import { keyframes } from "@emotion/react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Alert, Box, Button, ButtonBase, Card, CardContent, Chip, Grid, LinearProgress, Skeleton, Stack, Typography } from "@mui/material";
import { ChevronRight, EditCalendarOutlined, ApartmentOutlined, PaymentsOutlined, LogoutOutlined, DescriptionOutlined } from "@mui/icons-material";
import { PageHeader } from "@/components/ui/PageHeader";
import { AccountBanner } from "@/components/AccountBanner";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { FleetCards } from "@/features/vehicles/FleetCards";
import { claimsApi } from "@/features/payments/components/ClaimsPanel";
import { agreementApi } from "@/api/agreement";
import { expiringApi, type ExpiringDoc } from "@/api/vehicles";
import { useDashboard } from "@/hooks/useDashboard";
import { useCurrentMembership } from "@/store/authStore";
import { useT } from "@/i18n";
import type { MessageKey } from "@/i18n/en";
import { formatBDT, formatDate, toBnDigits } from "@/utils/format";
import { INVOICE_STATUS, tokens } from "@/theme";
import { MonthlyCollectionChart } from "./components/Charts/MonthlyCollectionChart";

const num = { fontVariantNumeric: "tabular-nums" } as const;
const REDUCE = "@media (prefers-reduced-motion: reduce)";
/** Loaded page settles in over the skeleton: opacity only, so it stays on for reduced motion too. */
const settle = keyframes`from { opacity: 0 } to { opacity: 1 }`;
/** Row hover tint, quick enough to read as feedback, not latency (design.json ease-standard). */
const rowHover = { transition: "background-color 150ms cubic-bezier(0.4, 0, 0.2, 1)" } as const;

/**
 * The dashboard's one authored moment: "collected of billed" fills from empty to its share on load,
 * so the owner sees how much of the month has come in. Reduced motion: shows the final value at once.
 */
let fillPlayed = false; // fill once per session: coming back to the dashboard shows the bar as it is

const CollectedBar = ({ pct, label }: { pct: number; label: string }) => {
  const [first] = useState(!fillPlayed); // read once: the effect below flips the flag before the fill renders
  const [shown, setShown] = useState(first ? 0 : pct);
  useEffect(() => {
    fillPlayed = true;
    const id = requestAnimationFrame(() => setShown(pct));
    return () => cancelAnimationFrame(id);
  }, [pct]);
  return (
    <LinearProgress
      variant="determinate"
      value={shown}
      aria-label={label}
      sx={{
        mt: 1.5, height: 8, borderRadius: 4, bgcolor: tokens.rowLine,
        "& .MuiLinearProgress-bar": { borderRadius: 4, transition: `transform 700ms cubic-bezier(0.16, 1, 0.3, 1) ${first ? 200 : 0}ms`, [REDUCE]: { transition: "none" } },
      }}
    />
  );
};
/** Text inside a row button: spans (valid inside <button>), rem sizes so browser text settings apply. */
const rowText = { display: "block", fontSize: "0.9375rem", textWrap: "pretty" } as const;
const subText = { display: "block", fontSize: "0.875rem", color: "text.secondary" } as const;

const docLink = (d: ExpiringDoc) =>
  !d.owner ? null
  : d.owner.type === "vehicle" ? `/vehicles/${d.owner.id}`
  : d.owner.type === "tenant" ? `/tenants/${d.owner.id}`
  : d.owner.type === "agreement" ? `/agreements/${d.owner.id}`
  : "/flats";

const SectionTitle = ({ children, action }: { children: ReactNode; action?: ReactNode }) => (
  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
    <Typography variant="h6" component="h2" sx={{ fontSize: "1.0625rem" }}>{children}</Typography>
    {action}
  </Stack>
);

/** A tappable ledger line: label on the left, value on the right, chevron. */
const Line = ({ label, value, sub, onClick }: { label: ReactNode; value: ReactNode; sub?: ReactNode; onClick?: () => void }) => (
  <ButtonBase
    onClick={onClick}
    sx={{ width: "calc(100% + 16px)", display: "flex", alignItems: "center", gap: 1, py: 1.25, px: 1, mx: -1, borderRadius: 2, textAlign: "left", borderTop: `1px solid ${tokens.rowLine}`, ...rowHover, "&:hover": { bgcolor: "action.hover" }, "&.Mui-focusVisible": { outline: `2px solid ${tokens.green}` } }}
  >
    <Typography component="span" sx={{ ...rowText, flex: 1, minWidth: 0 }}>{label}</Typography>
    <Box component="span" sx={{ textAlign: "right" }}>
      <Typography component="span" sx={{ ...rowText, fontWeight: 600, ...num, whiteSpace: "nowrap" }}>{value}</Typography>
      {sub && <Typography component="span" sx={{ ...subText, whiteSpace: "nowrap" }}>{sub}</Typography>}
    </Box>
    <ChevronRight sx={{ color: "text.secondary", fontSize: 20 }} />
  </ButtonBase>
);

/** Portal claims, move-out requests and expiring documents: what waits for the owner. Hidden when nothing does. */
/** The "Needs you" sources. The page waits for them (shared cache), so the list never pushes the money summary down after it appears. */
const useNeedsYou = () => {
  const claims = useQuery({ queryKey: ["payment-claims"], queryFn: claimsApi.pending });
  const notices = useQuery({ queryKey: ["notice-requests"], queryFn: () => agreementApi.noticeRequests() });
  const docs = useQuery({ queryKey: ["documents", "expiring"], queryFn: () => expiringApi.list(30) });
  return { claims: claims.data ?? [], notices: notices.data ?? [], docs: docs.data ?? [], isLoading: claims.isLoading || notices.isLoading || docs.isLoading };
};

const NeedsYou = () => {
  const { t, lang } = useT();
  const n = (v: number) => (lang === "bn" ? toBnDigits(v) : v);
  const navigate = useNavigate();
  const { claims, notices, docs } = useNeedsYou();

  const items: { key: string; icon: ReactNode; text: ReactNode; when?: ReactNode; urgent?: boolean; to: string }[] = [];
  if (claims.length) items.push({ key: "claims", icon: <PaymentsOutlined />, text: claims.length === 1 ? t("dash.claims.one") : t("dash.claims", { n: n(claims.length) }), to: "/payments" });
  if (notices.length) items.push({ key: "notices", icon: <LogoutOutlined />, text: notices.length === 1 ? t("dash.notices.one") : t("dash.notices", { n: n(notices.length) }), to: `/agreements/${notices[0].agreementId}` });
  for (const d of docs.slice(0, 4)) {
    items.push({
      key: `doc${d.id}`,
      icon: <DescriptionOutlined />,
      text: <><b>{t(`doc.kind.${d.kind}` as MessageKey)}</b>{d.owner ? ` · ${d.owner.label}` : ""}</>,
      when: d.daysLeft < 0 ? t("dash.expiredOn", { date: formatDate(d.expiresAt, lang) }) : d.daysLeft === 0 ? t("dash.expiresToday") : t("doc.expiresIn", { days: n(d.daysLeft) }),
      urgent: d.daysLeft <= 7,
      to: docLink(d) ?? "/",
    });
  }
  if (!items.length) return null;
  const total = items.length - Math.min(docs.length, 4) + docs.length;

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent sx={{ pb: "12px !important" }}>
        <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 0.5 }}>
          <Typography variant="h6" component="h2" sx={{ fontSize: "1.0625rem" }}>{t("dash.needs")}</Typography>
          <Box sx={{ minWidth: 24, height: 24, px: 0.75, borderRadius: 999, bgcolor: tokens.marigold, color: tokens.ink, display: "grid", placeItems: "center", fontWeight: 700, fontSize: "0.8125rem" }}>
            {n(total)}
          </Box>
        </Stack>
        {items.map((it) => (
          <ButtonBase
            key={it.key}
            onClick={() => navigate(it.to)}
            sx={{ width: "calc(100% + 16px)", display: "flex", alignItems: "center", gap: 1.5, py: 1.25, px: 1, mx: -1, borderRadius: 2, textAlign: "left", borderTop: `1px solid ${tokens.rowLine}`, ...rowHover, "&:hover": { bgcolor: "action.hover" }, "&.Mui-focusVisible": { outline: `2px solid ${tokens.green}` } }}
          >
            <Box component="span" sx={{ color: "text.secondary", display: "flex", "& svg": { fontSize: 20 } }}>{it.icon}</Box>
            <Box component="span" sx={{ flex: 1, minWidth: 0 }}>
              <Typography component="span" sx={rowText}>{it.text}</Typography>
              {it.when && <Typography component="span" sx={{ ...subText, color: it.urgent ? "error.main" : "text.secondary" }}>{it.when}</Typography>}
            </Box>
            <ChevronRight sx={{ color: "text.secondary", fontSize: 20 }} />
          </ButtonBase>
        ))}
        {docs.length > 4 && <Typography sx={{ ...subText, pt: 1 }}>{t("dash.more", { n: n(docs.length - 4) })}</Typography>}
      </CardContent>
    </Card>
  );
};

const Loading = () => (
  <Grid container spacing={2}>
    <Grid item xs={12}><Skeleton variant="rounded" height={64} /></Grid>
    <Grid item xs={12} md={5}><Skeleton variant="rounded" height={340} /></Grid>
    <Grid item xs={12} md={7}><Skeleton variant="rounded" height={340} /></Grid>
  </Grid>
);

export const DashboardPage = () => {
  const { t, lang } = useT();
  const navigate = useNavigate();
  const { data, isLoading: dashLoading, error, refetch, isFetching } = useDashboard();
  const isLoading = useNeedsYou().isLoading || dashLoading;
  const role = useCurrentMembership()?.role;
  const canBill = role === "OWNER" || role === "MANAGER" || role === "ACCOUNTANT";
  const money = (v: number) => formatBDT(v, lang);
  const n = (v: number) => (lang === "bn" ? toBnDigits(v) : String(v));
  const monthLabel = new Date().toLocaleString(lang === "bn" ? "bn-BD" : "en-GB", { month: "long", year: "numeric" });

  const header = (
    <PageHeader
      title={t("nav.dashboard")}
      subtitle={t("dash.subtitle", { month: monthLabel })}
      actions={canBill ? <Button variant="contained" startIcon={<EditCalendarOutlined />} onClick={() => navigate("/billing")}>{t("dash.billing")}</Button> : undefined}
    />
  );

  if (isLoading) return <Box>{header}<Loading /></Box>;
  if (error || !data) {
    return (
      <Box>
        {header}
        <Alert severity="error" action={<Button color="inherit" disabled={isFetching} onClick={() => refetch()}>{t("dash.retry")}</Button>}>
          {t("dash.error")}
        </Alert>
      </Box>
    );
  }

  const { stats, charts, recentPayments, unpaidInvoices } = data;

  if (stats.totalBuildings === 0 && stats.totalInvoices === 0 && recentPayments.length === 0) {
    return (
      <Box>
        {header}
        <AccountBanner />
        <Card sx={{ maxWidth: 560 }}>
          <CardContent sx={{ p: 3 }}>
            <ApartmentOutlined sx={{ color: "primary.main", fontSize: 32 }} />
            <Typography variant="h6" sx={{ mt: 1 }}>{t("dash.start.title")}</Typography>
            <Typography color="text.secondary" sx={{ mt: 0.5, mb: 2 }}>{t("dash.start.body")}</Typography>
            <Button variant="contained" onClick={() => navigate("/buildings")}>{t("dash.start.cta")}</Button>
          </CardContent>
        </Card>
      </Box>
    );
  }

  const billed = stats.currentMonthTotal;
  const collected = stats.currentMonthCollection;
  const pct = billed > 0 ? Math.min(100, Math.round((collected / billed) * 100)) : 0;
  const earlier = Math.max(0, Math.round((stats.totalDue - stats.currentMonthDue) * 100) / 100);
  const unpaid = unpaidInvoices; // the 5 largest open debts, ordered by the API
  const period = (m: number, y: number) => new Date(y, m - 1, 1).toLocaleString(lang === "bn" ? "bn-BD" : "en-GB", { month: "short", year: "numeric" });

  return (
    <Box sx={{ animation: `${settle} 200ms ease-out` }}>
      {header}
      <AccountBanner />
      <NeedsYou />

      <Grid container spacing={2} sx={{ mb: 2 }}>
        {/* This month, as an account-book page */}
        <Grid item xs={12} md={5}>
          <Card sx={{ height: "100%" }}>
            <CardContent>
              <SectionTitle>{t("dash.month")}</SectionTitle>
              {billed > 0 ? (
                <>
                  <Typography sx={{ fontFamily: "Manrope, 'Hind Siliguri', sans-serif", fontWeight: 800, fontSize: "2rem", lineHeight: 1.2, letterSpacing: "-0.01em", ...num }}>{money(collected)}</Typography>
                  <Typography color="text.secondary" sx={{ fontSize: "0.9375rem", ...num }}>{t("dash.collectedOf", { billed: money(billed) })}</Typography>
                  <CollectedBar pct={pct} label={t("dash.pct", { p: n(pct) })} />
                  <Typography sx={{ fontSize: "0.875rem", color: "text.secondary", mt: 0.75, mb: 1.5 }}>{t("dash.pct", { p: n(pct) })}</Typography>
                </>
              ) : (
                <Typography color="text.secondary" sx={{ mb: 1.5 }}>{t("dash.noBills")}</Typography>
              )}
              <Line label={t("dash.stillDue")} value={money(stats.currentMonthDue)} onClick={() => navigate("/invoices")} />
              {earlier > 0 && <Line label={t("dash.earlier")} value={money(earlier)} onClick={() => navigate("/invoices")} />}
              <Line label={t("dash.spent")} value={money(stats.monthExpenses)} onClick={() => navigate("/expenses")} />
              <Line label={t("dash.deposits")} value={money(stats.depositsHeld)} onClick={() => navigate("/reports?type=deposit_liability")} />
              {stats.totalFlats > 0 && (
                <Line
                  label={t("dash.occupied")}
                  value={t("dash.occValue", { occ: n(stats.occupiedFlats), total: n(stats.totalFlats) })}
                  sub={stats.vacantFlats > 0 ? t("dash.vacant", { n: n(stats.vacantFlats) }) : undefined}
                  onClick={() => navigate("/flats")}
                />
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Who hasn't paid */}
        <Grid item xs={12} md={7}>
          <Card sx={{ height: "100%" }}>
            <CardContent>
              <SectionTitle action={<Button size="small" onClick={() => navigate("/invoices")}>{t("dash.seeAll")}</Button>}>{t("dash.unpaid")}</SectionTitle>
              {unpaid.length === 0 ? (
                <Typography color="text.secondary" sx={{ py: 3, textAlign: "center" }}>{t("dash.allPaid")}</Typography>
              ) : unpaid.map((inv) => {
                const st = INVOICE_STATUS[inv.status];
                return (
                  <Stack key={inv.id} direction="row" alignItems="center" spacing={0.5} sx={{ borderTop: `1px solid ${tokens.rowLine}` }}>
                    <ButtonBase
                      onClick={() => navigate(`/invoices/${inv.id}/print`)}
                      sx={{ flex: 1, minWidth: 0, display: "flex", alignItems: "center", gap: 1.5, py: 1.25, px: 1, ml: -1, borderRadius: 2, textAlign: "left", ...rowHover, "&:hover": { bgcolor: "action.hover" }, "&.Mui-focusVisible": { outline: `2px solid ${tokens.green}` } }}
                    >
                      <Box component="span" sx={{ flex: 1, minWidth: 0 }}>
                        <Typography component="span" sx={{ ...rowText, fontWeight: 600, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{inv.flatName}{inv.tenantName ? ` · ${inv.tenantName}` : ""}</Typography>
                        <Typography component="span" noWrap sx={subText}>{period(inv.month, inv.year)} · {inv.invoiceNo}</Typography>
                      </Box>
                      <Box component="span" sx={{ textAlign: "right", flexShrink: 0 }}>
                        <Typography component="span" sx={{ ...rowText, fontWeight: 700, ...num }}>{money(inv.dueAmount)}</Typography>
                        {st && <Chip size="small" color={st.color} label={t(`dash.st.${inv.status}` as MessageKey)} sx={{ mt: 0.25, height: 22 }} />}
                      </Box>
                    </ButtonBase>
                    <WhatsAppButton icon size="medium" path={`/invoices/${inv.id}/share-text`} />
                  </Stack>
                );
              })}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <FleetCards />

      <Grid container spacing={2} sx={{ mt: 0 }}>
        <Grid item xs={12} md={7}>
          <Card sx={{ height: "100%" }}>
            <CardContent>
              <SectionTitle>{t("dash.trend")}</SectionTitle>
              <Box sx={{ height: 260 }}>
                <MonthlyCollectionChart data={charts.monthlyCollection} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={5}>
          <Card sx={{ height: "100%" }}>
            <CardContent>
              <SectionTitle action={<Button size="small" onClick={() => navigate("/payments")}>{t("dash.seeAll")}</Button>}>{t("dash.latest")}</SectionTitle>
              {recentPayments.length === 0 ? (
                <Typography color="text.secondary" sx={{ py: 3, textAlign: "center" }}>{t("dash.noPayments")}</Typography>
              ) : recentPayments.map((p) => (
                <Stack key={p.id} direction="row" alignItems="center" spacing={1} sx={{ py: 1.25, borderTop: `1px solid ${tokens.rowLine}` }}>
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography noWrap sx={{ fontSize: "0.9375rem" }}>{p.flatName}</Typography>
                    <Typography noWrap sx={{ fontSize: "0.875rem", color: "text.secondary" }}>{t(`method.${p.method}` as MessageKey)} · {formatDate(p.date, lang)}</Typography>
                  </Box>
                  <Typography sx={{ fontSize: "0.9375rem", fontWeight: 600, ...num }}>{money(p.amount)}</Typography>
                </Stack>
              ))}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};
