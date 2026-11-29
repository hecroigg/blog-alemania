import { euros } from "@/lib/budget-scenarios";
import { calculateMovingBudget, movingBudgetPresets } from "@/lib/moving-budget";
import { exactGuidePath } from "@/lib/exact-guide-routes";
import { type SiteLocale, toolUrl } from "@/lib/locale-paths";
import type { Guide } from "@/lib/types";

type Update = Partial<Pick<Guide, "title" | "description" | "summary" | "eyebrow" | "sources" | "related">>
  & Pick<Guide, "sections"> & { faqs?: Guide["faqs"]; takeaways?: Guide["takeaways"] };

const depositLaw = "https://www.gesetze-im-internet.de/bgb/__551.html";
const housingRegistration = "https://www.make-it-in-germany.com/en/arriving-living/getting-started/housing-registration";
const jobsPortal = "https://www.arbeitsagentur.de/jobsuche/";
const internationalJobs = "https://www.make-it-in-germany.com/en/working-in-germany/job-listings";
const recognition = "https://www.anerkennung-in-deutschland.de/html/en/index.php";
const sickPay = "https://www.gesetze-im-internet.de/entgfg/__3.html";
const sickBenefit = "https://www.gesetze-im-internet.de/sgb_5/__46.html";
const certification = "https://www.gesetze-im-internet.de/entgfg/__5.html";
const sickDismissal = "https://www.gesetze-im-internet.de/entgfg/__8.html";
const notice = "https://www.gesetze-im-internet.de/bgb/__622.html";
const challenge = "https://www.gesetze-im-internet.de/kschg/__4.html";

