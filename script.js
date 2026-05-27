"use strict";

const STORAGE_KEY = "dragonDividendoSaveV1";
const MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const RISK_ORDER = { bajo: 1, medio: 2, "medio-alto": 3, alto: 4, "muy alto": 5 };
const EMOTIONS = ["En pánico", "Nervioso", "Estable", "Tranquilo", "Eufórico"];

const MARKET_TEMPLATE = [
  ["cola-dragon", "Cola Dragón", "Bebidas defensivas", 50, 1.5, 5, "bajo", "alta", "baja", 55, 2, "Empresa defensiva, estable, poco espectacular pero fiable.", "Una cartera aburrida puede darte una vida tranquila."],
  ["farma-salud", "Farma Salud", "Salud", 80, 2.4, 6, "bajo", "alta", "baja", 50, 3, "Empresa sanitaria estable con buen crecimiento a largo plazo.", "La salud suele resistir mejor los ciclos económicos."],
  ["provision-familiar", "Provisión Familiar", "Consumo básico", 65, 1.95, 4, "bajo", "alta", "media", 60, 4, "Vende productos que la gente compra incluso en crisis.", "La demanda recurrente ayuda a proteger el dividendo."],
  ["banco-toro", "Banco Toro", "Banca", 40, 2.4, 2, "medio", "media", "alta", 65, 12, "Paga mucho dividendo, pero es más cíclica.", "Un banco puede pagar bien y sufrir mucho en una crisis."],
  ["inmuebles-rentas", "Inmuebles Rentas", "REIT / inmobiliario", 60, 3.3, 2, "medio", "media", "media-alta", 75, 10, "Genera rentas, pero sufre si suben los tipos de interés.", "Las rentas son útiles, pero la deuda importa."],
  ["tabaco-real", "Tabaco Real", "Tabaco", 70, 4.9, 1, "medio", "media", "media", 70, 10, "Mucho dividendo, poco crecimiento y ciertos riesgos regulatorios.", "El dividendo alto necesita contexto."],
  ["tecno-nube", "Tecno Nube", "Tecnología", 120, 1.2, 10, "medio", "alta", "baja", 25, 3, "Poco dividendo inicial, pero mucho potencial de crecimiento.", "A veces el dividendo pequeño crece con fuerza."],
  ["energia-hispana", "Energía Hispana", "Energía", 45, 2.7, 1, "medio-alto", "media", "media", 75, 15, "Buen dividendo, pero beneficios más volátiles.", "El ciclo energético puede mover mucho tus ingresos."],
  ["lujo-imperial", "Lujo Imperial", "Lujo", 150, 2.25, 8, "medio", "alta", "baja", 35, 4, "Dividendo bajo, pero empresa de alta calidad y marca fuerte.", "La calidad puede compensar un yield inicial bajo."],
  ["trampa-yield", "Trampa Yield", "Negocio deteriorado", 25, 3, -5, "muy alto", "baja", "alta", 120, 40, "Parece atractiva por el dividendo, pero es una trampa de rentabilidad.", "No persigas solo el dividendo más alto. Mira si es sostenible."]
];

const EDUCATION = [
  ["Qué es un dividendo", "Parte del beneficio que una empresa reparte a sus accionistas."],
  ["Rentabilidad por dividendo", "Dividendo anual dividido entre el precio de la acción. Un yield alto no siempre es mejor."],
  ["Payout", "Porcentaje del beneficio que se reparte como dividendo. Si es demasiado alto, puede ser frágil."],
  ["Diversificación", "Repartir la cartera entre varias empresas y sectores para depender menos de una sola fuente."],
  ["Trampa de dividendo", "Empresa con yield muy alto porque el mercado espera problemas o recortes."],
  ["Reinversión", "Usar dividendos cobrados para comprar más acciones y acelerar el interés compuesto."],
  ["Libertad financiera", "Situación en la que tus ingresos pasivos cubren tus gastos o el objetivo que has definido."],
  ["Dividendo bruto", "Dividendo antes de impuestos."],
  ["Dividendo neto", "Dividendo después de la retención fiscal."],
  ["Inflación", "Subida general de precios que aumenta tus gastos y reduce poder adquisitivo."],
  ["Empresa defensiva", "Negocio que suele resistir mejor las crisis porque vende productos necesarios."],
  ["Empresa cíclica", "Negocio muy ligado al ciclo económico, con beneficios más variables."]
];

const ACHIEVEMENTS = [
  ["firstDividend", "Primer dividendo", "Cobra tu primer dividendo."],
  ["tenMonthly", "Primeros 10 €/mes", "Alcanza 10 € netos mensuales."],
  ["hundredMonthly", "Primeros 100 €/mes", "Alcanza 100 € netos mensuales."],
  ["halfFreedom", "Media libertad", "Alcanza 900 € netos mensuales."],
  ["freedom", "Libertad financiera", "Alcanza el objetivo neto mensual."],
  ["diversified", "Cartera diversificada", "Ten al menos 8 empresas en cartera."],
  ["patientDragon", "Dragón paciente", "Juega 10 años."],
  ["crisisHunter", "Cazador de crisis", "Compra durante una crisis bursátil."],
  ["avoidedTrap", "Evitaste la trampa", "Pasan 5 años sin comprar Trampa Yield."],
  ["master", "Maestro del dividendo", "Supera 80 puntos de calidad de cartera."]
];

let state = createNewGame();

