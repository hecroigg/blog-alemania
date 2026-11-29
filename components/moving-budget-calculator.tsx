"use client";

import { useState } from "react";
import { euros } from "@/lib/budget-scenarios";
import type { SiteLocale } from "@/lib/locale-paths";
import { calculateMovingBudget, movingBudgetPresets, type MovingBudgetInputs } from "@/lib/moving-budget";

const copy = {
  es: {
    title: "Tu presupuesto hasta el primer ingreso",
    room: "Ejemplo de habitación", flat: "Ejemplo de piso",
    rent: "Alquiler mensual con gastos (Warmmiete)", deposit: "Fianza total del contrato",
    setup: "Viaje y compras de llegada", monthly: "Gastos mensuales aparte del alquiler", temporary: "Alojamiento temporal (total)",
    rentPayments: "Alquileres que vencen antes de cobrar", livingMonths: "Meses de gastos que cubrirás", buffer: "Colchón para imprevistos",
    pay: "Pago de la fianza", split: "En tres cuotas mensuales", all: "Completa al inicio",
    beforeIncome: "Pagos antes de cobrar", savingsTarget: "Ahorro objetivo con colchón", remainingDeposit: "Fianza pendiente después de cobrar",
    breakdown: "Desglose", rentDue: "Alquiler", depositDue: "Fianza", livingCosts: "Gastos mensuales", oneOffCosts: "Viaje, compras y alojamiento temporal",
    hint: "Cuenta los alquileres que vencerán antes de que llegue el dinero, incluso si el segundo vence pocos días antes de cobrar. En los gastos mensuales incluye comida, transporte, luz y seguro si los pagas aparte.",
  },
  en: {
    title: "Your budget until your first income arrives",
    room: "Example room", flat: "Example flat",
    rent: "Monthly rent including charges (Warmmiete)", deposit: "Total deposit in your contract",
    setup: "Travel and setup purchases", monthly: "Monthly spending excluding rent", temporary: "Temporary accommodation (total)",
    rentPayments: "Rent payments due before you get paid", livingMonths: "Months of living costs to cover", buffer: "Emergency buffer",
    pay: "How you will pay the deposit", split: "Three monthly instalments", all: "In full up front",
    beforeIncome: "Bills before your first income", savingsTarget: "Savings target with buffer", remainingDeposit: "Deposit still due after you get paid",
    breakdown: "Breakdown", rentDue: "Rent", depositDue: "Deposit", livingCosts: "Monthly spending", oneOffCosts: "Travel, setup and temporary accommodation",
    hint: "Count each rent payment due before the money arrives, even if the second only comes a few days before payday. Add food, transport, electricity and insurance to monthly spending if you pay for them separately.",
  },
  de: {
    title: "Dein Budget bis zum ersten Geldeingang",
    room: "Beispiel WG-Zimmer", flat: "Beispiel Wohnung",
    rent: "Monatliche Warmmiete", deposit: "Gesamte Kaution laut Vertrag",
    setup: "Anreise und Anschaffungen", monthly: "Monatliche Ausgaben ohne Miete", temporary: "Übergangsunterkunft (gesamt)",
    rentPayments: "Fällige Monatsmieten bis zum Geldeingang", livingMonths: "Monate mit laufenden Ausgaben", buffer: "Reserve für Unvorhergesehenes",
    pay: "Zahlung der Kaution", split: "In drei monatlichen Raten", all: "Vollständig am Anfang",
    beforeIncome: "Ausgaben bis zum Geldeingang", savingsTarget: "Sparziel inklusive Reserve", remainingDeposit: "Danach noch offene Kaution",
    breakdown: "Aufschlüsselung", rentDue: "Miete", depositDue: "Kaution", livingCosts: "Laufende Ausgaben", oneOffCosts: "Anreise, Anschaffungen und Übergangsunterkunft",
    hint: "Zähle alle Mieten, die vor dem Geldeingang fällig werden, auch wenn die zweite nur wenige Tage vorher ansteht. Rechne Lebensmittel, Verkehr, Strom und Versicherung zu den laufenden Ausgaben, soweit du sie separat zahlst.",
  },
};

export function MovingBudgetCalculator({ locale }: { locale: SiteLocale }) {
  const t = copy[locale];
  const [inputs, setInputs] = useState<MovingBudgetInputs>(movingBudgetPresets.room);
  const [installments, setInstallments] = useState(true);
  const result = calculateMovingBudget(inputs, installments);
  const moneyFields = ["rent", "deposit", "monthly", "setup", "temporary", "buffer"] as const;
  const periodFields = ["rentPayments", "livingMonths"] as const;
  const totals = ["beforeIncome", "savingsTarget", "remainingDeposit"] as const;
  const breakdown = ["rentDue", "depositDue", "livingCosts", "oneOffCosts"] as const;
  const format = (value: number) => euros(locale, value, Number.isInteger(value) ? 0 : 2);

  return <section className="editorial-budget" aria-labelledby="moving-budget-heading">
    <h2 id="moving-budget-heading">{t.title}</h2>
    <p id="moving-budget-hint">{t.hint}</p>
    <div className="salary-presets">
      {(["room", "flat"] as const).map((preset) => (
        <button type="button" key={preset} className="button button-secondary" onClick={() => {
          setInputs(movingBudgetPresets[preset]);
          setInstallments(true);
        }}>{t[preset]}</button>
      ))}
    </div>
    <div className="editorial-budget-fields">
      {moneyFields.map((key) => <label className="form-field" key={key}>
        <span>{t[key]} (€)</span>
        <input type="number" min="0" step="0.01" inputMode="decimal" value={inputs[key] || ""}
          onChange={(event) => {
            const amount = event.currentTarget.valueAsNumber;
            setInputs((current) => ({ ...current, [key]: Number.isFinite(amount) ? Math.max(0, amount) : 0 }));
          }} />
      </label>)}
      {periodFields.map((key) => <label className="form-field" key={key}>
        <span>{t[key]}</span>
        <select value={inputs[key]} aria-describedby="moving-budget-hint" onChange={(event) => {
          const count = Number(event.currentTarget.value);
          setInputs((current) => ({ ...current, [key]: count }));
        }}>
          {Array.from({ length: 13 }, (_, count) => <option value={count} key={count}>{count}</option>)}
        </select>
      </label>)}
      <label className="form-field">
        <span>{t.pay}</span>
        <select value={installments ? "split" : "full"} onChange={(event) => setInstallments(event.currentTarget.value === "split")}>
          <option value="split">{t.split}</option>
          <option value="full">{t.all}</option>
        </select>
      </label>
    </div>
    <dl className="editorial-budget-results" aria-live="polite" aria-atomic="true">
      {totals.map((key) => <div key={key}><dt>{t[key]}</dt><dd>{format(result[key])}</dd></div>)}
    </dl>
    <details>
      <summary>{t.breakdown}</summary>
      <dl className="editorial-budget-results">
        {breakdown.map((key) => <div key={key}><dt>{t[key]}</dt><dd>{format(result[key])}</dd></div>)}
      </dl>
    </details>
  </section>;
}