function moveUpdate(locale: SiteLocale): Update {
  const examples = Object.values(movingBudgetPresets).map((preset) => ({
    ...preset,
    ...calculateMovingBudget(preset, true),
  }));
  const [room, flat] = examples.map((example) => euros(locale, example.savingsTarget));
  const flatRent = euros(locale, movingBudgetPresets.flat.rent);
  const flatDepositPayment = euros(locale, movingBudgetPresets.flat.deposit / 3);
  const flatSecondPayment = euros(locale, movingBudgetPresets.flat.rent + movingBudgetPresets.flat.deposit / 3);
  const copy = {
    es: {
      eyebrow: "Mudanza y presupuesto",
      takeaways: ["Pide dos cifras al casero: el alquiler sin gastos, que sirve para comprobar la fianza, y lo que pagarás cada mes con los gastos incluidos.", "Pregunta qué día te ingresarán la primera nómina. Si para entonces vence un segundo alquiler, apúntalo junto con su cuota de fianza.", "Calcula aparte el viaje, el alojamiento temporal y un margen para imprevistos. Mete la comida, la luz y el transporte en los gastos mensuales si los pagas aparte."],
      registration: "Qué preguntar antes de reservar alojamiento",
      registrationCopy: "Antes de reservar, pregunta cuánto pagarás cada mes, qué gastos van aparte y cuándo puedes entrar. Si vas a empadronarte allí, confirma quién te dará la Wohnungsgeberbestätigung, el documento que confirma que te has instalado en esa vivienda.",
      registrationMessage: "Puedes enviar este mensaje: «Könnten Sie mir bitte die Warmmiete, die Kaution und den frühesten Einzugstermin nennen? Bekomme ich beim Einzug eine Wohnungsgeberbestätigung?». Significa: «¿Podría decirme el alquiler con gastos, la fianza y la primera fecha disponible para entrar? ¿Me dará el justificante de vivienda cuando me instale?».",
      registrationLink: "Cómo empadronarte en Alemania (Anmeldung)",
      registrationNote: "Qué documentos se suelen pedir y cómo encontrar tu oficina.",
      calculatorTitle: "Calculadora de presupuesto para la mudanza",
      calculatorIntro: "Introduce el alquiler de tu oferta, la fianza acordada y las mensualidades que vencen antes de cobrar. Añade el alojamiento temporal y un margen para imprevistos para ver qué parte del ahorro necesitas tener disponible.",
      calculatorLink: "Calcular el dinero que necesito hasta cobrar",
      calculatorNote: "Compara fianza completa y en cuotas con tus propios importes.",
      documentsQuestion: "¿Qué preparo si todavía no he firmado un contrato?",
      documentsAnswer: "Prepara tu DNI o pasaporte, el justificante de empleo o matrícula si ya lo tienes y los documentos del seguro médico. Si necesitas permiso para vivir o trabajar en Alemania, comprueba cuándo podrás empezar. Si reservas un alojamiento temporal, mira cuánto costaría quedarte una semana más.",
      title: "¿Cuánto dinero necesito para mudarme a Alemania?",
      description: "Calcula cuánto ahorrar para mudarte a Alemania. Dos ejemplos con el alquiler, la fianza a plazos, el alojamiento temporal y los gastos hasta la primera nómina.",
      summary: `En estos ejemplos, una persona necesitaría ahorrar ${room} para mudarse a una habitación si solo paga un alquiler antes de cobrar, o ${flat} para un piso si tiene que pagar dos alquileres y un alojamiento temporal. Ambos presupuestos incluyen un margen para imprevistos y suponen que la fianza se paga en cuotas.`,
      heading: "Cuánto ahorrar según el tipo de alojamiento",
      intro: "Empieza por el alquiler mensual con gastos (Warmmiete) que figura en tu oferta. Añade lo que pagarás antes de cobrar: alquileres, cuotas de fianza, viaje, alojamiento temporal y gastos del día a día. Los importes de la tabla son ejemplos para una persona. Usa los de tu contrato y tus fechas de cobro para calcular tu caso.",
      installments: "En un alquiler residencial ordinario, el máximo de la fianza en dinero son tres meses de alquiler sin gastos (Kaltmiete). Por ejemplo, con 400 € de Kaltmiete el máximo es 1.200 €. Puedes pagarla en tres cuotas. La primera vence al inicio del contrato. Las otras dos se pagan junto con los dos alquileres siguientes.",
      caption: "Ejemplos de presupuesto en euros para una persona", columns: ["Gasto", "Habitación en piso compartido", "Piso propio"],
      rows: ["Alquileres antes de cobrar", "Fianza total acordada", "Parte de la fianza que pagas antes de cobrar", "Comida, transporte, luz y otros gastos", "Viaje y compras de llegada", "Alojamiento temporal", "Pagos antes de cobrar", "Margen para imprevistos", "Ahorro objetivo con margen", "Fianza que aún debes después de cobrar"],
      calculator: "Estima tus gastos mensuales", note: "Ajusta alimentación, transporte y gastos fijos a tu situación.",
      cashHeading: "Qué cambia si vence otro alquiler antes de cobrar",
      cash: `Imagina que entras al piso el 1 de octubre y cobras por primera vez el 5 de noviembre. Si el alquiler vence el día 1, tendrás que pagar octubre y noviembre antes de cobrar. En el ejemplo del piso, solo el segundo alquiler y su cuota de fianza suman ${flatSecondPayment} (${flatRent} de alquiler y ${flatDepositPayment} de fianza). La última cuota queda para diciembre.`,
      overlap: "Si además pasas diez noches en un alojamiento temporal de 40 € por noche, suma 400 € una sola vez. Incluye también cualquier noche que pagues mientras ya está en marcha el alquiler definitivo.",
      q: "¿Cuánto necesito si voy a Alemania sin trabajo?", a: "Añade al cálculo todos los meses que preveas vivir sin ingresos. Si tu alquiler con gastos es de 850 € y el resto de tus gastos asciende a 550 €, cada mes adicional sin ingresos requiere 1.400 €. Aclara también el coste del seguro antes de viajar.",
    },
    en: {
      eyebrow: "Moving and budgeting",
      takeaways: ["Get a breakdown of the rent and set aside the deposit, which ties up part of your savings.", "Count each rent payment and deposit instalment that falls before your first payday.", "If you need a short-term stay, include any nights you will pay for alongside your permanent rent."],
      registration: "What to ask before booking accommodation",
      registrationCopy: "Before booking, ask what you will pay each month, which bills come separately and when you can move in. If you will register there, ask who will give you the Wohnungsgeberbestätigung, the document that confirms you have moved in.",
      registrationMessage: "You can send: “Könnten Sie mir bitte die Warmmiete, die Kaution und den frühesten Einzugstermin nennen? Bekomme ich beim Einzug eine Wohnungsgeberbestätigung?” It means: “Could you tell me the rent including charges, the deposit and the earliest move-in date? Will I receive proof of occupancy when I move in?”",
      registrationLink: "Register your address in Germany",
      registrationNote: "Documents to prepare and how to find your local office.",
      calculatorTitle: "Moving budget calculator",
      calculatorIntro: "Enter the rent in your offer, the agreed deposit and the rental payments due before payday. Add temporary housing and a buffer to see how much money you need available.",
      calculatorLink: "Work out your budget until payday",
      calculatorNote: "Compare paying the full deposit and paying in instalments using your own figures.",
      documentsQuestion: "What should I prepare if I have not signed a lease?",
      documentsAnswer: "Check your residence or work route before fixing a moving date. Have your ID, proof of employment or enrolment if applicable, and insurance papers to hand. For a short-term stay, check the cancellation terms and how much it would cost to extend your booking by a week.",
      title: "How Much Money Do You Need to Move to Germany?",
      description: "Work out how much to save for a move to Germany. Compare two budgets with rent, deposit instalments, temporary accommodation and living costs before payday.",
      summary: `In these examples, a single person would need ${room} for a room with one rent payment before payday, or ${flat} for a flat with two rent payments and a temporary stay. Both examples include a buffer and assume the deposit is paid in instalments.`,
      heading: "How much to save for a room or a flat",
      intro: "Start with the monthly rent including charges (Warmmiete) in your offer. Add the costs due before you get paid: rent, deposit instalments, travel, temporary accommodation and everyday expenses. The table uses sample figures for one person. Replace them with your costs and pay dates.",
      installments: "For a standard residential lease, a cash deposit is capped at three months of rent before charges (Kaltmiete). If the base rent is €400, the maximum is €1,200. You can pay in three instalments. The first is due at the start of the lease. The others are due with the following two rent payments.",
      caption: "Example relocation budgets for one person in euros", columns: ["Cost", "Room in a shared flat", "Your own flat"],
      rows: ["Rent due before payday", "Full deposit agreed", "Deposit paid before payday", "Food, transport, electricity and other bills", "Travel and setup purchases", "Temporary accommodation", "Bills before payday", "Emergency buffer", "Savings target with buffer", "Deposit still due after payday"],
      calculator: "Estimate your monthly expenses", note: "Set your own groceries, transport and fixed costs.",
      cashHeading: "What changes if another rent payment falls before payday?",
      cash: `Imagine your tenancy starts on 1 October and you first get paid on 5 November. If rent falls due on the first of each month, you will pay for October and November before payday. In the flat example, the November rent and deposit instalment alone add ${flatSecondPayment} (${flatRent} in rent and ${flatDepositPayment} towards the deposit). The final deposit instalment comes in December.`,
      overlap: "If you also spend ten nights in temporary accommodation at €40 a night, budget another €400. Include any nights that overlap with your long-term rental.",
      q: "How much should I save to move to Germany without a job?", a: "Set aside enough for each month you expect to have no earnings. If rent including charges is €850 and everything else comes to €550, each additional month costs €1,400. Check your health coverage costs before leaving.",
    },
    de: {
      eyebrow: "Umzug und Budget",
      takeaways: ["Frag nach der Aufschlüsselung der Miete und plane die Kaution separat ein. Sie bindet einen Teil deiner Ersparnisse.", "Zähle die Mieten und Kautionsraten, die vor deinem ersten Gehalt fällig werden.", "Plane die Nächte in der Übergangsunterkunft ein, die du zusätzlich zur neuen Wohnung bezahlst."],
      registration: "Was du vor der Buchung einer Unterkunft klären solltest",
      registrationCopy: "Frag vor der Buchung nach der Warmmiete, den Kosten, die extra anfallen, und dem Einzugstermin. Wenn du dich dort anmelden willst, kläre, wer dir die Wohnungsgeberbestätigung ausstellt und wann du sie bekommst.",
      registrationMessage: "Frag zum Beispiel: „Könnten Sie mir bitte die Warmmiete, die Kaution und den frühesten Einzugstermin nennen? Bekomme ich beim Einzug eine Wohnungsgeberbestätigung?“ So kennst du Betrag, Datum und Unterlagen, bevor du Geld ausgibst.",
      registrationLink: "Wohnsitz in Deutschland anmelden",
      registrationNote: "Welche Unterlagen du brauchst und wie du die zuständige Stelle findest.",
      calculatorTitle: "Budgetrechner für deinen Umzug",
      calculatorIntro: "Trag die Warmmiete, die vereinbarte Kaution und die Zahl der vor deinem ersten Gehalt fälligen Mieten ein. Ergänze die Übergangsunterkunft und eine Rücklage für Unvorhergesehenes.",
      calculatorLink: "Budget bis zum ersten Gehalt berechnen",
      calculatorNote: "Vergleiche die volle Kaution mit der Ratenzahlung anhand deiner eigenen Beträge.",
      documentsQuestion: "Was kann ich vorbereiten, bevor ich eine Wohnung gefunden habe?",
      documentsAnswer: "Kläre vor der Terminplanung, welche Regeln für Aufenthalt und Arbeit gelten. Halte Ausweis, Versicherungsunterlagen und gegebenenfalls Arbeitsvertrag oder Immatrikulationsbescheinigung bereit. Prüfe bei einer Übergangsunterkunft, was eine zusätzliche Woche kostet und wie die Stornierung geregelt ist.",
      title: "Umzug nach Deutschland: Wie viel Geld brauchst du?",
      description: "Berechne die Kosten für deinen Umzug nach Deutschland. Zwei Beispiele mit Warmmiete, Kautionsraten, Übergangsunterkunft und Ausgaben bis zum ersten Gehalt.",
      summary: `In diesen Beispielen braucht eine Person ${room} für ein WG-Zimmer mit einer fälligen Miete bis zum ersten Gehalt oder ${flat} für eine eigene Wohnung mit zwei Mieten und einer Übergangsunterkunft. Beide Rechnungen enthalten eine Rücklage und gehen von Kautionsraten aus.`,
      heading: "Was du für ein WG-Zimmer oder eine eigene Wohnung zurücklegen solltest",
      intro: "Nimm die monatliche Warmmiete aus dem Wohnungsangebot. Addiere alle Ausgaben bis zum ersten Gehalt: Mieten, Kautionsraten, Anreise, Übergangsunterkunft und laufende Kosten. Die Tabelle zeigt Beispielbeträge für eine Person. Rechne für deine Planung mit deinen eigenen Beträgen und Terminen.",
      installments: "Bei einem gewöhnlichen Wohnraummietvertrag darf eine Barkaution höchstens drei Nettokaltmieten betragen. Bei 400 € Nettokaltmiete sind das maximal 1.200 €. Du kannst in drei Raten zahlen. Die erste Rate ist zu Mietbeginn fällig. Die anderen kommen zu den nächsten beiden Mietzahlungen hinzu.",
      caption: "Zwei Umzugsbudgets für eine Person in Euro", columns: ["Ausgabe", "WG-Zimmer", "Eigene Wohnung"],
      rows: ["Fällige Mieten bis zum Gehalt", "Vereinbarte Gesamtkaution", "Kaution vor dem ersten Gehalt", "Lebensmittel, Verkehr, Strom und weitere Kosten", "Anreise und Anschaffungen", "Übergangsunterkunft", "Ausgaben bis zum Gehalt", "Reserve für Unvorhergesehenes", "Sparziel inklusive Reserve", "Nach dem Gehalt noch offene Kaution"],
      calculator: "Monatliche Ausgaben schätzen", note: "Berechne deine Kosten für Lebensmittel, Verkehr und laufende Verträge.",
      cashHeading: "Was ändert sich, wenn vor dem Gehalt noch eine Miete fällig wird?",
      cash: `Angenommen, dein Mietvertrag beginnt am 1. Oktober und dein erstes Gehalt kommt am 5. November. Wenn die Miete jeweils am Ersten fällig ist, zahlst du Oktober und November vor dem Gehalt. Im Wohnungsbeispiel kommen allein für die Novembermiete und die zweite Kautionsrate ${flatSecondPayment} hinzu (${flatRent} Miete und ${flatDepositPayment} Kaution). Die letzte Rate ist im Dezember fällig.`,
      overlap: "Kommen zehn Nächte in einer Übergangsunterkunft zu 40 € pro Nacht hinzu, plane dafür 400 € ein. Zähle auch Nächte mit, die sich mit dem Mietvertrag überschneiden.",
      q: "Wie viel Geld brauche ich für den Umzug ohne Job?", a: "Plane für jeden erwarteten Monat ohne Einkommen Geld ein. Bei 850 € Warmmiete und 550 € für den übrigen Bedarf kostet jeder zusätzliche Monat 1.400 €. Kläre vor der Anreise auch die Kosten für deinen Krankenversicherungsschutz.",
    },
  }[locale];
  const values = examples.map((example) => [
    example.rentDue, example.deposit, example.depositDue, example.livingCosts, example.setup,
    example.temporary, example.beforeIncome, example.buffer, example.savingsTarget, example.remainingDeposit,
  ]);
  return {
    title: copy.title, description: copy.description, summary: copy.summary, eyebrow: copy.eyebrow, takeaways: copy.takeaways,
    sections: [{
      heading: copy.heading, paragraphs: [copy.intro, copy.installments],
      table: { caption: copy.caption, columns: copy.columns, rows: copy.rows.map((label, index) => [label, ...values.map((example) => euros(locale, example[index]))]) },
      resources: [{ label: copy.calculator, note: copy.note, url: toolUrl(locale, "cost-of-living") }],
    }, {
      heading: copy.cashHeading, paragraphs: [copy.cash, copy.overlap],
    }, {
      heading: copy.registration, paragraphs: [copy.registrationCopy, copy.registrationMessage],
      resources: [{ label: copy.registrationLink, note: copy.registrationNote, url: exactGuidePath(locale, "anmeldung") }],
    }, {
      id: "move-budget", heading: copy.calculatorTitle, paragraphs: [copy.calculatorIntro],
      resources: [{ label: copy.calculatorLink, note: copy.calculatorNote, url: toolUrl(locale, "moving-budget") }],
    }],
    faqs: [
      { question: copy.q, answer: copy.a },
      { question: copy.documentsQuestion, answer: copy.documentsAnswer },
    ],
    sources: [
      { name: "§ 551 BGB", url: depositLaw },
      { name: "§ 19 BMG", url: "https://www.gesetze-im-internet.de/bmg/__19.html" },
      { name: "Make it in Germany", url: housingRegistration },
    ],
    related: ["cities-germany-1800-euros", "jobs-without-german"],
  };
}