function createNewGame() {
  return {
    cash: 1000,
    salary: 1200,
    expenses: 900,
    taxRate: 0.19,
    goalMonthlyNet: 1800,
    month: 0,
    year: 1,
    age: 35,
    knowledge: 0,
    emotion: 2,
    autoReinvest: false,
    eventSpeed: "normal",
    market: MARKET_TEMPLATE.map(toCompany),
    portfolio: {},
    history: [],
    achievements: {},
    lastEvent: "La travesía empieza con 1.000 € y una meta clara: ingresos por dividendos.",
    lastAdvice: "La libertad financiera no se construye en un mes, sino con hábitos repetidos.",
    monthCount: 0,
    boughtTrap: false,
    crisisWindow: 0,
    victoryShown: false
  };
}

function toCompany(row) {
  const company = {
    id: row[0],
    name: row[1],
    sector: row[2],
    initialPrice: row[3],
    price: row[3],
    annualDividend: row[4],
    dividendGrowth: row[5],
    risk: row[6],
    quality: row[7],
    debt: row[8],
    payout: row[9],
    cutProbability: row[10],
    description: row[11],
    advice: row[12]
  };
  company.priceHistory = buildInitialPriceHistory(company);
  return company;
}

function eur(value) {
  return new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(value || 0);
}

function pct(value, digits = 1) {
  return `${new Intl.NumberFormat("es-ES", { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value || 0)}%`;
}

function roundPrice(value) {
  return Math.round((Number(value) || 0) * 100) / 100;
}

function getCompany(id) {
  return state.market.find((company) => company.id === id);
}

function getPosition(id) {
  return state.portfolio[id] || { shares: 0, invested: 0 };
}

function calculatePortfolioValue() {
  return Object.entries(state.portfolio).reduce((total, [id, position]) => total + getCompany(id).price * position.shares, 0);
}

function calculateInvestedMoney() {
  return Object.values(state.portfolio).reduce((total, position) => total + position.invested, 0);
}

function calculateAnnualDividends(gross = true) {
  const annualGross = Object.entries(state.portfolio).reduce((total, [id, position]) => total + getCompany(id).annualDividend * position.shares, 0);
  return gross ? annualGross : calculateNetDividends(annualGross);
}

function calculateMonthlyDividends(gross = true) {
  return calculateAnnualDividends(gross) / 12;
}

function calculateNetDividends(grossAmount) {
  return grossAmount * (1 - state.taxRate);
}

function calculateFinancialFreedomProgress() {
  return Math.min(100, (calculateMonthlyDividends(false) / state.goalMonthlyNet) * 100);
}

function calculatePortfolioRisk() {
  const value = calculatePortfolioValue();
  if (!value) return "sin riesgo";
  const weightedRisk = Object.entries(state.portfolio).reduce((sum, [id, position]) => {
    const company = getCompany(id);
    return sum + RISK_ORDER[company.risk] * ((company.price * position.shares) / value);
  }, 0);
  if (weightedRisk < 1.5) return "bajo";
  if (weightedRisk < 2.6) return "medio";
  if (weightedRisk < 3.6) return "medio-alto";
  if (weightedRisk < 4.5) return "alto";
  return "muy alto";
}

function getPortfolioBreakdown() {
  const value = calculatePortfolioValue();
  const entries = Object.entries(state.portfolio)
    .filter(([, position]) => position.shares > 0)
    .map(([id, position]) => {
      const company = getCompany(id);
      const currentValue = company.price * position.shares;
      return { id, company, position, value: currentValue, weight: value ? (currentValue / value) * 100 : 0 };
    });
  const largest = entries.reduce((max, entry) => (entry.weight > max.weight ? entry : max), { weight: 0, company: null });
  return { value, entries, largest };
}

function calculatePortfolioQuality() {
  const { value, entries, largest } = getPortfolioBreakdown();
  if (!value) return 0;

  // Puntuación heurística: premia diversificación, calidad alta y payout sostenible;
  // penaliza concentración, riesgo elevado y dividendos con payout excesivo.
  const highQualityWeight = entries.reduce((sum, e) => sum + (e.company.quality === "alta" ? e.weight : 0), 0);
  const highRiskWeight = entries.reduce((sum, e) => sum + (RISK_ORDER[e.company.risk] >= 4 ? e.weight : 0), 0);
  const payoutWeighted = entries.reduce((sum, e) => sum + e.company.payout * (e.weight / 100), 0);
  const diversificationScore = Math.min(30, entries.length * 4);
  const qualityScore = highQualityWeight * 0.32;
  const riskPenalty = highRiskWeight * 0.35;
  const concentrationPenalty = Math.max(0, largest.weight - 20) * 0.55;
  const payoutPenalty = Math.max(0, payoutWeighted - 65) * 0.35;
  return Math.max(0, Math.min(100, diversificationScore + qualityScore + 38 - riskPenalty - concentrationPenalty - payoutPenalty));
}

