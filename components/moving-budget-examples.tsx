import Link from "next/link";
import { euros } from "@/lib/budget-scenarios";
import { exactGuidePath } from "@/lib/exact-guide-routes";
import type { SiteLocale } from "@/lib/locale-paths";
import { calculateMovingBudget, movingBudgetPresets } from "@/lib/moving-budget";

const copy = {
  es: {
    heading: "Qué cambia si pagas dos alquileres antes de cobrar",
    example: "En el ejemplo de piso propio, el alquiler con gastos es de 850 € y la fianza, de 1.950 €. Antes de la primera nómina vencen dos alquileres y dos cuotas de fianza. A eso se suman 840 € de comida, transporte y otras facturas de esos dos meses, 550 € de viaje y compras, y 400 € de alojamiento temporal.",
    result: (due: string, buffer: string, remainder: string) => `Necesitarías ${due} para esos pagos o ${buffer} con el colchón. Te quedaría una cuota de fianza de ${remainder} para después de cobrar.`,
    methodology: "Para la fianza en tres cuotas, la calculadora cuenta la primera al empezar el contrato y las otras dos junto con los dos alquileres siguientes. Usa el importe real de la fianza y comprueba aparte la Kaltmiete, que es el alquiler sin gastos y la base del límite legal.",
    law: "Consultar el § 551 del Código Civil alemán",
    guide: "Cómo comprobar la fianza de tu contrato",
  },
  en: {
    heading: "What changes if two rents fall due before payday",
    example: "In the flat example, rent including charges is €850 and the deposit is €1,950. Two rent payments and two instalments fall before the first payday. Add €840 of living expenses, €550 for travel and setup, and €400 for temporary accommodation.",
    result: (due: string, buffer: string, remainder: string) => `You would need ${due} for those bills, or ${buffer} with the buffer. One deposit instalment of ${remainder} comes after payday.`,
    methodology: "With three instalments, the calculator counts the first at the start of the tenancy and the next two with the following rents. Enter the actual deposit and check the Kaltmiete, or rent before charges, separately to work out the legal cap.",
    law: "Read section 551 of the German Civil Code",
    guide: "How to check your rental deposit",
  },
  de: {
    heading: "Was sich ändert, wenn zwei Mieten vor dem Gehalt fällig werden",
    example: "Im Wohnungsbeispiel beträgt die Warmmiete 850 € und die Kaution 1.950 €. Vor dem ersten Gehalt werden zwei Mieten und zwei Kautionsraten fällig. Dazu kommen 840 € für laufende Ausgaben, 550 € für Anreise und Anschaffungen und 400 € für die Übergangsunterkunft.",
    result: (due: string, buffer: string, remainder: string) => `Für diese Zahlungen brauchst du ${due}, mit Reserve ${buffer}. Nach dem Gehalt ist noch eine Kautionsrate von ${remainder} offen.`,
    methodology: "Bei drei Raten rechnet der Rechner die erste zu Mietbeginn und die beiden folgenden zu den nächsten Mietzahlungen. Gib die tatsächliche Kaution ein. Für die gesetzliche Obergrenze ist die Nettokaltmiete maßgeblich.",
    law: "§ 551 BGB nachlesen",
    guide: "Mietkaution im Vertrag prüfen",
  },
};

export function MovingBudgetExamples({ locale }: { locale: SiteLocale }) {
  const t = copy[locale];
  const { beforeIncome, savingsTarget, remainingDeposit } = calculateMovingBudget(movingBudgetPresets.flat, true);
  return <section className="article-section section-compact">
    <h2>{t.heading}</h2>
    <p>{t.example}</p>
    <p>{t.result(euros(locale, beforeIncome), euros(locale, savingsTarget), euros(locale, remainingDeposit))}</p>
    <p>{t.methodology}</p>
    <ul>
      <li><a href="https://www.gesetze-im-internet.de/bgb/__551.html">{t.law}</a></li>
      <li><Link href={exactGuidePath(locale, "deposit")}>{t.guide}</Link></li>
    </ul>
  </section>;
}