const jobsUpdate: Record<SiteLocale, Update> = {
  es: {
    title: "Trabajar en Alemania sin hablar alemán: qué buscar y dónde",
    description: "Busca trabajo en Alemania sin alemán o con nivel A1. Puestos en logística, limpieza, cocina y empresas internacionales, palabras clave y portales oficiales.",
    summary: "Sí, puedes encontrar trabajo en Alemania sin hablar alemán si el puesto acepta otro idioma y tienes derecho a trabajar. En logística, limpieza y cocina los requisitos cambian según el turno y el centro. En tecnología o investigación, busca equipos cuya lengua de trabajo sea el inglés.",
    sections: [{
      heading: "Cómo buscar trabajo sin alemán o con nivel A1",
      paragraphs: ["Combina el nombre del puesto, la ciudad y el idioma. Por ejemplo, prueba «Lagerhelfer Englisch Mannheim», «Reinigungskraft Teilzeit Deutsch A1» o «Küchenhilfe Englisch Berlin». Si tu perfil es técnico, busca «English speaking software engineer Germany» y filtra por idioma y presencialidad.",
        "Lee el anuncio completo. «Deutschkenntnisse von Vorteil» suele indicar que el alemán se valora. «Gute Deutschkenntnisse erforderlich» indica que se exige. Antes de acudir a una prueba, pregunta en qué idioma se dan las instrucciones y qué nivel hace falta durante el turno.",
        "Si tienes ciudadanía de la UE, puedes trabajar en Alemania sin permiso de trabajo. Si vienes de un país de fuera de la UE, verifica qué actividad permite tu visado o permiso. En profesiones reguladas, como enfermería, consulta también los requisitos de reconocimiento e idioma."],
      resources: [
        { label: "Buscar vacantes en la Agencia Federal de Empleo", url: jobsPortal, note: "Filtra por puesto, localidad y jornada." },
        { label: "Ofertas para perfiles internacionales", url: internationalJobs, note: "Portal oficial Make it in Germany." },
      ],
    }, {
      heading: "Un mensaje para confirmar el idioma antes de aceptar una entrevista",
      paragraphs: ["Puedes escribir: «Guten Tag, ich interessiere mich für die Stelle. Mein Deutsch ist auf A1-Niveau. Sind die Einarbeitung und die Sicherheitsunterweisung auf Englisch möglich?» Preguntas si pueden hacer la formación inicial y la explicación de seguridad en inglés.", "Si te ofrecen distintos turnos, confirma para cuál vale su respuesta. Antes de comparar ofertas de jornada parcial o de Minijob, pide salario bruto por hora y horas semanales previstas."],
    }],
    faqs: [{ question: "¿Es suficiente el nivel A1 de alemán para un trabajo de almacén?", answer: "Depende del centro y del turno. La empresa debe poder darte instrucciones de seguridad que entiendas. Pide que te confirmen el idioma, el horario y el salario bruto antes de aceptar." }],
  },
  en: {
    title: "Can You Work in Germany Without Speaking German?",
    description: "Find realistic English-speaking jobs in Germany, from warehouse and kitchen roles to international teams. Try exact searches and check work authorization.",
    summary: "Yes. You can work in Germany without speaking German if the employer accepts another working language and you have the right to work. Some warehouse, cleaning and kitchen teams accept basic German or English. For skilled roles, look for an explicitly English-speaking team.",
    sections: [{
      heading: "Where to look for English-speaking jobs, even with A1 German",
      paragraphs: ["Try combining a role, city and language: “Lagerhelfer Englisch Mannheim” for warehouse work, “Küchenhilfe Englisch Berlin” for kitchen work or “English working language data analyst Germany” for office roles. Search in both English and German. German job titles often uncover listings that a search in English misses.",
        "Read the language requirements in the advert. “Deutschkenntnisse von Vorteil” means German is an advantage. “Gute Deutschkenntnisse erforderlich” means good German is required. Ask which language the team uses for the work itself, including the safety briefing.",
        "EU citizens can work in Germany without a work permit. If you are moving from outside the EU, check what your residence status allows. In regulated professions such as nursing, check the recognition and language rules separately."],
      resources: [
        { label: "Federal Employment Agency vacancy search", url: jobsPortal, note: "Search by role, location and working hours." },
        { label: "Official job listings for international applicants", url: internationalJobs, note: "Search on Make it in Germany." },
      ],
    }, {
      heading: "A German message to check whether the shift is English-speaking",
      paragraphs: ["Write: “Guten Tag, ich interessiere mich für die Stelle. Mein Deutsch ist auf A1-Niveau. Sind die Einarbeitung und die Sicherheitsunterweisung auf Englisch möglich?” It asks whether training and the safety briefing are available in English.", "Confirm the language for the specific shift. If you are comparing part-time or Minijob offers, ask for the gross hourly rate and expected weekly hours."],
    }],
    faqs: [{ question: "Can I get a warehouse job in Germany with A1 German?", answer: "It depends on the site and the shift. Ask whether the employer can give you safety instructions in a language you understand, and confirm the working hours and gross pay before accepting." }],
  },
  de: {
    title: "Jobs ohne Deutschkenntnisse: So findest du passende Stellen",
    description: "Mit Englisch oder Deutsch A1 arbeiten? Konkrete Suchbegriffe für Lager, Reinigung, Küche und internationale Teams sowie amtliche Jobbörsen.",
    summary: "Arbeiten ohne fließendes Deutsch ist möglich, wenn der Betrieb eine andere Arbeitssprache akzeptiert und du arbeiten darfst. Im Lager, in der Reinigung und in der Küche hängen die Sprachvorgaben vom konkreten Arbeitsplatz ab. In internationalen Teams kann Englisch die Arbeitssprache sein.",
    sections: [{
      heading: "Welche Jobs gehen mit Englisch oder Deutsch A1?",
      paragraphs: ["Such nach Tätigkeit, Stadt und Sprache. Probiere etwa „Lagerhelfer Englisch Mannheim“, „Reinigungskraft Teilzeit Deutsch A1“ oder „Küchenhilfe Englisch Berlin“. Für Fachstellen kann die Formulierung „Arbeitssprache Englisch“ helfen.",
        "Achte auf den Wortlaut der Anzeige. „Deutschkenntnisse von Vorteil“ bedeutet, dass Deutsch erwünscht ist. „Gute Deutschkenntnisse erforderlich“ ist eine Voraussetzung. Frag vor dem Probearbeiten, in welcher Sprache die Einarbeitung und die Sicherheitsunterweisung stattfinden.",
        "EU-Bürgerinnen und EU-Bürger dürfen ohne Arbeitserlaubnis in Deutschland arbeiten. Bei einem Aufenthaltstitel aus einem anderen Grund prüfst du, welche Beschäftigung damit erlaubt ist. Für reglementierte Berufe wie Pflege gelten eigene Vorgaben zur Anerkennung und Sprache."],
      resources: [
        { label: "Jobsuche der Bundesagentur für Arbeit", url: jobsPortal, note: "Nach Tätigkeit, Ort und Arbeitszeit filtern." },
        { label: "Stellen für internationale Bewerber", url: internationalJobs, note: "Offizielle Jobbörse von Make it in Germany." },
      ],
    }, {
      heading: "Vor dem Probearbeiten nach der Arbeitssprache fragen",
      paragraphs: ["Schreib zum Beispiel: „Guten Tag, ich interessiere mich für die Stelle. Mein Deutsch ist auf A1-Niveau. Sind die Einarbeitung und die Sicherheitsunterweisung auf Englisch möglich?“", "Bei mehreren Schichten frag für deinen konkreten Einsatz nach. Lass dir auch den Bruttostundenlohn und die geplante Wochenarbeitszeit nennen, damit sich Teilzeit- und Minijobangebote vergleichen lassen."],
    }],
    faqs: [{ question: "Reicht Deutsch auf A1-Niveau für einen Lagerjob?", answer: "Das hängt vom Einsatzort und von der Schicht ab. Kläre vorab, in welcher Sprache die Sicherheitsunterweisung stattfindet, wie die Schichten liegen und was du brutto verdienst." }],
  },
};