function buyShares(companyId, quantity, source = "manual") {
  const company = getCompany(companyId);
  const shares = Math.floor(quantity);
  if (!company || shares <= 0) return notify("Elige una cantidad válida.");
  const cost = company.price * shares;
  if (cost > state.cash + 0.0001) return notify("No tienes efectivo suficiente.");

  if (company.id === "trampa-yield" && state.knowledge < 2 && source === "manual") {
    notify("El Dragón duda: Trampa Yield exige conocimiento antes de perseguir ese 12%.");
  }

  state.cash -= cost;
  if (!state.portfolio[companyId]) state.portfolio[companyId] = { shares: 0, invested: 0 };
  state.portfolio[companyId].shares += shares;
  state.portfolio[companyId].invested += cost;
  if (companyId === "trampa-yield") state.boughtTrap = true;
  if (state.crisisWindow > 0) unlockAchievement("crisisHunter");
  addHistory(`Compra: ${shares} acciones de ${company.name} por ${eur(cost)}.`);
  notify(`Has comprado ${shares} acciones de ${company.name}.`);
  afterStateChange();
}

function sellShares(companyId, quantity) {
  const company = getCompany(companyId);
  const position = getPosition(companyId);
  const shares = Math.min(Math.floor(quantity), position.shares);
  if (!company || shares <= 0) return notify("No hay acciones suficientes para vender.");
  const proceeds = company.price * shares;
  state.cash += proceeds;
  position.invested *= (position.shares - shares) / position.shares;
  position.shares -= shares;
  if (position.shares <= 0) delete state.portfolio[companyId];
  addHistory(`Venta: ${shares} acciones de ${company.name} por ${eur(proceeds)}. Plusvalías fiscales preparadas para futuras versiones.`);
  notify(`Has vendido ${shares} acciones de ${company.name}.`);
  afterStateChange();
}

function advanceMonth(options = {}) {
  const startingValue = calculatePortfolioValue();
  const monthlyGross = calculateMonthlyDividends(true);
  const monthlyNet = calculateMonthlyDividends(false);
  const savings = state.salary - state.expenses;
  state.cash += savings + monthlyNet;
  state.monthCount += 1;
  if (state.crisisWindow > 0) state.crisisWindow -= 1;

  let monthEvents = [`${currentDateLabel()}: sueldo ${eur(state.salary)}, gastos ${eur(state.expenses)} y dividendos netos ${eur(monthlyNet)}.`];
  if (savings + monthlyNet < 0) monthEvents.push("Aviso: el flujo mensual ha sido negativo.");
  if (monthlyNet > 0) unlockAchievement("firstDividend");

  const event = triggerRandomEvent();
  if (event) monthEvents.push(event.summary);
  updateMarketPrices();
  const annualUpdates = advanceCalendar();
  recordPriceSnapshot();
  monthEvents = monthEvents.concat(annualUpdates);
  if (state.autoReinvest) {
    const reinvestMessage = autoReinvest();
    if (reinvestMessage) monthEvents.push(reinvestMessage);
  }

  adjustEmotionFromPortfolio();
  addHistory(monthEvents.join(" "));
  state.lastEvent = monthEvents[monthEvents.length - 1] || "Mes avanzado.";
  checkAchievements();
  if (!options.silent) notify("Ha pasado 1 mes.");
  saveGame(true);
  renderAll();
  return { dividends: monthlyNet, savings, growth: calculatePortfolioValue() - startingValue, events: monthEvents };
}

function advanceCalendar() {
  state.month += 1;
  const updates = [];
  if (state.month > 11) {
    state.month = 0;
    state.year += 1;
    state.age += 1;
    updates.push(...updateAnnualDividends());
  }
  return updates;
}

function advanceYear() {
  const startProgress = calculateFinancialFreedomProgress();
  const startValue = calculatePortfolioValue();
  const result = { dividends: 0, savings: 0, events: [] };
  for (let i = 0; i < 12; i += 1) {
    const month = advanceMonth({ silent: true });
    result.dividends += month.dividends;
    result.savings += month.savings;
    result.events.push(...month.events.filter((event) => !event.includes("sueldo")));
  }
  const growth = calculatePortfolioValue() - startValue;
  const endProgress = calculateFinancialFreedomProgress();
  addHistory(`Resumen anual: dividendos cobrados ${eur(result.dividends)}, ahorro ${eur(result.savings)}, crecimiento de cartera ${eur(growth)}, progreso ${pct(startProgress)} -> ${pct(endProgress)}. Eventos: ${result.events.slice(-5).join(" ") || "sin eventos relevantes"}`);
  notify("Año simulado. Revisa el resumen en el historial.");
  afterStateChange();
}

