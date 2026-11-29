"use client";

import { useState } from "react";
import type { SiteLocale } from "@/lib/locale-paths";
import { cityBudget, cityBudgetDefaults, cityRentExamples, euros } from "@/lib/budget-scenarios";

const labels = {
  es: {
    cityTitle: "Calcula qué alquiler puedes pagar",
    rent: "Alquiler con gastos al mes",
    income: "Ingresos netos al mes",
    expenses: "Otros gastos al mes", cityReserve: "Ahorro o margen al mes",
    maxRent: "Alquiler máximo con tu margen",
    remainder: "Saldo tras gastos y margen",
    cityNote: "Incluye por separado luz, internet, comida y transporte si no están en el alquiler. Un saldo negativo indica cuánto tendrías que recortar.",
  },
  en: {
    cityTitle: "Find your affordable rent",
    rent: "Monthly rent including charges",
    income: "Monthly take-home income",
    expenses: "Other monthly spending", cityReserve: "Monthly savings or buffer",
    maxRent: "Maximum rent within your budget",
    remainder: "Balance after spending and buffer",
    cityNote: "Budget separately for electricity, internet, food and transport if your rent excludes them. A negative balance shows how much you need to cut.",
  },
  de: {
    cityTitle: "Dein Mietbudget berechnen",
    rent: "Monatliche Warmmiete",
    income: "Monatliches Nettoeinkommen",
    expenses: "Weitere monatliche Ausgaben", cityReserve: "Monatliche Sparrate oder Rücklage",
    maxRent: "Maximale Warmmiete mit Rücklage",
    remainder: "Saldo nach Ausgaben und Rücklage",
    cityNote: "Plane Strom, Internet, Lebensmittel und Verkehr separat ein, soweit sie nicht in der Miete enthalten sind. Ein negativer Saldo zeigt, wie viel du einsparen müsstest.",
  },
};

export function BudgetPlanner({ locale }: { locale: SiteLocale }) {
  const t = labels[locale];
  const [inputs, setInputs] = useState({ ...cityBudgetDefaults, rent: cityRentExamples[0].rent });
  const fields = [["income", t.income], ["rent", t.rent], ["expenses", t.expenses], ["reserve", t.cityReserve]] as const;
  const monthly = cityBudget(inputs.income, inputs.rent, inputs.expenses, inputs.reserve);
  const outputs = [[t.maxRent, Math.max(0, monthly.maxRent)], [t.remainder, monthly.remainder]] as const;

  return <section className="article-section editorial-budget" id="city-budget">
    <h2>{t.cityTitle}</h2>
    <div className="editorial-budget-fields">
      {fields.map(([key, label]) => <label className="form-field" key={key}>
        <span>{label} (€)</span>
        <input type="number" min="0" step="any" inputMode="decimal" value={inputs[key] || ""}
          onChange={(event) => {
            const value = event.currentTarget.valueAsNumber;
            setInputs((current) => ({ ...current, [key]: Number.isFinite(value) ? Math.max(0, value) : 0 }));
          }}/>
      </label>)}
    </div>
    <dl aria-live="polite" className="editorial-budget-results">
      {outputs.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{euros(locale, value, Number.isInteger(value) ? 0 : 2)}</dd></div>)}
    </dl>
    <p>{t.cityNote}</p>
  </section>;
}