const probationUpdate: Record<SiteLocale, Update> = {
  es: {
    title: "Baja médica en Alemania durante el periodo de prueba: quién paga",
    description: "Qué hacer si enfermas durante la Probezeit. Quién paga en las primeras 4 semanas, cómo funciona la eAU y qué plazo tienes si te despiden.",
    summary: "Si enfermas durante el periodo de prueba en Alemania, avisa a la empresa de inmediato y sigue sus reglas de certificación. Durante las primeras cuatro semanas de empleo continuo, la empresa todavía no está obligada a pagarte el sueldo por baja. A partir de entonces, el derecho ordinario es de hasta seis semanas si se cumplen los requisitos.",
    sections: [{
      heading: "Quién paga si enfermas durante la Probezeit",
      paragraphs: ["La espera de cuatro semanas se cuenta desde que empieza el contrato, con independencia de cuánto dure el periodo de prueba. Si tienes seguro público con derecho a Krankengeld, pregunta a tu caja qué puede cubrir durante la espera. Si la baja sigue al terminar esas cuatro semanas, puede empezar entonces el pago legal de la empresa.",
        "Si tu contrato empieza el 1 de diciembre de 2026, las cuatro semanas terminan el 28 de diciembre. Para una baja que empezó el 22 y continúa el 29, la obligación legal de la empresa puede comenzar el 29 si se cumplen los requisitos.",
        "Ejemplo: si enfermas en la segunda semana de un contrato nuevo, avisa a la empresa, obtén el justificante que corresponda y habla con tu aseguradora. Si la baja empieza cuando ya llevas dos meses trabajando, normalmente paga la empresa dentro del límite legal, aunque sigas en periodo de prueba."],
      table: { caption: "Baja durante el periodo de prueba", columns: ["Situación", "Qué hacer y a quién consultar"], rows: [
        ["Primeras 4 semanas de empleo continuo", "Avisa a la empresa y consulta si tu aseguradora reconoce el Krankengeld."],
        ["A partir de la quinta semana", "La empresa abona normalmente hasta seis semanas por la misma enfermedad, si tienes derecho."],
        ["Recibes un despido por escrito", "Guarda la carta y consulta enseguida. El plazo general para impugnar es de tres semanas desde la recepción."],
      ] },
    }, {
      heading: "¿Me pueden despedir estando de baja durante el periodo de prueba?",
      paragraphs: ["Una baja médica no impide por sí sola recibir un despido. Si hay un periodo de prueba pactado de hasta seis meses, normalmente se aplica un preaviso de dos semanas. La validez del despido depende del caso. Si la empresa despide precisamente a causa de la incapacidad, la ley protege el derecho a seguir cobrando la remuneración por baja en los supuestos aplicables."],
    }],
    faqs: [{ question: "¿La empresa puede pedirme la baja desde el primer día?", answer: "Sí. Avisa de inmediato, indica la duración prevista y comprueba si la empresa exige la certificación desde el primer día. Con eAU, normalmente la empresa consulta el justificante electrónico a la aseguradora." }],
  },
  en: {
    title: "Sick During Probation in Germany: Who Pays and What to Do",
    description: "Get sick during Probezeit? Check who pays in the first four weeks, when to notify your employer, how eAU works and what to do if you are dismissed.",
    summary: "If you are sick during probation in Germany, tell your employer immediately. The statutory entitlement to continued sick pay from the employer starts after four continuous weeks of employment. If you qualify, the employer normally pays for up to six weeks for the same illness.",
    sections: [{
      heading: "Who pays if you get sick during the first four weeks?",
      paragraphs: ["The four-week wait starts when employment begins, regardless of the length of your probation. Ask your statutory insurer about Krankengeld if your coverage includes it. If you are still sick once the four weeks have passed, the employer’s statutory payment may start at that point.",
        "If employment starts on 1 December 2026, the four-week waiting period ends on 28 December. If you are sick from 22 December and remain off on 29 December, statutory employer pay can start on the 29th if you qualify.",
        "For example, if you fall ill in week two, notify your employer, get the appropriate certificate and contact your insurer. If you first fall ill after two months of employment, the employer normally pays within the statutory limit even if you are still on probation."],
      table: { caption: "Sick leave during probation at a glance", columns: ["Timing", "What to do"], rows: [
        ["First 4 continuous weeks", "Notify your employer and check Krankengeld eligibility with your insurer."],
        ["From week 5", "Employer generally pays for up to six weeks for the same illness if you qualify."],
        ["You receive written notice of dismissal", "Keep the letter and get advice promptly. The usual time limit to challenge it is three weeks from receipt."],
      ] },
    }, {
      heading: "Can you be dismissed while off sick on probation?",
      paragraphs: ["Being on sick leave does not automatically prevent dismissal. During an agreed probationary period of up to six months, the usual notice period is two weeks. Whether a dismissal is valid depends on the circumstances. If an employer terminates the job specifically because of the incapacity, the law protects applicable entitlements to continued pay."],
    }],
    faqs: [{ question: "Can the employer require a sick note on the first day?", answer: "Yes. Notify the employer immediately, give the expected duration and check when certification is required. Under eAU, employers normally retrieve the certificate details electronically from the statutory insurer." }],
  },
  de: {
    title: "Krank in der Probezeit: Wer zahlt und wann droht Kündigung?",
    description: "Krank in den ersten 4 Wochen? Erfahre, wann Krankenkasse oder Arbeitgeber zahlen, wie die eAU funktioniert und welche Frist bei Kündigung gilt.",
    summary: "Wenn du in der Probezeit krank wirst, melde dich sofort beim Arbeitgeber. Der gesetzliche Anspruch auf Entgeltfortzahlung entsteht nach vier Wochen ununterbrochener Beschäftigung. Sind die Voraussetzungen erfüllt, zahlt der Arbeitgeber bei derselben Erkrankung grundsätzlich bis zu sechs Wochen.",
    sections: [{
      heading: "Krank in den ersten vier Wochen: Krankengeld oder Lohn?",
      paragraphs: ["Die vierwöchige Wartezeit beginnt mit dem Arbeitsverhältnis. Die vereinbarte Dauer der Probezeit ändert daran nichts. Bist du gesetzlich mit Anspruch auf Krankengeld versichert, frage deine Krankenkasse nach der Leistung in der Wartezeit. Dauert die Arbeitsunfähigkeit über die vier Wochen hinaus an, kann danach die Entgeltfortzahlung einsetzen.",
        "Beginnt dein Arbeitsverhältnis am 1. Dezember 2026, endet die Wartezeit am 28. Dezember. Bist du ab dem 22. arbeitsunfähig und am 29. noch krank, kann ab dem 29. die gesetzliche Entgeltfortzahlung beginnen, wenn die Voraussetzungen erfüllt sind.",
        "Beispiel: Wirst du in Woche zwei krank, informiere den Arbeitgeber, besorge den nötigen Nachweis und kontaktiere deine Krankenkasse. Beginnt die Arbeitsunfähigkeit erst nach zwei Monaten, zahlt in der Regel der Arbeitgeber, auch wenn deine Probezeit noch läuft."],
      table: { caption: "Krank in der Probezeit im Überblick", columns: ["Situation", "Was zu tun ist"], rows: [
        ["Erste 4 Wochen ununterbrochener Beschäftigung", "Beim Arbeitgeber krankmelden und den Krankengeldanspruch mit der Kasse klären."],
        ["Ab der fünften Woche", "Bei Anspruch zahlt der Arbeitgeber für dieselbe Krankheit grundsätzlich bis zu sechs Wochen."],
        ["Schriftliche Kündigung geht zu", "Schreiben aufbewahren und schnell beraten lassen. Die Klagefrist beträgt grundsätzlich drei Wochen ab Zugang."],
      ] },
    }, {
      heading: "Darf der Arbeitgeber in der Probezeit während der Krankheit kündigen?",
      paragraphs: ["Eine Krankschreibung schützt für sich genommen nicht vor einer Kündigung. In einer vereinbarten Probezeit von bis zu sechs Monaten gilt gewöhnlich eine zweiwöchige Kündigungsfrist. Ob eine Kündigung wirksam ist, hängt vom Einzelfall ab. Kündigt der Arbeitgeber aus Anlass der Arbeitsunfähigkeit, bleibt ein bestehender Anspruch auf Entgeltfortzahlung nach den gesetzlichen Regeln bestehen."],
    }],
    faqs: [{ question: "Ist eine Krankschreibung ab dem ersten Tag Pflicht?", answer: "Der Arbeitgeber kann die ärztliche Feststellung ab dem ersten Tag verlangen. Melde dich sofort krank und nenne die voraussichtliche Dauer. Bei der eAU ruft der Betrieb die Nachweisdaten normalerweise bei der gesetzlichen Krankenkasse ab." }],
  },
};