function triggerRandomEvent(force = false) {
  const base = state.eventSpeed === "low" ? 0.12 : state.eventSpeed === "high" ? 0.32 : 0.22;
  const probability = state.monthCount % 3 === 0 ? base + 0.16 : base;
  if (!force && Math.random() > probability) return null;
  const eventIndex = Math.floor(Math.random() * 10);
  const highRiskCompanies = state.market.filter((c) => RISK_ORDER[c.risk] >= 3);
  const highQualityCompanies = state.market.filter((c) => c.quality === "alta");
  let summary = "";

  if (eventIndex === 0) {
    state.market.forEach((c) => c.price = Math.max(1, c.price * 0.8));
    lowerEmotion(1 - Math.min(1, state.knowledge / 4));
    state.crisisWindow = 3;
    summary = "Crisis bursátil: los precios han caído un 20%. El precio cae, pero si los dividendos se mantienen, puede ser una oportunidad.";
  } else if (eventIndex === 1) {
    state.market.forEach((c) => c.price *= 1.15);
    raiseEmotion(1);
    summary = "Mercado alcista: tu cartera sube, pero comprar ahora puede ser más caro.";
  } else if (eventIndex === 2) {
    const company = pick(highRiskCompanies);
    company.annualDividend *= 0.5;
    lowerEmotion(1);
    summary = `Recorte de dividendo: ${company.name} reduce su dividendo un 50%. Un dividendo alto no sirve de nada si no es sostenible.`;
  } else if (eventIndex === 3) {
    const company = pick(highQualityCompanies);
    const increase = randomBetween(3, 8);
    company.annualDividend *= 1 + increase / 100;
    summary = `Subida de dividendo: ${company.name} aumenta su dividendo un ${pct(increase)}. Las empresas de calidad suelen premiar al accionista con el paso del tiempo.`;
  } else if (eventIndex === 4) {
    state.cash -= 500;
    summary = "Gasto inesperado: se restan 500 €. La vida real también tiene imprevistos. El fondo de emergencia importa.";
  } else if (eventIndex === 5) {
    state.cash += 300;
    summary = "Bonus laboral: ingreso extra de 300 €. Puedes gastarlo o invertirlo.";
  } else if (eventIndex === 6) {
    state.expenses *= 1.03;
    summary = "Inflación: tus gastos mensuales suben un 3%. Necesitas que tus dividendos crezcan.";
  } else if (eventIndex === 7) {
    state.salary += 100;
    summary = "Mejora salarial: tu sueldo mensual sube 100 €. Aumentar ingresos acelera el camino.";
  } else if (eventIndex === 8) {
    lowerEmotion(1);
    summary = "Miedo en el mercado: baja tu estado emocional. El inversor debe dominar sus emociones.";
  } else {
    state.knowledge += 1;
    raiseEmotion(1);
    summary = "Aprendizaje financiero: sube tu conocimiento. Cuanto más entiendes, menos decisiones impulsivas tomas.";
  }

  state.lastEvent = summary;
  state.lastAdvice = summary.split(".").slice(-2).join(".").trim() || getDragonAdvice();
  notify(summary);
  return { summary };
}

function updateMarketPrices() {
  state.market.forEach((company) => {
    const range = company.risk === "bajo" ? 3 : company.risk === "medio" ? 6 : company.risk === "medio-alto" ? 10 : company.risk === "alto" ? 10 : 15;
    const change = randomBetween(-range, range) / 100;
    company.price = Math.max(1, company.price * (1 + change));
  });
}

function buildInitialPriceHistory(company) {
  const range = company.risk === "bajo" ? 2.2 : company.risk === "medio" ? 4.2 : company.risk === "medio-alto" ? 6.5 : company.risk === "alto" ? 7.5 : 9;
  const history = [];
  const basePrice = company.initialPrice;

  for (let i = 59; i > 0; i -= 1) {
    const wave = Math.sin((i + company.id.length) * 0.72) * range * 0.38;
    const pulse = Math.cos((i * 1.9 + company.initialPrice) * 0.21) * range * 0.24;
    const drift = ((60 - i) / 60 - 0.5) * company.dividendGrowth * 0.35;
    const syntheticPrice = Math.max(1, basePrice * (1 + (wave + pulse + drift) / 100));
    history.push({ label: `Hace ${i} meses`, price: roundPrice(syntheticPrice) });
  }

  history.push({ label: `${MONTHS[0]} del año 1`, price: roundPrice(company.price) });
  return history;
}

function recordPriceSnapshot() {
  state.market.forEach((company) => {
    company.priceHistory = normalizePriceHistory(company);
    company.priceHistory.push({ label: currentDateLabel(), price: roundPrice(company.price) });
    company.priceHistory = company.priceHistory.slice(-60);
  });
}

function normalizePriceHistory(company) {
  const history = Array.isArray(company.priceHistory) ? company.priceHistory : [];
  const validHistory = history
    .filter((entry) => entry && Number.isFinite(Number(entry.price)))
    .map((entry) => ({
      label: entry.label || "Histórico",
      price: roundPrice(Number(entry.price))
    }));

  if (!validHistory.length) return buildInitialPriceHistory(company);
  return validHistory.slice(-60);
}

function updateAnnualDividends() {
  const updates = [];
  state.market.forEach((company) => {
    let growth = company.dividendGrowth;
    const risky = RISK_ORDER[company.risk] >= 3;
    const cutChance = (company.cutProbability - state.knowledge) / 100;
    if (risky && Math.random() < cutChance) {
      const cut = randomBetween(10, 35);
      company.annualDividend *= 1 - cut / 100;
      updates.push(`${company.name} ha recortado su dividendo un ${pct(cut)}.`);
    } else {
      if (risky && Math.random() < 0.35) growth = Math.min(growth, 0);
      company.annualDividend *= 1 + growth / 100;
      if (growth >= 0) updates.push(`${company.name} ha aumentado su dividendo un ${pct(growth)}.`);
      else updates.push(`${company.name} ha reducido su dividendo un ${pct(Math.abs(growth))}.`);
    }
  });
  return updates;
}

function autoReinvest() {
  const { value, entries } = getPortfolioBreakdown();
  const candidates = state.market
    .filter((company) => company.quality !== "baja" && company.risk !== "muy alto")
    .filter((company) => {
      const existing = entries.find((entry) => entry.id === company.id);
      const projectedWeight = value ? (((existing?.value || 0) + company.price) / (value + company.price)) * 100 : 0;
      return projectedWeight <= 20 + state.knowledge;
    })
    .sort((a, b) => {
      const qualityBias = (b.quality === "alta") - (a.quality === "alta");
      return qualityBias || a.price - b.price;
    });
  const pickCompany = candidates.find((company) => company.price <= state.cash);
  if (!pickCompany) return "";
  const shares = Math.floor(state.cash / pickCompany.price);
  buyShares(pickCompany.id, Math.max(1, shares), "auto");
  return `Reinversión automática: el Dragón compra ${pickCompany.name} evitando concentrarse demasiado.`;
}

