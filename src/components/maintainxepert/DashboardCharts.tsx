"use client";

import { Area, AreaChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useEffect, useState } from "react";
import { useLocale } from "@/lib/maintainxepert/i18n/locale";

const downtime = [
  { day: "Mon", hours: 1.2 }, { day: "Tue", hours: 0.6 }, { day: "Wed", hours: 2.4 },
  { day: "Thu", hours: 0.9 }, { day: "Fri", hours: 1.6 }, { day: "Sat", hours: 0.5 }, { day: "Sun", hours: 1.1 },
];

export function DowntimeChart() {
  const { t } = useLocale();
  const [dark, setDark] = useState(() => typeof document !== "undefined" && document.documentElement.dataset.theme === "dark");
  useEffect(() => {
    const root = document.documentElement;
    const update = () => setDark(root.dataset.theme === "dark");
    update();
    const observer = new MutationObserver(update);
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);
  return <ResponsiveContainer width="100%" height="100%"><AreaChart data={downtime} margin={{ top: 8, right: 8, left: -22, bottom: 0 }}>
    {!dark && <defs><linearGradient id="downtimeFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--accent)" stopOpacity={0.25} /><stop offset="95%" stopColor="var(--accent)" stopOpacity={0} /></linearGradient></defs>}
    <CartesianGrid stroke="var(--border)" strokeDasharray="3 5" vertical={false} />
    <XAxis dataKey="day" tickFormatter={(day: string) => t(day)} axisLine={false} tickLine={false} tick={{ fill: "var(--muted)", fontSize: 11 }} />
    <YAxis axisLine={false} tickLine={false} tick={{ fill: "var(--muted)", fontSize: 11 }} />
    <Tooltip contentStyle={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, color: "var(--text)" }} />
    <Area type="monotone" dataKey="hours" stroke="var(--accent)" strokeWidth={2.5} fill={dark ? "var(--accent)" : "url(#downtimeFill)"} />
  </AreaChart></ResponsiveContainer>;
}

export function WorkStatusChart({ values }: { values: number[] }) {
  const { t, formatNumber } = useLocale();
  const data = [{ name: t("Open"), value: values[0] }, { name: t("In progress"), value: values[1] }, { name: t("On hold"), value: values[2] }, { name: t("Completed"), value: values[3] }];
  const colors = ["#f97316", "#3b82f6", "#eab308", "#14b8a6"];
  const total = data.reduce((sum, item) => sum + item.value, 0);
  return <div className="donut-wrap"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={data} dataKey="value" nameKey="name" innerRadius="68%" outerRadius="91%" paddingAngle={4} stroke="none">{data.map((entry, i) => <Cell key={entry.name} fill={colors[i]} />)}</Pie><Tooltip contentStyle={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, color: "var(--text)" }} /></PieChart></ResponsiveContainer><div className="donut-center"><strong>{formatNumber(total)}</strong><span>{t("work orders")}</span></div></div>;
}