const familyTriage: Record<SiteLocale, Guide["sections"][number]> = {
  es: {
    heading: "¿Qué ayudas puedes pedir y cuál conviene tramitar primero?",
    paragraphs: ["Si acaba de nacer tu hijo, reúne los documentos para el Kindergeld y tramita en paralelo el Elterngeld si vas a reducir o dejar de trabajar. El Elterngeld solo puede pagarse retroactivamente por los tres últimos meses de vida del bebé, si se cumplen los requisitos. Si tus ingresos no cubren las necesidades del hogar, comprueba el Kinderzuschlag en el mismo mes. Si falta la pensión de alimentos, contacta con el Jugendamt."],
    table: { caption: "Principales ayudas familiares en 2026", columns: ["Ayuda", "Cuánto", "Dónde"], rows: [
      ["Kindergeld", "259 € por hijo al mes", "Familienkasse"],
      ["Kinderzuschlag", "Hasta 297 € por hijo al mes", "Familienkasse"],
      ["Basiselterngeld", "De 300 a 1.800 € al mes", "Elterngeldstelle"],
      ["Unterhaltsvorschuss", "227 €, 299 € o 394 € al mes según la edad", "Jugendamt o unidad local"],
    ] },
  },
  en: {
    heading: "What benefits can you claim, and which should you apply for first?",
    paragraphs: ["After the birth, get your documents ready for Kindergeld and apply for Elterngeld in parallel if you will reduce or stop work. Elterngeld can only be paid retrospectively for up to three months of the baby’s life, subject to eligibility. If your wages do not cover the family’s needs, check Kinderzuschlag that same calendar month. If child maintenance is missing, contact the youth welfare office (Jugendamt)."],
    table: { caption: "Main German family benefits in 2026", columns: ["Benefit", "Amount", "Where to apply"], rows: [
      ["Kindergeld", "€259 per child per month", "Familienkasse"],
      ["Kinderzuschlag", "Up to €297 per child per month", "Familienkasse"],
      ["Basiselterngeld", "€300 to €1,800 per month", "Elterngeldstelle"],
      ["Unterhaltsvorschuss", "€227, €299 or €394 per month by age", "Jugendamt or local office"],
    ] },
  },
  de: {
    heading: "Welche Familienleistungen kommen infrage und welcher Antrag ist zuerst dran?",
    paragraphs: ["Bereite nach der Geburt die Unterlagen für das Kindergeld vor und beantrage parallel Elterngeld, wenn du weniger oder gar nicht arbeitest. Bei Anspruch wird Elterngeld höchstens für drei Lebensmonate rückwirkend gezahlt. Reicht das Einkommen für die Familie nicht aus, prüfe den Kinderzuschlag noch im selben Kalendermonat. Bleibt der Kindesunterhalt aus, wende dich ans Jugendamt."],
    table: { caption: "Wichtige Familienleistungen 2026", columns: ["Leistung", "Höhe", "Anlaufstelle"], rows: [
      ["Kindergeld", "259 € pro Kind und Monat", "Familienkasse"],
      ["Kinderzuschlag", "Bis zu 297 € pro Kind und Monat", "Familienkasse"],
      ["Basiselterngeld", "300 bis 1.800 € im Monat", "Elterngeldstelle"],
      ["Unterhaltsvorschuss", "227 €, 299 € oder 394 € monatlich je nach Alter", "Jugendamt oder örtliche Stelle"],
    ] },
  },
};