function reinvestNow() {
  const message = autoReinvest();
  if (!message) notify("No hay efectivo suficiente para reinvertir con la regla actual.");
  afterStateChange();
}

function improveKnowledge(type) {
  const options = {
    report: { cost: 50, gain: 0.5, label: "Leer informes" },
    course: { cost: 100, gain: 1, label: "Curso básico" },
    analysis: { cost: 150, gain: 2, label: "Analizar empresas" }
  };
  const option = options[type];
  if (state.cash < option.cost) return notify("No tienes efectivo suficiente para esa formación.");
  state.cash -= option.cost;
  state.knowledge += option.gain;
  raiseEmotion(0.5);
  addHistory(`${option.label}: gastas ${eur(option.cost)} y subes conocimiento +${option.gain}.`);
  notify(`Conocimiento financiero mejorado: +${option.gain}.`);
  afterStateChange();
}

function reduceExpenses() {
  const cost = 120;
  if (state.cash < cost) return notify("Necesitas 120 € para reorganizar tus gastos.");
  state.cash -= cost;
  state.expenses = Math.max(300, state.expenses - 35);
  addHistory(`Reducción de gastos: inviertes ${eur(cost)} en optimizar hábitos y bajas gastos mensuales a ${eur(state.expenses)}.`);
  notify("Has reducido tus gastos mensuales.");
  afterStateChange();
}

function checkAchievements() {
  const monthlyNet = calculateMonthlyDividends(false);
  const { entries } = getPortfolioBreakdown();
  const quality = calculatePortfolioQuality();
  if (monthlyNet >= 10) unlockAchievement("tenMonthly");
  if (monthlyNet >= 100) unlockAchievement("hundredMonthly");
  if (monthlyNet >= 900) unlockAchievement("halfFreedom");
  if (monthlyNet >= state.goalMonthlyNet) {
    unlockAchievement("freedom");
    if (!state.victoryShown) {
      state.victoryShown = true;
      notify("Has alcanzado la libertad financiera. El Dragón ya puede vivir de sus dividendos.");
    }
  }
  if (entries.length >= 8) unlockAchievement("diversified");
  if (state.year >= 11) unlockAchievement("patientDragon");
  if (!state.boughtTrap && state.year >= 6) unlockAchievement("avoidedTrap");
  if (quality > 80) unlockAchievement("master");
}

function unlockAchievement(id) {
  if (state.achievements[id]) return;
  state.achievements[id] = true;
  const achievement = ACHIEVEMENTS.find((item) => item[0] === id);
  if (achievement) {
    addHistory(`Logro desbloqueado: ${achievement[1]}.`);
    notify(`Logro desbloqueado: ${achievement[1]}.`);
  }
}

function getDragonAdvice() {
  const { entries, largest } = getPortfolioBreakdown();
  const monthlyNet = calculateMonthlyDividends(false);
  const highRiskWeight = entries.reduce((sum, e) => sum + (RISK_ORDER[e.company.risk] >= 4 ? e.weight : 0), 0);
  if (!entries.length) return "Empieza con una compra pequeña y observa cómo cambian los dividendos brutos y netos.";
  if (largest.weight > 25) return "Si dependes de una sola empresa, no tienes libertad: tienes dependencia.";
  if (entries.length < 5) return "La diversificación reduce el riesgo de depender de un único dividendo.";
  if (highRiskWeight > 30) return "No persigas solo el dividendo más alto. Mira si es sostenible.";
  if (monthlyNet > 0) return "El dividendo bruto no es lo mismo que el dividendo neto.";
  return "La paciencia también es una ventaja competitiva.";
}

function getWarnings() {
  const { entries, largest } = getPortfolioBreakdown();
  const highRiskWeight = entries.reduce((sum, e) => sum + (RISK_ORDER[e.company.risk] >= 4 ? e.weight : 0), 0);
  const warnings = [];
  if (entries.length && entries.length < 5) warnings.push("Tu cartera está poco diversificada.");
  if (largest.weight > 25) warnings.push("Tienes demasiada concentración en una sola empresa.");
  if (highRiskWeight > 25) warnings.push("Demasiado peso en empresas de riesgo alto puede poner en peligro el dividendo.");
  if (!warnings.length && entries.length) warnings.push("La diversificación reduce el riesgo de depender de un único dividendo.");
  return warnings;
}

function adjustEmotionFromPortfolio() {
  const { entries, largest } = getPortfolioBreakdown();
  if (largest.weight > 35) lowerEmotion(0.5);
  if (entries.length >= 6 && state.knowledge >= 2) raiseEmotion(0.35);
}

function lowerEmotion(amount) {
  state.emotion = Math.max(0, state.emotion - amount);
}

function raiseEmotion(amount) {
  state.emotion = Math.min(4, state.emotion + amount);
}

function currentDateLabel() {
  return `${MONTHS[state.month]} del año ${state.year}`;
}

function addHistory(text) {
  state.history.unshift({ date: currentDateLabel(), text });
  state.history = state.history.slice(0, 160);
}

function saveGame(silent = false) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  if (!silent) notify("Partida guardada.");
}

function loadGame() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return notify("No hay partida guardada.");
  try {
    const saved = JSON.parse(raw);
    state = normalizeSavedGame(saved);
    notify("Partida cargada.");
    renderAll();
  } catch (error) {
    notify("No se pudo cargar la partida guardada.");
  }
}

function normalizeSavedGame(saved) {
  const market = Array.isArray(saved.market) ? saved.market : MARKET_TEMPLATE.map(toCompany);
  return {
    ...createNewGame(),
    ...saved,
    market: market.map((company) => {
      const normalizedCompany = { ...company };
      normalizedCompany.priceHistory = normalizePriceHistory(normalizedCompany);
      return normalizedCompany;
    }),
    portfolio: saved.portfolio || {},
    history: saved.history || [],
    achievements: saved.achievements || {}
  };
}

function resetGame() {
  if (!confirm("¿Reiniciar la partida actual?")) return;
  state = createNewGame();
  localStorage.removeItem(STORAGE_KEY);
  addHistory("Nueva partida iniciada.");
  notify("Partida reiniciada.");
  renderAll();
}

function afterStateChange() {
  checkAchievements();
  saveGame(true);
  renderAll();
}

function renderAll() {
  state.lastAdvice = getDragonAdvice();
  renderDashboard();
  renderMarket();
  renderPortfolio();
  renderEducation();
  renderHistory();
  renderAchievements();
  renderSettings();
}

function renderDashboard() {
  const portfolioValue = calculatePortfolioValue();
  const invested = calculateInvestedMoney();
  const monthlyGross = calculateMonthlyDividends(true);
  const monthlyNet = calculateMonthlyDividends(false);
  const annualGross = calculateAnnualDividends(true);
  const annualNet = calculateAnnualDividends(false);
  const progress = calculateFinancialFreedomProgress();
  const { entries, largest } = getPortfolioBreakdown();
  const stats = [
    ["Mes y año", currentDateLabel()],
    ["Dinero disponible", eur(state.cash)],
    ["Sueldo mensual", eur(state.salary)],
    ["Gastos mensuales", eur(state.expenses)],
    ["Ahorro mensual", eur(state.salary - state.expenses)],
    ["Patrimonio total", eur(state.cash + portfolioValue)],
    ["Dinero invertido", eur(invested)],
    ["Valor actual cartera", eur(portfolioValue)],
    ["Dividendos brutos mensuales", eur(monthlyGross)],
    ["Dividendos netos mensuales", eur(monthlyNet)],
    ["Dividendos brutos anuales", eur(annualGross)],
    ["Dividendos netos anuales", eur(annualNet)],
    ["Progreso libertad financiera", pct(progress)],
    ["Riesgo de cartera", calculatePortfolioRisk()],
    ["Empresas en cartera", entries.length],
    ["Mayor posición", largest.company ? `${largest.company.name} (${pct(largest.weight)})` : "Sin posiciones"],
    ["Estado emocional", EMOTIONS[Math.round(state.emotion)]],
    ["Conocimiento financiero", knowledgeLabel()],
    ["Calidad de cartera", `${Math.round(calculatePortfolioQuality())}/100`]
  ];
  document.getElementById("freedomNumber").textContent = `${eur(monthlyNet)} / mes`;
  document.getElementById("progressFill").style.width = `${progress}%`;
  document.getElementById("progressText").textContent = `Objetivo: ${eur(state.goalMonthlyNet)} netos al mes. Progreso: ${pct(progress)}.`;
  document.getElementById("dragonAdvice").textContent = state.lastAdvice;
  document.getElementById("lastEvent").textContent = state.lastEvent;
  document.getElementById("autoReinvestHelp").textContent = state.autoReinvest
    ? "Reinversión automática activada: el Dragón intenta comprar empresas de calidad evitando concentrarse demasiado."
    : "Reinversión automática desactivada.";
  document.getElementById("toggleAutoReinvestBtn").textContent = state.autoReinvest ? "Desactivar auto reinversión" : "Activar auto reinversión";
  document.getElementById("statsGrid").innerHTML = stats.map(([label, value]) => `<div class="stat"><span>${label}</span><strong>${value}</strong></div>`).join("");
  document.getElementById("warningGrid").innerHTML = getWarnings().map((warning) => `<div class="warning">${warning}</div>`).join("");
}