export function refinePriorityGuide(guide: Guide, slug: string, locale: SiteLocale): Guide {
  let update: Update;
  switch (slug) {
    case "moving-to-germany":
      return { ...guide, ...moveUpdate(locale), updated: "2026-11-29", readingMinutes: 5 };
    case "jobs-without-german":
      update = {
        ...jobsUpdate[locale],
        related: ["moving-to-germany", "germany-changes-january-2027"],
        sources: [
          { name: "Bundesagentur für Arbeit", url: jobsPortal },
          { name: "Make it in Germany", url: internationalJobs },
          { name: "Bundesagentur für Arbeit · Deutschkenntnisse", url: "https://www.arbeitsagentur.de/arbeiten-in-deutschland/deutschkenntnisse" },
          { name: "Anerkennung in Deutschland", url: recognition },
        ],
      };
      break;
    case "sick-leave-germany":
      update = {
        ...probationUpdate[locale],
        sources: [
          { name: "§ 3 Entgeltfortzahlungsgesetz", url: sickPay },
          { name: "§ 46 SGB V · Krankengeld", url: sickBenefit },
          { name: "§ 5 Entgeltfortzahlungsgesetz", url: certification },
          { name: "§ 8 Entgeltfortzahlungsgesetz", url: sickDismissal },
          { name: "§ 622 BGB", url: notice },
          { name: "§ 4 Kündigungsschutzgesetz", url: challenge },
        ],
      };
      break;
    case "child-benefits-germany":
      update = {
        sections: [familyTriage[locale]],
        related: ["kita-childcare-germany-apply", "germany-changes-january-2027"],
        sources: [
          { name: "Familienportal des Bundes · Elterngeld beantragen", url: "https://familienportal.de/familienportal/familienleistungen/elterngeld/faq/wie-kann-ich-elterngeld-beantragen--124762" },
          { name: "Familienportal des Bundes · Höhe des Unterhaltsvorschusses", url: "https://familienportal.de/familienportal/familienleistungen/unterhaltsvorschuss/wieviel-unterhaltsvorschuss-kann-ich-fuer-mein-kind-bekommen--125264" },
        ],
      };
      break;
    default:
      return guide;
  }
  return {
    ...guide, ...update,
    updated: "2026-11-27",
    readingMinutes: guide.readingMinutes + 1,
    sections: [...update.sections, ...guide.sections],
    faqs: [...(update.faqs ?? []), ...guide.faqs],
    takeaways: update.takeaways ?? guide.takeaways,
    sources: Array.from(new Map([...guide.sources, ...(update.sources ?? [])].map((source) => [source.url, source])).values()),
    related: [...new Set([...(update.related ?? []), ...guide.related])],
  };
}