function renderPriceChart(company) {
  const history = normalizePriceHistory(company);
  const prices = history.map((entry) => entry.price);
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const span = Math.max(0.01, max - min);
  const width = 260;
  const height = 96;
  const pad = 10;
  const points = history.map((entry, index) => {
    const x = history.length === 1 ? width / 2 : pad + (index / (history.length - 1)) * (width - pad * 2);
    const y = height - pad - ((entry.price - min) / span) * (height - pad * 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
  const first = history[0];
  const last = history[history.length - 1];
  const change = first.price ? ((last.price - first.price) / first.price) * 100 : 0;
  const chartClass = change >= 0 ? "up" : "down";

  return `
    <div class="price-chart ${chartClass}" aria-label="Cotización de ${company.name} durante los últimos ${history.length} meses">
      <div class="price-chart-head">
        <span>Últimos ${history.length} meses</span>
        <strong>${change >= 0 ? "+" : ""}${pct(change)}</strong>
      </div>
      <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="De ${eur(first.price)} a ${eur(last.price)}">
        <line x1="${pad}" y1="${height - pad}" x2="${width - pad}" y2="${height - pad}" class="chart-axis"></line>
        <line x1="${pad}" y1="${pad}" x2="${pad}" y2="${height - pad}" class="chart-axis"></line>
        <polyline points="${points}" class="chart-line"></polyline>
      </svg>
      <div class="price-chart-foot">
        <span>${first.label}</span>
        <span>${last.label}</span>
      </div>
    </div>
  `;
}

function renderMarket() {
  document.getElementById("marketGrid").innerHTML = state.market.map((company) => {
    const maxShares = Math.floor(state.cash / company.price);
    return `
      <article class="company-card">
        <div class="card-top">
          <div>
            <h3>${company.name}</h3>
            <p class="muted">${company.sector}</p>
          </div>
          <span class="badge ${riskClass(company.risk)}">${company.risk}</span>
        </div>
        <div class="metric-list">
          <div class="metric"><span>Precio</span><strong>${eur(company.price)}</strong></div>
          <div class="metric"><span>Yield actual</span><strong>${pct((company.annualDividend / company.price) * 100)}</strong></div>
          <div class="metric"><span>Dividendo anual</span><strong>${eur(company.annualDividend)}</strong></div>
          <div class="metric"><span>Crecimiento</span><strong>${pct(company.dividendGrowth)}</strong></div>
          <div class="metric"><span>Calidad</span><strong>${company.quality}</strong></div>
          <div class="metric"><span>Payout</span><strong>${pct(company.payout, 0)}</strong></div>
          <div class="metric"><span>Deuda</span><strong>${company.debt}</strong></div>
          <div class="metric"><span>Prob. recorte</span><strong>${pct(company.cutProbability, 0)}</strong></div>
        </div>
        ${renderPriceChart(company)}
        <p>${company.description}</p>
        <p class="helper">${company.advice}</p>
        <div class="trade-box">
          <input id="buy-${company.id}" type="number" min="1" step="1" value="1" aria-label="Acciones a comprar de ${company.name}">
          <div class="button-row">
            <button class="btn" data-buy="${company.id}" data-qty="1">1</button>
            <button class="btn" data-buy="${company.id}" data-qty="5">5</button>
            <button class="btn" data-buy="${company.id}" data-qty="10">10</button>
            <button class="btn" data-buy="${company.id}" data-qty="${maxShares}">Máx.</button>
            <button class="btn btn-primary" data-buy-manual="${company.id}">Comprar</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function renderPortfolio() {
  const { entries, value } = getPortfolioBreakdown();
  const grid = document.getElementById("portfolioGrid");
  if (!entries.length) {
    grid.innerHTML = `<div class="empty-state">Todavía no tienes acciones. Ve al mercado y realiza tu primera compra.</div>`;
    return;
  }
  grid.innerHTML = entries.map(({ company, position, weight }) => {
    const avgPrice = position.invested / position.shares;
    const currentValue = company.price * position.shares;
    const annualGross = company.annualDividend * position.shares;
    const annualNet = calculateNetDividends(annualGross);
    return `
      <article class="portfolio-card">
        <div class="card-top">
          <div>
            <h3>${company.name}</h3>
            <p class="muted">${company.sector}</p>
          </div>
          <span class="badge">${pct(weight)}</span>
        </div>
        <div class="metric-list">
          <div class="metric"><span>Acciones</span><strong>${position.shares}</strong></div>
          <div class="metric"><span>Precio medio</span><strong>${eur(avgPrice)}</strong></div>
          <div class="metric"><span>Valor actual</span><strong>${eur(currentValue)}</strong></div>
          <div class="metric"><span>Peso cartera</span><strong>${pct(weight)}</strong></div>
          <div class="metric"><span>Div. anual bruto</span><strong>${eur(annualGross)}</strong></div>
          <div class="metric"><span>Div. anual neto</span><strong>${eur(annualNet)}</strong></div>
          <div class="metric"><span>Div. mensual neto</span><strong>${eur(annualNet / 12)}</strong></div>
          <div class="metric"><span>Riesgo</span><strong>${company.risk}</strong></div>
        </div>
        <div class="trade-box">
          <input id="sell-${company.id}" type="number" min="1" max="${position.shares}" step="1" value="1" aria-label="Acciones a vender de ${company.name}">
          <div class="button-row">
            <button class="btn" data-sell="${company.id}" data-qty="1">1</button>
            <button class="btn" data-sell="${company.id}" data-qty="5">5</button>
            <button class="btn" data-sell="${company.id}" data-qty="${position.shares}">Todo</button>
            <button class="btn btn-danger" data-sell-manual="${company.id}">Vender</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
  void value;
}

function renderEducation() {
  document.getElementById("educationActions").innerHTML = `
    <button class="btn" data-learn="report">Leer informes · 50 € · +0,5</button>
    <button class="btn" data-learn="course">Curso básico · 100 € · +1</button>
    <button class="btn btn-primary" data-learn="analysis">Analizar empresas · 150 € · +2</button>
  `;
  document.getElementById("educationGrid").innerHTML = EDUCATION.map(([title, text]) => `
    <article class="concept-card"><h3>${title}</h3><p class="muted">${text}</p></article>
  `).join("");
}

function renderHistory() {
  const history = state.history.slice(0, 80);
  document.getElementById("historyList").innerHTML = history.length
    ? history.map((entry) => `<article class="history-item"><small>${entry.date}</small><p>${entry.text}</p></article>`).join("")
    : `<div class="empty-state">El historial aparecerá cuando avances meses, compres, vendas o desbloquees logros.</div>`;
}

function renderAchievements() {
  document.getElementById("achievementStrip").innerHTML = ACHIEVEMENTS.map(([id, name, description]) => `
    <div class="achievement ${state.achievements[id] ? "unlocked" : ""}">
      <strong>${state.achievements[id] ? "Desbloqueado" : "Pendiente"} · ${name}</strong>
      <span class="muted">${description}</span>
    </div>
  `).join("");
}

function renderSettings() {
  document.getElementById("goalInput").value = Math.round(state.goalMonthlyNet);
  document.getElementById("salaryInput").value = Math.round(state.salary);
  document.getElementById("expensesInput").value = Math.round(state.expenses);
  document.getElementById("taxInput").value = Math.round(state.taxRate * 100);
  document.getElementById("eventSpeedInput").value = state.eventSpeed;
  document.getElementById("autoReinvestInput").checked = state.autoReinvest;
}

function knowledgeLabel() {
  if (state.knowledge >= 6) return `maestro (${state.knowledge.toFixed(1)})`;
  if (state.knowledge >= 3) return `intermedio (${state.knowledge.toFixed(1)})`;
  if (state.knowledge >= 1) return `aprendiz (${state.knowledge.toFixed(1)})`;
  return "principiante";
}

function riskClass(risk) {
  if (risk === "medio") return "risk-medium";
  if (risk === "medio-alto" || risk === "alto") return "risk-high";
  if (risk === "muy alto") return "risk-very-high";
  return "";
}

function notify(message) {
  const stack = document.getElementById("toastStack");
  if (!stack) return;
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  stack.appendChild(toast);
  setTimeout(() => toast.remove(), 4200);
}

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

function pick(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function switchTab(tabId) {
  document.querySelectorAll(".tab").forEach((tab) => tab.classList.toggle("active", tab.dataset.tab === tabId));
  document.querySelectorAll(".tab-panel").forEach((panel) => panel.classList.toggle("active", panel.id === tabId));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function bindEvents() {
  document.querySelectorAll(".tab").forEach((tab) => tab.addEventListener("click", () => switchTab(tab.dataset.tab)));
  document.getElementById("advanceMonthBtn").addEventListener("click", () => advanceMonth());
  document.getElementById("advanceYearBtn").addEventListener("click", advanceYear);
  document.getElementById("saveBtn").addEventListener("click", () => saveGame(false));
  document.getElementById("loadBtn").addEventListener("click", loadGame);
  document.getElementById("resetBtn").addEventListener("click", resetGame);
  document.getElementById("toggleAutoReinvestBtn").addEventListener("click", () => {
    state.autoReinvest = !state.autoReinvest;
    addHistory(`Reinversión automática ${state.autoReinvest ? "activada" : "desactivada"}.`);
    afterStateChange();
  });
  document.getElementById("reinvestNowBtn").addEventListener("click", reinvestNow);
  document.getElementById("reduceExpensesBtn").addEventListener("click", reduceExpenses);
  document.getElementById("buyShortcutBtn").addEventListener("click", () => switchTab("market"));
  document.getElementById("sellShortcutBtn").addEventListener("click", () => switchTab("portfolio"));
  document.getElementById("portfolioShortcutBtn").addEventListener("click", () => switchTab("portfolio"));
  document.getElementById("marketShortcutBtn").addEventListener("click", () => switchTab("market"));
  document.getElementById("historyShortcutBtn").addEventListener("click", () => switchTab("history"));
  document.getElementById("learnShortcutBtn").addEventListener("click", () => switchTab("education"));

  document.body.addEventListener("click", (event) => {
    const target = event.target.closest("button");
    if (!target) return;
    if (target.dataset.buy) buyShares(target.dataset.buy, Number(target.dataset.qty));
    if (target.dataset.buyManual) buyShares(target.dataset.buyManual, Number(document.getElementById(`buy-${target.dataset.buyManual}`).value));
    if (target.dataset.sell) sellShares(target.dataset.sell, Number(target.dataset.qty));
    if (target.dataset.sellManual) sellShares(target.dataset.sellManual, Number(document.getElementById(`sell-${target.dataset.sellManual}`).value));
    if (target.dataset.learn) improveKnowledge(target.dataset.learn);
  });

  document.getElementById("settingsForm").addEventListener("submit", (event) => {
    event.preventDefault();
    state.goalMonthlyNet = Number(document.getElementById("goalInput").value) || state.goalMonthlyNet;
    state.salary = Number(document.getElementById("salaryInput").value) || state.salary;
    state.expenses = Number(document.getElementById("expensesInput").value) || state.expenses;
    state.taxRate = Math.max(0, Math.min(0.6, Number(document.getElementById("taxInput").value) / 100));
    state.eventSpeed = document.getElementById("eventSpeedInput").value;
    state.autoReinvest = document.getElementById("autoReinvestInput").checked;
    addHistory("Configuración actualizada.");
    notify("Configuración aplicada.");
    afterStateChange();
  });
}

function init() {
  bindEvents();
  addHistory("Nueva partida preparada.");
  renderAll();
  if (localStorage.getItem(STORAGE_KEY)) {
    notify("Hay una partida guardada. Puedes cargarla desde Acciones rápidas.");
  }
}

init();
