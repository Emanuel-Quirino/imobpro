/**
 * ============================================================================
 * IMOBPRO EQ V3.1 — EMANUEL QUIRINO | MOTOR PRINCIPAL (OFFLINE-FIRST PWA)
 * Compatível 100% com o cofre local V1 + Planilha/Drive/Agenda Google via POST
 * ============================================================================
 */

const VAULT_STORAGE_KEY = "imobpro_eq_vault_v1";
const WEBHOOK_STORAGE_KEY = "imobpro_eq_webhook_v1";
const SNAPSHOTS_KEY = "imobpro_eq_snapshots_v1";
const AUDIT_KEY = "imobpro_eq_audit_v1";
const DEVICE_KEY_TOKEN = "imobpro_eq_devtoken_v1";
const BROKER_SIG_KEY = "imobpro_eq_brokersig_v1";
const THEME_STORAGE_KEY = "imobpro_eq_theme_v2";

function createDefaultCaptureChecklist() {
  return [
    { id: "c1", category: "1. Documentação e Jurídico", label: "Possui Matrícula individualizada e atualizada no Cartório de Registro de Imóveis?", sub: "Confirmar se está registrada em nome de quem está vendendo (não apenas contrato de gaveta/posse).", checked: false, note: "" },
    { id: "c2", category: "1. Documentação e Jurídico", label: "A área construída está averbada na matrícula (Habite-se averbado)?", sub: "Indispensável para financiamento bancário (Caixa/bancos) e uso de FGTS.", checked: false, note: "" },
    { id: "c3", category: "1. Documentação e Jurídico", label: "Estado civil e regime de bens dos proprietários conferidos?", sub: "Se casado ou em união estável (exceto separação absoluta), exige assinatura/outorga do cônjuge (Art. 1.647 CC).", checked: false, note: "" },
    { id: "c4", category: "1. Documentação e Jurídico", label: "Livre de ônus impeditivos, penhoras, usufruto ou inventário em aberto?", sub: "Se houver saldo financiado (alienação fiduciária), anotar banco e saldo devedor p/ interveniente quitante.", checked: false, note: "" },
    { id: "c5", category: "2. Valores e Negociação", label: "Valor líquido do proprietário e comissão embutida ('por dentro') alinhados?", sub: "Explicar cálculo por dentro para preservar o valor limpo do proprietário.", checked: false, note: "" },
    { id: "c6", category: "2. Valores e Negociação", label: "Custos fixos conferidos (Condomínio exato, fundo de reserva e IPTU anual)?", sub: "Verificar o que está incluso no condomínio (água, gás, portaria 24h).", checked: false, note: "" },
    { id: "c7", category: "2. Valores e Negociação", label: "Condições de pagamento aceitas definidas?", sub: "Aceita financiamento? FGTS? Carta de consórcio contemplada? Permuta menor valor/veículo?", checked: false, note: "" },
    { id: "c8", category: "2. Valores e Negociação", label: "Motivo real da venda e prazo necessário para desocupação?", sub: "Ajuda a calibrar urgência e margem real de contraproposta.", checked: false, note: "" },
    { id: "c9", category: "3. Vistoria Física e Diferenciais", label: "Metragem, distribuição de cômodos e tipo de vaga de garagem conferidos?", sub: "Testar se a vaga é livre ou presa, coberta ou descoberta, cabem caminhonetes?", checked: false, note: "" },
    { id: "c10", category: "3. Vistoria Física e Diferenciais", label: "Orientação solar (sol da manhã/tarde) e ventilação cruzada avaliadas?", sub: "Em cidades quentes como Governador Valadares, sol da manhã e ventilação valorizam muito o imóvel.", checked: false, note: "" },
    { id: "c11", category: "3. Vistoria Física e Diferenciais", label: "Inspeção visual de patologias (infiltrações, trincas, quadro elétrico, pressão d'água)?", sub: "Transparência obrigatória pelo Art. 723 do Código Civil evita distrato por vício oculto.", checked: false, note: "" },
    { id: "c12", category: "3. Vistoria Física e Diferenciais", label: "Inventário do que permanece no imóvel registrado por escrito?", sub: "Armários planejados, splits de ar-condicionado, cooktop, luminárias, cortinas.", checked: false, note: "" },
    { id: "c13", category: "4. Mídia, Visitas e CRECI", label: "Fotos horizontais (portais) e vídeo vertical (Reels/TikTok/Shorts) capturados?", sub: "Luzes acesas, cortinas abertas, tampas de vaso abaixadas e ambientes organizados.", checked: false, note: "" },
    { id: "c14", category: "4. Mídia, Visitas e CRECI", label: "Logística de chaves e horários de visitação alinhados?", sub: "Se alugado: respeitar aviso prévio ao inquilino (Art. 23, IX) e Carta de Preferência de 30 dias (Art. 27 Lei 8.245/91).", checked: false, note: "" },
    { id: "c15", category: "4. Mídia, Visitas e CRECI", label: "Cópia/foto da capa do IPTU e número da Matrícula coletados?", sub: "Para conferência cadastral antes de subir anúncio.", checked: false, note: "" },
    { id: "c16", category: "4. Mídia, Visitas e CRECI", label: "Autorização de Divulgação/Intermediação assinada (Res. COFECI 458/95)?", sub: "Assinar direto na aba 'Termos & Assinatura' antes de publicar qualquer anúncio.", checked: false, note: "" }
  ];
}

function createDefaultDueDiligence() {
  return [
    { id: "dd1", group: "Imóvel", label: "Certidão de Inteiro Teor + Ônus Reais e Ações Reipersecutórias (< 30 dias)", checked: false },
    { id: "dd2", group: "Imóvel", label: "Certidão Negativa de Débitos Municipais / IPTU (Prefeitura Local)", checked: false },
    { id: "dd3", group: "Imóvel", label: "Declaração de Quitação Condominial assinada pelo Síndico + Ata de Eleição", checked: false },
    { id: "dd4", group: "Imóvel", label: "Verificação de inexistência de Usufruto, Cláusula de Inalienabilidade ou Tombamento", checked: false },
    { id: "dd5", group: "Imóvel", label: "Se alugado: Notificação de Direito de Preferência ao Inquilino + decurso de 30 dias (Art. 27 Lei 8.245/91)", checked: false },
    { id: "dd6", group: "Vendedores", label: "RG/CNH, CPF e Certidão de Casamento/Nascimento atualizada (Vendedor + Cônjuge)", checked: false },
    { id: "dd7", group: "Vendedores", label: "Certidão Conjunta Negativa de Débitos Federais (Receita Federal / PGFN)", checked: false },
    { id: "dd8", group: "Vendedores", label: "Certidão Negativa de Débitos Trabalhistas — CNDT (TST)", checked: false },
    { id: "dd9", group: "Vendedores", label: "Certidões Cíveis, Família/Sucessões e Execuções Fiscais Estaduais (Ex.: TJMG)", checked: false },
    { id: "dd10", group: "Vendedores", label: "Certidão de Distribuição Cível e Fiscal da Justiça Federal (Ex.: TRF6 em MG)", checked: false },
    { id: "dd11", group: "Vendedores", label: "Consulta de Protestos nos Tabelionatos da Comarca de domicílio e do imóvel", checked: false },
    { id: "dd12", group: "Conformidade", label: "Ficha de Visita ou Proposta Formal assinada comprovando aproximação (Art. 727 CC)", checked: false }
  ];
}

function createDefaultCalcV2(netVal = 350000) {
  return {
    finRateAnnual: 10.5,
    finMonths: 360,
    finMonthlyFee: 65,
    finIncomeLimitPct: 30,
    yldExpensePct: 10,
    yldCdiRef: 10.0,
    cgCost: Math.round(netVal * 0.65),
    cgImprovements: 20000,
    cgExemptionRule: "none"
  };
}

function buildSampleProperty1() {
  const chk = createDefaultCaptureChecklist();
  ["c1", "c2", "c3", "c4", "c5", "c6", "c9", "c10", "c13", "c16"].forEach(id => {
    const f = chk.find(x => x.id === id);
    if (f) f.checked = true;
  });
  const dd = createDefaultDueDiligence();
  ["dd1", "dd2", "dd3", "dd6", "dd7", "dd8"].forEach(id => {
    const f = dd.find(x => x.id === id);
    if (f) f.checked = true;
  });
  return {
    id: "cap_001",
    property: {
      code: "CAP-001",
      stage: "Captado",
      purpose: "Venda",
      type: "Urbano - Apartamento",
      title: "Apartamento 3 Quartos (1 Suíte) c/ Varanda Gourmet — Sol da Manhã",
      cep: "35020-590",
      gps: "-18.857200, -41.939800",
      city: "Governador Valadares",
      uf: "MG",
      neighborhood: "Ilha dos Araújos",
      address: "Av. Rio Doce, nº 000, Apto 402 (Exemplo Interno)",
      matricula: "Mat. 48.910 — 1º Ofício de Registro de Imóveis de GV",
      areaPriv: 108,
      areaTot: 142,
      rooms: "3 Quartos (1 Suíte) • 2 Banheiros",
      parkingSolar: "2 Vagas Livres Cobertas • Sol da Manhã",
      occupancy: "Ocupado pelo Proprietário",
      ownerName: "Marcos Vinícius Andrade (Exemplo)",
      ownerDoc: "000.111.222-33",
      ownerPhone: "(33) 99900-1122",
      marital: "Casado(a) - Comunhão Parcial",
      spouse: "Fernanda Costa Andrade — CPF 000.111.222-44",
      features: "Armários planejados na cozinha, banheiros e suíte; varanda gourmet com cortina de vidro; 2 splits Inverter.",
      driveFolderUrl: ""
    },
    pricing: {
      netOwner: 550000,
      commPct: 6,
      askPrice: 585106,
      brokerSharePct: 100,
      itbiPct: 2.5,
      notaryPct: 2.0,
      downPct: 20,
      condo: 540,
      iptu: 1680,
      rentVal: 3200,
      rentGuarantee: "Seguro-Fiança",
      comparables: [
        { desc: "Apto 3Q similar na Ilha dos Araújos (reformado)", area: 105, price: 575000 },
        { desc: "Apto 3Q prédio vizinho (1 vaga presa)", area: 110, price: 580000 },
        { desc: "Apto 3Q c/ varanda gourmet vendido há 60 dias", area: 112, price: 615000 }
      ]
    },
    calcV2: createDefaultCalcV2(550000),
    captureChecklist: chk,
    dueDiligence: dd,
    signatures: { authSignedAt: "15/12/2026 07:30", lastHash: "A94F2C81E0B7D319", clientSigDataUrl: "" },
    visits: [
      {
        id: "vis_1",
        date: "2026-12-15T10:00",
        kind: "Visita Captação",
        clientName: "Marcos Vinícius Andrade",
        clientDoc: "000.111.222-33",
        clientPhone: "(33) 99900-1122",
        notes: "Vistoria completa realizada. Matrícula averbada, apto a financiamento.",
        signed: true
      }
    ]
  };
}

function buildSampleProperty2() {
  const chk = createDefaultCaptureChecklist();
  ["c1", "c5", "c9"].forEach(id => {
    const f = chk.find(x => x.id === id);
    if (f) f.checked = true;
  });
  return {
    id: "cap_002",
    property: {
      code: "CAP-002",
      stage: "Prospecção",
      purpose: "Venda e Locação",
      type: "Urbano - Casa",
      title: "Casa Plana em Lote 360m² Próximo ao Comércio",
      cep: "35010-130",
      gps: "-18.851100, -41.945500",
      city: "Governador Valadares",
      uf: "MG",
      neighborhood: "Centro",
      address: "Rua Israel Pinheiro, nº 000 (Exemplo Interno)",
      matricula: "Mat. 19.304 — Pendente averbação de ampliação nos fundos",
      areaPriv: 165,
      areaTot: 360,
      rooms: "3 Quartos (1 Suíte) • Área Gourmet",
      parkingSolar: "3 Vagas • Sol da Manhã",
      occupancy: "Alugado com Inquilino",
      ownerName: "Helena Soares Martins (Exemplo)",
      ownerDoc: "111.222.333-44",
      ownerPhone: "(33) 98877-6655",
      marital: "Solteiro(a)",
      spouse: "",
      features: "Excelente terreno plano 12x30m, potencial residencial ou clínica/escritório.",
      driveFolderUrl: ""
    },
    pricing: {
      netOwner: 680000,
      commPct: 6,
      askPrice: 723404,
      brokerSharePct: 50,
      itbiPct: 2.5,
      notaryPct: 2.0,
      downPct: 30,
      condo: 0,
      iptu: 2200,
      rentVal: 4200,
      rentGuarantee: "Seguro-Fiança",
      comparables: [
        { desc: "Casa Centro lote 360m²", area: 170, price: 710000 },
        { desc: "Imóvel comercial/residencial rua paralela", area: 160, price: 695000 },
        { desc: "Casa reformada Centro", area: 180, price: 760000 }
      ]
    },
    calcV2: createDefaultCalcV2(680000),
    captureChecklist: chk,
    dueDiligence: createDefaultDueDiligence(),
    signatures: { authSignedAt: "", lastHash: "", clientSigDataUrl: "" },
    visits: []
  };
}


function buildDefaultSampleBuyers() {
  return [
    {
      id: "buy_001",
      name: "Dr. Rafael Mendes (Exemplo)",
      phone: "(33) 99911-2233",
      doc: "123.456.789-00",
      stage: "Qualificado",
      purpose: "Venda",
      types: "Apartamento",
      city: "Governador Valadares",
      neighborhoods: "Ilha dos Araújos, Nossa Senhora das Graças, Esplanada",
      maxPrice: 600000,
      downPayment: 140000,
      needFinancing: "Sim",
      minRooms: 3,
      notes: "Crédito habitacional pré-aprovado + FGTS. Busca 3 quartos c/ suíte, sol da manhã e 2 vagas.",
      createdAt: "15/12/2026"
    },
    {
      id: "buy_002",
      name: "Clínica Vida & Saúde Ltda (Exemplo)",
      phone: "(33) 98844-5566",
      doc: "12.345.678/0001-90",
      stage: "Em Visitas",
      purpose: "Venda",
      types: "Casa",
      city: "Governador Valadares",
      neighborhoods: "Centro, Vila Bretas",
      maxPrice: 700000,
      downPayment: 700000,
      needFinancing: "Não",
      minRooms: 3,
      notes: "Compra à vista com recursos próprios para sede própria no Centro (aceita imóvel pendente de averbação).",
      createdAt: "15/12/2026"
    }
  ];
}

function buildDefaultSampleCommissions() {
  return [
    {
      id: "fin_001",
      propertyId: "cap_001",
      propertyCode: "CAP-001",
      dealLabel: "Dr. Rafael Mendes (Exemplo)",
      closedValue: 590000,
      commPct: 6,
      mySharePct: 50,
      installmentLabel: "1/2 • Sinal / Assinatura CCV (50%)",
      milestone: "📝 Sinal / Assinatura Contrato",
      dueDate: "2026-12-20",
      grossVal: 17700,
      partnerVal: 8850,
      partnerName: "Imobiliária Supervisora — CRECI-MG",
      partnerPaid: false,
      myNetVal: 8850,
      received: true,
      receivedAt: "15/12/2026"
    },
    {
      id: "fin_002",
      propertyId: "cap_001",
      propertyCode: "CAP-001",
      dealLabel: "Dr. Rafael Mendes (Exemplo)",
      closedValue: 590000,
      commPct: 6,
      mySharePct: 50,
      installmentLabel: "2/2 • Liberação Financiamento Banco + Registro RI (50%)",
      milestone: "🏛️ Registro Cartório RI (FGTS/Banco)",
      dueDate: "2027-02-05",
      grossVal: 17700,
      partnerVal: 8850,
      partnerName: "Imobiliária Supervisora — CRECI-MG",
      partnerPaid: false,
      myNetVal: 8850,
      received: false,
      receivedAt: ""
    }
  ];
}

const DEFAULT_VAULT = {
  activeTab: "dashboard",
  activeChecklistCat: "ALL",
  activePropertyId: "cap_001",
  localDirty: false,
  visitInProgress: false,
  lastSyncLabel: "Armazenamento local ativo (configure sua URL /exec na aba Nuvem Google)",
  broker: {
    name: "Emanuel Quirino",
    mode: "estagiario",
    creci: "TTI em conclusão — CRECI-MG",
    ufBase: "MG",
    supervisor: "Imobiliária / Corretor Supervisor Responsável — CRECI-MG",
    phone: "",
    doc: "",
    cityBase: "Governador Valadares",
    regions: "Governador Valadares, Vale do Rio Doce, MG e Brasil"
  },
  propertiesVault: {
    "cap_001": buildSampleProperty1(),
    "cap_002": buildSampleProperty2()
  },
  buyersList: buildDefaultSampleBuyers(),
  commissionInstallments: buildDefaultSampleCommissions()
};

let appVault = loadAppVault();
let isUnlocked = false;
let sessionMasterKey = null;
let pendingMasterAction = null;
let charts = {};
let sigPads = {};
let lastFinShareText = "";
let activeFullscreenTargetId = "sigClientCanvas";

function loadAppVault() {
  try {
    const raw = localStorage.getItem(VAULT_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.propertiesVault && Object.keys(parsed.propertiesVault).length > 0) {
        Object.values(parsed.propertiesVault).forEach(rec => {
          if (!rec.calcV2) rec.calcV2 = createDefaultCalcV2((rec.pricing && rec.pricing.netOwner) || 350000);
          if (!rec.property) rec.property = {};
          if (rec.property.cep === undefined) rec.property.cep = "";
          if (rec.property.gps === undefined) rec.property.gps = "";
          if (rec.property.driveFolderId === undefined) rec.property.driveFolderId = "";
          if (rec.property.driveFolderName === undefined) rec.property.driveFolderName = "";
          if (rec.property.driveSubfolders === undefined) rec.property.driveSubfolders = {};
          if (!Array.isArray(rec.archivedPdfs)) rec.archivedPdfs = [];
          if (!Array.isArray(rec.syncedMediaRefs)) rec.syncedMediaRefs = [];
          if (rec.id === "cap_001") {
            if (!rec.property.cep) rec.property.cep = "35020-590";
            if (!rec.property.gps) rec.property.gps = "-18.857200, -41.939800";
          } else if (rec.id === "cap_002") {
            if (!rec.property.cep) rec.property.cep = "35010-130";
            if (!rec.property.gps) rec.property.gps = "-18.851100, -41.945500";
          }
          if (rec.property.ownerPhone && /^\d{10,11}$/.test(rec.property.ownerPhone)) {
            const d = rec.property.ownerPhone;
            rec.property.ownerPhone = d.length === 11
              ? d.replace(/^(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3")
              : d.replace(/^(\d{2})(\d{4})(\d{4})$/, "($1) $2-$3");
          }
        });
        if (!Array.isArray(parsed.buyersList)) parsed.buyersList = buildDefaultSampleBuyers();
        if (!Array.isArray(parsed.commissionInstallments)) parsed.commissionInstallments = buildDefaultSampleCommissions();
        return Object.assign({}, DEFAULT_VAULT, parsed);
      }
    }
  } catch (e) {}
  return JSON.parse(JSON.stringify(DEFAULT_VAULT));
}

function persistVault() {
  try { localStorage.setItem(VAULT_STORAGE_KEY, JSON.stringify(appVault)); } catch (e) {}
}

function getCurRec() {
  const id = appVault.activePropertyId;
  if (appVault.propertiesVault && appVault.propertiesVault[id]) {
    const r = appVault.propertiesVault[id];
    if (!r.calcV2) r.calcV2 = createDefaultCalcV2((r.pricing && r.pricing.netOwner) || 350000);
    return r;
  }
  const firstKey = Object.keys(appVault.propertiesVault)[0];
  appVault.activePropertyId = firstKey;
  return appVault.propertiesVault[firstKey];
}

function getWebhookUrl() {
  try { return (localStorage.getItem(WEBHOOK_STORAGE_KEY) || "").trim(); } catch (e) { return ""; }
}
function setWebhookUrl(url) {
  try { localStorage.setItem(WEBHOOK_STORAGE_KEY, (url || "").trim()); } catch (e) {}
}

function showToast(msg, isError = false) {
  const box = document.getElementById("toastBox");
  if (!box) return;
  box.textContent = msg;
  box.style.borderLeftColor = isError ? "#ef4444" : "#14b8a6";
  box.style.display = "block";
  clearTimeout(box._t);
  box._t = setTimeout(() => { box.style.display = "none"; }, 4000);
}

function formatBRL(val) {
  return (Number(val) || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
function escapeHtml(str) {
  return String(str ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

// ============================================================================
// TEMA ESCURO (DARK PRO) vs MODO SOL (LIGHT EXECUTIVO ALTO CONTRASTE)
// ============================================================================
function loadSavedTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY) || "dark";
    applyThemeMode(saved, false);
  } catch (e) {}
}

function applyThemeMode(mode, notify = true) {
  const clean = (mode === "light") ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", clean);
  const btn = document.getElementById("btnThemeToggle");
  if (btn) {
    btn.textContent = (clean === "light") ? "🌙" : "☀️";
    btn.title = (clean === "light") ? "Voltar para Modo Escuro Pro" : "Ativar Modo Sol (Alto Contraste p/ Rua e Clientes)";
  }
  const meta = document.getElementById("metaThemeColor");
  if (meta) meta.setAttribute("content", clean === "light" ? "#ffffff" : "#0b1120");
  try { localStorage.setItem(THEME_STORAGE_KEY, clean); } catch (e) {}
  if (appVault && appVault.activeTab === "dashboard" && window.Chart) renderDashboardTab();
  if (notify) showToast(clean === "light" ? "☀️ Modo Sol Executivo ativado (alto contraste)!" : "🌙 Modo Escuro Pro ativado!");
}

function toggleThemeMode() {
  const cur = document.documentElement.getAttribute("data-theme") || "dark";
  applyThemeMode(cur === "dark" ? "light" : "dark", true);
}

// ============================================================================
// MÁSCARAS AUTOMÁTICAS (TELEFONE, CPF/CNPJ E CEP) + VIACEP + GPS
// ============================================================================
function maskPhoneInput(el) {
  if (!el) return;
  let d = el.value.replace(/\D/g, "").slice(0, 11);
  if (d.length > 10) el.value = d.replace(/^(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");
  else if (d.length > 6) el.value = d.replace(/^(\d{2})(\d{4})(\d{0,4})$/, "($1) $2-$3");
  else if (d.length > 2) el.value = d.replace(/^(\d{2})(\d{0,5})$/, "($1) $2");
  else el.value = d;
}

function maskDocInput(el) {
  if (!el) return;
  let d = el.value.replace(/\D/g, "").slice(0, 14);
  if (d.length <= 11) {
    d = d.replace(/(\d{3})(\d)/, "$1.$2");
    d = d.replace(/(\d{3})(\d)/, "$1.$2");
    d = d.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  } else {
    d = d.replace(/^(\d{2})(\d)/, "$1.$2");
    d = d.replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3");
    d = d.replace(/\.(\d{3})(\d)/, ".$1/$2");
    d = d.replace(/(\d{4})(\d)/, "$1-$2");
  }
  el.value = d;
}

function maskCepInput(el) {
  if (!el) return;
  let d = el.value.replace(/\D/g, "").slice(0, 8);
  if (d.length > 5) d = d.replace(/^(\d{5})(\d{1,3})$/, "$1-$2");
  el.value = d;
}

async function lookupCepAuto() {
  const cepEl = document.getElementById("pCep");
  if (!cepEl) return;
  const digits = cepEl.value.replace(/\D/g, "");
  savePropFieldsFromUI();
  if (digits.length !== 8) return;
  if (!navigator.onLine) {
    showToast("Sem internet para consultar ViaCEP agora (preencha manualmente).", true);
    return;
  }
  try {
    showToast("🔍 Consultando endereço pelo CEP...");
    const resp = await fetch(`https://viacep.com.br/ws/${digits}/json/`);
    const data = await resp.json();
    if (data && !data.erro) {
      if (data.bairro) document.getElementById("pNeighborhood").value = data.bairro;
      if (data.localidade) document.getElementById("pCity").value = data.localidade;
      if (data.uf) document.getElementById("pUf").value = data.uf;
      const addrEl = document.getElementById("pAddress");
      if (data.logradouro && (!addrEl.value || !addrEl.value.toLowerCase().includes(data.logradouro.toLowerCase()))) {
        addrEl.value = data.logradouro + (addrEl.value ? ", " + addrEl.value : ", nº ");
      }
      savePropFieldsFromUI();
      checkAddressNumberWarning();
      if (addrEl && !/\d/.test(addrEl.value)) {
        addrEl.focus();
        try { addrEl.setSelectionRange(addrEl.value.length, addrEl.value.length); } catch (_) {}
        showToast(`✅ CEP localizado (${data.bairro || data.localidade})! Digite agora o Nº / Apto / Lote.`);
      } else {
        showToast(`✅ CEP localizado: ${data.bairro || ""} — ${data.localidade}/${data.uf}`);
      }
    } else {
      showToast("CEP não encontrado na base ViaCEP.", true);
    }
  } catch (e) {
    showToast("Não foi possível consultar o ViaCEP no momento.", true);
  }
}

function captureCurrentGps() {
  if (!navigator.geolocation) {
    showToast("Geolocalização não suportada neste navegador.", true);
    return;
  }
  showToast("📍 Obtendo coordenada GPS de alta precisão...");
  navigator.geolocation.getCurrentPosition(
    pos => {
      const coords = `${pos.coords.latitude.toFixed(6)}, ${pos.coords.longitude.toFixed(6)}`;
      document.getElementById("pGps").value = coords;
      savePropFieldsFromUI();
      showToast(`📍 Pino GPS gravado: ${coords}`);
    },
    err => {
      showToast("Permissão de GPS negada ou sinal indisponível.", true);
    },
    { enableHighAccuracy: true, timeout: 10000 }
  );
}

function openPropertyOnMaps() {
  const p = getCurRec().property;
  const gps = (p.gps || "").trim();
  const query = gps ? gps : `${p.address || ""} ${p.neighborhood || ""}, ${p.city || "Governador Valadares"} - ${p.uf || "MG"}`;
  window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query.trim())}`, "_blank", "noopener");
}

// ============================================================================
// INDEXEDDB PARA FOTOS E DOCUMENTOS OFFLINE
// ============================================================================
function openMediaDB() {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) { reject(new Error("IndexedDB indisponível")); return; }
    const req = indexedDB.open("ImobProEQ_MediaDB", 1);
    req.onupgradeneeded = e => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains("files")) {
        const st = db.createObjectStore("files", { keyPath: "id" });
        st.createIndex("by_prop", "propertyId", { unique: false });
      }
    };
    req.onsuccess = e => resolve(e.target.result);
    req.onerror = e => reject(e.target.error);
  });
}

async function saveMediaItemIDB(item) {
  const db = await openMediaDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("files", "readwrite");
    tx.objectStore("files").put(item);
    tx.oncomplete = () => resolve(true);
    tx.onerror = e => reject(e.target.error);
  });
}

async function getMediaByPropertyIDB(propertyId) {
  try {
    const db = await openMediaDB();
    return await new Promise(resolve => {
      const tx = db.transaction("files", "readonly");
      const req = tx.objectStore("files").index("by_prop").getAll(propertyId);
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => resolve([]);
    });
  } catch (e) { return []; }
}

async function deleteMediaItemIDB(fileId) {
  const db = await openMediaDB();
  return new Promise(resolve => {
    const tx = db.transaction("files", "readwrite");
    tx.objectStore("files").delete(fileId);
    tx.oncomplete = () => resolve(true);
  });
}

const MEDIA_TAGS_BY_CAT = {
  fotos: [
    { val: "Fachada", lbl: "🏢 Fachada / Frente" },
    { val: "Sala_Estar", lbl: "🛋️ Sala / Living" },
    { val: "Varanda_Gourmet", lbl: "🍖 Varanda / Área Gourmet" },
    { val: "Cozinha", lbl: "🍳 Cozinha" },
    { val: "Suite_Principal", lbl: "🛏️ Suíte Principal" },
    { val: "Quartos", lbl: "🚪 Quartos" },
    { val: "Banheiro", lbl: "🚿 Banheiro / Lavabo" },
    { val: "Vagas_Garagem", lbl: "🚗 Vagas de Garagem" },
    { val: "Area_Lazer", lbl: "🏊 Lazer / Condomínio" },
    { val: "Terreno_Vista", lbl: "🌳 Terreno / Vista" }
  ],
  videos: [
    { val: "Tour_Reels_Vertical", lbl: "📱 Reels / Shorts (Vertical)" },
    { val: "Tour_Horizontal", lbl: "🎬 Vídeo Tour (Horizontal)" },
    { val: "Vista_Drone", lbl: "🚁 Drone / Entorno" }
  ],
  docs: [
    { val: "Matricula_RI", lbl: "📜 Matrícula Cartório RI" },
    { val: "Capa_IPTU", lbl: "🏛️ Capa IPTU / CND Municipal" },
    { val: "Habite_se_Averbacao", lbl: "🏗️ Habite-se / Averbação" },
    { val: "CNH_RG_CPF", lbl: "🪪 CNH / RG / CPF Proprietário" },
    { val: "Certidao_Casamento", lbl: "💍 Certidão Casamento / Óbito" },
    { val: "CND_Certidoes", lbl: "🛡️ Certidões Negativas (Due Diligence)" },
    { val: "Contrato_Locacao", lbl: "🔑 Contrato Locação / Carta 30d" },
    { val: "Outro_Doc_LGPD", lbl: "📁 Outro Documento Sigiloso" }
  ]
};

function guessInitialMediaTag(filename, category) {
  const n = String(filename || "").toLowerCase();
  if (category === "videos") return "Tour_Reels_Vertical";
  if (category === "docs") {
    if (n.includes("matric")) return "Matricula_RI";
    if (n.includes("iptu")) return "Capa_IPTU";
    if (n.includes("habite")) return "Habite_se_Averbacao";
    if (n.includes("cnh") || n.includes("cpf") || n.includes("rg")) return "CNH_RG_CPF";
    if (n.includes("casam")) return "Certidao_Casamento";
    if (n.includes("loca") || n.includes("inquil")) return "Contrato_Locacao";
    return "Matricula_RI";
  }
  if (n.includes("fachada") || n.includes("frente")) return "Fachada";
  if (n.includes("varanda") || n.includes("gourmet")) return "Varanda_Gourmet";
  if (n.includes("cozinha")) return "Cozinha";
  if (n.includes("suite")) return "Suite_Principal";
  if (n.includes("garagem") || n.includes("vaga")) return "Vagas_Garagem";
  return "Sala_Estar";
}

function getFileExtensionFromMime(mimeType, origName) {
  const m = String(mimeType || "").toLowerCase();
  if (m.includes("pdf")) return ".pdf";
  if (m.includes("png")) return ".png";
  if (m.includes("mp4")) return ".mp4";
  if (m.includes("quicktime") || m.includes("mov")) return ".mov";
  if (m.includes("webm")) return ".webm";
  if (m.includes("jpeg") || m.includes("jpg")) return ".jpg";
  const dot = String(origName || "").lastIndexOf(".");
  return dot >= 0 ? origName.slice(dot).toLowerCase() : ".jpg";
}

function buildStandardizedDriveFileName(propCode, item, seqIndex) {
  const code = String(propCode || "CAP-001").trim().replace(/\s+/g, "");
  const prefix = item.category === "docs" ? "DOC" : (item.category === "videos" ? "VIDEO" : "FOTO");
  const numStr = String(seqIndex).padStart(2, "0");
  const tag = String(item.tagLabel || guessInitialMediaTag(item.name, item.category)).replace(/[^a-zA-Z0-9_-]/g, "");
  const ext = getFileExtensionFromMime(item.mimeType, item.name);
  return `${code}_${prefix}_${numStr}_${tag}${ext}`;
}

function formatRichDriveFolderPreview(rec) {
  const p = (rec && rec.property) ? rec.property : {};
  const pr = (rec && rec.pricing) ? rec.pricing : {};
  const uf = String(p.uf || "MG").toUpperCase();
  const city = String(p.city || "Governador Valadares").trim();
  const stageFolder = p.stage === "Proposta" ? "02_Em_Proposta_Fechamento" : (p.stage === "Fechado" ? "03_Vendidos_Alugados_Arquivo" : "01_Ativos_Disponiveis");

  let tipo = "Imóvel";
  const t = String(p.type || "");
  if (t.includes("Apartamento")) tipo = "Apto";
  else if (t.includes("Casa")) tipo = "Casa";
  else if (t.includes("Cobertura")) tipo = "Cobertura";
  else if (t.includes("Lote")) tipo = "Lote";
  else if (t.includes("Comercial")) tipo = "Comercial";
  else if (t.includes("Rural")) tipo = "Rural";
  const mq = String(p.rooms || "").match(/(\d+)\s*(?:Q|Quartos|Dorm)/i);
  if (mq && tipo !== "Lote" && tipo !== "Rural") tipo += " " + mq[1] + "Q";

  const purp = String(p.purpose || "Venda").replace("Venda e Locação", "Venda-Loc");
  const val = purp === "Locação" && Number(pr.rentVal) > 0 ? Number(pr.rentVal) : Number(pr.askPrice || 0);
  let valStr = "Sob Consulta";
  if (val >= 1000000) valStr = "R$ " + (val / 1000000).toFixed(2).replace(/\.00$/, "").replace(/(\.\d)0$/, "$1").replace(".", ",") + "M";
  else if (val >= 1000) valStr = "R$ " + Math.round(val / 1000) + "k";
  else if (val > 0) valStr = "R$ " + Math.round(val);
  if (purp === "Locação" && Number(pr.rentVal) > 0) valStr += "-mes";

  const bairro = String(p.neighborhood || city).trim().slice(0, 26);
  const propFolder = `${p.code || "CAP-001"} | ${purp} | ${tipo} | ${bairro} | ${valStr}`;
  return { cityFolder: `${uf} - ${city}`, stageFolder, propFolder };
}

function compressImageFile(file, maxW = 1280, quality = 0.78) {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) {
      const rd = new FileReader();
      rd.onload = e => resolve({ base64: e.target.result, mimeType: file.type || "application/octet-stream" });
      rd.onerror = reject;
      rd.readAsDataURL(file);
      return;
    }
    const rd = new FileReader();
    rd.onload = e => {
      const img = new Image();
      img.onload = () => {
        let w = img.width, h = img.height;
        if (w > maxW) { h = Math.round((h * maxW) / w); w = maxW; }
        const cv = document.createElement("canvas");
        cv.width = w; cv.height = h;
        cv.getContext("2d").drawImage(img, 0, 0, w, h);
        resolve({ base64: cv.toDataURL("image/jpeg", quality), mimeType: "image/jpeg" });
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    rd.onerror = reject;
    rd.readAsDataURL(file);
  });
}

async function handleLocalMediaSelect(ev, category) {
  const files = Array.from(ev.target.files || []);
  if (!files.length) return;
  const rec = getCurRec();
  let added = 0;
  for (const f of files) {
    // Guarda de cota: vídeos acima de 24 MB estouram payload Base64 de 50 MB do Apps Script e consomem Drive rápido
    if (f.size > 24 * 1024 * 1024) {
      showToast(`⚠️ "${f.name}" tem ${(f.size / (1024 * 1024)).toFixed(1)} MB (limite via app: 24 MB p/ proteger sua cota do Drive).`, true);
      continue;
    }
    try {
      const comp = await compressImageFile(f);
      await saveMediaItemIDB({
        id: "med_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        propertyId: rec.id,
        category, // 'fotos' | 'videos' | 'docs'
        tagLabel: guessInitialMediaTag(f.name, category),
        starred: category === "fotos",
        name: f.name,
        mimeType: comp.mimeType,
        base64: comp.base64,
        uploadedDrive: false,
        driveUrl: "",
        standardizedName: "",
        createdAt: new Date().toLocaleString("pt-BR")
      });
      added++;
    } catch (err) {}
  }
  ev.target.value = "";
  if (added > 0) {
    renderLocalMediaGallery();
    showToast(`📸 ${added} arquivo(s) preparado(s) offline! Ajuste a etiqueta se desejar antes de subir ao Drive.`);
  }
}

async function updateMediaTag(itemId, newTag) {
  const rec = getCurRec();
  const items = await getMediaByPropertyIDB(rec.id);
  const found = items.find(x => x.id === itemId);
  if (!found) return;
  found.tagLabel = newTag;
  await saveMediaItemIDB(found);
  checkAddressNumberWarning();
  renderPropertyReverseMatches();
  renderLocalMediaGallery();
}

async function toggleMediaShowcaseStar(itemId) {
  const rec = getCurRec();
  const items = await getMediaByPropertyIDB(rec.id);
  const found = items.find(x => x.id === itemId);
  if (!found) return;
  found.starred = !found.starred;
  await saveMediaItemIDB(found);
  renderLocalMediaGallery();
  showToast(found.starred ? "⭐ Foto marcada como destaque na Vitrine PDF!" : "Foto desmarcada da capa da Vitrine.");
}

async function renderLocalMediaGallery() {
  const box = document.getElementById("localMediaGallery");
  const linkBox = document.getElementById("driveFolderLinkBox");
  if (!box) return;
  const rec = getCurRec();
  const tree = formatRichDriveFolderPreview(rec);
  const subs = rec.property.driveSubfolders || {};

  if (linkBox) {
    const subLinksHtml = rec.property.driveFolderUrl ? `
      <div class="subfolders-bar">
        <a href="${escapeHtml(rec.property.driveFolderUrl)}" target="_blank" rel="noopener" class="btn btn-primary btn-sm" style="padding:4px 9px; font-size:0.73rem;">📂 Abrir Pasta Principal + Ficha .TXT ↗</a>
        ${subs.fotos ? `<a href="${escapeHtml(subs.fotos)}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm" style="padding:4px 8px; font-size:0.72rem;">01_Fotos</a>` : ""}
        ${subs.videos ? `<a href="${escapeHtml(subs.videos)}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm" style="padding:4px 8px; font-size:0.72rem;">02_Videos</a>` : ""}
        ${subs.termos ? `<a href="${escapeHtml(subs.termos)}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm" style="padding:4px 8px; font-size:0.72rem;">03_Termos_CRECI</a>` : ""}
        ${subs.docs ? `<a href="${escapeHtml(subs.docs)}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm" style="padding:4px 8px; font-size:0.72rem;">04_Due_Diligence</a>` : ""}
        ${subs.vitrine ? `<a href="${escapeHtml(subs.vitrine)}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm" style="padding:4px 8px; font-size:0.72rem;">05_Vitrine_PDF</a>` : ""}
      </div>` : `<div style="font-size:0.75rem; color:var(--text-muted); margin-top:4px;">Clique em <strong>📁 Organizar Pastas Drive</strong> ou <strong>☁️ Subir Drive + Planilha</strong> para criar automaticamente esta estrutura de 4 níveis e 5 subpastas no seu Google Drive.</div>`;

    linkBox.innerHTML = `
      <div class="drive-tree-banner">
        <div style="font-weight:800; color:var(--text-main);">🗂️ Caminho Automático no Google Drive:</div>
        <div style="color:var(--accent-text); font-family:monospace; font-size:0.77rem; margin-top:2px; word-break:break-word;">
          📁 ${escapeHtml(tree.cityFolder)} ➔ 📁 ${escapeHtml(tree.stageFolder)} ➔ 📁 <strong>${escapeHtml(tree.propFolder)}</strong>
        </div>
        ${subLinksHtml}
      </div>
    `;
  }

  const items = await getMediaByPropertyIDB(rec.id);
  const archivedRefs = Array.isArray(rec.syncedMediaRefs) ? rec.syncedMediaRefs : [];

  if (!items.length && !archivedRefs.length) {
    box.innerHTML = `<div style="grid-column: 1 / -1; font-size:0.8rem; color:var(--text-muted); padding:10px; border:1px dashed var(--border-light); border-radius:10px;">Nenhuma mídia anexada ainda. As fotos com <strong>⭐ Capa</strong> entram em destaque na <strong>Vitrine Executiva em PDF</strong>, e cada arquivo é renomeado automaticamente com o código <strong>${escapeHtml(rec.property.code)}</strong> ao subir para o Drive.</div>`;
    return;
  }

  const seqCounters = { fotos: 0, videos: 0, docs: 0 };
  const localCardsHtml = items.map(it => {
    const cat = it.category || "fotos";
    seqCounters[cat] = (seqCounters[cat] || 0) + 1;
    const previewStdName = it.standardizedName || buildStandardizedDriveFileName(rec.property.code, it, seqCounters[cat]);

    const isImg = (it.mimeType || "").startsWith("image/");
    const isVid = (it.mimeType || "").startsWith("video/");
    const preview = isImg
      ? `<img src="${it.base64}" alt="${escapeHtml(previewStdName)}" />`
      : `<div style="height:100px; display:flex; align-items:center; justify-content:center; background:#090d16; border-radius:7px; font-size:1.9rem;">${isVid ? "🎬" : "📄"}</div>`;

    const tagOpts = (MEDIA_TAGS_BY_CAT[cat] || MEDIA_TAGS_BY_CAT.fotos).map(opt =>
      `<option value="${opt.val}" ${(it.tagLabel || "") === opt.val ? "selected" : ""}>${opt.lbl}</option>`
    ).join("");

    const catBadge = cat === "docs" ? `<span class="badge badge-amber">🔒 04_LGPD</span>` : (cat === "videos" ? `<span class="badge badge-blue">🎬 02_Reels</span>` : `<span class="badge badge-teal">📷 01_Foto</span>`);
    const syncBadge = it.uploadedDrive
      ? (it.driveUrl ? `<a href="${escapeHtml(it.driveUrl)}" target="_blank" rel="noopener" class="badge badge-green" style="text-decoration:none;">☁️ Drive ↗</a>` : `<span class="badge badge-green">☁️ Drive</span>`)
      : `<span class="badge badge-blue">📱 Local</span>`;

    const starBtn = (cat === "fotos" && isImg)
      ? `<button type="button" class="media-star-btn ${it.starred ? 'starred' : ''}" title="Incluir/priorizar nas 4 fotos da Vitrine PDF" onclick="toggleMediaShowcaseStar('${it.id}')">${it.starred ? "⭐ Capa" : "☆ Capa"}</button>`
      : "";

    return `<div class="media-thumb">
      ${preview}
      <div style="font-size:0.71rem; font-weight:800; color:var(--accent-text); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;" title="${escapeHtml(previewStdName)}">${escapeHtml(previewStdName)}</div>
      <select style="font-size:0.73rem; padding:4px 6px;" onchange="updateMediaTag('${it.id}', this.value)" ${it.uploadedDrive ? "disabled" : ""}>${tagOpts}</select>
      <div style="display:flex; justify-content:space-between; align-items:center; gap:4px; flex-wrap:wrap;">${catBadge}${syncBadge}${starBtn}</div>
      <button type="button" class="btn btn-danger btn-sm" onclick="removeMediaItem('${it.id}')">🗑️ Remover</button>
    </div>`;
  }).join("");

  const cloudOnlyCardsHtml = archivedRefs.map((ref, idx) => `
    <div class="media-thumb" style="opacity:0.92; border-style:dashed;">
      <div style="height:100px; display:flex; flex-direction:column; align-items:center; justify-content:center; background:var(--bg-input); border-radius:7px; font-size:1.5rem; color:var(--success-text);">☁️<span style="font-size:0.66rem; font-weight:700; margin-top:4px;">Cache Local Limpo</span></div>
      <div style="font-size:0.71rem; font-weight:800; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;" title="${escapeHtml(ref.name)}">${escapeHtml(ref.name)}</div>
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span class="badge badge-green">Salvo no Drive</span>
        ${ref.driveUrl ? `<a href="${escapeHtml(ref.driveUrl)}" target="_blank" rel="noopener" style="font-size:0.73rem; color:var(--accent-text); font-weight:800;">Abrir ↗</a>` : ""}
      </div>
    </div>
  `).join("");

  box.innerHTML = localCardsHtml + cloudOnlyCardsHtml;
}

async function removeMediaItem(id) {
  await deleteMediaItemIDB(id);
  renderLocalMediaGallery();
  showToast("🗑️ Arquivo removido do aparelho.");
}

async function purgeSyncedLocalMedia() {
  const rec = getCurRec();
  const items = await getMediaByPropertyIDB(rec.id);
  const synced = items.filter(x => x.uploadedDrive);
  if (!synced.length) {
    showToast("Nenhum arquivo local já sincronizado para limpar neste imóvel.", true);
    return;
  }
  if (!window.confirm(`Limpar do armazenamento do celular ${synced.length} arquivo(s) que JÁ estão salvos no Google Drive?\n(Os links para o Drive serão mantidos na ficha, mas fotos limpas localmente não saem na impressão offline da Vitrine).`)) return;

  if (!Array.isArray(rec.syncedMediaRefs)) rec.syncedMediaRefs = [];
  for (const it of synced) {
    rec.syncedMediaRefs.push({
      name: it.standardizedName || it.name,
      category: it.category,
      driveUrl: it.driveUrl || rec.property.driveFolderUrl || ""
    });
    await deleteMediaItemIDB(it.id);
  }
  persistVault();
  renderLocalMediaGallery();
  showToast(`🧹 ${synced.length} arquivo(s) limpo(s) da memória local (preservados no Google Drive)!`);
}

async function syncDriveFolderStructureOnly() {
  const url = getWebhookUrl();
  const authKey = sessionMasterKey || getSavedDeviceKey();
  if (!url) { showToast("Configure primeiro a URL /exec na aba ☁️ Nuvem Google.", true); switchTab("cloud"); return; }
  if (!authKey) { openUnlockModal("Valide sua Senha Master para organizar as pastas no Google Drive."); return; }

  const rec = getCurRec();
  showToast("📁 Criando/atualizando árvore de 4 níveis + 5 subpastas + 00_FICHA_RESUMO.txt no Drive...");
  try {
    const resp = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "sync_drive_structure",
        masterKey: authKey,
        record: rec,
        broker: appVault.broker
      }),
      redirect: "follow"
    });
    const rj = JSON.parse(await resp.text());
    if (rj.status === "ok") {
      rec.property.driveFolderId = rj.folderId || rec.property.driveFolderId;
      rec.property.driveFolderUrl = rj.folderUrl || rec.property.driveFolderUrl;
      rec.property.driveFolderName = rj.folderName || "";
      rec.property.driveSubfolders = rj.subfolders || {};
      persistVault();
      renderLocalMediaGallery();
      appendAudit("DRIVE_TREE", `Organizou árvore Drive: ${rj.cityFolderName} / ${rj.stageFolderName} / ${rj.folderName}`);
      await pushToCloudInternal(authKey, false);
      showToast("✅ Estrutura de 4 níveis + 5 subpastas + Ficha .TXT atualizada no Drive e na Planilha!");
    } else {
      showToast("❌ Erro no Drive: " + (rj.message || "Verifique se atualizou o Codigo.gs para V2.2"), true);
    }
  } catch (err) {
    showToast("Sem conexão com o Google Apps Script no momento.", true);
  }
}

async function uploadPropertyMediaToDrive() {
  const url = getWebhookUrl();
  const authKey = sessionMasterKey || getSavedDeviceKey();
  if (!url) { showToast("Configure primeiro a URL /exec na aba ☁️ Nuvem Google.", true); switchTab("cloud"); return; }
  if (!authKey) { openUnlockModal("Valide sua Senha Master para enviar arquivos ao Google Drive."); return; }
  const rec = getCurRec();
  const items = await getMediaByPropertyIDB(rec.id);
  const pending = items.filter(x => !x.uploadedDrive);

  if (!pending.length) {
    // Mesmo sem arquivos novos, sincroniza a estrutura de pastas + ficha TXT + Planilha!
    await syncDriveFolderStructureOnly();
    return;
  }

  showToast(`☁️ Enviando ${pending.length} arquivo(s) padronizado(s) ao Drive + sincronizando Planilha...`);
  try {
    const seqByCat = {
      fotos: items.filter(x => x.uploadedDrive && x.category === "fotos").length,
      videos: items.filter(x => x.uploadedDrive && x.category === "videos").length,
      docs: items.filter(x => x.uploadedDrive && x.category === "docs").length
    };

    for (const cat of ["fotos", "videos", "docs"]) {
      const batch = pending.filter(x => (x.category || "fotos") === cat);
      if (!batch.length) continue;

      const payloadFiles = batch.map(b => {
        seqByCat[cat] = (seqByCat[cat] || 0) + 1;
        const stdName = buildStandardizedDriveFileName(rec.property.code, b, seqByCat[cat]);
        b._pendingStdName = stdName;
        return {
          name: b.name,
          standardizedName: stdName,
          tagLabel: b.tagLabel || "",
          mimeType: b.mimeType,
          base64: b.base64
        };
      });

      const resp = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "upload_drive",
          masterKey: authKey,
          record: rec,
          broker: appVault.broker,
          propertyCode: rec.property.code,
          propertyLabel: `${rec.property.neighborhood || "Imovel"} - ${rec.property.city}-${rec.property.uf}`,
          category: cat,
          files: payloadFiles
        }),
        redirect: "follow"
      });
      const resJson = JSON.parse(await resp.text());
      if (resJson.status === "ok") {
        if (resJson.folderId) rec.property.driveFolderId = resJson.folderId;
        if (resJson.folderUrl) rec.property.driveFolderUrl = resJson.folderUrl;
        if (resJson.folderName) rec.property.driveFolderName = resJson.folderName;
        const upArr = Array.isArray(resJson.uploaded) ? resJson.uploaded : [];
        for (let i = 0; i < batch.length; i++) {
          const b = batch[i];
          b.uploadedDrive = true;
          b.standardizedName = b._pendingStdName || b.name;
          if (upArr[i] && upArr[i].url) b.driveUrl = upArr[i].url;
          delete b._pendingStdName;
          await saveMediaItemIDB(b);
        }
      } else {
        showToast("❌ Erro no Drive: " + (resJson.message || "Falha"), true);
        return;
      }
    }
    persistVault();
    renderLocalMediaGallery();
    appendAudit("DRIVE_UPLOAD", `Subiu ${pending.length} arquivo(s) padronizado(s) de ${rec.property.code} ao Drive.`);
    // Sincronização unificada: já faz o Push da Planilha em seguida para limpar "Vistoria ativa (local)"!
    await pushToCloudInternal(authKey, false);
    showToast("✅ Arquivos renomeados no Drive + Ficha .TXT + Planilha Google sincronizados!");
  } catch (err) {
    showToast("Sem conexão no momento; arquivos mantidos offline no aparelho.", true);
  }
}

// ============================================================================
// SEGURANÇA, SENHA MASTER (POST) E SELETOR DE IMÓVEIS
// ============================================================================
function encodeDeviceKey(k) {
  try { return btoa(unescape(encodeURIComponent("IMOBEQ1::" + k))); } catch (e) { return ""; }
}
function getSavedDeviceKey() {
  try {
    const raw = localStorage.getItem(DEVICE_KEY_TOKEN);
    if (!raw) return null;
    const dec = decodeURIComponent(escape(atob(raw)));
    return dec.startsWith("IMOBEQ1::") ? dec.slice(9) : null;
  } catch (e) { return null; }
}

function handleLockButtonClick() {
  if (isUnlocked) {
    isUnlocked = false;
    sessionMasterKey = null;
    renderAll();
    showToast("🔒 Sistema bloqueado com segurança.");
  } else {
    openUnlockModal("Digite sua Senha de Usuário Master para desbloquear.");
  }
}

function openUnlockModal(promptMsg) {
  closePropertyDropdown();
  if (promptMsg) document.getElementById("unlockPromptContext").textContent = promptMsg;
  document.getElementById("inputMasterPwd").value = "";
  document.getElementById("unlockErrorMsg").style.display = "none";
  document.getElementById("modalUnlock").classList.add("open");
  setTimeout(() => document.getElementById("inputMasterPwd").focus(), 60);
}
function closeUnlockModal() {
  pendingMasterAction = null;
  document.getElementById("modalUnlock").classList.remove("open");
}

function requestMasterAction(actionName, ev) {
  if (ev && ev.stopPropagation) ev.stopPropagation();
  closePropertyDropdown();
  if (isUnlocked) { runMasterAction(actionName); return; }
  pendingMasterAction = actionName;
  const mapMsg = {
    add_property: "Valide a Senha Master para cadastrar um novo imóvel (➕).",
    delete_property: "Valide a Senha Master para excluir o imóvel atual (➖)."
  };
  openUnlockModal(mapMsg[actionName] || "Valide sua Senha Master.");
}

function runMasterAction(actionName) {
  if (actionName === "add_property") openNewPropertyModal();
  else if (actionName === "delete_property") deleteCurrentProperty();
}

async function submitUnlockPassword(e) {
  e.preventDefault();
  const pwd = document.getElementById("inputMasterPwd").value.trim();
  if (!pwd) return;
  const btn = document.getElementById("btnConfirmUnlock");
  const errBox = document.getElementById("unlockErrorMsg");
  btn.disabled = true;
  btn.textContent = "⏳ Validando via POST...";
  errBox.style.display = "none";

  const url = getWebhookUrl();
  const act = pendingMasterAction;
  try {
    if (url && navigator.onLine) {
      const resp = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action: "verify", masterKey: pwd }),
        redirect: "follow"
      });
      const resJson = JSON.parse(await resp.text());
      if (!resJson.valid) {
        errBox.textContent = "❌ Senha de Usuário Master incorreta.";
        errBox.style.display = "block";
        btn.disabled = false;
        btn.textContent = "🔓 Validar e Liberar";
        return;
      }
    }
    sessionMasterKey = pwd;
    if (document.getElementById("chkRememberDeviceKey").checked) {
      localStorage.setItem(DEVICE_KEY_TOKEN, encodeDeviceKey(pwd));
    }
    isUnlocked = true;
    pendingMasterAction = null;
    document.getElementById("modalUnlock").classList.remove("open");
    renderAll();
    showToast("🔓 Acesso Master liberado!");
    if (act) setTimeout(() => runMasterAction(act), 60);
  } catch (err) {
    sessionMasterKey = pwd;
    if (document.getElementById("chkRememberDeviceKey").checked) {
      localStorage.setItem(DEVICE_KEY_TOKEN, encodeDeviceKey(pwd));
    }
    isUnlocked = true;
    pendingMasterAction = null;
    document.getElementById("modalUnlock").classList.remove("open");
    renderAll();
    showToast("🔓 Modo offline liberado; validação ocorrerá ao sincronizar.");
    if (act) setTimeout(() => runMasterAction(act), 60);
  } finally {
    btn.disabled = false;
    btn.textContent = "🔓 Validar e Liberar";
  }
}

function applyLockUI() {
  const lockBtn = document.getElementById("btnLockToggle");
  const saveBtn = document.getElementById("btnSaveAndLock");
  const lockedCard = document.getElementById("cloudLockedScreen");
  const unlockedGrid = document.getElementById("cloudUnlockedContent");

  if (lockBtn) {
    lockBtn.className = isUnlocked ? "icon-circle-btn unlocked" : "icon-circle-btn locked";
    lockBtn.textContent = isUnlocked ? "🔓" : "🔒";
  }
  if (saveBtn) saveBtn.style.display = isUnlocked ? "inline-flex" : "none";
  if (lockedCard) lockedCard.style.display = isUnlocked ? "none" : "block";
  if (unlockedGrid) unlockedGrid.style.display = isUnlocked ? "grid" : "none";

  const pill = document.getElementById("syncStatusPill");
  if (pill) {
    const url = getWebhookUrl();
    if (appVault.visitInProgress) {
      pill.className = "sync-status-pill pending";
      pill.textContent = "🏠 Vistoria ativa (local)";
    } else if (appVault.localDirty) {
      pill.className = "sync-status-pill pending";
      pill.textContent = "💾 Pendente nuvem";
    } else if (url && getSavedDeviceKey()) {
      pill.className = "sync-status-pill synced";
      pill.textContent = "☁️ Nuvem Pronta";
    } else {
      pill.className = "sync-status-pill";
      pill.textContent = "📱 Offline-First";
    }
  }
  syncHeaderOffset();
}

function togglePropertyDropdown(ev) {
  if (ev) ev.stopPropagation();
  renderPropertyDropdownItems("");
  const inp = document.getElementById("propSearchInput");
  if (inp) inp.value = "";
  const listEl = document.getElementById("propDropdownList");
  const wrap = document.getElementById("propBarWrap");
  if (listEl && wrap) {
    const rect = wrap.getBoundingClientRect();
    listEl.style.top = Math.round(rect.bottom + 6) + "px";
    listEl.style.left = Math.max(12, Math.min(window.innerWidth - 315, Math.round(rect.left))) + "px";
    listEl.classList.toggle("open");
  }
}
function closePropertyDropdown() {
  const el = document.getElementById("propDropdownList");
  if (el) el.classList.remove("open");
}

function renderPropertyDropdownItems(query = "") {
  const container = document.getElementById("propDropdownItems");
  const lbl = document.getElementById("propSelectedLabel");
  const cur = getCurRec();
  if (lbl && cur) lbl.textContent = `${cur.property.code} • ${cur.property.neighborhood || cur.property.city}`;
  if (!container) return;

  const q = query.toLowerCase().trim();
  const ids = Object.keys(appVault.propertiesVault).sort((a, b) =>
    (appVault.propertiesVault[a].property.code || a).localeCompare(appVault.propertiesVault[b].property.code || b, "pt-BR", { numeric: true })
  );
  const filtered = ids.filter(id => {
    if (!q) return true;
    const p = appVault.propertiesVault[id].property;
    return `${p.code} ${p.title} ${p.neighborhood} ${p.city} ${p.uf} ${p.ownerName}`.toLowerCase().includes(q);
  });

  container.innerHTML = filtered.map(id => {
    const p = appVault.propertiesVault[id].property;
    const isAct = id === appVault.activePropertyId;
    return `<button type="button" class="prop-dropdown-item ${isAct ? 'active' : ''}" onclick="selectProperty('${id}', event)">
      <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;"><strong>${escapeHtml(p.code)}</strong> • ${escapeHtml(p.neighborhood || p.title)} <small style="color:var(--text-muted);">(${escapeHtml(p.city)}/${escapeHtml(p.uf)})</small></span>
      <span>${isAct ? "✓" : ""}</span>
    </button>`;
  }).join("") || `<div style="font-size:0.8rem; color:var(--text-muted); padding:8px;">Nenhum imóvel encontrado.</div>`;
}

function selectProperty(id, ev) {
  if (ev) ev.stopPropagation();
  closePropertyDropdown();
  if (!appVault.propertiesVault[id]) return;
  appVault.activePropertyId = id;
  persistVault();
  renderAll();
  showToast(`🏠 Imóvel selecionado: ${appVault.propertiesVault[id].property.code}`);
}

function openNewPropertyModal() {
  const count = Object.keys(appVault.propertiesVault).length + 1;
  document.getElementById("newPCode").value = "CAP-" + String(count).padStart(3, "0");
  document.getElementById("newPTitle").value = "";
  document.getElementById("newPCity").value = appVault.broker.cityBase || "Governador Valadares";
  document.getElementById("newPUf").value = appVault.broker.ufBase || "MG";
  document.getElementById("newPNeighborhood").value = "";
  document.getElementById("newPOwnerName").value = "";
  document.getElementById("newPOwnerPhone").value = "";
  document.getElementById("modalNewProperty").classList.add("open");
}
function closeNewPropertyModal() { document.getElementById("modalNewProperty").classList.remove("open"); }

function submitNewPropertyForm(e) {
  e.preventDefault();
  const code = document.getElementById("newPCode").value.trim().toUpperCase();
  const netVal = Number(document.getElementById("newPNetVal").value) || 350000;
  const commPct = 6;
  const askInside = Math.round(netVal / (1 - commPct / 100));
  const newId = "prop_" + Date.now();

  appVault.propertiesVault[newId] = {
    id: newId,
    property: {
      code,
      stage: "Prospecção",
      purpose: document.getElementById("newPPurpose").value,
      type: "Urbano - Apartamento",
      title: document.getElementById("newPTitle").value.trim(),
      cep: "",
      gps: "",
      city: document.getElementById("newPCity").value.trim() || "Governador Valadares",
      uf: document.getElementById("newPUf").value || "MG",
      neighborhood: document.getElementById("newPNeighborhood").value.trim(),
      address: "",
      matricula: "",
      areaPriv: 90,
      areaTot: 110,
      rooms: "3 Quartos (1 Suíte)",
      parkingSolar: "1 Vaga • Sol da Manhã",
      occupancy: "Desocupado",
      ownerName: document.getElementById("newPOwnerName").value.trim(),
      ownerDoc: "",
      ownerPhone: document.getElementById("newPOwnerPhone").value.trim(),
      marital: "Solteiro(a)",
      spouse: "",
      features: "",
      driveFolderUrl: ""
    },
    pricing: {
      netOwner: netVal,
      commPct,
      askPrice: askInside,
      brokerSharePct: 100,
      itbiPct: 2.5,
      notaryPct: 2.0,
      downPct: 20,
      condo: 0,
      iptu: 0,
      rentVal: 0,
      rentGuarantee: "Seguro-Fiança",
      comparables: [
        { desc: "Imóvel comparável 1 na mesma região", area: 90, price: askInside },
        { desc: "Imóvel comparável 2 na mesma região", area: 95, price: Math.round(askInside * 1.04) },
        { desc: "Imóvel comparável 3 na mesma região", area: 88, price: Math.round(askInside * 0.97) }
      ]
    },
    calcV2: createDefaultCalcV2(netVal),
    captureChecklist: createDefaultCaptureChecklist(),
    dueDiligence: createDefaultDueDiligence(),
    signatures: { authSignedAt: "", lastHash: "", clientSigDataUrl: "" },
    visits: []
  };

  appVault.activePropertyId = newId;
  appVault.localDirty = true;
  persistVault();
  appendAudit("NOVO_IMOVEL", `Cadastrou ${code} (${appVault.propertiesVault[newId].property.city}/${appVault.propertiesVault[newId].property.uf}).`);
  closeNewPropertyModal();
  switchTab("capture");
  showToast(`✅ Imóvel ${code} criado com cálculo de comissão por dentro!`);
}

function deleteCurrentProperty() {
  if (Object.keys(appVault.propertiesVault).length <= 1) {
    showToast("Mantenha pelo menos 1 imóvel na carteira.", true);
    return;
  }
  const cur = getCurRec();
  if (!window.confirm(`Deseja realmente excluir "${cur.property.code} — ${cur.property.title}"?\nUm snapshot local será salvo antes da exclusão.`)) return;
  createManualSnapshot(`Antes de excluir ${cur.property.code}`, true);
  delete appVault.propertiesVault[cur.id];
  appVault.activePropertyId = Object.keys(appVault.propertiesVault)[0];
  appVault.localDirty = true;
  persistVault();
  appendAudit("EXCLUIR_IMOVEL", `Removeu ${cur.property.code}.`);
  renderAll();
  showToast(`🗑️ Imóvel ${cur.property.code} removido com snapshot de segurança.`);
}

// ============================================================================
// DIAGNÓSTICO JURÍDICO E SEMÁFORO
// ============================================================================
function evaluatePropertyDiagnostics(rec) {
  const chk = rec.captureChecklist || [];
  const isChecked = id => Boolean((chk.find(x => x.id === id) || {}).checked);
  const p = rec.property || {};

  const hasMat = isChecked("c1");
  const hasHab = isChecked("c2");
  const maritalOk = isChecked("c3");
  const cleanOnus = isChecked("c4");
  const authSigned = isChecked("c16") || Boolean(rec.signatures && rec.signatures.authSignedAt);

  const issues = [];
  if (!hasMat) issues.push("Sem matrícula individualizada confirmada em nome do vendedor (risco de posse/contrato de gaveta).");
  if (!hasHab) issues.push("Área construída / Habite-se ainda não averbado (bancos recusam financiamento e uso de FGTS).");
  if (!cleanOnus) issues.push("Verificar existência de ônus, penhora, usufruto, inventário ou saldo devedor bancário.");
  if ((p.marital || "").includes("Casado") || (p.marital || "").includes("União")) {
    if (!p.spouse || !p.spouse.trim()) issues.push("Proprietário casado/união estável: preencher nome e CPF do cônjuge para outorga uxória (Art. 1.647 CC).");
  }
  if (p.occupancy === "Alugado com Inquilino") {
    issues.push("Imóvel locado: obrigatório notificar o inquilino para Direito de Preferência de 30 dias (Art. 27 da Lei 8.245/91).");
  }
  if (!authSigned) {
    issues.push("Autorização de Divulgação pendente de assinatura (obrigatória antes de anunciar — Res. COFECI 458/95).");
  }

  let level = "red", title = "🔴 SOMENTE À VISTA / PENDÊNCIA DOCUMENTAL", shortBadge = "🔴 À Vista / Pendência";
  if (hasMat && hasHab && cleanOnus && maritalOk) {
    level = "green"; title = "🟢 APTO PARA FINANCIAMENTO BANCÁRIO + FGTS"; shortBadge = "🟢 Financiável + FGTS";
  } else if (hasMat) {
    level = "amber"; title = "🟡 FINANCIÁVEL APÓS REGULARIZAÇÃO / CONFERÊNCIA"; shortBadge = "🟡 Em Regularização";
  }

  const dd = rec.dueDiligence || [];
  const ddDone = dd.filter(d => d.checked).length;
  const ddPct = dd.length ? Math.round((ddDone / dd.length) * 100) : 0;

  return { level, title, shortBadge, issues, authSigned, ddPct, chkDone: chk.filter(c => c.checked).length, chkTotal: chk.length };
}

// ============================================================================
// NAVEGAÇÃO E RENDERIZAÇÃO DAS ABAS
// ============================================================================
function switchTab(tabId) {
  closePropertyDropdown();
  appVault.activeTab = tabId;
  document.querySelectorAll(".tab-panel").forEach(sec => {
    sec.style.display = (sec.id === `tab-${tabId}`) ? "block" : "none";
  });
  document.querySelectorAll(".tab-btn").forEach(btn => {
    const isAct = btn.dataset.tab === tabId;
    btn.classList.toggle("active", isAct);
    if (isAct && window.innerWidth <= 880 && btn.scrollIntoView) {
      try { btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" }); } catch (_) {}
    }
  });
  if (tabId === "cloud" && !isUnlocked) {
    openUnlockModal("Digite sua Senha Master para acessar a Nuvem Google e Backups.");
  }
  renderAll();
  if (tabId === "docs") setTimeout(resizeAllSigCanvases, 60);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function syncHeaderOffset() {
  const hdr = document.getElementById("mainHeader");
  const bar = document.getElementById("fieldActionBar");
  if (hdr) document.body.style.paddingTop = (hdr.offsetHeight + 14) + "px";
  if (bar) document.body.style.paddingBottom = (bar.offsetHeight + 28) + "px";
}

function getBrokerCredentialLine() {
  const b = appVault.broker;
  if (b.mode === "estagiario") {
    return `${b.name} • Estagiário TTI (${b.creci || "CRECI-" + b.ufBase}) • Sup.: ${b.supervisor || "Corretor Responsável"}`;
  }
  return `${b.name} • Corretor de Imóveis • ${b.creci || ("CRECI-" + b.ufBase)}`;
}

function renderAll() {
  const b = appVault.broker;
  const cur = getCurRec();
  document.getElementById("headerBrokerSub").textContent = `${getBrokerCredentialLine()} • Base: ${b.cityBase}/${b.ufBase}`;
  document.getElementById("barPropCode").textContent = cur.property.code;
  document.getElementById("barPropSummary").textContent = `${cur.property.neighborhood || cur.property.title} • ${cur.property.city}/${cur.property.uf}`;

  renderPropertyDropdownItems("");
  renderDashboardTab();
  renderCaptureTab();
  renderPricingTab();
  renderBuyersTab();
  renderDueDiligenceTab();
  renderDocsTab();
  renderFinanceTab();
  renderCloudTab();
  applyLockUI();
}

function renderDashboardTab() {
  const b = appVault.broker;
  document.getElementById("brkName").value = b.name || "Emanuel Quirino";
  document.getElementById("brkMode").value = b.mode || "estagiario";
  document.getElementById("brkCreci").value = b.creci || "";
  document.getElementById("brkUfBase").value = b.ufBase || "MG";
  document.getElementById("brkSupervisor").value = b.supervisor || "";
  document.getElementById("brkPhone").value = b.phone || "";
  document.getElementById("brkDoc").value = b.doc || "";
  document.getElementById("brkCityBase").value = b.cityBase || "Governador Valadares";
  document.getElementById("brkRegions").value = b.regions || "";

  document.getElementById("supervisorBox").style.display = (b.mode === "estagiario") ? "block" : "none";
  document.getElementById("brokerStatusBadge").textContent = (b.mode === "estagiario") ? `Estágio TTI • CRECI-${b.ufBase}` : `CRECI-${b.ufBase} Ativo`;
  document.getElementById("creciRuleNotice").innerHTML = (b.mode === "estagiario")
    ? `<strong>Modo Transição TTI (Lei 6.530/78 & CRECI-${escapeHtml(b.ufBase)}):</strong> Todos os PDFs e anúncios saem identificados com seu nome + vínculo ao Supervisor/Imobiliária responsável. Quando sair o CRECI definitivo, mude acima para <em>Corretor de Imóveis</em>.`
    : `<strong>Resolução COFECI 1.065/07:</strong> Seu nome profissional e inscrição <strong>${escapeHtml(b.creci)}</strong> são inseridos automaticamente em todos os anúncios, propostas e PDFs.`;

  const recs = Object.values(appVault.propertiesVault);
  let totalVgv = 0, myNetPotential = 0, finAptos = 0, totalVisits = 0;
  const stagesMap = { "Prospecção": 0, "Captado": 0, "Em Visitas": 0, "Proposta": 0, "Fechado": 0 };
  const citiesVgv = {};

  recs.forEach(r => {
    const ask = Number(r.pricing.askPrice || 0);
    const comm = ask * ((Number(r.pricing.commPct) || 6) / 100);
    const myCut = comm * ((Number(r.pricing.brokerSharePct) || 100) / 100);
    totalVgv += ask;
    myNetPotential += myCut;
    const dg = evaluatePropertyDiagnostics(r);
    if (dg.level === "green") finAptos++;
    totalVisits += (r.visits || []).length;
    const st = r.property.stage || "Prospecção";
    stagesMap[st] = (stagesMap[st] || 0) + 1;
    const cityKey = `${r.property.city || "GV"}/${r.property.uf || "MG"}`;
    citiesVgv[cityKey] = (citiesVgv[cityKey] || 0) + ask;
  });

  document.getElementById("totalPropsBadge").textContent = `${recs.length} imóvel(is)`;
  document.getElementById("dashboardKpis").innerHTML = `
    <div class="kpi-box"><div class="kpi-label">🏢 VGV Total da Carteira</div><div class="kpi-val">${formatBRL(totalVgv)}</div><div class="kpi-sub">${recs.length} imóvel(is) sob gestão</div></div>
    <div class="kpi-box kpi-gold"><div class="kpi-label">💰 Sua Comissão Potencial</div><div class="kpi-val gold">${formatBRL(myNetPotential)}</div><div class="kpi-sub">Já descontando parcerias/imobiliária</div></div>
    <div class="kpi-box kpi-emerald"><div class="kpi-label">🟢 Aptos a Financiamento</div><div class="kpi-val emerald">${finAptos} / ${recs.length}</div><div class="kpi-sub">Matrícula + Habite-se averbados</div></div>
    <div class="kpi-box"><div class="kpi-label">🎯 Compradores & Recebíveis</div><div class="kpi-val">${(appVault.buyersList || []).filter(x => x.stage !== "Fechado").length} <small style="font-size:0.78rem">lead(s) • ${countTotalPortfolioMatches()} match(es)</small></div><div class="kpi-sub">A receber: ${formatBRL(sumPendingNetCommissions())}</div></div>
  `;

  document.getElementById("portfolioQuickTable").innerHTML = recs.map(r => {
    const dg = evaluatePropertyDiagnostics(r);
    const cls = dg.level === "green" ? "badge-green" : (dg.level === "amber" ? "badge-amber" : "badge-red");
    return `<tr style="cursor:pointer;" onclick="selectProperty('${r.id}'); switchTab('capture');">
      <td><strong>${escapeHtml(r.property.code)}</strong></td>
      <td>${escapeHtml(r.property.neighborhood)} <small style="color:var(--text-muted)">(${escapeHtml(r.property.city)}/${escapeHtml(r.property.uf)})</small></td>
      <td><span class="badge badge-blue">${escapeHtml(r.property.stage)}</span></td>
      <td><strong>${formatBRL(r.pricing.askPrice)}</strong></td>
      <td><span class="badge ${cls}">${dg.shortBadge}</span></td>
    </tr>`;
  }).join("");

  renderDashboardRadarAndReadiness();

  if (appVault.activeTab === "dashboard" && window.Chart) {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    const tickCol = isLight ? "#475569" : "#94a3b8";
    const ctx1 = document.getElementById("chartFunnel");
    if (charts.funnel) charts.funnel.destroy();
    charts.funnel = new Chart(ctx1, {
      type: "bar",
      data: {
        labels: Object.keys(stagesMap),
        datasets: [{ label: "Imóveis", data: Object.values(stagesMap), backgroundColor: ["#64748b", "#0f766e", "#3b82f6", "#f59e0b", "#10b981"], borderRadius: 7, maxBarThickness: 46 }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: { color: tickCol } }, y: { beginAtZero: true, ticks: { color: tickCol, stepSize: 1, precision: 0 } } } }
    });

    const ctx2 = document.getElementById("chartCities");
    if (charts.cities) charts.cities.destroy();
    charts.cities = new Chart(ctx2, {
      type: "doughnut",
      data: {
        labels: Object.keys(citiesVgv),
        datasets: [{ data: Object.values(citiesVgv), backgroundColor: ["#14b8a6", "#f59e0b", "#3b82f6", "#10b981", "#8b5cf6"], borderWidth: 0 }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: "right", labels: { color: tickCol } } } }
    });
  }
}

function updateBrokerFromUI() {
  const b = appVault.broker;
  b.name = document.getElementById("brkName").value.trim() || "Emanuel Quirino";
  b.mode = document.getElementById("brkMode").value;
  b.creci = document.getElementById("brkCreci").value.trim();
  b.ufBase = document.getElementById("brkUfBase").value;
  b.supervisor = document.getElementById("brkSupervisor").value.trim();
  b.phone = document.getElementById("brkPhone").value.trim();
  b.doc = document.getElementById("brkDoc").value.trim();
  b.cityBase = document.getElementById("brkCityBase").value.trim() || "Governador Valadares";
  b.regions = document.getElementById("brkRegions").value.trim();
  appVault.localDirty = true;
  persistVault();
  renderAll();
  showToast("✅ Credencial profissional atualizada!");
}

// ABA 2: CAPTAÇÃO & GPS
function renderCaptureTab() {
  const rec = getCurRec();
  const p = rec.property;
  const dg = evaluatePropertyDiagnostics(rec);

  const semCls = dg.level === "green" ? "semaforo-green" : (dg.level === "amber" ? "semaforo-amber" : "semaforo-red");
  const issuesHtml = dg.issues.length
    ? `<ul style="margin:5px 0 0; padding-left:18px; font-size:0.79rem;">${dg.issues.map(i => `<li>${escapeHtml(i)}</li>`).join("")}</ul>`
    : `<div style="font-size:0.8rem; margin-top:4px; font-weight:600;">Documentação primária e autorização validadas para comercialização segura.</div>`;

  document.getElementById("semaforoContainer").innerHTML = `
    <div class="semaforo-banner ${semCls}">
      <div style="flex:1; min-width:250px;">
        <div style="font-weight:900; font-size:0.96rem;">${dg.title}</div>
        ${issuesHtml}
      </div>
      <div style="display:flex; flex-direction:column; align-items:flex-end; gap:6px;">
        <span class="badge badge-teal">Checklist: ${dg.chkDone}/${dg.chkTotal}</span>
        <span class="badge badge-blue">Due Diligence: ${dg.ddPct}%</span>
      </div>
    </div>
  `;

  document.getElementById("propHeaderTitle").textContent = `🏠 ${p.code} — ${p.title || "Imóvel"}`;
  document.getElementById("pCode").value = p.code || "";
  document.getElementById("pStage").value = p.stage || "Prospecção";
  document.getElementById("pPurpose").value = p.purpose || "Venda";
  document.getElementById("pType").value = p.type || "Urbano - Apartamento";
  document.getElementById("pTitle").value = p.title || "";
  document.getElementById("pCep").value = p.cep || "";
  document.getElementById("pGps").value = p.gps || "";
  document.getElementById("pCity").value = p.city || "Governador Valadares";
  document.getElementById("pUf").value = p.uf || "MG";
  document.getElementById("pNeighborhood").value = p.neighborhood || "";
  document.getElementById("pAddress").value = p.address || "";
  document.getElementById("pMatricula").value = p.matricula || "";
  document.getElementById("pAreaPriv").value = p.areaPriv || 0;
  document.getElementById("pAreaTot").value = p.areaTot || 0;
  document.getElementById("pRooms").value = p.rooms || "";
  document.getElementById("pParkingSolar").value = p.parkingSolar || "";
  document.getElementById("pOccupancy").value = p.occupancy || "Desocupado";
  document.getElementById("pOwnerName").value = p.ownerName || "";
  document.getElementById("pOwnerDoc").value = p.ownerDoc || "";
  document.getElementById("pOwnerPhone").value = p.ownerPhone || "";
  document.getElementById("pMarital").value = p.marital || "Solteiro(a)";
  document.getElementById("pSpouse").value = p.spouse || "";
  document.getElementById("pFeatures").value = p.features || "";

  const alerts = [];
  if (p.uf && appVault.broker.ufBase && p.uf !== appVault.broker.ufBase) {
    alerts.push(`<div class="legal-alert info"><strong>🗺️ Imóvel fora de ${escapeHtml(appVault.broker.ufBase)} (${escapeHtml(p.city)}/${escapeHtml(p.uf)}):</strong> Para intermediar em ${escapeHtml(p.uf)}, verifique inscrição eventual/secundária no CRECI-${escapeHtml(p.uf)} ou formalize parceria de co-corretagem (Art. 728 CC) com corretor local.</div>`);
  }
  if (p.occupancy === "Alugado com Inquilino" && p.purpose.includes("Venda")) {
    alerts.push(`<div class="legal-alert"><strong>⚖️ Lei do Inquilinato (Lei 8.245/91, Arts. 27 e 28):</strong> Obrigatório notificar o inquilino para <strong>Direito de Preferência</strong> (prazo de 30 dias para resposta) e agendar visitas com antecedência (Art. 23, IX).</div>`);
  }
  document.getElementById("dynamicLegalAlerts").innerHTML = alerts.join("");

  const cats = ["ALL", "1. Documentação e Jurídico", "2. Valores e Negociação", "3. Vistoria Física e Diferenciais", "4. Mídia, Visitas e CRECI"];
  const activeCat = appVault.activeChecklistCat || "ALL";
  document.getElementById("checklistCatBar").innerHTML = cats.map(c =>
    `<button type="button" class="cat-pill ${c === activeCat ? 'active' : ''}" onclick="appVault.activeChecklistCat='${c}'; renderCaptureTab();">${c === "ALL" ? "📋 Todos (" + dg.chkDone + "/" + dg.chkTotal + ")" : escapeHtml(c)}</button>`
  ).join("");

  document.getElementById("captureProgressSub").textContent = `${dg.chkDone} de ${dg.chkTotal} verificações concluídas`;
  const list = (rec.captureChecklist || []).filter(item => activeCat === "ALL" || item.category === activeCat);
  document.getElementById("checklistItemsContainer").innerHTML = list.map(item => `
    <div class="chk-item ${item.checked ? 'done' : ''}">
      <div class="chk-row">
        <div style="flex:1;">
          <div style="margin-bottom:3px;"><span class="badge badge-blue">${escapeHtml(item.category)}</span></div>
          <div class="chk-title">${escapeHtml(item.label)}</div>
          <div class="chk-sub">${escapeHtml(item.sub || "")}</div>
          <input type="text" class="chk-note-input" placeholder="📝 Anotação da vistoria neste item..." value="${escapeHtml(item.note || "")}" onchange="updateChecklistNote('${item.id}', this.value)" />
        </div>
        <button type="button" class="check-btn ${item.checked ? 'done' : ''}" onclick="toggleChecklistItem('${item.id}')">✓</button>
      </div>
    </div>
  `).join("");

  checkAddressNumberWarning();
  renderPropertyReverseMatches();
  renderLocalMediaGallery();
}

function savePropFieldsFromUI() {
  const rec = getCurRec();
  const p = rec.property;
  p.code = document.getElementById("pCode").value.trim() || p.code;
  p.stage = document.getElementById("pStage").value;
  p.purpose = document.getElementById("pPurpose").value;
  p.type = document.getElementById("pType").value;
  p.title = document.getElementById("pTitle").value.trim();
  p.cep = document.getElementById("pCep").value.trim();
  p.gps = document.getElementById("pGps").value.trim();
  p.city = document.getElementById("pCity").value.trim() || "Governador Valadares";
  p.uf = document.getElementById("pUf").value || "MG";
  p.neighborhood = document.getElementById("pNeighborhood").value.trim();
  p.address = document.getElementById("pAddress").value.trim();
  p.matricula = document.getElementById("pMatricula").value.trim();
  p.areaPriv = Number(document.getElementById("pAreaPriv").value) || 0;
  p.areaTot = Number(document.getElementById("pAreaTot").value) || 0;
  p.rooms = document.getElementById("pRooms").value.trim();
  p.parkingSolar = document.getElementById("pParkingSolar").value.trim();
  p.occupancy = document.getElementById("pOccupancy").value;
  p.ownerName = document.getElementById("pOwnerName").value.trim();
  p.ownerDoc = document.getElementById("pOwnerDoc").value.trim();
  p.ownerPhone = document.getElementById("pOwnerPhone").value.trim();
  p.marital = document.getElementById("pMarital").value;
  p.spouse = document.getElementById("pSpouse").value.trim();
  p.features = document.getElementById("pFeatures").value.trim();

  appVault.visitInProgress = true;
  appVault.localDirty = true;
  persistVault();
  renderAll();
}

function toggleChecklistItem(itemId) {
  const rec = getCurRec();
  const found = (rec.captureChecklist || []).find(x => x.id === itemId);
  if (!found) return;
  found.checked = !found.checked;
  appVault.visitInProgress = true;
  appVault.localDirty = true;
  persistVault();
  renderCaptureTab();
  applyLockUI();
}
function updateChecklistNote(itemId, val) {
  const rec = getCurRec();
  const found = (rec.captureChecklist || []).find(x => x.id === itemId);
  if (!found) return;
  found.note = val.trim();
  appVault.visitInProgress = true;
  appVault.localDirty = true;
  persistVault();
}
function addCustomChecklistItem() {
  const lbl = window.prompt("Qual verificação personalizada deseja incluir neste imóvel?");
  if (!lbl || !lbl.trim()) return;
  getCurRec().captureChecklist.push({
    id: "cust_" + Date.now(),
    category: "3. Vistoria Física e Diferenciais",
    label: lbl.trim(),
    sub: "Verificação específica adicionada pelo corretor.",
    checked: false,
    note: ""
  });
  appVault.localDirty = true;
  persistVault();
  renderCaptureTab();
}
async function finishVisitAndSync() {
  appVault.visitInProgress = false;
  appVault.localDirty = true;
  persistVault();
  applyLockUI();
  const url = getWebhookUrl();
  const authKey = sessionMasterKey || getSavedDeviceKey();
  if (url && authKey && navigator.onLine) await pushToCloudInternal(authKey, false);
  else showToast("✅ Vistoria salva com segurança neste aparelho!");
}

// ============================================================================
// ABA 3: PRECIFICAÇÃO + SAC/PRICE + YIELD INVESTIDOR + IR GANHO DE CAPITAL
// ============================================================================
function applyCreciPreset(pct) {
  const rec = getCurRec();
  rec.pricing.commPct = pct;
  const net = Number(rec.pricing.netOwner) || 0;
  if (net > 0 && pct < 100) rec.pricing.askPrice = Math.round(net / (1 - pct / 100));
  appVault.localDirty = true;
  persistVault();
  renderPricingTab();
  showToast(`💰 Percentual ajustado para ${pct}% (cálculo por dentro recalculado).`);
}

function recalcPricingFromUI(source) {
  const rec = getCurRec();
  const pr = rec.pricing;
  pr.netOwner = Number(document.getElementById("prNetOwner").value) || 0;
  pr.commPct = Math.min(50, Math.max(0, Number(document.getElementById("prCommPct").value) || 0));
  pr.brokerSharePct = Number(document.getElementById("prBrokerSharePct").value) || 100;
  pr.itbiPct = Number(document.getElementById("prItbiPct").value) || 2.5;
  pr.notaryPct = Number(document.getElementById("prNotaryPct").value) || 2.0;
  pr.downPct = Math.min(100, Math.max(0, Number(document.getElementById("prDownPct").value) || 20));
  pr.condo = Number(document.getElementById("prCondo").value) || 0;
  pr.iptu = Number(document.getElementById("prIptu").value) || 0;
  pr.rentVal = Number(document.getElementById("prRentVal").value) || 0;
  pr.rentGuarantee = document.getElementById("prRentGuarantee").value;

  if (source === "net") pr.askPrice = pr.commPct < 100 ? Math.round(pr.netOwner / (1 - pr.commPct / 100)) : pr.netOwner;
  else pr.askPrice = Number(document.getElementById("prAskPrice").value) || 0;

  pr.commValue = Math.round(pr.askPrice * (pr.commPct / 100));
  appVault.localDirty = true;
  persistVault();
  renderPricingTab();
}

function recalcAdvancedCalculators() {
  const rec = getCurRec();
  if (!rec.calcV2) rec.calcV2 = createDefaultCalcV2(rec.pricing.netOwner || 350000);
  const c2 = rec.calcV2;
  c2.finRateAnnual = Number(document.getElementById("finRateAnnual").value) || 10.5;
  c2.finMonths = Number(document.getElementById("finMonths").value) || 360;
  c2.finMonthlyFee = Number(document.getElementById("finMonthlyFee").value) || 0;
  c2.finIncomeLimitPct = Math.min(80, Math.max(10, Number(document.getElementById("finIncomeLimitPct").value) || 30));
  c2.yldExpensePct = Math.min(80, Math.max(0, Number(document.getElementById("yldExpensePct").value) || 10));
  c2.yldCdiRef = Number(document.getElementById("yldCdiRef").value) || 10.0;
  c2.cgCost = Number(document.getElementById("cgCost").value) || 0;
  c2.cgImprovements = Number(document.getElementById("cgImprovements").value) || 0;
  c2.cgExemptionRule = document.getElementById("cgExemptionRule").value || "none";

  appVault.localDirty = true;
  persistVault();
  renderAdvancedCalculatorsUI();
}

function renderAdvancedCalculatorsUI() {
  const rec = getCurRec();
  const p = rec.property;
  const pr = rec.pricing;
  const c2 = rec.calcV2 || createDefaultCalcV2(pr.netOwner || 350000);

  document.getElementById("finRateAnnual").value = c2.finRateAnnual;
  document.getElementById("finMonths").value = String(c2.finMonths || 360);
  document.getElementById("finMonthlyFee").value = c2.finMonthlyFee;
  document.getElementById("finIncomeLimitPct").value = c2.finIncomeLimitPct;
  document.getElementById("yldExpensePct").value = c2.yldExpensePct;
  document.getElementById("yldCdiRef").value = c2.yldCdiRef;
  document.getElementById("cgCost").value = c2.cgCost;
  document.getElementById("cgImprovements").value = c2.cgImprovements;
  document.getElementById("cgExemptionRule").value = c2.cgExemptionRule || "none";

  // 1. SAC vs PRICE + Renda Mínima
  const ask = Number(pr.askPrice) || 0;
  const downVal = ask * ((Number(pr.downPct) || 20) / 100);
  const finVal = Math.max(0, ask - downVal);
  const n = Number(c2.finMonths) || 360;
  const rateAnnual = Number(c2.finRateAnnual) || 10.5;
  const im = Math.pow(1 + (rateAnnual / 100), 1 / 12) - 1;
  const fee = Number(c2.finMonthlyFee) || 0;
  const incLim = (Number(c2.finIncomeLimitPct) || 30) / 100;

  const amortSac = n > 0 ? (finVal / n) : 0;
  const firstSac = amortSac + (finVal * im) + fee;
  const lastSac = amortSac + (amortSac * im) + fee;
  const minIncSac = incLim > 0 ? (firstSac / incLim) : 0;

  const pmtPriceBase = (im > 0 && n > 0) ? (finVal * (im * Math.pow(1 + im, n)) / (Math.pow(1 + im, n) - 1)) : amortSac;
  const pmtPrice = pmtPriceBase + fee;
  const minIncPrice = incLim > 0 ? (pmtPrice / incLim) : 0;

  document.getElementById("sacPriceResultsBox").innerHTML = `
    <div style="font-size:0.78rem; color:var(--text-muted); margin-bottom:6px;">
      Financiando <strong>${formatBRL(finVal)}</strong> (${100 - (pr.downPct || 20)}%) • Entrada: <strong>${formatBRL(downVal)}</strong> • Taxa mensal equiv.: <strong>${(im * 100).toFixed(3)}% a.m.</strong>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Sistema</th><th>1ª Parcela</th><th>Última</th><th>Renda Bruta Mín. (${c2.finIncomeLimitPct}%)</th></tr></thead>
        <tbody>
          <tr>
            <td><strong>SAC</strong> <small style="color:var(--text-muted)">(Decrescente)</small></td>
            <td><strong>${formatBRL(firstSac)}</strong></td>
            <td>${formatBRL(lastSac)}</td>
            <td style="color:var(--gold-text); font-weight:800;">${formatBRL(minIncSac)}</td>
          </tr>
          <tr>
            <td><strong>PRICE</strong> <small style="color:var(--text-muted)">(Fixa*)</small></td>
            <td><strong>${formatBRL(pmtPrice)}</strong></td>
            <td>${formatBRL(pmtPrice)}</td>
            <td style="color:var(--accent-text); font-weight:800;">${formatBRL(minIncPrice)}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div style="font-size:0.72rem; color:var(--text-muted); margin-top:6px;">* Estimativa orientativa (TR + seguros conforme idade/banco podem alterar valores). Sujeito à análise de crédito bancária.</div>
  `;

  lastFinShareText = `🏦 *Simulação Orientativa — ${p.title || p.code}* (${p.neighborhood}, ${p.city}/${p.uf})\n` +
    `• Valor do Imóvel: ${formatBRL(ask)}\n` +
    `• Entrada (${pr.downPct}%): ${formatBRL(downVal)} | Valor Financiado: ${formatBRL(finVal)}\n` +
    `• Prazo: ${n} meses | Taxa ref.: ${rateAnnual}% a.a.\n\n` +
    `📉 *Tabela SAC (Parcelas Decrescentes):*\n` +
    `• 1ª Parcela est.: ${formatBRL(firstSac)} ➔ Última: ${formatBRL(lastSac)}\n` +
    `• Renda familiar bruta estimada (${c2.finIncomeLimitPct}%): ~${formatBRL(minIncSac)}\n\n` +
    `📊 *Tabela Price (Referência Fixa + TR):*\n` +
    `• Parcela est.: ${formatBRL(pmtPrice)} | Renda estimada: ~${formatBRL(minIncPrice)}\n\n` +
    `_Simulação ilustrativa sujeita à aprovação de crédito bancário._\n` +
    `📲 *${appVault.broker.name}* (${getBrokerCredentialLine()})`;

  // 2. Yield Investidor
  const rentRef = Number(pr.rentVal) > 0 ? Number(pr.rentVal) : Math.round(ask * 0.005);
  const usingEstRent = !(Number(pr.rentVal) > 0);
  const grossMonthlyPct = ask > 0 ? ((rentRef / ask) * 100) : 0;
  const grossAnnualPct = grossMonthlyPct * 12;
  const netAnnualRent = (rentRef * 12) * (1 - (Number(c2.yldExpensePct) || 0) / 100);
  const netAnnualPct = ask > 0 ? ((netAnnualRent / ask) * 100) : 0;
  const paybackYears = netAnnualRent > 0 ? (ask / netAnnualRent) : 0;
  const vsCdi = netAnnualPct - (Number(c2.yldCdiRef) || 10);

  document.getElementById("yieldResultSummary").innerHTML = `
    <div>• Base Aluguel: <strong>${formatBRL(rentRef)}/mês</strong> ${usingEstRent ? "<small style='color:var(--text-muted)'>(estimado em 0,5% a.m. — preencha o campo Aluguel ao lado p/ valor exato)</small>" : ""}</div>
    <div style="margin-top:3px;">• <strong>Yield Bruto:</strong> ${grossMonthlyPct.toFixed(2)}% a.m. (${grossAnnualPct.toFixed(2)}% a.a.) | <strong>Yield Líquido:</strong> <strong style="color:var(--accent-text)">${netAnnualPct.toFixed(2)}% a.a.</strong> (+ valorização patrimonial do imóvel)</div>
    <div style="margin-top:3px;">• <strong>Payback:</strong> ~${paybackYears.toFixed(1)} anos • Spread vs Ref. Renda Fixa: <strong>${vsCdi >= 0 ? "+" : ""}${vsCdi.toFixed(2)} p.p.</strong> (além da correção pelo IGPM/IPCA)</div>
  `;

  // 3. IR Ganho de Capital
  const commVal = ask * ((Number(pr.commPct) || 0) / 100);
  const deductibleTotal = (Number(c2.cgCost) || 0) + (Number(c2.cgImprovements) || 0) + commVal;
  const taxableGain = Math.max(0, ask - deductibleTotal);
  let irEstimated = 0;
  let irExplain = "";

  if (c2.cgExemptionRule === "reinvest_180") {
    irEstimated = 0;
    irExplain = "✅ Isento pelo Art. 39 da Lei 11.196/05 (aplicação integral do valor na compra de outro imóvel residencial no Brasil em até 180 dias, permitido 1x a cada 5 anos).";
  } else if (c2.cgExemptionRule === "unico_440") {
    if (ask <= 440000) {
      irEstimated = 0;
      irExplain = "✅ Isento pelo Art. 22 da Lei 9.250/95 (alienação de único imóvel por valor até R$ 440.000,00, sem outra venda nos últimos 5 anos).";
    } else {
      irEstimated = taxableGain * 0.15;
      irExplain = "⚠️ Atenção: O valor de anúncio supera o teto legal de R$ 440.000,00 dessa isenção! Tributação estimada em 15% (salvo reinvestimento em 180 dias ou fatores de redução por antiguidade no GCAP).";
    }
  } else if (c2.cgExemptionRule === "pre_1969") {
    irEstimated = 0;
    irExplain = "✅ Isento para imóveis adquiridos até 1969 (Lei 7.713/88).";
  } else {
    if (taxableGain <= 5000000) irEstimated = taxableGain * 0.15;
    else if (taxableGain <= 10000000) irEstimated = (5000000 * 0.15) + ((taxableGain - 5000000) * 0.175);
    else irEstimated = taxableGain * 0.20;
    irExplain = "Alíquota base de 15% (até R$ 5 milhões — Lei 13.259/16), já abatendo a comissão de corretagem da base de cálculo. Fatores de redução pelo tempo de posse devem ser simulados no GCAP da Receita Federal.";
  }

  document.getElementById("capGainResultSummary").innerHTML = `
    <div>• Base Dedutível (Aquisição + Benfeitorias + Comissão ${formatBRL(commVal)}): <strong>${formatBRL(deductibleTotal)}</strong></div>
    <div style="margin-top:3px;">• Ganho Bruto Apurado: <strong>${formatBRL(taxableGain)}</strong> ➔ <strong>IR Estimado: <span style="color:var(--gold-text)">${formatBRL(irEstimated)}</span></strong></div>
    <div style="margin-top:4px; font-size:0.75rem; color:var(--text-muted);">${escapeHtml(irExplain)}</div>
  `;
}

function shareFinancingWhatsApp() {
  if (!lastFinShareText) renderAdvancedCalculatorsUI();
  navigator.clipboard.writeText(lastFinShareText).then(() => {
    showToast("📲 Simulação SAC vs Price copiada! Cole no WhatsApp do comprador.");
  }).catch(() => {
    showToast("Simulação pronta para envio!");
  });
}

function renderPricingTab() {
  const rec = getCurRec();
  const p = rec.property;
  const pr = rec.pricing;

  document.getElementById("prNetOwner").value = pr.netOwner || 0;
  document.getElementById("prCommPct").value = pr.commPct || 6;
  document.getElementById("prAskPrice").value = pr.askPrice || 0;
  document.getElementById("prBrokerSharePct").value = String(pr.brokerSharePct || 100);
  document.getElementById("prItbiPct").value = pr.itbiPct ?? 2.5;
  document.getElementById("prNotaryPct").value = pr.notaryPct ?? 2.0;
  document.getElementById("prDownPct").value = pr.downPct ?? 20;
  document.getElementById("prCondo").value = pr.condo || 0;
  document.getElementById("prIptu").value = pr.iptu || 0;
  document.getElementById("prRentVal").value = pr.rentVal || 0;
  document.getElementById("prRentGuarantee").value = pr.rentGuarantee || "Seguro-Fiança";
  document.getElementById("cityTaxBadge").textContent = `${p.city}/${p.uf}`;

  const rate = (Number(pr.commPct) || 0) / 100;
  const correctGross = rate < 1 ? (pr.netOwner / (1 - rate)) : pr.netOwner;
  const wrongGross = pr.netOwner * (1 + rate);
  const ownerLossIfWrong = pr.netOwner - (wrongGross * (1 - rate));

  const actualComm = pr.askPrice * rate;
  const actualOwnerNet = pr.askPrice - actualComm;
  const myShare = actualComm * ((Number(pr.brokerSharePct) || 100) / 100);
  const areaRef = Number(p.areaPriv) || Number(p.areaTot) || 1;
  const pricePerSqm = pr.askPrice / areaRef;

  document.getElementById("pricingKpis").innerHTML = `
    <div class="kpi-box"><div class="kpi-label">🏷️ Valor Oficial de Anúncio</div><div class="kpi-val">${formatBRL(pr.askPrice)}</div><div class="kpi-sub">${formatBRL(pricePerSqm)} / m² (${areaRef} m²)</div></div>
    <div class="kpi-box"><div class="kpi-label">🤝 Líquido Real do Proprietário</div><div class="kpi-val">${formatBRL(actualOwnerNet)}</div><div class="kpi-sub">Meta do dono: ${formatBRL(pr.netOwner)}</div></div>
    <div class="kpi-box"><div class="kpi-label">💼 Honorários Totais (${pr.commPct}%)</div><div class="kpi-val">${formatBRL(actualComm)}</div><div class="kpi-sub">Ref. CRECI-MG: Urbano 6%-8%</div></div>
    <div class="kpi-box kpi-gold"><div class="kpi-label">🎯 Sua Parte (${pr.brokerSharePct}%)</div><div class="kpi-val gold">${formatBRL(myShare)}</div><div class="kpi-sub">${pr.brokerSharePct == 50 ? "Co-corretagem Fifty (Art. 728 CC)" : "Sua comissão líquida"}</div></div>
  `;

  document.getElementById("commissionMathExplain").innerHTML = `
    <strong>Cálculo "Por Dentro":</strong> Para o dono receber <strong>${formatBRL(pr.netOwner)}</strong> limpos pagando <strong>${pr.commPct}%</strong>, o preço exato é <strong>${formatBRL(correctGross)}</strong> (<code>Líquido ÷ (1 − ${rate.toFixed(3)})</code>). Somar +${pr.commPct}% por fora (${formatBRL(wrongGross)}) tiraria <strong>${formatBRL(ownerLossIfWrong)}</strong> do líquido do proprietário.
  `;

  const downVal = pr.askPrice * ((Number(pr.downPct) || 20) / 100);
  const finVal = Math.max(0, pr.askPrice - downVal);
  const itbiVal = pr.askPrice * ((Number(pr.itbiPct) || 0) / 100);
  const notaryVal = pr.askPrice * ((Number(pr.notaryPct) || 0) / 100);

  let rentAlertHtml = "";
  if (pr.rentGuarantee === "DUPLA_INVALIDA") {
    rentAlertHtml = `<div class="legal-alert danger"><strong>🚫 BLOQUEIO LEGAL — Lei do Inquilinato (Art. 37, parágrafo único e Art. 43, II da Lei 8.245/91):</strong> É <strong>nula de pleno direito</strong> (e contravenção penal) exigir mais de uma garantia no mesmo contrato de locação! Escolha apenas UMA garantia.</div>`;
  } else if (pr.rentVal > 0) {
    rentAlertHtml = `<div class="legal-alert info"><strong>🔑 Pacote Mensal Locação:</strong> Aluguel ${formatBRL(pr.rentVal)} + Cond. ${formatBRL(pr.condo)} + IPTU/mês ${formatBRL((pr.iptu || 0) / 12)} = <strong>${formatBRL(pr.rentVal + pr.condo + ((pr.iptu || 0) / 12))}</strong> • Garantia única: <strong>${escapeHtml(pr.rentGuarantee)}</strong>.</div>`;
  }

  document.getElementById("buyerCostsSummary").innerHTML = `
    <div style="background:var(--bg-card-alt); border:1px solid var(--border); border-radius:10px; padding:10px;">
      <div>• <strong>Entrada (${pr.downPct}%):</strong> ${formatBRL(downVal)} | <strong>Saldo Financiável:</strong> ${formatBRL(finVal)}</div>
      <div style="margin-top:3px;">• <strong>ITBI Est. (${pr.itbiPct}% em ${escapeHtml(p.city)}):</strong> ${formatBRL(itbiVal)} | <strong>Escritura + Registro (${pr.notaryPct}%):</strong> ${formatBRL(notaryVal)}</div>
      <div style="margin-top:5px; padding-top:5px; border-top:1px solid var(--border); color:var(--accent-text); font-weight:800;">➔ Reserva Total Documentação Comprador: ~${formatBRL(itbiVal + notaryVal)}</div>
    </div>
    ${rentAlertHtml}
  `;

  if (!Array.isArray(pr.comparables) || pr.comparables.length < 3) {
    pr.comparables = [
      { desc: "Amostra 1 no mesmo bairro", area: areaRef, price: pr.askPrice },
      { desc: "Amostra 2 no mesmo bairro", area: areaRef, price: pr.askPrice },
      { desc: "Amostra 3 no mesmo bairro", area: areaRef, price: pr.askPrice }
    ];
  }
  let sumSqm = 0, validCount = 0;
  document.getElementById("cmaTableBody").innerHTML = pr.comparables.map((c, idx) => {
    const sqm = (Number(c.area) > 0) ? (Number(c.price) / Number(c.area)) : 0;
    if (sqm > 0) { sumSqm += sqm; validCount++; }
    return `<tr>
      <td><input type="text" value="${escapeHtml(c.desc)}" onchange="updateComparable(${idx}, 'desc', this.value)" /></td>
      <td style="max-width:110px;"><input type="number" step="1" value="${c.area}" onchange="updateComparable(${idx}, 'area', Number(this.value))" /></td>
      <td style="max-width:150px;"><input type="number" step="1000" value="${c.price}" onchange="updateComparable(${idx}, 'price', Number(this.value))" /></td>
      <td><strong>${formatBRL(sqm)}/m²</strong></td>
    </tr>`;
  }).join("");

  const avgSqm = validCount ? (sumSqm / validCount) : 0;
  const fairMarketVal = avgSqm * areaRef;
  const diffPct = fairMarketVal > 0 ? (((pr.askPrice - fairMarketVal) / fairMarketVal) * 100) : 0;
  const vBadge = document.getElementById("cmaVerdictBadge");
  if (Math.abs(diffPct) <= 6) { vBadge.className = "badge badge-green"; vBadge.textContent = "✅ Preço Dentro do Mercado"; }
  else if (diffPct > 6) { vBadge.className = "badge badge-amber"; vBadge.textContent = `⚠️ +${diffPct.toFixed(1)}% Acima da Média`; }
  else { vBadge.className = "badge badge-teal"; vBadge.textContent = `🔥 ${diffPct.toFixed(1)}% Abaixo (Oportunidade)`; }

  document.getElementById("cmaSummaryFooter").innerHTML = `Média regional: <strong>${formatBRL(avgSqm)}/m²</strong> • Valor técnico estimado p/ ${areaRef} m²: <strong style="color:var(--text-main);">${formatBRL(fairMarketVal)}</strong> (Faixa competitiva: ${formatBRL(fairMarketVal * 0.95)} a ${formatBRL(fairMarketVal * 1.05)}).`;

  renderAdvancedCalculatorsUI();
}

function updateComparable(idx, field, val) {
  getCurRec().pricing.comparables[idx][field] = val;
  appVault.localDirty = true;
  persistVault();
  renderPricingTab();
}

// ABA 4: DUE DILIGENCE
function renderDueDiligenceTab() {
  const dd = getCurRec().dueDiligence || [];
  const done = dd.filter(x => x.checked).length;
  const pct = dd.length ? Math.round((done / dd.length) * 100) : 0;
  document.getElementById("ddScoreBadge").textContent = `${pct}% Auditado (${done}/${dd.length})`;
  document.getElementById("ddProgressBar").style.width = pct + "%";
  document.getElementById("dueDiligenceContainer").innerHTML = dd.map(item => `
    <div class="chk-item ${item.checked ? 'done' : ''}">
      <div class="chk-row">
        <div>
          <span class="badge ${item.group === 'Imóvel' ? 'badge-teal' : (item.group === 'Vendedores' ? 'badge-amber' : 'badge-blue')}">${escapeHtml(item.group)}</span>
          <div class="chk-title" style="margin-top:4px;">${escapeHtml(item.label)}</div>
        </div>
        <button type="button" class="check-btn ${item.checked ? 'done' : ''}" onclick="toggleDueDiligence('${item.id}')">✓</button>
      </div>
    </div>
  `).join("");
}

function toggleDueDiligence(id) {
  const found = (getCurRec().dueDiligence || []).find(x => x.id === id);
  if (!found) return;
  found.checked = !found.checked;
  appVault.localDirty = true;
  persistVault();
  renderDueDiligenceTab();
}

// ============================================================================
// ABA 5: CAMPOS DINÂMICOS DE ASSINATURA, TELA CHEIA (<CANVAS>) E 4 PDFS A4
// ============================================================================
function initSignaturePad(canvasId, storageAutoSaveKey = null) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let drawing = false;
  let hasInk = false;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0) return;
    const prev = hasInk ? canvas.toDataURL() : (storageAutoSaveKey ? localStorage.getItem(storageAutoSaveKey) : null);
    canvas.width = rect.width;
    canvas.height = rect.height;
    ctx.lineWidth = 2.4;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#0f172a";
    if (prev) {
      const img = new Image();
      img.onload = () => { ctx.drawImage(img, 0, 0, canvas.width, canvas.height); hasInk = true; };
      img.src = prev;
    }
  }

  function getPos(e) {
    const r = canvas.getBoundingClientRect();
    const pt = (e.touches && e.touches[0]) ? e.touches[0] : e;
    return { x: pt.clientX - r.left, y: pt.clientY - r.top };
  }
  function start(e) { e.preventDefault(); drawing = true; hasInk = true; const p = getPos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); }
  function move(e) { if (!drawing) return; e.preventDefault(); const p = getPos(e); ctx.lineTo(p.x, p.y); ctx.stroke(); }
  function end() {
    if (!drawing) return;
    drawing = false;
    if (storageAutoSaveKey && hasInk) { try { localStorage.setItem(storageAutoSaveKey, canvas.toDataURL("image/png")); } catch (err) {} }
  }

  canvas.addEventListener("mousedown", start);
  canvas.addEventListener("mousemove", move);
  window.addEventListener("mouseup", end);
  canvas.addEventListener("touchstart", start, { passive: false });
  canvas.addEventListener("touchmove", move, { passive: false });
  window.addEventListener("touchend", end);

  sigPads[canvasId] = {
    canvas, ctx, resize,
    setFromDataUrl: dataUrl => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!dataUrl) { hasInk = false; return; }
      const img = new Image();
      img.onload = () => { ctx.drawImage(img, 0, 0, canvas.width, canvas.height); hasInk = true; };
      img.src = dataUrl;
    },
    clear: () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      hasInk = false;
      if (storageAutoSaveKey) localStorage.removeItem(storageAutoSaveKey);
    },
    getDataUrl: () => hasInk ? canvas.toDataURL("image/png") : ""
  };
  resize();
}

function resizeAllSigCanvases() { Object.values(sigPads).forEach(p => p.resize()); }
function clearCanvas(id) { if (sigPads[id]) sigPads[id].clear(); }

function openFullscreenSigModal(targetCanvasId = "sigClientCanvas") {
  activeFullscreenTargetId = targetCanvasId || "sigClientCanvas";
  const titleEl = document.getElementById("fullscreenSigTitle");
  if (titleEl) {
    titleEl.textContent = activeFullscreenTargetId === "sigThirdCanvas"
      ? "✒️ Assinatura em Tela Ampliada — 3º Signatário (Anuente / Testemunha)"
      : "✒️ Assinatura em Tela Ampliada — 1º Signatário (Cliente Principal)";
  }
  document.getElementById("modalFullscreenSig").classList.add("open");
  setTimeout(() => {
    if (!sigPads["sigFullscreenCanvas"]) initSignaturePad("sigFullscreenCanvas", null);
    else sigPads["sigFullscreenCanvas"].resize();
    sigPads["sigFullscreenCanvas"].clear();
    const existing = sigPads[activeFullscreenTargetId] ? sigPads[activeFullscreenTargetId].getDataUrl() : "";
    if (existing) sigPads["sigFullscreenCanvas"].setFromDataUrl(existing);
  }, 60);
}
function closeFullscreenSigModal() { document.getElementById("modalFullscreenSig").classList.remove("open"); }
function applyFullscreenSignature() {
  const data = sigPads["sigFullscreenCanvas"] ? sigPads["sigFullscreenCanvas"].getDataUrl() : "";
  const targetPad = sigPads[activeFullscreenTargetId];
  if (targetPad) {
    targetPad.resize();
    targetPad.setFromDataUrl(data);
  }
  closeFullscreenSigModal();
  showToast("✒️ Assinatura aplicada no quadro selecionado!");
}

function updateDocFormUI() {
  const t = document.getElementById("docTypeSelect").value;
  const excl = document.getElementById("exclusivityWrap");
  const hint = document.getElementById("docAutoOwnerHint");
  const ident = document.getElementById("visitorIdentityFields");
  const propOnly = document.getElementById("proposalOnlyFields");
  const sigSec = document.getElementById("signaturePadsSection");
  const lblName = document.getElementById("lblDocClientName");

  excl.style.display = (t === "autorizacao") ? "block" : "none";
  hint.style.display = (t === "autorizacao") ? "block" : "none";
  propOnly.style.display = (t === "proposta") ? "grid" : "none";
  ident.style.display = (t === "vitrine") ? "none" : "grid";
  sigSec.style.display = (t === "vitrine") ? "none" : "block";
  updateSpouseQuickFillHint();

  if (lblName) {
    if (t === "autorizacao") lblName.textContent = "Signatário Opcional (Vazio = Usa Proprietário)";
    else if (t === "visita") lblName.textContent = "Nome Completo do(a) Visitante / Comprador(a)";
    else if (t === "proposta") lblName.textContent = "Nome Completo do(a) Proponente";
  }
}

async function computeSHA256Short(text) {
  try {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("").slice(0, 20).toUpperCase();
  } catch (e) { return "EQ-" + Date.now().toString(16).toUpperCase(); }
}

function renderDocsTab() {
  const rec = getCurRec();
  updateDocFormUI();
  const dtEl = document.getElementById("calDateTime");
  if (dtEl && !dtEl.value) dtEl.value = new Date(Date.now() + 86400000).toISOString().slice(0, 16);

  const visits = (rec.visits || []).slice().reverse();
  document.getElementById("visitsHistoryList").innerHTML = visits.length ? visits.map(v => `
    <div class="chk-item" style="margin-bottom:8px;">
      <div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap;">
        <div>
          <span class="badge badge-teal">${escapeHtml(v.kind)}</span>
          <strong style="margin-left:6px;">${escapeHtml(v.clientName || "Contato")}</strong>
          <div style="font-size:0.75rem; color:var(--text-muted); margin-top:2px;">📅 ${escapeHtml(String(v.date || "").replace("T", " "))} ${v.clientDoc ? "• CPF: " + escapeHtml(v.clientDoc) : ""}</div>
        </div>
        <div style="display:flex; gap:5px; align-items:center;">${v.drivePdfUrl ? `<a href="${escapeHtml(v.drivePdfUrl)}" target="_blank" rel="noopener" class="badge badge-amber" style="text-decoration:none;">📄 PDF Drive ↗</a>` : ""}${v.signed ? `<span class="badge badge-green">✍️ Assinado</span>` : `<span class="badge badge-blue">Registrado</span>`}</div>
      </div>
      ${v.notes ? `<div style="font-size:0.79rem; color:var(--text-secondary); margin-top:4px;">${escapeHtml(v.notes)}</div>` : ""}
    </div>
  `).join("") : `<div style="font-size:0.8rem; color:var(--text-muted);">Nenhuma visita ou termo registrado neste imóvel ainda.</div>`;
  renderArchivedPdfsBox();
}

async function stampSignatureAndPrint() {
  const docType = document.getElementById("docTypeSelect").value;
  if (docType === "vitrine") { await printBuyerShowcaseDirect(); return; }
  const rec = getCurRec();
  const p = rec.property;
  const pr = rec.pricing;
  const b = appVault.broker;
  const nowStr = new Date().toLocaleString("pt-BR");

  const clientName = document.getElementById("docClientName").value.trim() || p.ownerName || "Cliente Signatário";
  const clientDoc = document.getElementById("docClientDoc").value.trim() || p.ownerDoc || "Não informado";
  const clientPhone = document.getElementById("docClientPhone").value.trim() || p.ownerPhone || "";
  const offerVal = document.getElementById("docOfferVal").value.trim() || formatBRL(pr.askPrice);
  const offerTerms = document.getElementById("docOfferTerms").value.trim() || "Conforme condições negociadas entre as partes.";

  const clientSig = sigPads["sigClientCanvas"] ? sigPads["sigClientCanvas"].getDataUrl() : "";
  const brokerSig = sigPads["sigBrokerCanvas"] ? sigPads["sigBrokerCanvas"].getDataUrl() : "";
  const thirdInfo = collectThirdSigContext();
  const docHash = await computeSHA256Short(`${docType}|${p.code}|${clientName}|${clientDoc}|${thirdInfo.enabled ? (thirdInfo.role + ":" + thirdInfo.name + ":" + thirdInfo.doc) : "2SIG"}|${pr.askPrice}|${nowStr}`);

  if (docType === "autorizacao") {
    rec.signatures.authSignedAt = nowStr;
    rec.signatures.lastHash = docHash;
    const c16 = (rec.captureChecklist || []).find(x => x.id === "c16");
    if (c16) c16.checked = true;
    if (p.stage === "Prospecção") p.stage = "Captado";
  } else {
    rec.visits.push({
      id: "vis_" + Date.now(),
      date: nowStr,
      kind: docType === "visita" ? "Ficha de Visita (Art. 727 CC)" : "Proposta Formal",
      clientName, clientDoc, clientPhone,
      notes: docType === "proposta" ? `Proposta: ${offerVal} — ${offerTerms}` : "Visita presencial realizada e termo emitido.",
      signed: Boolean(clientSig)
    });
    const dd12 = (rec.dueDiligence || []).find(x => x.id === "dd12");
    if (dd12) dd12.checked = true;
  }

  appVault.localDirty = true;
  persistVault();
  renderAll();

  buildLegalPdfSheet({ docType, rec, b, clientName, clientDoc, clientPhone, offerVal, offerTerms, clientSig, brokerSig, thirdInfo, nowStr, docHash });
  window.print();
}

function buildLegalPdfSheet(ctx) {
  const { docType, rec, b, clientName, clientDoc, clientPhone, offerVal, offerTerms, clientSig, brokerSig, thirdInfo, nowStr, docHash } = ctx;
  const p = rec.property;
  const pr = rec.pricing;
  const sheet = document.getElementById("pdfDocumentSheet");
  const excl = document.getElementById("docExclusivity").value;
  const tInfo = thirdInfo || { enabled: false };

  const thirdBoxHtml = tInfo.enabled ? `
      <div class="pdf-sig-box">
        ${tInfo.sigDataUrl ? `<img src="${tInfo.sigDataUrl}" class="pdf-sig-img" alt="Assinatura 3º Signatário" />` : `<div style="height:50px;"></div>`}
        <div style="border-top:1px solid #334155; padding-top:4px; font-weight:800;">${escapeHtml(tInfo.name || "Anuente / Testemunha")}</div>
        <div style="font-size:7.3pt; color:#0f766e; font-weight:700;">${escapeHtml(tInfo.role)}</div>
        <div style="font-size:7.3pt; color:#475569;">CPF/Doc: ${escapeHtml(tInfo.doc || "Não informado")}</div>
      </div>` : "";

  const sigBlockHtml = `
    <div class="pdf-sig-grid ${tInfo.enabled ? 'cols-3' : ''}">
      <div class="pdf-sig-box">
        ${clientSig ? `<img src="${clientSig}" class="pdf-sig-img" alt="Assinatura Cliente" />` : `<div style="height:${tInfo.enabled ? '50px' : '58px'};"></div>`}
        <div style="border-top:1px solid #334155; padding-top:4px; font-weight:800;">${escapeHtml(clientName)}</div>
        <div style="font-size:7.4pt; color:#475569;">CPF/CNPJ: ${escapeHtml(clientDoc)} ${clientPhone ? "• Tel: " + escapeHtml(clientPhone) : ""}</div>
      </div>
      ${thirdBoxHtml}
      <div class="pdf-sig-box">
        ${brokerSig ? `<img src="${brokerSig}" class="pdf-sig-img" alt="Assinatura Corretor" />` : `<div style="height:${tInfo.enabled ? '50px' : '58px'};"></div>`}
        <div style="border-top:1px solid #334155; padding-top:4px; font-weight:800;">${escapeHtml(b.name)}</div>
        <div style="font-size:7.4pt; color:#475569;">${escapeHtml(getBrokerCredentialLine())}</div>
      </div>
    </div>
    <div class="pdf-foot">
      <span>Local e Data: ${escapeHtml(p.city)}/${escapeHtml(p.uf)}, ${nowStr} • Validade Eletrônica: MP 2.200-2/2001 (Art. 10 §2º) & Lei 14.063/2020</span>
      <span>Hash SHA-256: <strong>${docHash}</strong></span>
    </div>
  `;

  if (docType === "autorizacao") {
    const isExcl = excl.startsWith("com");
    const days = excl === "com_90" ? 90 : 180;
    sheet.innerHTML = `
      <div class="pdf-header">
        <div>
          <h1 class="pdf-title">AUTORIZAÇÃO DE DIVULGAÇÃO E INTERMEDIAÇÃO IMOBILIÁRIA</h1>
          <div class="pdf-sub">${escapeHtml(getBrokerCredentialLine())} • Código: <strong>${escapeHtml(p.code)}</strong></div>
        </div>
        <span class="pdf-tag">${isExcl ? "COM EXCLUSIVIDADE (" + days + " DIAS)" : "SEM EXCLUSIVIDADE"}</span>
      </div>
      <div class="pdf-box">
        <div class="pdf-box-title">1. Qualificação do(a) Contratante / Proprietário(a)</div>
        <div><strong>Nome:</strong> ${escapeHtml(p.ownerName || clientName)} • <strong>CPF/CNPJ:</strong> ${escapeHtml(p.ownerDoc || clientDoc)} • <strong>Estado Civil:</strong> ${escapeHtml(p.marital)}</div>
        ${p.spouse ? `<div><strong>Cônjuge / Anuente:</strong> ${escapeHtml(p.spouse)}</div>` : ""}
        <div><strong>Contato:</strong> ${escapeHtml(p.ownerPhone || clientPhone)}</div>
      </div>
      <div class="pdf-box">
        <div class="pdf-box-title">2. Objeto Imobiliário e Condições Comerciais</div>
        <div><strong>Imóvel:</strong> ${escapeHtml(p.type)} — ${escapeHtml(p.title)}</div>
        <div><strong>Endereço:</strong> ${escapeHtml(p.address || p.neighborhood)} — Bairro ${escapeHtml(p.neighborhood)} — <strong>${escapeHtml(p.city)}/${escapeHtml(p.uf)}</strong> ${p.cep ? ("(CEP " + escapeHtml(p.cep) + ")") : ""}</div>
        <div><strong>Registro / Matrícula:</strong> ${escapeHtml(p.matricula || "A apresentar")} • <strong>Áreas:</strong> ${p.areaPriv} m² priv. / ${p.areaTot} m² total</div>
        <div><strong>Valor Autorizado para Anúncio (${escapeHtml(p.purpose)}):</strong> <strong>${formatBRL(pr.askPrice)}</strong> (Líquido estimado ao proprietário: ${formatBRL(pr.askPrice * (1 - pr.commPct / 100))})</div>
      </div>
      <div class="pdf-box">
        <div class="pdf-box-title">3. Cláusulas Legais (Lei 6.530/78, Res. COFECI 458/95 e Código Civil Arts. 722–729)</div>
        <p class="pdf-clause"><strong>3.1. Autorização Publicitária:</strong> Em cumprimento à Lei Federal nº 6.530/78 e à Resolução COFECI nº 458/95, o(a) CONTRATANTE autoriza a divulgação do imóvel acima em portais imobiliários, redes sociais, vídeos e visitas acompanhadas, pelo prazo de <strong>${days} dias</strong>, em caráter <strong>${isExcl ? "EXCLUSIVO" : "NÃO EXCLUSIVO"}</strong>.</p>
        <p class="pdf-clause"><strong>3.2. Honorários de Corretagem:</strong> Concretizada a transação com comprador/locatário aproximado pelo profissional autorizado, serão devidos honorários de <strong>${pr.commPct}% (${formatBRL(pr.askPrice * (pr.commPct / 100))})</strong> sobre o valor efetivo da venda (ou 1º aluguel integral na locação, ref. CRECI-MG), pagos no recebimento do sinal/arras ou assinatura contratual.</p>
        <p class="pdf-clause"><strong>3.3. Proteção à Aproximação Útil (Art. 727 do Código Civil):</strong> A remuneração permanece devida caso o negócio se realize posteriormente diretamente entre o(a) CONTRATANTE e cliente efetivamente apresentado(a) e registrado(a) em Ficha de Visita durante a vigência desta autorização.</p>
        <p class="pdf-clause"><strong>3.4. Declaração Documental e LGPD (Lei 13.709/18):</strong> O(A) CONTRATANTE declara ser legítimo(a) titular/possuidor(a) do imóvel, informando eventuais ônus ou locações vigentes (Art. 27 da Lei 8.245/91), autorizando o tratamento dos dados estritamente para intermediação e auditoria jurídica.</p>
      </div>
      ${sigBlockHtml}
    `;
  } else if (docType === "visita") {
    sheet.innerHTML = `
      <div class="pdf-header">
        <div>
          <h1 class="pdf-title">TERMO E DECLARAÇÃO DE VISITA IMOBILIÁRIA</h1>
          <div class="pdf-sub">${escapeHtml(getBrokerCredentialLine())} • Código do Imóvel: <strong>${escapeHtml(p.code)}</strong></div>
        </div>
        <span class="pdf-tag">ART. 727 CÓDIGO CIVIL</span>
      </div>
      <div class="pdf-box">
        <div class="pdf-box-title">1. Identificação do(a) Cliente Visitante</div>
        <div><strong>Nome Completo:</strong> ${escapeHtml(clientName)}</div>
        <div><strong>CPF/CNPJ:</strong> ${escapeHtml(clientDoc)} • <strong>WhatsApp:</strong> ${escapeHtml(clientPhone)}</div>
      </div>
      <div class="pdf-box">
        <div class="pdf-box-title">2. Imóvel Apresentado</div>
        <div><strong>Imóvel:</strong> ${escapeHtml(p.code)} — ${escapeHtml(p.type)} (${escapeHtml(p.title)})</div>
        <div><strong>Localização:</strong> ${escapeHtml(p.address || p.neighborhood)}, Bairro ${escapeHtml(p.neighborhood)} — <strong>${escapeHtml(p.city)}/${escapeHtml(p.uf)}</strong></div>
        <div><strong>Valor Apresentado (${escapeHtml(p.purpose)}):</strong> <strong>${formatBRL(pr.askPrice)}</strong> ${pr.rentVal > 0 && p.purpose.includes("Locação") ? (" / Aluguel: " + formatBRL(pr.rentVal)) : ""}</div>
      </div>
      <div class="pdf-box">
        <div class="pdf-box-title">3. Reconhecimento de Aproximação Útil</div>
        <p class="pdf-clause"><strong>3.1.</strong> Declaro, nos termos dos <strong>Arts. 722 a 729 do Código Civil</strong>, que visitei e conheci o imóvel acima descrito por apresentação direta de <strong>${escapeHtml(b.name)}</strong> (${escapeHtml(getBrokerCredentialLine())}).</p>
        <p class="pdf-clause"><strong>3.2.</strong> Comprometo-me a conduzir qualquer proposta ou negociação referente a este imóvel por intermédio do referido profissional, ciente de que eventual fechamento direto com o proprietário (por mim, cônjuge, sócio ou interposta pessoa) configura resultado útil da aproximação (Art. 727 do Código Civil).</p>
      </div>
      ${sigBlockHtml}
    `;
  } else if (docType === "proposta") {
    sheet.innerHTML = `
      <div class="pdf-header">
        <div>
          <h1 class="pdf-title">PROPOSTA FORMAL DE ${p.purpose.toUpperCase().includes("LOCAÇÃO") && !p.purpose.toUpperCase().includes("VENDA") ? "LOCAÇÃO" : "AQUISIÇÃO"} IMOBILIÁRIA</h1>
          <div class="pdf-sub">${escapeHtml(getBrokerCredentialLine())} • Imóvel: <strong>${escapeHtml(p.code)}</strong></div>
        </div>
        <span class="pdf-tag">PROPOSTA FORMAL</span>
      </div>
      <div class="pdf-box">
        <div class="pdf-box-title">1. Proponente</div>
        <div><strong>Nome / Razão Social:</strong> ${escapeHtml(clientName)} • <strong>CPF/CNPJ:</strong> ${escapeHtml(clientDoc)} • <strong>Contato:</strong> ${escapeHtml(clientPhone)}</div>
      </div>
      <div class="pdf-box">
        <div class="pdf-box-title">2. Imóvel Objeto</div>
        <div><strong>Descrição:</strong> ${escapeHtml(p.code)} — ${escapeHtml(p.title)} (${escapeHtml(p.neighborhood)}, ${escapeHtml(p.city)}/${escapeHtml(p.uf)})</div>
        <div><strong>Valor Anunciado:</strong> ${formatBRL(pr.askPrice)}</div>
      </div>
      <div class="pdf-box">
        <div class="pdf-box-title">3. Valor Ofertado e Condições de Pagamento</div>
        <div><strong>Valor / Validade da Oferta:</strong> <strong>${escapeHtml(offerVal)}</strong></div>
        <div style="margin-top:5px;"><strong>Condições / Sinal (Arras Arts. 417–420 CC) / Financiamento:</strong><br/>${escapeHtml(offerTerms)}</div>
      </div>
      <div class="pdf-box">
        <div class="pdf-box-title">4. Condição Suspensiva de Auditoria Jurídica (Due Diligence — Art. 723 CC)</div>
        <p class="pdf-clause">A concretização definitiva do negócio e liberação de valores ficam condicionadas ao aceite expresso do(a) proprietário(a) e à aprovação das certidões negativas reais e pessoais do imóvel e dos vendedores (Due Diligence), atestando segurança jurídica plena.</p>
      </div>
      ${sigBlockHtml}
    `;
  }
}

async function printBuyerShowcaseDirect() {
  const rec = getCurRec();
  const p = rec.property;
  const pr = rec.pricing;
  const c2 = rec.calcV2 || createDefaultCalcV2(pr.netOwner || 350000);
  const b = appVault.broker;
  const dg = evaluatePropertyDiagnostics(rec);
  const media = await getMediaByPropertyIDB(rec.id);
  const publicPhotos = media
    .filter(m => m.category === "fotos" && (m.mimeType || "").startsWith("image/"))
    .sort((a, b) => Number(Boolean(b.starred)) - Number(Boolean(a.starred)))
    .slice(0, 4);

  const downVal = pr.askPrice * ((Number(pr.downPct) || 20) / 100);
  const finVal = Math.max(0, pr.askPrice - downVal);
  const itbiVal = pr.askPrice * ((Number(pr.itbiPct) || 2.5) / 100);
  const notaryVal = pr.askPrice * ((Number(pr.notaryPct) || 2.0) / 100);
  const n = Number(c2.finMonths) || 360;
  const im = Math.pow(1 + ((Number(c2.finRateAnnual) || 10.5) / 100), 1 / 12) - 1;
  const firstSac = (n > 0 ? finVal / n : 0) + (finVal * im) + (Number(c2.finMonthlyFee) || 0);

  const photosHtml = publicPhotos.length
    ? `<div class="pdf-box"><div class="pdf-box-title">Registro Fotográfico do Imóvel</div><div class="pdf-photo-grid">${publicPhotos.map(ph => `<img src="${ph.base64}" alt="Foto Imóvel" />`).join("")}</div></div>`
    : "";

  document.getElementById("pdfDocumentSheet").innerHTML = `
    <div class="pdf-header">
      <div>
        <h1 class="pdf-title">${escapeHtml(p.title || "Apresentação Executiva de Imóvel")}</h1>
        <div class="pdf-sub">📍 Bairro <strong>${escapeHtml(p.neighborhood)}</strong> — <strong>${escapeHtml(p.city)}/${escapeHtml(p.uf)}</strong> • Código: <strong>${escapeHtml(p.code)}</strong></div>
      </div>
      <span class="pdf-tag">${escapeHtml(p.purpose.toUpperCase())}</span>
    </div>
    <div class="pdf-grid-4">
      <div class="pdf-kpi"><div class="pdf-kpi-lbl">Investimento</div><div class="pdf-kpi-val">${formatBRL(pr.askPrice)}</div></div>
      <div class="pdf-kpi"><div class="pdf-kpi-lbl">Área Priv. / Total</div><div class="pdf-kpi-val">${p.areaPriv} / ${p.areaTot} m²</div></div>
      <div class="pdf-kpi"><div class="pdf-kpi-lbl">Configuração</div><div class="pdf-kpi-val" style="font-size:9.2pt;">${escapeHtml(p.rooms || "-")}</div></div>
      <div class="pdf-kpi"><div class="pdf-kpi-lbl">Financiamento</div><div class="pdf-kpi-val" style="font-size:9pt;">${escapeHtml(dg.shortBadge)}</div></div>
    </div>
    ${photosHtml}
    <div class="pdf-box">
      <div class="pdf-box-title">Diferenciais, Vagas e Encargos</div>
      <div><strong>Vagas e Posição Solar:</strong> ${escapeHtml(p.parkingSolar || "-")}</div>
      <div style="margin-top:4px;"><strong>Destaques do Imóvel:</strong> ${escapeHtml(p.features || "Consulte detalhes na visita acompanhada.")}</div>
      <div style="margin-top:4px;"><strong>Encargos:</strong> Condomínio: ${formatBRL(pr.condo)}/mês • IPTU: ${formatBRL(pr.iptu)}/ano</div>
    </div>
    <div class="pdf-box">
      <div class="pdf-box-title">Simulação Orientativa de Aquisição & Custos (${escapeHtml(p.city)}/${escapeHtml(p.uf)})</div>
      <table class="pdf-table">
        <thead><tr><th>Item Simulado</th><th>Referência</th><th>Valor Estimado</th></tr></thead>
        <tbody>
          <tr><td>Entrada Sugerida</td><td>${pr.downPct}% do valor</td><td><strong>${formatBRL(downVal)}</strong></td></tr>
          <tr><td>Saldo Financiável (${n} meses • ${c2.finRateAnnual}% a.a. ref.)</td><td>1ª Parcela SAC est.: ~${formatBRL(firstSac)}</td><td>${formatBRL(finVal)}</td></tr>
          <tr><td>ITBI Municipal Estimado</td><td>~${pr.itbiPct}% (confirmar prefeitura local)</td><td>${formatBRL(itbiVal)}</td></tr>
          <tr><td>Escritura + Registro de Imóveis</td><td>~${pr.notaryPct}% (tabela estadual estimada)</td><td>${formatBRL(notaryVal)}</td></tr>
        </tbody>
      </table>
      <div style="font-size:7.3pt; color:#64748b; margin-top:5px;">* Valores e taxas meramente ilustrativos, sujeitos à aprovação de crédito bancária e confirmação na prefeitura/cartório. Endereço exato fornecido no agendamento de visita.</div>
    </div>
    <div class="pdf-box" style="background:#f0fdfa; border-color:#0f766e;">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <div>
          <div style="font-weight:900; font-size:10.5pt; color:#0f172a;">Agende sua Visita: ${escapeHtml(b.name)}</div>
          <div style="font-size:8.5pt; color:#0f766e; font-weight:700;">${escapeHtml(getBrokerCredentialLine())}</div>
        </div>
        <div style="text-align:right; font-weight:800; font-size:9.5pt;">${b.phone ? "📱 WhatsApp: " + escapeHtml(b.phone) : ""}</div>
      </div>
    </div>
  `;
  window.print();
}

function printInternalDossier() {
  if (!isUnlocked) { openUnlockModal("Valide sua Senha Master para imprimir o Dossiê Interno Confidencial."); return; }
  const rec = getCurRec();
  const p = rec.property, pr = rec.pricing, dg = evaluatePropertyDiagnostics(rec);
  const chkRows = (rec.captureChecklist || []).map(c =>
    `<tr><td>${c.checked ? "✅ OK" : "⬜ Pend."}</td><td><strong>${escapeHtml(c.label)}</strong>${c.note ? "<br/><em>Nota: " + escapeHtml(c.note) + "</em>" : ""}</td></tr>`
  ).join("");
  document.getElementById("pdfDocumentSheet").innerHTML = `
    <div class="pdf-header">
      <div><h1 class="pdf-title">DOSSIÊ INTERNO CONFIDENCIAL — ${escapeHtml(p.code)}</h1><div class="pdf-sub">Uso exclusivo de ${escapeHtml(appVault.broker.name)} (LGPD)</div></div>
      <span class="pdf-tag">${escapeHtml(dg.shortBadge)}</span>
    </div>
    <div class="pdf-box">
      <div class="pdf-box-title">Dados Confidenciais</div>
      <div><strong>Proprietário:</strong> ${escapeHtml(p.ownerName)} • CPF: ${escapeHtml(p.ownerDoc)} • Tel: ${escapeHtml(p.ownerPhone)}</div>
      <div><strong>Estado Civil / Cônjuge:</strong> ${escapeHtml(p.marital)} ${p.spouse ? "— " + escapeHtml(p.spouse) : ""}</div>
      <div><strong>Endereço Exato:</strong> ${escapeHtml(p.address)} — ${escapeHtml(p.neighborhood)} — ${escapeHtml(p.city)}/${escapeHtml(p.uf)} ${p.gps ? ("• GPS: " + escapeHtml(p.gps)) : ""}</div>
      <div><strong>Matrícula:</strong> ${escapeHtml(p.matricula)} • <strong>Ocupação:</strong> ${escapeHtml(p.occupancy)}</div>
      <div><strong>Líquido Proprietário:</strong> ${formatBRL(pr.netOwner)} | <strong>Anúncio:</strong> ${formatBRL(pr.askPrice)} | <strong>Comissão (${pr.commPct}%):</strong> ${formatBRL(pr.askPrice * (pr.commPct / 100))}</div>
    </div>
    <div class="pdf-box">
      <div class="pdf-box-title">Auditoria de Vistoria (${dg.chkDone}/${dg.chkTotal}) & Due Diligence (${dg.ddPct}%)</div>
      <table class="pdf-table"><thead><tr><th style="width:70px;">Status</th><th>Verificação</th></tr></thead><tbody>${chkRows}</tbody></table>
    </div>
  `;
  window.print();
}

// ============================================================================
// GERADOR AUTOMÁTICO DE COPY DE ANÚNCIOS & ROTEIRO REELS/TIKTOK (45s)
// ============================================================================
function openAdCopyModal() {
  renderAdCopyContent("portal");
  document.getElementById("modalAdCopy").classList.add("open");
}
function closeAdCopyModal() { document.getElementById("modalAdCopy").classList.remove("open"); }

function renderAdCopyContent(mode) {
  const rec = getCurRec();
  const p = rec.property;
  const pr = rec.pricing;
  const b = appVault.broker;
  const dg = evaluatePropertyDiagnostics(rec);
  const cred = getBrokerCredentialLine();
  const downVal = pr.askPrice * ((Number(pr.downPct) || 20) / 100);

  ["Portal", "Social", "Reels"].forEach(k => {
    const btn = document.getElementById("btnAdTab" + k);
    if (btn) btn.className = (k.toLowerCase() === mode) ? "btn btn-primary btn-sm" : "btn btn-secondary btn-sm";
  });

  let text = "";
  if (mode === "portal") {
    text = `${p.title || (p.type + " em " + p.neighborhood)} — ${p.city}/${p.uf}\n` +
      `Código de Referência: ${p.code}\n\n` +
      `Excelente oportunidade no bairro ${p.neighborhood}, em ${p.city}/${p.uf}!\n\n` +
      `📐 FICHA TÉCNICA:\n` +
      `• Tipologia: ${p.type} (${p.purpose})\n` +
      `• Área Privativa/Construída: ${p.areaPriv} m² | Área Total: ${p.areaTot} m²\n` +
      `• Distribuição: ${p.rooms || "Consulte"}\n` +
      `• Vagas e Posição Solar: ${p.parkingSolar || "Consulte"}\n\n` +
      `✨ DIFERENCIAIS E ITENS INCLUSOS:\n` +
      `${p.features || "Imóvel bem localizado, com excelente ventilação natural e planta funcional."}\n\n` +
      `💰 INVESTIMENTO E CONDIÇÕES:\n` +
      `• Valor de ${p.purpose}: ${formatBRL(pr.askPrice)}\n` +
      (pr.condo > 0 ? `• Condomínio: ${formatBRL(pr.condo)}/mês\n` : "") +
      (pr.iptu > 0 ? `• IPTU: ${formatBRL(pr.iptu)}/ano\n` : "") +
      `• Status Financiamento: ${dg.level === "green" ? "Apto para Financiamento Bancário e uso de FGTS (entrada simulada a partir de " + formatBRL(downVal) + ")" : "Consulte condições de pagamento e documentação"}\n\n` +
      `Agende sua visita acompanhada:\n` +
      `👤 ${cred}\n` +
      (b.phone ? `📱 WhatsApp: ${b.phone}` : "");
  } else if (mode === "social") {
    text = `🏡 ${p.title || "OPORTUNIDADE IMPERDÍVEL"}\n` +
      `📍 ${p.neighborhood} — ${p.city}/${p.uf}\n\n` +
      `✅ ${p.rooms || "Planta bem distribuída"}\n` +
      `✅ ${p.areaPriv} m² de área privativa (${p.areaTot} m² total)\n` +
      `✅ ${p.parkingSolar || "Ótima iluminação natural"}\n` +
      (p.features ? `✅ ${p.features}\n` : "") +
      (dg.level === "green" ? `🏦 Aceita Financiamento Bancário + FGTS!\n` : "") +
      `\n💎 Investimento: ${formatBRL(pr.askPrice)}\n\n` +
      `Quer receber a simulação completa de parcelas no seu WhatsApp ou agendar uma visita? Me chame no Direct ou clique no link da bio!\n\n` +
      `🪪 ${cred}\n` +
      (b.phone ? `📲 ${b.phone}\n` : "") +
      `\n#imoveis #${(p.city || "mg").toLowerCase().replace(/\s+/g, "")} #mercadoimobiliario #oportunidade #corretordeimoveis`;
  } else {
    text = `🎬 ROTEIRO DE VÍDEO VERTICAL (45 SEGUNDOS — REELS / TIKTOK / SHORTS)\n` +
      `Imóvel: ${p.code} (${p.neighborhood} — ${p.city}/${p.uf})\n` +
      `------------------------------------------------------------\n` +
      `[00s–05s | GANCHO — Grave caminhando na entrada ou varanda]\n` +
      `"Procurando ${p.type.toLowerCase().replace("urbano - ", "")} no bairro ${p.neighborhood}, em ${p.city}, com ${p.parkingSolar ? p.parkingSolar.toLowerCase() : "localização estratégica"}? Olha o que acabou de entrar na carteira!"\n\n` +
      `[05s–28s | TOUR DINÂMICO — Cortes rápidos de 3s por ambiente c/ luzes acesas]\n` +
      `"São ${p.areaPriv} metros quadrados muito bem distribuídos em ${p.rooms || "ambientes amplos"}. Destaque para: ${p.features || "acabamento impecável, ventilação cruzada e excelente espaço"}."\n\n` +
      `[28s–38s | PREÇO & CONDIÇÃO — Apareça falando p/ gerar autoridade]\n` +
      `"O investimento é de ${formatBRL(pr.askPrice)}${dg.level === "green" ? ", com documentação pronta para financiamento bancário e uso do seu FGTS" : ""}."\n\n` +
      `[38s–45s | CTA + IDENTIFICAÇÃO CRECI NA LEGENDA/TELA]\n` +
      `"Comenta 'SIMULAÇÃO' aqui embaixo ou me chama no WhatsApp que eu te envio o PDF completo com cálculo de parcelas. Eu sou ${b.name}, vamos agendar sua visita!"\n\n` +
      `📌 Texto obrigatório no rodapé/legenda (Res. COFECI 1.065/07):\n${cred}`;
  }

  document.getElementById("adCopyTextarea").value = text;
}

function copyAdText() {
  const txt = document.getElementById("adCopyTextarea").value;
  navigator.clipboard.writeText(txt).then(() => showToast("📋 Texto copiado com identificação CRECI!")).catch(() => {});
}

// ============================================================================
// AGENDA GOOGLE CALENDAR, WHATSAPP E ROTEIROS FSBO
// ============================================================================
async function saveVisitAndScheduleCalendar(pushCalendar) {
  const rec = getCurRec();
  const p = rec.property;
  const kind = document.getElementById("calEventKind").value;
  const dt = document.getElementById("calDateTime").value;
  const name = document.getElementById("calContactName").value.trim() || p.ownerName || "Cliente";
  const phone = document.getElementById("calContactPhone").value.trim() || p.ownerPhone || "";
  const notes = document.getElementById("calNotes").value.trim();

  if (!dt) { showToast("Escolha a data e hora do evento.", true); return; }
  rec.visits.push({ id: "vis_" + Date.now(), date: dt, kind, clientName: name, clientDoc: "", clientPhone: phone, notes, signed: false });
  appVault.localDirty = true;
  persistVault();
  renderDocsTab();

  const url = getWebhookUrl();
  const authKey = sessionMasterKey || getSavedDeviceKey();
  if (pushCalendar && url && authKey && navigator.onLine) {
    try {
      const resp = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "schedule_calendar",
          masterKey: authKey,
          title: `[ImobPro ${p.code}] ${kind} — ${name}`,
          startIso: dt,
          durationMin: 45,
          location: `${p.address || p.neighborhood}, ${p.city} - ${p.uf}`,
          description: `Imóvel: ${p.code} (${p.title})\nContato: ${name} (${phone})\nNotas: ${notes}`
        }),
        redirect: "follow"
      });
      const rj = JSON.parse(await resp.text());
      if (rj.status === "ok") { showToast("📅 Visita salva e agendada no Google Calendar!"); return; }
    } catch (e) {}
  }
  showToast("✅ Registro salvo no histórico do imóvel!");
}

function openGoogleCalendarWebLink() {
  const p = getCurRec().property;
  const kind = document.getElementById("calEventKind").value;
  const dtVal = document.getElementById("calDateTime").value;
  const name = document.getElementById("calContactName").value.trim() || p.ownerName || "Cliente";
  const notes = document.getElementById("calNotes").value.trim();
  const start = dtVal ? new Date(dtVal) : new Date(Date.now() + 86400000);
  const end = new Date(start.getTime() + 45 * 60000);
  const fmt = d => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  window.open(`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(`[ImobPro ${p.code}] ${kind} - ${name}`)}&dates=${fmt(start)}/${fmt(end)}&details=${encodeURIComponent(`Imóvel: ${p.title}\nNotas: ${notes}`)}&location=${encodeURIComponent(`${p.neighborhood}, ${p.city}-${p.uf}`)}`, "_blank", "noopener");
}

function cleanPhoneBR(ph) {
  const digits = String(ph || "").replace(/\D/g, "");
  if (!digits) return "";
  return digits.startsWith("55") ? digits : ("55" + digits);
}

function quickWhatsAppOwner() {
  const p = getCurRec().property;
  const num = cleanPhoneBR(p.ownerPhone);
  if (!num) { showToast("Cadastre o WhatsApp do proprietário na aba Captação.", true); switchTab("capture"); return; }
  const msg = `Olá, ${p.ownerName || "tudo bem"}? Aqui é o ${appVault.broker.name}, referente ao seu imóvel no bairro ${p.neighborhood} (${p.city}/${p.uf}). Tudo ótimo por aí?`;
  window.open(`https://wa.me/${num}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
}

function sendWhatsAppToSelectedContact() {
  const p = getCurRec().property;
  const ph = document.getElementById("calContactPhone").value || p.ownerPhone;
  const nm = document.getElementById("calContactName").value || p.ownerName || "";
  const num = cleanPhoneBR(ph);
  if (!num) { showToast("Informe o WhatsApp do contato.", true); return; }
  const msg = `Olá${nm ? ", " + nm : ""}! Aqui é o ${appVault.broker.name} (${appVault.broker.cityBase}/${appVault.broker.ufBase}). Confirmo nosso horário referente ao imóvel ${p.code} (${p.neighborhood})?`;
  window.open(`https://wa.me/${num}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
}

function openScriptsModal() {
  const p = getCurRec().property, b = appVault.broker;
  const owner = p.ownerName ? p.ownerName.split(" ")[0] : "Proprietário(a)";
  const scripts = [
    { title: "1️⃣ Primeiro Contato (OLX / Zap / Placa — Sem Pressão)", text: `Olá, ${owner}, tudo bem? Meu nome é ${b.name}, atuo no mercado imobiliário aqui em ${p.city}/${p.uf}. Vi o anúncio do seu imóvel no bairro ${p.neighborhood || "da região"} e gostei bastante da localização. Ele ainda está disponível?` },
    { title: "2️⃣ Proposta Consultiva (Após resposta 'Sim')", text: `Que ótimo, ${owner}! Trabalho focado justamente nessa região de ${p.city}. Posso te fazer uma pergunta sincera? Você aceita parceria profissional para filtrar curiosos e estruturar financiamento/divulgação qualificada, ou prefere tentar vender direto por enquanto?` },
    { title: "3️⃣ Semente de 30 Dias (Se preferir vender direto agora)", text: `Super entendo e torço para que faça um ótimo negócio! Se sentir que está perdendo tempo com curiosos ou precisar simular financiamento/documentação, salva meu contato. Posso te mandar um oi daqui a uns 30 dias só para saber se já vendeu?` },
    { title: "4️⃣ Objeção de Comissão ('Quero o valor líquido limpo')", text: `Fica tranquilo(a) quanto a isso, ${owner}. Trabalhamos sobre o valor líquido que você quer receber, calculando os honorários 'por dentro' dentro da realidade de ${p.city}, sem descontar do seu líquido combinado. Qual dia fica bom essa semana para eu conhecer o imóvel em 15 minutinhos?` }
  ];
  document.getElementById("scriptsModalBody").innerHTML = scripts.map((sc, i) => `
    <div class="kpi-box">
      <div style="font-weight:800; font-size:0.85rem; color:var(--accent-text); margin-bottom:6px;">${sc.title}</div>
      <div style="font-size:0.81rem; color:var(--text-main); background:var(--bg-input); padding:9px 11px; border-radius:8px; border:1px solid var(--border);">${escapeHtml(sc.text)}</div>
      <div style="display:flex; gap:8px; margin-top:8px;">
        <button type="button" class="btn btn-secondary btn-sm" onclick="navigator.clipboard.writeText(window._currentScripts[${i}].text); showToast('📋 Roteiro copiado!');">📋 Copiar</button>
        <button type="button" class="btn btn-primary btn-sm" onclick="sendScriptViaWhatsApp(${i})">💬 Enviar WhatsApp</button>
      </div>
    </div>
  `).join("");
  window._currentScripts = scripts;
  document.getElementById("modalScripts").classList.add("open");
}
function sendScriptViaWhatsApp(idx) {
  const num = cleanPhoneBR(getCurRec().property.ownerPhone);
  const txt = (window._currentScripts && window._currentScripts[idx]) ? window._currentScripts[idx].text : "";
  if (!num) { navigator.clipboard.writeText(txt); showToast("📋 Texto copiado! (Cadastre o WhatsApp do dono p/ abrir direto)."); return; }
  window.open(`https://wa.me/${num}?text=${encodeURIComponent(txt)}`, "_blank", "noopener");
}
function closeScriptsModal() { document.getElementById("modalScripts").classList.remove("open"); }

// ============================================================================
// ABA 6: NUVEM GOOGLE (PUSH / PULL VIA POST), SNAPSHOTS E EXCEL
// ============================================================================
function renderCloudTab() {
  const whInp = document.getElementById("cloudWebhookInput");
  if (whInp) whInp.value = getWebhookUrl();
  const syncLbl = document.getElementById("cloudLastSyncLabel");
  if (syncLbl) syncLbl.textContent = appVault.lastSyncLabel || "";

  const snaps = loadSnapshots();
  const sel = document.getElementById("snapshotSelect");
  if (sel) sel.innerHTML = snaps.length ? snaps.map(s => `<option value="${s.id}">${escapeHtml(s.label)}</option>`).join("") : `<option value="">Nenhum snapshot local criado</option>`;

  const logs = loadAudit();
  const box = document.getElementById("auditLogBox");
  if (box) box.innerHTML = logs.length ? logs.map(l => `<div style="padding:4px 0; border-bottom:1px solid var(--border);"><strong style="color:var(--accent-text);">[${escapeHtml(l.type)}]</strong> ${escapeHtml(l.at)} — ${escapeHtml(l.detail)}</div>`).join("") : `<div>Eventos de sincronização, uploads no Drive e exclusões aparecerão aqui.</div>`;
}

function updateCloudWebhookUrl() {
  if (!isUnlocked) return;
  setWebhookUrl(document.getElementById("cloudWebhookInput").value);
  applyLockUI();
  showToast("☁️ URL do Google Apps Script salva localmente neste aparelho!");
}

async function pushToCloudInternal(authKey, lockAfter = true) {
  const url = getWebhookUrl();
  if (!url) {
    if (lockAfter) { isUnlocked = false; sessionMasterKey = null; renderAll(); }
    showToast("💾 Salvo localmente! (Cole a URL /exec na aba Nuvem quando quiser sincronizar).");
    return;
  }
  showToast("☁️ Sincronizando carteira com o Google Planilhas...");
  try {
    const resp = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "push", masterKey: authKey, syncActiveDriveFolder: true, activePropertyId: appVault.activePropertyId, broker: appVault.broker, propertiesVault: appVault.propertiesVault, buyersList: appVault.buyersList || [], commissionInstallments: appVault.commissionInstallments || [] }),
      redirect: "follow"
    });
    const rj = JSON.parse(await resp.text());
    if (rj.status === "error") { showToast("❌ Recusado pelo servidor: " + (rj.message || "Senha inválida"), true); return; }
    if (rj.activeDrive && rj.activeDrive.folderUrl) {
      const curAct = getCurRec();
      curAct.property.driveFolderId = rj.activeDrive.folderId || curAct.property.driveFolderId;
      curAct.property.driveFolderUrl = rj.activeDrive.folderUrl;
      curAct.property.driveFolderName = rj.activeDrive.folderName || curAct.property.driveFolderName;
    }
    appVault.localDirty = false;
    appVault.visitInProgress = false;
    appVault.lastSyncLabel = "Última sincronização com Google Planilhas: " + new Date().toLocaleString("pt-BR");
    createManualSnapshot("Push automático na Planilha", true);
    appendAudit("CLOUD_PUSH", `Sincronizou ${Object.keys(appVault.propertiesVault).length} imóvel(is) com o Google Sheets.`);
    persistVault();
    if (lockAfter) { isUnlocked = false; sessionMasterKey = null; }
    renderAll();
    showToast("✅ Carteira salva no Google Planilhas com sucesso!");
  } catch (err) {
    showToast("💾 Salvo no aparelho (sem conexão com o Google no momento).", true);
  }
}

async function saveCloudAndLock() {
  if (!isUnlocked || !sessionMasterKey) { openUnlockModal("Valide sua Senha Master para sincronizar com a Planilha Google."); return; }
  await pushToCloudInternal(sessionMasterKey, true);
}

async function pullFromCloud(silent = false) {
  if (!silent && !isUnlocked) { openUnlockModal("Valide sua Senha Master para puxar os dados da Planilha."); return; }
  const url = getWebhookUrl();
  const authKey = sessionMasterKey || getSavedDeviceKey();
  if (!url || !authKey) { if (!silent) showToast("Configure a URL /exec do Google Apps Script primeiro.", true); return; }
  try {
    const resp = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "pull", masterKey: authKey }),
      redirect: "follow"
    });
    const rj = JSON.parse(await resp.text());
    if (rj.status === "ok" && rj.data && rj.data.propertiesVault) {
      createManualSnapshot("Antes de Pull da Planilha", true);
      appVault.broker = Object.assign({}, appVault.broker, rj.data.broker || {});
      appVault.propertiesVault = rj.data.propertiesVault;
      if (Array.isArray(rj.data.buyersList)) appVault.buyersList = rj.data.buyersList;
      if (Array.isArray(rj.data.commissionInstallments)) appVault.commissionInstallments = rj.data.commissionInstallments;
      appVault.activePropertyId = rj.data.activePropertyId || Object.keys(appVault.propertiesVault)[0];
      appVault.localDirty = false;
      appVault.lastSyncLabel = "Carregado da Planilha em " + new Date().toLocaleString("pt-BR");
      persistVault();
      renderAll();
      if (!silent) showToast("✅ Carteira atualizada a partir do Google Planilhas!");
    } else if (!silent) showToast("Nenhum dado remoto encontrado ainda; faça seu primeiro Push.", true);
  } catch (err) { if (!silent) showToast("Não foi possível conectar ao Google Planilhas agora.", true); }
}

function loadSnapshots() { try { return JSON.parse(localStorage.getItem(SNAPSHOTS_KEY) || "[]"); } catch (e) { return []; } }
function createManualSnapshot(reason = "Snapshot", silent = false) {
  const arr = loadSnapshots();
  arr.unshift({ id: "snp_" + Date.now(), label: `${new Date().toLocaleString("pt-BR")} • ${reason}`, vaultCopy: JSON.parse(JSON.stringify(appVault)) });
  if (arr.length > 20) arr.length = 20;
  try { localStorage.setItem(SNAPSHOTS_KEY, JSON.stringify(arr)); } catch (e) {}
  renderCloudTab();
  if (!silent) showToast("📸 Snapshot de recuperação criado!");
}
function restoreSelectedSnapshot() {
  if (!isUnlocked) return;
  const found = loadSnapshots().find(s => s.id === document.getElementById("snapshotSelect").value);
  if (!found) return;
  appVault = found.vaultCopy;
  persistVault();
  appendAudit("RESTORE", `Restaurou snapshot: ${found.label}`);
  renderAll();
  showToast("♻️ Carteira restaurada com sucesso!");
}
function loadAudit() { try { return JSON.parse(localStorage.getItem(AUDIT_KEY) || "[]"); } catch (e) { return []; } }
function appendAudit(type, detail) {
  const arr = loadAudit();
  arr.unshift({ at: new Date().toLocaleString("pt-BR"), type, detail });
  if (arr.length > 60) arr.length = 60;
  try { localStorage.setItem(AUDIT_KEY, JSON.stringify(arr)); } catch (e) {}
}

function triggerDownload(blob, filename) {
  const u = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = u; a.download = filename;
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(u), 1000);
}
function exportFullVaultJSON() {
  if (!isUnlocked) return;
  triggerDownload(new Blob([JSON.stringify({ app: "ImobPro_EmanuelQuirino_V3_0", exportedAt: new Date().toISOString(), vault: appVault }, null, 2)], { type: "application/json" }), `ImobPro-Carteira-Backup-${new Date().toISOString().slice(0, 10)}.json`);
  showToast("📦 Backup .JSON completo exportado!");
}
function importFullVaultJSON(ev) {
  if (!isUnlocked) { ev.target.value = ""; return; }
  const f = ev.target.files[0];
  if (!f) return;
  const rd = new FileReader();
  rd.onload = e => {
    try {
      const parsed = JSON.parse(e.target.result);
      const incoming = parsed.vault || parsed;
      if (!incoming.propertiesVault) throw new Error("Inválido");
      createManualSnapshot("Antes de importar JSON", true);
      appVault = Object.assign({}, DEFAULT_VAULT, incoming);
      persistVault(); renderAll();
      showToast("✅ Carteira restaurada do arquivo JSON!");
    } catch (err) { showToast("❌ Arquivo JSON inválido.", true); }
    ev.target.value = "";
  };
  rd.readAsText(f);
}
function exportPortfolioCSV() {
  if (!isUnlocked) return;
  const rows = [["Codigo", "Etapa", "Finalidade", "Tipo", "CEP", "GPS", "Cidade", "UF", "Bairro", "Area_Priv_m2", "Liquido_Dono_R$", "Valor_Anuncio_R$", "Comissao_%", "Minha_Parte_R$", "Semaforo_Financiamento", "Proprietario", "WhatsApp"]];
  Object.values(appVault.propertiesVault).forEach(r => {
    const p = r.property, pr = r.pricing, dg = evaluatePropertyDiagnostics(r);
    const comm = (Number(pr.askPrice) || 0) * ((Number(pr.commPct) || 6) / 100);
    const myCut = comm * ((Number(pr.brokerSharePct) || 100) / 100);
    rows.push([p.code, p.stage, p.purpose, p.type, p.cep || "", p.gps || "", p.city, p.uf, p.neighborhood, p.areaPriv, pr.netOwner, pr.askPrice, pr.commPct, Math.round(myCut), dg.shortBadge, p.ownerName, p.ownerPhone]);
  });
  const csv = "\uFEFF" + rows.map(r => r.map(v => `"${String(v ?? "").replace(/"/g, '""')}"`).join(";")).join("\r\n");
  triggerDownload(new Blob([csv], { type: "text/csv;charset=utf-8;" }), `ImobPro-Carteira-${new Date().toISOString().slice(0, 10)}.csv`);
  showToast("📄 Planilha .CSV (UTF-8) exportada!");
}
function escapeXml(s) { return escapeHtml(s).replace(/'/g, "&apos;"); }
function exportPortfolioXLS() {
  if (!isUnlocked) return;
  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<?mso-application progid="Excel.Sheet"?>\n<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">`;
  xml += `<Worksheet ss:Name="Carteira_Imoveis"><Table><Row><Cell><Data ss:Type="String">Código</Data></Cell><Cell><Data ss:Type="String">Etapa</Data></Cell><Cell><Data ss:Type="String">Cidade/UF</Data></Cell><Cell><Data ss:Type="String">Bairro</Data></Cell><Cell><Data ss:Type="String">CEP</Data></Cell><Cell><Data ss:Type="String">GPS</Data></Cell><Cell><Data ss:Type="String">Título</Data></Cell><Cell><Data ss:Type="String">Líquido Proprietário</Data></Cell><Cell><Data ss:Type="String">Valor Anúncio</Data></Cell><Cell><Data ss:Type="String">Comissão %</Data></Cell><Cell><Data ss:Type="String">Diagnóstico</Data></Cell><Cell><Data ss:Type="String">Proprietário</Data></Cell><Cell><Data ss:Type="String">WhatsApp</Data></Cell></Row>`;
  Object.values(appVault.propertiesVault).forEach(r => {
    const p = r.property, pr = r.pricing, dg = evaluatePropertyDiagnostics(r);
    xml += `<Row><Cell><Data ss:Type="String">${escapeXml(p.code)}</Data></Cell><Cell><Data ss:Type="String">${escapeXml(p.stage)}</Data></Cell><Cell><Data ss:Type="String">${escapeXml(p.city + "/" + p.uf)}</Data></Cell><Cell><Data ss:Type="String">${escapeXml(p.neighborhood)}</Data></Cell><Cell><Data ss:Type="String">${escapeXml(p.cep || "")}</Data></Cell><Cell><Data ss:Type="String">${escapeXml(p.gps || "")}</Data></Cell><Cell><Data ss:Type="String">${escapeXml(p.title)}</Data></Cell><Cell><Data ss:Type="Number">${Number(pr.netOwner) || 0}</Data></Cell><Cell><Data ss:Type="Number">${Number(pr.askPrice) || 0}</Data></Cell><Cell><Data ss:Type="Number">${Number(pr.commPct) || 0}</Data></Cell><Cell><Data ss:Type="String">${escapeXml(dg.shortBadge)}</Data></Cell><Cell><Data ss:Type="String">${escapeXml(p.ownerName)}</Data></Cell><Cell><Data ss:Type="String">${escapeXml(p.ownerPhone)}</Data></Cell></Row>`;
  });
  xml += `</Table></Worksheet>`;
  xml += `<Worksheet ss:Name="Due_Diligence"><Table><Row><Cell><Data ss:Type="String">Código Imóvel</Data></Cell><Cell><Data ss:Type="String">Grupo</Data></Cell><Cell><Data ss:Type="String">Certidão / Item</Data></Cell><Cell><Data ss:Type="String">Status</Data></Cell></Row>`;
  Object.values(appVault.propertiesVault).forEach(r => {
    (r.dueDiligence || []).forEach(d => {
      xml += `<Row><Cell><Data ss:Type="String">${escapeXml(r.property.code)}</Data></Cell><Cell><Data ss:Type="String">${escapeXml(d.group)}</Data></Cell><Cell><Data ss:Type="String">${escapeXml(d.label)}</Data></Cell><Cell><Data ss:Type="String">${d.checked ? "AUDITADO" : "PENDENTE"}</Data></Cell></Row>`;
    });
  });
  xml += `</Table></Worksheet>`;
  xml += `<Worksheet ss:Name="Visitas_Termos"><Table><Row><Cell><Data ss:Type="String">Código Imóvel</Data></Cell><Cell><Data ss:Type="String">Data</Data></Cell><Cell><Data ss:Type="String">Tipo</Data></Cell><Cell><Data ss:Type="String">Cliente</Data></Cell><Cell><Data ss:Type="String">Telefone</Data></Cell><Cell><Data ss:Type="String">Notas</Data></Cell></Row>`;
  Object.values(appVault.propertiesVault).forEach(r => {
    (r.visits || []).forEach(v => {
      xml += `<Row><Cell><Data ss:Type="String">${escapeXml(r.property.code)}</Data></Cell><Cell><Data ss:Type="String">${escapeXml(v.date)}</Data></Cell><Cell><Data ss:Type="String">${escapeXml(v.kind)}</Data></Cell><Cell><Data ss:Type="String">${escapeXml(v.clientName)}</Data></Cell><Cell><Data ss:Type="String">${escapeXml(v.clientPhone)}</Data></Cell><Cell><Data ss:Type="String">${escapeXml(v.notes)}</Data></Cell></Row>`;
    });
  });
  xml += `</Table></Worksheet>`;
  xml += `<Worksheet ss:Name="Banco_Compradores"><Table><Row><Cell><Data ss:Type="String">Estágio</Data></Cell><Cell><Data ss:Type="String">Nome</Data></Cell><Cell><Data ss:Type="String">WhatsApp</Data></Cell><Cell><Data ss:Type="String">Finalidade</Data></Cell><Cell><Data ss:Type="String">Tipologia</Data></Cell><Cell><Data ss:Type="String">Cidade</Data></Cell><Cell><Data ss:Type="String">Bairros</Data></Cell><Cell><Data ss:Type="String">Teto Máx R$</Data></Cell><Cell><Data ss:Type="String">Entrada R$</Data></Cell><Cell><Data ss:Type="String">Financiamento</Data></Cell><Cell><Data ss:Type="String">Observações</Data></Cell></Row>`;
  (appVault.buyersList || []).forEach(b => {
    xml += `<Row><Cell><Data ss:Type="String">${escapeXml(b.stage)}</Data></Cell><Cell><Data ss:Type="String">${escapeXml(b.name)}</Data></Cell><Cell><Data ss:Type="String">${escapeXml(b.phone)}</Data></Cell><Cell><Data ss:Type="String">${escapeXml(b.purpose)}</Data></Cell><Cell><Data ss:Type="String">${escapeXml(b.types)}</Data></Cell><Cell><Data ss:Type="String">${escapeXml(b.city)}</Data></Cell><Cell><Data ss:Type="String">${escapeXml(b.neighborhoods)}</Data></Cell><Cell><Data ss:Type="Number">${Number(b.maxPrice) || 0}</Data></Cell><Cell><Data ss:Type="Number">${Number(b.downPayment) || 0}</Data></Cell><Cell><Data ss:Type="String">${escapeXml(b.needFinancing)}</Data></Cell><Cell><Data ss:Type="String">${escapeXml(b.notes)}</Data></Cell></Row>`;
  });
  xml += `</Table></Worksheet>`;
  xml += `<Worksheet ss:Name="Financeiro_Comissoes"><Table><Row><Cell><Data ss:Type="String">Imóvel</Data></Cell><Cell><Data ss:Type="String">Negócio/Cliente</Data></Cell><Cell><Data ss:Type="String">Parcela</Data></Cell><Cell><Data ss:Type="String">Marco Bancário</Data></Cell><Cell><Data ss:Type="String">Vencimento</Data></Cell><Cell><Data ss:Type="String">Bruto R$</Data></Cell><Cell><Data ss:Type="String">Repasse R$</Data></Cell><Cell><Data ss:Type="String">Parceiro</Data></Cell><Cell><Data ss:Type="String">Status Repasse</Data></Cell><Cell><Data ss:Type="String">Meu Líquido R$</Data></Cell><Cell><Data ss:Type="String">Status Recebimento</Data></Cell></Row>`;
  (appVault.commissionInstallments || []).forEach(c => {
    xml += `<Row><Cell><Data ss:Type="String">${escapeXml(c.propertyCode)}</Data></Cell><Cell><Data ss:Type="String">${escapeXml(c.dealLabel)}</Data></Cell><Cell><Data ss:Type="String">${escapeXml(c.installmentLabel)}</Data></Cell><Cell><Data ss:Type="String">${escapeXml(c.milestone)}</Data></Cell><Cell><Data ss:Type="String">${escapeXml(c.dueDate)}</Data></Cell><Cell><Data ss:Type="Number">${Number(c.grossVal) || 0}</Data></Cell><Cell><Data ss:Type="Number">${Number(c.partnerVal) || 0}</Data></Cell><Cell><Data ss:Type="String">${escapeXml(c.partnerName)}</Data></Cell><Cell><Data ss:Type="String">${c.partnerPaid ? "PAGO" : "PENDENTE"}</Data></Cell><Cell><Data ss:Type="Number">${Number(c.myNetVal) || 0}</Data></Cell><Cell><Data ss:Type="String">${c.received ? "RECEBIDO" : "AGUARDANDO"}</Data></Cell></Row>`;
  });
  xml += `</Table></Worksheet></Workbook>`;
  triggerDownload(new Blob([xml], { type: "application/vnd.ms-excel;charset=utf-8;" }), `ImobPro-Relatorio-V3-${new Date().toISOString().slice(0, 10)}.xls`);
  showToast("📗 Pasta .XLS (5 abas completas) exportada!");
}

// PWA & Boot
let deferredInstallPrompt = null;
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js?v=6").then(reg => { if (reg && reg.update) reg.update(); }).catch(() => {});
  });
}
window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault();
  deferredInstallPrompt = e;
  const btn = document.getElementById("btnInstallPwa");
  if (btn) btn.style.display = "inline-flex";
});
async function triggerPwaInstall() {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
}

document.addEventListener("click", ev => {
  const listEl = document.getElementById("propDropdownList");
  const wrap = document.getElementById("propBarWrap");
  if (listEl && listEl.classList.contains("open")) {
    if ((!wrap || !wrap.contains(ev.target)) && !listEl.contains(ev.target)) listEl.classList.remove("open");
  }
});

window.addEventListener("DOMContentLoaded", () => {
  loadSavedTheme();
  syncHeaderOffset();
  window.addEventListener("resize", () => { syncHeaderOffset(); resizeAllSigCanvases(); });
  if (window.ResizeObserver) new ResizeObserver(syncHeaderOffset).observe(document.getElementById("mainHeader"));
  initSignaturePad("sigClientCanvas", null);
  initSignaturePad("sigThirdCanvas", null);
  initSignaturePad("sigBrokerCanvas", BROKER_SIG_KEY);
  const fDate = document.getElementById("finFirstDueDate");
  if (fDate && !fDate.value) fDate.value = new Date().toISOString().slice(0, 10);
  renderAll();
});


function jumpToField(tabId, inputId) {
  switchTab(tabId);
  setTimeout(() => {
    const el = document.getElementById(inputId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.focus();
    }
  }, 90);
}

function renderDashboardRadarAndReadiness() {
  const readyGrid = document.getElementById("pdfReadinessGrid");
  const readyBadge = document.getElementById("pdfReadyPctBadge");
  const radarBox = document.getElementById("upcomingFollowupsBox");
  if (!readyGrid || !radarBox) return;

  const b = appVault.broker || {};
  const cur = getCurRec();
  const p = cur.property || {};
  const pr = cur.pricing || {};
  const dg = evaluatePropertyDiagnostics(cur);
  const hasBrokerSig = Boolean(localStorage.getItem(BROKER_SIG_KEY));

  const steps = [
    {
      label: "1. Credencial & WhatsApp",
      ok: Boolean(b.name && b.phone && b.phone.replace(/\D/g, "").length >= 10 && (b.mode !== "estagiario" || b.supervisor)),
      action: "jumpToField('dashboard', 'brkPhone')"
    },
    {
      label: `2. Dados & CEP (${p.code})`,
      ok: Boolean(p.title && p.city && p.neighborhood && p.cep && p.ownerName && p.ownerPhone),
      action: "jumpToField('capture', 'pCep')"
    },
    {
      label: `3. Vistoria (${dg.chkDone}/${dg.chkTotal})`,
      ok: dg.chkDone >= 10,
      action: "switchTab('capture')"
    },
    {
      label: "4. Preço & SAC/Price",
      ok: Number(pr.askPrice) > 0 && Number(pr.netOwner) > 0,
      action: "switchTab('pricing')"
    },
    {
      label: "5. Rubrica & Autorização",
      ok: Boolean(dg.authSigned && hasBrokerSig),
      action: "switchTab('docs')"
    },
    {
      label: "6. Match & Recebíveis",
      ok: Boolean((appVault.buyersList || []).length > 0),
      action: "switchTab('buyers')"
    }
  ];

  const doneCount = steps.filter(s => s.ok).length;
  if (readyBadge) {
    readyBadge.className = doneCount === steps.length ? "badge badge-green" : "badge badge-amber";
    readyBadge.textContent = `${doneCount}/${steps.length} Prontos p/ PDF`;
  }

  readyGrid.innerHTML = steps.map(s => `
    <button type="button" class="readiness-chip ${s.ok ? 'ok' : 'pend'}" onclick="${s.action}">
      <span>${escapeHtml(s.label)}</span>
      <span>${s.ok ? "✅" : "✏️"}</span>
    </button>
  `).join("");

  // Aggregate visits, follow-ups & compliance alerts across all properties
  const radarItems = [];
  Object.values(appVault.propertiesVault || {}).forEach(rec => {
    const rp = rec.property || {};
    const rdg = evaluatePropertyDiagnostics(rec);
    (rec.visits || []).forEach(v => {
      radarItems.push({
        sortKey: String(v.date || ""),
        propId: rec.id,
        code: rp.code,
        badgeCls: v.signed ? "badge-green" : "badge-blue",
        badgeTxt: v.kind || "Visita",
        text: `${v.clientName || "Contato"} • ${String(v.date || "").replace("T", " ")}`,
        tab: "docs"
      });
    });
    if (!rdg.authSigned) {
      radarItems.push({
        sortKey: "9999-1",
        propId: rec.id,
        code: rp.code,
        badgeCls: "badge-amber",
        badgeTxt: "CRECI",
        text: `Colher assinatura na Autorização de Divulgação (${rp.neighborhood || rp.city})`,
        tab: "docs"
      });
    }
    if (rp.occupancy === "Alugado com Inquilino" && (rp.purpose || "").includes("Venda")) {
      radarItems.push({
        sortKey: "9999-2",
        propId: rec.id,
        code: rp.code,
        badgeCls: "badge-red",
        badgeTxt: "Lei 8.245/91",
        text: `Notificar Direito de Preferência (30 dias) ao inquilino`,
        tab: "duediligence"
      });
    }
  });

  radarItems.sort((a, b) => b.sortKey.localeCompare(a.sortKey));

  radarBox.innerHTML = radarItems.length ? radarItems.slice(0, 6).map(it => `
    <div class="radar-item">
      <div style="min-width:0; flex:1;">
        <span class="badge ${it.badgeCls}">${escapeHtml(it.code)} • ${escapeHtml(it.badgeTxt)}</span>
        <span style="margin-left:6px; color:var(--text-secondary);">${escapeHtml(it.text)}</span>
      </div>
      <button type="button" class="btn btn-secondary btn-sm" style="padding:3px 8px; font-size:0.71rem;" onclick="selectProperty('${it.propId}'); switchTab('${it.tab}');">Abrir ➔</button>
    </div>
  `).join("") : `<div style="font-size:0.78rem; color:var(--text-muted);">Nenhuma visita ou pendência pendente no momento.</div>`;
}


// ============================================================================
// NOVIDADES V2.2: AVISO Nº PORTA, ARREDONDAMENTO COMERCIAL E ARQUIVAMENTO PDF NO DRIVE
// ============================================================================
function checkAddressNumberWarning() {
  const addrEl = document.getElementById("pAddress");
  const alertEl = document.getElementById("addressNumberAlert");
  if (!addrEl || !alertEl) return;
  const val = addrEl.value.trim();
  const cur = getCurRec();
  const isLot = String((cur.property && cur.property.type) || "").includes("Lote");
  if (val.length > 3 && !/\d/.test(val) && !isLot && !val.toLowerCase().includes("s/n")) {
    alertEl.style.display = "block";
  } else {
    alertEl.style.display = "none";
  }
}

function applyCommercialRounding(mode) {
  const rec = getCurRec();
  const pr = rec.pricing;
  const net = Number(pr.netOwner) || 0;
  const pct = Number(pr.commPct) || 6;
  if (net <= 0 || pct >= 100) return;
  const exact = net / (1 - pct / 100);

  let newAsk = Math.round(exact);
  if (mode === "up1k") {
    newAsk = Math.ceil(exact / 1000) * 1000;
  } else if (mode === "margin5k") {
    newAsk = Math.ceil((exact + 4000) / 5000) * 5000;
  }

  pr.askPrice = newAsk;
  document.getElementById("prAskPrice").value = newAsk;
  recalcPricingFromUI("ask");

  const ownerNetNow = newAsk * (1 - pct / 100);
  const cushion = Math.max(0, ownerNetNow - net);
  if (mode === "exact") showToast(`🎯 Valor exato por dentro aplicado: ${formatBRL(newAsk)}`);
  else if (mode === "up1k") showToast(`🎯 Arredondado p/ ${formatBRL(newAsk)} (Líquido dono preservado: ${formatBRL(ownerNetNow)})!`);
  else showToast(`🎯 Anúncio em ${formatBRL(newAsk)} (+${formatBRL(cushion)} de margem p/ negociação)!`);
}

function renderArchivedPdfsBox() {
  const box = document.getElementById("archivedPdfsBox");
  if (!box) return;
  const rec = getCurRec();
  const list = Array.isArray(rec.archivedPdfs) ? rec.archivedPdfs.slice().reverse() : [];
  if (!list.length) {
    box.innerHTML = `<div style="font-size:0.76rem; color:var(--text-muted);">Dica V2.2: Clique em <strong>☁️ Arquivar PDF no Drive</strong> acima para salvar uma cópia oficial em <code>.pdf</code> direto na subpasta <code>03_Termos_CRECI_Assinados</code> ou <code>05_Vitrine_Comercial_PDF</code> deste imóvel!</div>`;
    return;
  }
  box.innerHTML = `
    <div style="font-size:0.75rem; font-weight:800; color:var(--accent-text); margin-bottom:5px;">☁️ PDFs Oficiais Arquivados no Google Drive deste Imóvel:</div>
    ${list.slice(0, 5).map(d => `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding:6px 9px; background:var(--bg-card-alt); border:1px solid var(--border); border-radius:8px; font-size:0.76rem; margin-bottom:5px;">
        <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">📄 <strong>${escapeHtml(d.name)}</strong> <small style="color:var(--text-muted);">(${escapeHtml(d.subfolder || "")} • ${escapeHtml(d.at || "")})</small></span>
        <a href="${escapeHtml(d.url)}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm" style="padding:3px 8px; font-size:0.71rem;">Abrir PDF ↗</a>
      </div>
    `).join("")}
  `;
}

function wrapSheetIntoStandalonePdfHtml(innerSheetHtml, docTitle) {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8" />
<title>${escapeHtml(docTitle)}</title>
<style>
  @page { size: A4 portrait; margin: 12mm 11mm; }
  body { font-family: Arial, Helvetica, sans-serif; color: #0f172a; background: #ffffff; font-size: 9.5pt; line-height: 1.46; margin: 0; padding: 0; }
  .pdf-header { border-bottom: 2.5px solid #0f766e; padding-bottom: 8px; margin-bottom: 12px; display: flex; justify-content: space-between; align-items: flex-end; }
  .pdf-title { font-size: 13.5pt; font-weight: bold; color: #0f172a; margin: 0; }
  .pdf-sub { font-size: 8.5pt; color: #475569; margin-top: 3px; }
  .pdf-tag { background: #f0fdfa; color: #0f766e; border: 1px solid #0f766e; padding: 3px 8px; border-radius: 5px; font-size: 8pt; font-weight: bold; display: inline-block; margin-top: 4px; }
  .pdf-box { border: 1px solid #cbd5e1; border-radius: 7px; padding: 10px 12px; margin-bottom: 10px; background: #ffffff; page-break-inside: avoid; }
  .pdf-box-title { font-size: 9.5pt; font-weight: bold; color: #0f766e; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; margin-bottom: 7px; text-transform: uppercase; }
  .pdf-grid-4 { width: 100%; display: table; table-layout: fixed; margin-bottom: 10px; }
  .pdf-kpi { display: table-cell; border: 1px solid #cbd5e1; border-radius: 6px; padding: 7px 8px; background: #f8fafc; vertical-align: top; }
  .pdf-kpi-lbl { font-size: 7pt; font-weight: bold; text-transform: uppercase; color: #64748b; }
  .pdf-kpi-val { font-size: 11pt; font-weight: bold; color: #0f172a; margin-top: 2px; }
  .pdf-table { width: 100%; border-collapse: collapse; font-size: 8.3pt; }
  .pdf-table th { background: #e2e8f0; color: #0f172a; padding: 5px 7px; border-bottom: 1px solid #94a3b8; text-transform: uppercase; font-size: 7.4pt; text-align: left; }
  .pdf-table td { padding: 5px 7px; border-bottom: 1px solid #e2e8f0; color: #1e293b; }
  .pdf-clause { font-size: 8.4pt; color: #1e293b; text-align: justify; margin-bottom: 6px; }
  .pdf-sig-grid { width: 100%; display: table; table-layout: fixed; border-collapse: separate; border-spacing: 10px 0; margin-top: 14px; page-break-inside: avoid; }
  .pdf-sig-box { display: table-cell; border: 1px solid #cbd5e1; border-radius: 7px; padding: 9px 7px; text-align: center; background: #f8fafc; width: 48%; vertical-align: bottom; }
  .pdf-sig-grid.cols-3 { border-spacing: 7px 0; margin-top: 12px; }
  .pdf-sig-grid.cols-3 .pdf-sig-box { width: 32%; padding: 8px 5px; }
  .pdf-sig-img { max-height: 64px; max-width: 200px; display: block; margin: 0 auto 4px; }
  .pdf-sig-grid.cols-3 .pdf-sig-img { max-height: 50px; max-width: 145px; }
  .pdf-photo-grid { display: block; margin-top: 6px; }
  .pdf-photo-grid img { width: 48%; height: 145px; object-fit: cover; border-radius: 6px; border: 1px solid #cbd5e1; margin: 1%; }
  .pdf-foot { margin-top: 10px; padding-top: 6px; border-top: 1px solid #cbd5e1; font-size: 7.2pt; color: #64748b; }
</style>
</head>
<body>${innerSheetHtml}</body>
</html>`;
}

async function archiveCurrentDocToDrive() {
  const url = getWebhookUrl();
  const authKey = sessionMasterKey || getSavedDeviceKey();
  if (!url) { showToast("Configure primeiro a URL /exec na aba ☁️ Nuvem Google.", true); switchTab("cloud"); return; }
  if (!authKey) { openUnlockModal("Valide sua Senha Master para arquivar o PDF assinado no Google Drive."); return; }

  const docType = document.getElementById("docTypeSelect").value;
  const rec = getCurRec();
  const p = rec.property;
  const pr = rec.pricing;
  const b = appVault.broker;
  const nowStr = new Date().toLocaleString("pt-BR");
  const dateSlug = new Date().toISOString().slice(0, 10);

  let fileNameBase = `${p.code}_${docType.toUpperCase()}_${dateSlug}`;
  let createdVisitRef = null;

  if (docType === "vitrine") {
    // Monta o HTML da Vitrine sem disparar window.print()
    const c2 = rec.calcV2 || createDefaultCalcV2(pr.netOwner || 350000);
    const dg = evaluatePropertyDiagnostics(rec);
    const media = await getMediaByPropertyIDB(rec.id);
    const publicPhotos = media
      .filter(m => m.category === "fotos" && (m.mimeType || "").startsWith("image/"))
      .sort((a, b2) => Number(Boolean(b2.starred)) - Number(Boolean(a.starred)))
      .slice(0, 4);

    const downVal = pr.askPrice * ((Number(pr.downPct) || 20) / 100);
    const finVal = Math.max(0, pr.askPrice - downVal);
    const itbiVal = pr.askPrice * ((Number(pr.itbiPct) || 2.5) / 100);
    const notaryVal = pr.askPrice * ((Number(pr.notaryPct) || 2.0) / 100);
    const n = Number(c2.finMonths) || 360;
    const im = Math.pow(1 + ((Number(c2.finRateAnnual) || 10.5) / 100), 1 / 12) - 1;
    const firstSac = (n > 0 ? finVal / n : 0) + (finVal * im) + (Number(c2.finMonthlyFee) || 0);
    const photosHtml = publicPhotos.length
      ? `<div class="pdf-box"><div class="pdf-box-title">Registro Fotográfico do Imóvel</div><div class="pdf-photo-grid">${publicPhotos.map(ph => `<img src="${ph.base64}" alt="Foto Imóvel" />`).join("")}</div></div>`
      : "";

    document.getElementById("pdfDocumentSheet").innerHTML = `
      <div class="pdf-header">
        <div>
          <h1 class="pdf-title">${escapeHtml(p.title || "Apresentação Executiva de Imóvel")}</h1>
          <div class="pdf-sub">Bairro <strong>${escapeHtml(p.neighborhood)}</strong> — <strong>${escapeHtml(p.city)}/${escapeHtml(p.uf)}</strong> • Código: <strong>${escapeHtml(p.code)}</strong></div>
        </div>
        <span class="pdf-tag">${escapeHtml(p.purpose.toUpperCase())}</span>
      </div>
      <div class="pdf-grid-4">
        <div class="pdf-kpi"><div class="pdf-kpi-lbl">Investimento</div><div class="pdf-kpi-val">${formatBRL(pr.askPrice)}</div></div>
        <div class="pdf-kpi"><div class="pdf-kpi-lbl">Área Priv. / Total</div><div class="pdf-kpi-val">${p.areaPriv} / ${p.areaTot} m²</div></div>
        <div class="pdf-kpi"><div class="pdf-kpi-lbl">Configuração</div><div class="pdf-kpi-val" style="font-size:9pt;">${escapeHtml(p.rooms || "-")}</div></div>
        <div class="pdf-kpi"><div class="pdf-kpi-lbl">Financiamento</div><div class="pdf-kpi-val" style="font-size:8.8pt;">${escapeHtml(dg.shortBadge)}</div></div>
      </div>
      ${photosHtml}
      <div class="pdf-box">
        <div class="pdf-box-title">Diferenciais, Vagas e Encargos</div>
        <div><strong>Vagas e Posição Solar:</strong> ${escapeHtml(p.parkingSolar || "-")}</div>
        <div style="margin-top:4px;"><strong>Destaques do Imóvel:</strong> ${escapeHtml(p.features || "Consulte detalhes na visita acompanhada.")}</div>
        <div style="margin-top:4px;"><strong>Encargos:</strong> Condomínio: ${formatBRL(pr.condo)}/mês • IPTU: ${formatBRL(pr.iptu)}/ano</div>
      </div>
      <div class="pdf-box">
        <div class="pdf-box-title">Simulação Orientativa de Aquisição & Custos (${escapeHtml(p.city)}/${escapeHtml(p.uf)})</div>
        <table class="pdf-table">
          <thead><tr><th>Item Simulado</th><th>Referência</th><th>Valor Estimado</th></tr></thead>
          <tbody>
            <tr><td>Entrada Sugerida</td><td>${pr.downPct}% do valor</td><td><strong>${formatBRL(downVal)}</strong></td></tr>
            <tr><td>Saldo Financiável (${n} meses • ${c2.finRateAnnual}% a.a. ref.)</td><td>1ª Parcela SAC est.: ~${formatBRL(firstSac)}</td><td>${formatBRL(finVal)}</td></tr>
            <tr><td>ITBI Municipal Estimado</td><td>~${pr.itbiPct}% (confirmar prefeitura local)</td><td>${formatBRL(itbiVal)}</td></tr>
            <tr><td>Escritura + Registro de Imóveis</td><td>~${pr.notaryPct}% (tabela estadual estimada)</td><td>${formatBRL(notaryVal)}</td></tr>
          </tbody>
        </table>
      </div>
      <div class="pdf-box" style="background:#f0fdfa; border-color:#0f766e;">
        <div style="font-weight:bold; font-size:10pt;">Agende sua Visita: ${escapeHtml(b.name)} ${b.phone ? ("• WhatsApp: " + escapeHtml(b.phone)) : ""}</div>
        <div style="font-size:8.3pt; color:#0f766e;">${escapeHtml(getBrokerCredentialLine())}</div>
      </div>
    `;
    fileNameBase = `${p.code}_VITRINE_COMERCIAL_${(p.neighborhood || "Imovel").replace(/\s+/g, "_")}`;
  } else {
    const clientName = document.getElementById("docClientName").value.trim() || p.ownerName || "Cliente Signatário";
    const clientDoc = document.getElementById("docClientDoc").value.trim() || p.ownerDoc || "Não informado";
    const clientPhone = document.getElementById("docClientPhone").value.trim() || p.ownerPhone || "";
    const offerVal = document.getElementById("docOfferVal").value.trim() || formatBRL(pr.askPrice);
    const offerTerms = document.getElementById("docOfferTerms").value.trim() || "Conforme condições negociadas entre as partes.";
    const clientSig = sigPads["sigClientCanvas"] ? sigPads["sigClientCanvas"].getDataUrl() : "";
    const brokerSig = sigPads["sigBrokerCanvas"] ? sigPads["sigBrokerCanvas"].getDataUrl() : "";
    const thirdInfo = collectThirdSigContext();
    const docHash = await computeSHA256Short(`${docType}|${p.code}|${clientName}|${clientDoc}|${thirdInfo.enabled ? (thirdInfo.role + ":" + thirdInfo.name + ":" + thirdInfo.doc) : "2SIG"}|${pr.askPrice}|${nowStr}`);

    if (docType === "autorizacao") {
      rec.signatures.authSignedAt = nowStr;
      rec.signatures.lastHash = docHash;
      const c16 = (rec.captureChecklist || []).find(x => x.id === "c16");
      if (c16) c16.checked = true;
      if (p.stage === "Prospecção") p.stage = "Captado";
      fileNameBase = `${p.code}_AUTORIZACAO_CRECI_${clientName.split(" ")[0]}_${dateSlug}`;
    } else {
      createdVisitRef = {
        id: "vis_" + Date.now(),
        date: nowStr,
        kind: docType === "visita" ? "Ficha de Visita (Art. 727 CC)" : "Proposta Formal",
        clientName, clientDoc, clientPhone,
        notes: docType === "proposta" ? `Proposta: ${offerVal} — ${offerTerms}` : "Visita presencial arquivada em PDF no Google Drive.",
        signed: Boolean(clientSig),
        drivePdfUrl: ""
      };
      rec.visits.push(createdVisitRef);
      const dd12 = (rec.dueDiligence || []).find(x => x.id === "dd12");
      if (dd12) dd12.checked = true;
      fileNameBase = `${p.code}_${docType === "visita" ? "TERMO_VISITA" : "PROPOSTA"}_${clientName.split(" ")[0]}_${dateSlug}`;
    }
    buildLegalPdfSheet({ docType, rec, b, clientName, clientDoc, clientPhone, offerVal, offerTerms, clientSig, brokerSig, thirdInfo, nowStr, docHash });
  }

  const sheetInner = document.getElementById("pdfDocumentSheet").innerHTML;
  const fullHtml = wrapSheetIntoStandalonePdfHtml(sheetInner, fileNameBase);

  showToast("☁️ Gerando PDF oficial e arquivando na subpasta do imóvel no Google Drive...");
  try {
    const resp = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "archive_doc_drive",
        masterKey: authKey,
        docKind: docType,
        fileName: fileNameBase,
        htmlFull: fullHtml,
        record: rec,
        broker: b
      }),
      redirect: "follow"
    });
    const rj = JSON.parse(await resp.text());
    if (rj.status === "ok") {
      if (rj.folderId) rec.property.driveFolderId = rj.folderId;
      if (rj.folderUrl) rec.property.driveFolderUrl = rj.folderUrl;
      if (rj.folderName) rec.property.driveFolderName = rj.folderName;
      if (!Array.isArray(rec.archivedPdfs)) rec.archivedPdfs = [];
      rec.archivedPdfs.push({
        name: rj.pdfName,
        url: rj.pdfUrl,
        subfolder: rj.subfolderName,
        at: nowStr
      });
      if (createdVisitRef && rj.pdfUrl) createdVisitRef.drivePdfUrl = rj.pdfUrl;
      persistVault();
      appendAudit("PDF_DRIVE", `Arquivou ${rj.pdfName} em ${rj.subfolderName}.`);
      await pushToCloudInternal(authKey, false);
      renderAll();
      showToast(`✅ PDF "${rj.pdfName}" salvo em ${rj.subfolderName} no Google Drive!`);
    } else {
      showToast("❌ Erro ao arquivar PDF: " + (rj.message || "Atualize o Codigo.gs para V2.2 no Apps Script"), true);
    }
  } catch (err) {
    showToast("Falha de conexão ao arquivar PDF no Google Drive.", true);
  }
}


// ============================================================================
// MÓDULO FASE 3 (A): BANCO DE COMPRADORES & MOTOR DE MATCH AUTOMÁTICO
// ============================================================================
function normalizeCompareStr(s) {
  return String(s || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function extractRoomNumber(roomsText) {
  const m = String(roomsText || "").match(/(\d+)\s*(?:q|quartos|dorm|su)/i) || String(roomsText || "").match(/^(\d+)/);
  return m ? Number(m[1]) : 0;
}

function computeBuyerPropertyMatch(buyer, rec) {
  if (!buyer || !rec || !rec.property || !rec.pricing) return null;
  const p = rec.property;
  const pr = rec.pricing;
  if (p.stage === "Fechado") return null;

  // 1. Filtro eliminatório de Finalidade (Compra vs Locação)
  const wantRent = buyer.purpose === "Locação";
  if (wantRent && !String(p.purpose || "").includes("Locação")) return null;
  if (!wantRent && !String(p.purpose || "").includes("Venda")) return null;

  // 2. Filtro de Cidade (se comprador especificou cidade diferente da do imóvel)
  const bCity = normalizeCompareStr(buyer.city);
  const pCity = normalizeCompareStr(p.city);
  if (bCity && pCity && bCity !== pCity) return null;

  // 3. Avaliação de Orçamento / Teto (até 35 pts; descarta se > +15% acima do teto)
  const priceRef = wantRent ? (Number(pr.rentVal) || 0) : (Number(pr.askPrice) || 0);
  const maxB = Number(buyer.maxPrice) || 0;
  if (priceRef <= 0 || maxB <= 0) return null;
  const overPct = ((priceRef - maxB) / maxB) * 100;
  if (overPct > 15) return null;

  let score = 0;
  const reasons = [];

  if (priceRef <= maxB) {
    score += 35;
    reasons.push("✅ Dentro do teto");
  } else if (overPct <= 8) {
    score += 24;
    reasons.push(`⚠️ +${overPct.toFixed(1)}% (Negociável)`);
  } else {
    score += 12;
    reasons.push(`⚠️ +${overPct.toFixed(1)}% (Contraproposta)`);
  }

  // 4. Financiabilidade & Entrada (até 25 pts)
  const dg = evaluatePropertyDiagnostics(rec);
  if (wantRent) {
    score += 25;
  } else if (buyer.needFinancing === "Não") {
    score += 25;
    reasons.push("💎 Compra à Vista");
  } else {
    if (dg.level === "green") {
      score += 15;
      reasons.push("🟢 Aceita Financ./FGTS");
    } else if (dg.level === "amber") {
      score += 8;
      reasons.push("🟡 Em Regularização");
    } else {
      reasons.push("🔴 Imóvel só à vista");
    }
    const reqEntry = priceRef * ((Number(pr.downPct) || 20) / 100);
    const bEntry = Number(buyer.downPayment) || 0;
    if (bEntry >= reqEntry) {
      score += 10;
      reasons.push("✅ Entrada OK");
    } else if (bEntry >= reqEntry * 0.8) {
      score += 5;
      reasons.push("⚠️ Entrada próxima");
    } else {
      reasons.push(`⚠️ Exige ~${formatBRL(reqEntry)} entrada`);
    }
  }

  // 5. Localização & Bairros (até 25 pts)
  score += 10; // Cidade compatível
  const bHoodsRaw = String(buyer.neighborhoods || "").split(/[,;/]+/).map(normalizeCompareStr).filter(Boolean);
  const pHood = normalizeCompareStr(p.neighborhood);
  if (!bHoodsRaw.length) {
    score += 13;
  } else if (pHood && bHoodsRaw.some(h => pHood.includes(h) || h.includes(pHood))) {
    score += 15;
    reasons.push(`📍 Bairro alvo (${p.neighborhood})`);
  } else {
    score += 4;
  }

  // 6. Tipologia & Quartos (até 15 pts)
  const bType = normalizeCompareStr(buyer.types);
  const pType = normalizeCompareStr(p.type);
  if (!bType || bType === "todos" || pType.includes(bType)) {
    score += 10;
  }
  const minR = Number(buyer.minRooms) || 0;
  const propR = extractRoomNumber(p.rooms);
  if (minR === 0 || propR >= minR) {
    score += 5;
  }

  if (score < 55) return null;
  return {
    score: Math.min(100, score),
    priceRef,
    reasons,
    rec
  };
}

function getMatchesForBuyer(buyer) {
  const out = [];
  Object.values(appVault.propertiesVault || {}).forEach(rec => {
    const m = computeBuyerPropertyMatch(buyer, rec);
    if (m) out.push(m);
  });
  out.sort((a, b) => b.score - a.score);
  return out;
}

function countTotalPortfolioMatches() {
  let total = 0;
  (appVault.buyersList || []).filter(b => b.stage !== "Fechado").forEach(b => {
    total += getMatchesForBuyer(b).filter(m => m.score >= 70).length;
  });
  return total;
}

function resetBuyerForm() {
  document.getElementById("buyEditId").value = "";
  document.getElementById("buyerFormHeading").textContent = "➕ Cadastrar Perfil de Comprador / Investidor (Match Automático)";
  document.getElementById("buyName").value = "";
  document.getElementById("buyPhone").value = "";
  document.getElementById("buyDoc").value = "";
  document.getElementById("buyStage").value = "Qualificado";
  document.getElementById("buyPurpose").value = "Venda";
  document.getElementById("buyType").value = "Todos";
  document.getElementById("buyCity").value = appVault.broker.cityBase || "Governador Valadares";
  document.getElementById("buyNeighborhoods").value = "";
  document.getElementById("buyMaxPrice").value = 600000;
  document.getElementById("buyDownPayment").value = 130000;
  document.getElementById("buyNeedFin").value = "Sim";
  document.getElementById("buyMinRooms").value = "3";
  document.getElementById("buyNotes").value = "";
}

function saveBuyerFromUI() {
  const name = document.getElementById("buyName").value.trim();
  if (!name) {
    showToast("Informe o nome do comprador / investidor.", true);
    document.getElementById("buyName").focus();
    return;
  }
  if (!Array.isArray(appVault.buyersList)) appVault.buyersList = [];
  const editId = document.getElementById("buyEditId").value.trim();

  const obj = {
    id: editId || ("buy_" + Date.now()),
    name,
    phone: document.getElementById("buyPhone").value.trim(),
    doc: document.getElementById("buyDoc").value.trim(),
    stage: document.getElementById("buyStage").value,
    purpose: document.getElementById("buyPurpose").value,
    types: document.getElementById("buyType").value,
    city: document.getElementById("buyCity").value.trim() || "Governador Valadares",
    neighborhoods: document.getElementById("buyNeighborhoods").value.trim(),
    maxPrice: Number(document.getElementById("buyMaxPrice").value) || 0,
    downPayment: Number(document.getElementById("buyDownPayment").value) || 0,
    needFinancing: document.getElementById("buyNeedFin").value,
    minRooms: Number(document.getElementById("buyMinRooms").value) || 0,
    notes: document.getElementById("buyNotes").value.trim(),
    createdAt: new Date().toLocaleDateString("pt-BR")
  };

  if (editId) {
    const idx = appVault.buyersList.findIndex(x => x.id === editId);
    if (idx >= 0) appVault.buyersList[idx] = obj;
  } else {
    appVault.buyersList.unshift(obj);
  }

  appVault.localDirty = true;
  persistVault();
  resetBuyerForm();
  renderAll();
  const matchesCount = getMatchesForBuyer(obj).length;
  showToast(`🎯 Comprador "${obj.name}" salvo! ${matchesCount} imóvel(is) compatível(is) encontrado(s).`);
}

function editBuyerProfile(buyerId) {
  const b = (appVault.buyersList || []).find(x => x.id === buyerId);
  if (!b) return;
  document.getElementById("buyEditId").value = b.id;
  document.getElementById("buyerFormHeading").textContent = `✏️ Editando Comprador: ${b.name}`;
  document.getElementById("buyName").value = b.name || "";
  document.getElementById("buyPhone").value = b.phone || "";
  document.getElementById("buyDoc").value = b.doc || "";
  document.getElementById("buyStage").value = b.stage || "Qualificado";
  document.getElementById("buyPurpose").value = b.purpose || "Venda";
  document.getElementById("buyType").value = b.types || "Todos";
  document.getElementById("buyCity").value = b.city || "Governador Valadares";
  document.getElementById("buyNeighborhoods").value = b.neighborhoods || "";
  document.getElementById("buyMaxPrice").value = b.maxPrice || 0;
  document.getElementById("buyDownPayment").value = b.downPayment || 0;
  document.getElementById("buyNeedFin").value = b.needFinancing || "Sim";
  document.getElementById("buyMinRooms").value = String(b.minRooms ?? 0);
  document.getElementById("buyNotes").value = b.notes || "";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteBuyerProfile(buyerId) {
  const b = (appVault.buyersList || []).find(x => x.id === buyerId);
  if (!b) return;
  if (!window.confirm(`Remover "${b.name}" do Banco de Compradores?`)) return;
  appVault.buyersList = (appVault.buyersList || []).filter(x => x.id !== buyerId);
  appVault.localDirty = true;
  persistVault();
  renderAll();
  showToast("🗑️ Comprador removido da lista.");
}

function sendMatchOfferWhatsApp(buyerId, propId) {
  const buyer = (appVault.buyersList || []).find(x => x.id === buyerId);
  const rec = appVault.propertiesVault && appVault.propertiesVault[propId];
  if (!buyer || !rec) return;
  const p = rec.property;
  const pr = rec.pricing;
  const firstName = buyer.name.split(" ")[0];
  const priceTxt = buyer.purpose === "Locação" ? `${formatBRL(pr.rentVal)}/mês` : formatBRL(pr.askPrice);

  const msg = `Olá, ${firstName}! Tudo bem? Aqui é o ${appVault.broker.name} (${getBrokerCredentialLine()}).\n\n` +
    `Cruzei o perfil que você procura em *${p.city}/${p.uf}* e selecionei uma oportunidade muito compatível (${p.code}):\n` +
    `🏡 *${p.title || p.type}*\n` +
    `📍 Bairro: *${p.neighborhood}*\n` +
    `📐 ${p.areaPriv} m² priv. • ${p.rooms || ""} • ${p.parkingSolar || ""}\n` +
    (p.features ? `✨ ${p.features}\n` : "") +
    `💰 Valor: *${priceTxt}*\n\n` +
    `Posso te enviar a Vitrine em PDF com fotos e agendar uma visita sem compromisso?`;

  const num = cleanPhoneBR(buyer.phone);
  if (!num) {
    navigator.clipboard.writeText(msg);
    showToast("📋 Oferta Match copiada! (Cadastre o WhatsApp do comprador p/ abrir direto).");
    return;
  }
  window.open(`https://wa.me/${num}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
}

function pullBuyerIntoVisitDocs(buyerId, propId) {
  const buyer = (appVault.buyersList || []).find(x => x.id === buyerId);
  if (!buyer) return;
  if (propId && appVault.propertiesVault[propId]) {
    appVault.activePropertyId = propId;
  }
  switchTab("docs");
  setTimeout(() => {
    document.getElementById("docTypeSelect").value = "visita";
    updateDocFormUI();
    document.getElementById("docClientName").value = buyer.name.replace(" (Exemplo)", "");
    document.getElementById("docClientDoc").value = buyer.doc || "";
    document.getElementById("docClientPhone").value = buyer.phone || "";
    document.getElementById("calContactName").value = buyer.name.replace(" (Exemplo)", "");
    document.getElementById("calContactPhone").value = buyer.phone || "";
    document.getElementById("calNotes").value = `Match automático (${buyer.neighborhoods || buyer.city} • Teto ${formatBRL(buyer.maxPrice)})`;
    showToast(`✍️ Dados de "${buyer.name}" preenchidos na Ficha de Visita e na Agenda!`);
  }, 80);
}

function renderBuyersTab() {
  const kpiEl = document.getElementById("buyersKpis");
  const listEl = document.getElementById("buyersMatchList");
  if (!kpiEl || !listEl) return;

  const allBuyers = Array.isArray(appVault.buyersList) ? appVault.buyersList : [];
  const activeBuyers = allBuyers.filter(b => b.stage !== "Fechado");
  const totalBuyingPower = activeBuyers.filter(b => b.purpose !== "Locação").reduce((s, b) => s + (Number(b.maxPrice) || 0), 0);
  const strongMatches = countTotalPortfolioMatches();
  const cashOrHighEntry = activeBuyers.filter(b => b.needFinancing === "Não" || (Number(b.downPayment) >= Number(b.maxPrice) * 0.2)).length;

  kpiEl.innerHTML = `
    <div class="kpi-box"><div class="kpi-label">👥 Compradores Ativos</div><div class="kpi-val">${activeBuyers.length}</div><div class="kpi-sub">${allBuyers.length} cadastrado(s) na base</div></div>
    <div class="kpi-box"><div class="kpi-label">💳 Poder de Compra Somado</div><div class="kpi-val">${formatBRL(totalBuyingPower)}</div><div class="kpi-sub">Demanda ativa mapeada</div></div>
    <div class="kpi-box kpi-emerald"><div class="kpi-label">🎯 Matches Fortes (≥70%)</div><div class="kpi-val emerald">${strongMatches}</div><div class="kpi-sub">Cruzamentos prontos p/ visita</div></div>
    <div class="kpi-box kpi-gold"><div class="kpi-label">🏦 Entrada ≥20% ou À Vista</div><div class="kpi-val gold">${cashOrHighEntry}</div><div class="kpi-sub">Alta liquidez de fechamento</div></div>
  `;

  const q = normalizeCompareStr((document.getElementById("buyerSearchFilter") || {}).value || "");
  const stFilter = (document.getElementById("buyerStageFilter") || {}).value || "ACTIVE";

  const filtered = allBuyers.filter(b => {
    if (stFilter === "ACTIVE" && b.stage === "Fechado") return false;
    if (!q) return true;
    return normalizeCompareStr(`${b.name} ${b.phone} ${b.city} ${b.neighborhoods} ${b.types} ${b.notes}`).includes(q);
  });

  if (!filtered.length) {
    listEl.innerHTML = `<div style="font-size:0.83rem; color:var(--text-muted); padding:14px; border:1px dashed var(--border-light); border-radius:10px;">Nenhum comprador encontrado para este filtro. Cadastre leads acima para acionar o Match Automático.</div>`;
    return;
  }

  listEl.innerHTML = filtered.map(b => {
    const matches = getMatchesForBuyer(b);
    const matchesHtml = matches.length ? matches.slice(0, 4).map(m => {
      const rp = m.rec.property;
      const badgeCls = m.score >= 80 ? "badge-green" : (m.score >= 68 ? "badge-amber" : "badge-blue");
      const rowCls = m.score >= 80 ? "high" : "mid";
      const valDisp = b.purpose === "Locação" ? `${formatBRL(m.priceRef)}/mês` : formatBRL(m.priceRef);
      return `
        <div class="match-prop-row ${rowCls}">
          <div style="flex:1; min-width:220px;">
            <div>
              <span class="badge ${badgeCls}">🎯 ${m.score}% Match</span>
              <strong style="margin-left:6px;">${escapeHtml(rp.code)} — ${escapeHtml(rp.title || rp.type)}</strong>
            </div>
            <div style="font-size:0.76rem; color:var(--text-muted); margin-top:3px;">
              📍 ${escapeHtml(rp.neighborhood)} (${escapeHtml(rp.city)}/${escapeHtml(rp.uf)}) • <strong>${valDisp}</strong> • ${escapeHtml(m.reasons.join(" • "))}
            </div>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button type="button" class="btn btn-primary btn-sm" onclick="sendMatchOfferWhatsApp('${b.id}', '${m.rec.id}')">💬 Ofertar WhatsApp</button>
            <button type="button" class="btn btn-gold btn-sm" onclick="pullBuyerIntoVisitDocs('${b.id}', '${m.rec.id}')">📅 Levar p/ Visita</button>
          </div>
        </div>
      `;
    }).join("") : `<div style="font-size:0.77rem; color:var(--text-muted); margin-top:8px; padding:7px 10px; background:var(--bg-input); border-radius:8px;">Nenhum imóvel atual na carteira dentro da faixa deste comprador — excelente pauta para sua próxima captação direcionada em <strong>${escapeHtml(b.neighborhoods || b.city)}</strong>!</div>`;

    return `
      <div class="match-buyer-card">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; flex-wrap:wrap;">
          <div>
            <div style="display:flex; align-items:center; gap:7px; flex-wrap:wrap;">
              <strong style="font-size:0.95rem;">👤 ${escapeHtml(b.name)}</strong>
              <span class="badge badge-blue">${escapeHtml(b.stage)}</span>
              <span class="badge badge-teal">${escapeHtml(b.purpose === "Locação" ? "Busca Locação" : "Busca Compra")} • ${escapeHtml(b.types)}</span>
              ${b.needFinancing === "Não" ? `<span class="badge badge-amber">💎 À Vista</span>` : `<span class="badge badge-green">🏦 Entrada: ${formatBRL(b.downPayment)}</span>`}
            </div>
            <div style="font-size:0.78rem; color:var(--text-muted); margin-top:4px;">
              💰 Teto: <strong style="color:var(--text-main);">${formatBRL(b.maxPrice)}</strong> • 📍 ${escapeHtml(b.city)} (${escapeHtml(b.neighborhoods || "Todos os bairros")}) • 🛏️ ${b.minRooms > 0 ? (b.minRooms + "+ Q") : "Livre"} ${b.phone ? ("• 📱 " + escapeHtml(b.phone)) : ""}
            </div>
            ${b.notes ? `<div style="font-size:0.77rem; color:var(--text-secondary); margin-top:3px;">📝 ${escapeHtml(b.notes)}</div>` : ""}
          </div>
          <div style="display:flex; gap:6px;">
            <button type="button" class="btn btn-secondary btn-sm" onclick="editBuyerProfile('${b.id}')">✏️ Editar</button>
            <button type="button" class="btn btn-danger btn-sm" onclick="deleteBuyerProfile('${b.id}')">🗑️</button>
          </div>
        </div>
        ${matchesHtml}
      </div>
    `;
  }).join("");
}

function renderPropertyReverseMatches() {
  const banner = document.getElementById("propertyReverseMatchBanner");
  if (!banner) return;
  const cur = getCurRec();
  const matches = [];
  (appVault.buyersList || []).filter(b => b.stage !== "Fechado").forEach(b => {
    const m = computeBuyerPropertyMatch(b, cur);
    if (m && m.score >= 65) matches.push({ buyer: b, score: m.score, reasons: m.reasons });
  });
  matches.sort((a, b) => b.score - a.score);

  if (!matches.length) {
    banner.innerHTML = "";
    return;
  }

  banner.innerHTML = `
    <div class="drive-tree-banner" style="border-left-color:var(--gold); margin-bottom:15px;">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
        <div>
          <strong style="color:var(--gold-text);">🎯 Match Reverso Automático: ${matches.length} Comprador(es) compatível(is) com ${escapeHtml(cur.property.code)}!</strong>
          <div style="font-size:0.76rem; color:var(--text-muted); margin-top:2px;">Envie a oferta agora ou puxe os dados direto para a Ficha de Visita:</div>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" onclick="switchTab('buyers')">Ver Todos Compradores ➔</button>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:8px;">
        ${matches.slice(0, 3).map(x => `
          <div style="display:inline-flex; align-items:center; gap:6px; background:var(--bg-input); border:1px solid var(--border); border-radius:8px; padding:5px 9px; font-size:0.76rem;">
            <span class="badge badge-green">${x.score}%</span>
            <strong>${escapeHtml(x.buyer.name)}</strong>
            <button type="button" class="btn btn-primary btn-sm" style="padding:3px 7px; font-size:0.7rem;" onclick="sendMatchOfferWhatsApp('${x.buyer.id}', '${cur.id}')">💬 WhatsApp</button>
            <button type="button" class="btn btn-gold btn-sm" style="padding:3px 7px; font-size:0.7rem;" onclick="pullBuyerIntoVisitDocs('${x.buyer.id}', '${cur.id}')">📅 Visita</button>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

// ============================================================================
// MÓDULO FASE 3 (B): 3º QUADRO OPCIONAL DE ASSINATURA (CÔNJUGE / TESTEMUNHA)
// ============================================================================
function toggleThirdSigUI() {
  const chk = document.getElementById("chkEnableThirdSig");
  const box = document.getElementById("thirdSigContainer");
  if (!chk || !box) return;
  box.style.display = chk.checked ? "block" : "none";
  if (chk.checked) {
    setTimeout(() => {
      if (!sigPads["sigThirdCanvas"]) initSignaturePad("sigThirdCanvas", null);
      else sigPads["sigThirdCanvas"].resize();
    }, 50);
  }
}

function updateSpouseQuickFillHint() {
  const hintBox = document.getElementById("spouseQuickFillHint");
  if (!hintBox) return;
  const docType = (document.getElementById("docTypeSelect") || {}).value || "autorizacao";
  if (docType === "vitrine") {
    hintBox.style.display = "none";
    return;
  }
  const p = getCurRec().property || {};
  const isMarried = (p.marital || "").includes("Casado") || (p.marital || "").includes("União");
  const notSepTotal = !(p.marital || "").includes("Separação Total");
  if (isMarried && notSepTotal && p.spouse && p.spouse.trim()) {
    hintBox.style.display = "block";
    hintBox.innerHTML = `
      <div class="legal-alert" style="margin:0; display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
        <span>💍 <strong>Outorga Uxória (Art. 1.647 CC):</strong> Proprietário casado/união estável (<em>${escapeHtml(p.spouse)}</em>).</span>
        <button type="button" class="btn btn-amber btn-sm" onclick="fillThirdSigFromPropertySpouse()">➕ Puxar Cônjuge p/ 3º Quadro</button>
      </div>
    `;
  } else {
    hintBox.style.display = "none";
  }
}

function fillThirdSigFromPropertySpouse() {
  const p = getCurRec().property || {};
  const raw = String(p.spouse || "").trim();
  const chk = document.getElementById("chkEnableThirdSig");
  if (chk) {
    chk.checked = true;
    toggleThirdSigUI();
  }
  document.getElementById("thirdSigRole").value = "Cônjuge Anuente (Art. 1.647 CC)";
  const cpfMatch = raw.match(/(\d{3}\.?\d{3}\.?\d{3}-?\d{2})/);
  const cleanName = raw.replace(/cpf[:\s]*/i, "").replace(/(\d{3}\.?\d{3}\.?\d{3}-?\d{2})/, "").replace(/[—\-–]+$/, "").trim();
  document.getElementById("thirdSigName").value = cleanName || raw;
  if (cpfMatch) {
    const docEl = document.getElementById("thirdSigDoc");
    docEl.value = cpfMatch[1];
    maskDocInput(docEl);
  }
  showToast("💍 Dados do cônjuge preenchidos no 3º Quadro de Assinatura!");
}

function collectThirdSigContext() {
  const chk = document.getElementById("chkEnableThirdSig");
  if (!chk || !chk.checked) return { enabled: false };
  return {
    enabled: true,
    role: document.getElementById("thirdSigRole").value || "Anuente / Testemunha",
    name: document.getElementById("thirdSigName").value.trim() || "Signatário Anuente",
    doc: document.getElementById("thirdSigDoc").value.trim() || "Não informado",
    sigDataUrl: sigPads["sigThirdCanvas"] ? sigPads["sigThirdCanvas"].getDataUrl() : ""
  };
}

// ============================================================================
// MÓDULO FASE 3 (C): CONTROLE DE PARCELAMENTO DE COMISSÃO, BANCO & REPASSES
// ============================================================================
function sumPendingNetCommissions() {
  return (appVault.commissionInstallments || [])
    .filter(c => !c.received)
    .reduce((s, c) => s + (Number(c.myNetVal) || 0), 0);
}

function populateFinancePropertySelector() {
  const sel = document.getElementById("finPropSelect");
  if (!sel) return;
  const currentVal = sel.value || appVault.activePropertyId;
  const ids = Object.keys(appVault.propertiesVault || {});
  sel.innerHTML = ids.map(id => {
    const p = appVault.propertiesVault[id].property;
    return `<option value="${id}" ${id === currentVal ? "selected" : ""}>${escapeHtml(p.code)} • ${escapeHtml(p.neighborhood || p.city)} (${formatBRL(appVault.propertiesVault[id].pricing.askPrice)})</option>`;
  }).join("");
  if (!document.getElementById("finClosedValue").value) {
    prefillFinanceFromProperty(sel.value);
  } else {
    updateFinancePreviewBar();
  }
}

function prefillFinanceFromProperty(propId) {
  const id = propId || (document.getElementById("finPropSelect") || {}).value || appVault.activePropertyId;
  const rec = appVault.propertiesVault && appVault.propertiesVault[id];
  if (!rec) return;
  const p = rec.property;
  const pr = rec.pricing;
  const isRentOnly = p.purpose === "Locação";

  document.getElementById("finPropSelect").value = id;
  document.getElementById("finClosedValue").value = isRentOnly ? (pr.rentVal || 0) : (pr.askPrice || 0);
  document.getElementById("finCommPct").value = isRentOnly ? 100 : (pr.commPct || 6);
  document.getElementById("finMySharePct").value = String(pr.brokerSharePct || 100);
  if (isRentOnly) document.getElementById("finSchedulePreset").value = "locacao_1aluguel";
  const partnerEl = document.getElementById("finPartnerName");
  if (Number(pr.brokerSharePct || 100) < 100 && !partnerEl.value) {
    partnerEl.value = appVault.broker.supervisor || "Imobiliária / Corretor Parceiro";
  }
  const fDate = document.getElementById("finFirstDueDate");
  if (fDate && !fDate.value) fDate.value = new Date().toISOString().slice(0, 10);
  updateFinancePreviewBar();
}

function updateFinancePreviewBar() {
  const bar = document.getElementById("finPreviewSplitBar");
  if (!bar) return;
  const closedVal = Number(document.getElementById("finClosedValue").value) || 0;
  const commPct = Number(document.getElementById("finCommPct").value) || 0;
  const myPct = Number(document.getElementById("finMySharePct").value) || 100;

  const grossComm = closedVal * (commPct / 100);
  const myNet = grossComm * (myPct / 100);
  const partnerRepasse = Math.max(0, grossComm - myNet);

  bar.innerHTML = `
    <strong>Resumo da Divisão de Honorários deste Negócio:</strong>
    Comissão Bruta Total (${commPct}%): <strong>${formatBRL(grossComm)}</strong> ➔
    Repasse a Terceiros (${100 - myPct}%): <strong>${formatBRL(partnerRepasse)}</strong> |
    <strong>Sua Comissão Líquida (${myPct}%): <span style="color:var(--gold-text);">${formatBRL(myNet)}</span></strong>
  `;
}

function addDaysToIsoDate(isoDateStr, days) {
  const base = isoDateStr ? new Date(isoDateStr + "T12:00:00") : new Date();
  base.setDate(base.getDate() + (Number(days) || 0));
  return base.toISOString().slice(0, 10);
}

function createCommissionPlanFromUI() {
  const propId = document.getElementById("finPropSelect").value || appVault.activePropertyId;
  const rec = appVault.propertiesVault[propId] || getCurRec();
  const dealClient = document.getElementById("finDealClient").value.trim() || "Comprador / Fechamento";
  const closedVal = Number(document.getElementById("finClosedValue").value) || 0;
  const commPct = Number(document.getElementById("finCommPct").value) || 6;
  const myPct = Number(document.getElementById("finMySharePct").value) || 100;
  const partnerName = document.getElementById("finPartnerName").value.trim() || (myPct < 100 ? (appVault.broker.supervisor || "Parceiro / Imobiliária") : "Sem repasse (100% próprio)");
  const preset = document.getElementById("finSchedulePreset").value;
  const firstDate = document.getElementById("finFirstDueDate").value || new Date().toISOString().slice(0, 10);
  const bankOffset = Number(document.getElementById("finBankDaysOffset").value) || 45;

  if (closedVal <= 0) {
    showToast("Informe o valor fechado da transação.", true);
    return;
  }

  const totalGross = closedVal * (commPct / 100);
  let tranches = [];

  if (preset === "50_50_banco") {
    tranches = [
      { weight: 0.5, label: "1/2 • Sinal / Assinatura Contrato (50%)", milestone: "📝 Sinal / Assinatura Contrato", date: firstDate },
      { weight: 0.5, label: "2/2 • Liberação Financiamento Banco + Registro RI (50%)", milestone: "🏛️ Registro Cartório RI (FGTS/Banco)", date: addDaysToIsoDate(firstDate, bankOffset) }
    ];
  } else if (preset === "30_20_50_banco") {
    tranches = [
      { weight: 0.3, label: "1/3 • Sinal / Arras na Assinatura (30%)", milestone: "📝 Sinal / Assinatura Contrato", date: firstDate },
      { weight: 0.2, label: "2/3 • Emissão Contrato Banco / ITBI (20%)", milestone: "📜 Contrato Banco + ITBI", date: addDaysToIsoDate(firstDate, Math.round(bankOffset * 0.5)) },
      { weight: 0.5, label: "3/3 • Registro na Matrícula RI & Liberação FGTS/Banco (50%)", milestone: "🏛️ Registro Cartório RI (FGTS/Banco)", date: addDaysToIsoDate(firstDate, bankOffset) }
    ];
  } else if (preset === "3x_direto") {
    tranches = [
      { weight: 0.3334, label: "1/3 • 1ª Parcela Comissão Direta", milestone: "📝 Sinal / Assinatura Contrato", date: firstDate },
      { weight: 0.3333, label: "2/3 • 2ª Parcela Comissão (30 dias)", milestone: "📜 Parcela Contratual", date: addDaysToIsoDate(firstDate, 30) },
      { weight: 0.3333, label: "3/3 • 3ª Parcela Comissão (60 dias)", milestone: "📜 Parcela Contratual", date: addDaysToIsoDate(firstDate, 60) }
    ];
  } else if (preset === "locacao_1aluguel") {
    tranches = [
      { weight: 1.0, label: "1/1 • Honorários 1º Aluguel Integral (Lei 8.245/91)", milestone: "🔑 1º Vencimento Locação", date: firstDate }
    ];
  } else {
    tranches = [
      { weight: 1.0, label: "1/1 • Pagamento Único à Vista (100%)", milestone: "📝 Sinal / Assinatura Contrato", date: firstDate }
    ];
  }

  if (!Array.isArray(appVault.commissionInstallments)) appVault.commissionInstallments = [];

  tranches.forEach((tr, idx) => {
    const gVal = +(totalGross * tr.weight).toFixed(2);
    const myVal = +(gVal * (myPct / 100)).toFixed(2);
    const pVal = +(gVal - myVal).toFixed(2);
    appVault.commissionInstallments.unshift({
      id: "fin_" + Date.now() + "_" + idx,
      propertyId: rec.id,
      propertyCode: rec.property.code,
      dealLabel: dealClient,
      closedValue: closedVal,
      commPct,
      mySharePct: myPct,
      installmentLabel: tr.label,
      milestone: tr.milestone,
      dueDate: tr.date,
      grossVal: gVal,
      partnerVal: pVal,
      partnerName: pVal > 0 ? partnerName : "",
      partnerPaid: pVal <= 0,
      myNetVal: myVal,
      received: false,
      receivedAt: ""
    });
  });

  appVault.localDirty = true;
  persistVault();
  appendAudit("COMISSAO_LANCADA", `Gerou ${tranches.length} parcela(s) de comissão p/ ${rec.property.code} (${dealClient}).`);
  renderAll();
  showToast(`💵 ${tranches.length} parcela(s) lançada(s) no Pipeline de Recebíveis!`);
}

function updateInstallmentMilestone(instId, newMilestone) {
  const found = (appVault.commissionInstallments || []).find(x => x.id === instId);
  if (!found) return;
  found.milestone = newMilestone;
  if (newMilestone === "💸 Liberado na Conta" && !found.received) {
    found.received = true;
    found.receivedAt = new Date().toLocaleDateString("pt-BR");
  }
  appVault.localDirty = true;
  persistVault();
  renderAll();
}

function updateInstallmentDueDate(instId, newDate) {
  const found = (appVault.commissionInstallments || []).find(x => x.id === instId);
  if (!found) return;
  found.dueDate = newDate;
  appVault.localDirty = true;
  persistVault();
  renderFinanceTab();
}

function toggleInstallmentReceived(instId) {
  const found = (appVault.commissionInstallments || []).find(x => x.id === instId);
  if (!found) return;
  found.received = !found.received;
  found.receivedAt = found.received ? new Date().toLocaleDateString("pt-BR") : "";
  if (found.received) found.milestone = "💸 Liberado na Conta";
  appVault.localDirty = true;
  persistVault();
  renderAll();
  showToast(found.received ? `✅ Parcela marcada como RECEBIDA (${formatBRL(found.myNetVal)} líquidos)!` : "Parcela voltou para status Aguardando.");
}

function toggleInstallmentRepasse(instId) {
  const found = (appVault.commissionInstallments || []).find(x => x.id === instId);
  if (!found) return;
  found.partnerPaid = !found.partnerPaid;
  appVault.localDirty = true;
  persistVault();
  renderFinanceTab();
  showToast(found.partnerPaid ? "🤝 Repasse ao parceiro/imobiliária marcado como PAGO!" : "Repasse marcado como pendente.");
}

function deleteCommissionInstallment(instId) {
  if (!window.confirm("Excluir esta parcela do painel financeiro?")) return;
  appVault.commissionInstallments = (appVault.commissionInstallments || []).filter(x => x.id !== instId);
  appVault.localDirty = true;
  persistVault();
  renderAll();
  showToast("🗑️ Parcela excluída.");
}

function scheduleInstallmentReminder(instId) {
  const c = (appVault.commissionInstallments || []).find(x => x.id === instId);
  if (!c) return;
  const dStr = (c.dueDate || new Date().toISOString().slice(0, 10)).replace(/-/g, "");
  const title = `[Recebível ${c.propertyCode}] ${c.installmentLabel} - ${formatBRL(c.myNetVal)}`;
  const details = `Negócio: ${c.dealLabel}\nMarco: ${c.milestone}\nBruto: ${formatBRL(c.grossVal)} | Meu Líquido: ${formatBRL(c.myNetVal)} | Repasse: ${formatBRL(c.partnerVal)} (${c.partnerName || "-"})`;
  window.open(`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${dStr}T130000Z/${dStr}T134500Z&details=${encodeURIComponent(details)}`, "_blank", "noopener");
}

function printCommissionReceiptPDF(instId) {
  const c = (appVault.commissionInstallments || []).find(x => x.id === instId);
  if (!c) return;
  const b = appVault.broker;
  const brokerSig = sigPads["sigBrokerCanvas"] ? sigPads["sigBrokerCanvas"].getDataUrl() : (localStorage.getItem(BROKER_SIG_KEY) || "");
  const nowStr = new Date().toLocaleString("pt-BR");

  document.getElementById("pdfDocumentSheet").innerHTML = `
    <div class="pdf-header">
      <div>
        <h1 class="pdf-title">RECIBO DE HONORÁRIOS DE INTERMEDIAÇÃO IMOBILIÁRIA</h1>
        <div class="pdf-sub">${escapeHtml(getBrokerCredentialLine())} ${b.doc ? ("• CPF/CNPJ: " + escapeHtml(b.doc)) : ""}</div>
      </div>
      <span class="pdf-tag">VALOR BRUTO: ${formatBRL(c.grossVal)}</span>
    </div>
    <div class="pdf-box">
      <div class="pdf-box-title">1. Declaração de Quitação de Parcela (Arts. 319 e 722 do Código Civil)</div>
      <p class="pdf-clause">Recebi(emos) no âmbito da transação referente ao imóvel código <strong>${escapeHtml(c.propertyCode)}</strong> (Negócio / Comprador: <strong>${escapeHtml(c.dealLabel)}</strong>, valor base da transação: ${formatBRL(c.closedValue)}), a importância bruta de <strong>${formatBRL(c.grossVal)}</strong> referente à parcela <strong>${escapeHtml(c.installmentLabel)}</strong> (Marco: ${escapeHtml(c.milestone)}).</p>
    </div>
    <div class="pdf-box">
      <div class="pdf-box-title">2. Demonstrativo de Rateio / Co-Corretagem (Art. 728 do Código Civil)</div>
      <table class="pdf-table">
        <thead><tr><th>Destinatário</th><th>Participação</th><th>Valor Correspondente</th><th>Situação</th></tr></thead>
        <tbody>
          <tr>
            <td><strong>${escapeHtml(b.name)}</strong> (${escapeHtml(b.creci || "CRECI-MG")})</td>
            <td>${c.mySharePct || 100}%</td>
            <td><strong>${formatBRL(c.myNetVal)}</strong></td>
            <td>${c.received ? ("Quitado em " + escapeHtml(c.receivedAt || nowStr)) : "Em liquidação"}</td>
          </tr>
          ${Number(c.partnerVal) > 0 ? `
          <tr>
            <td><strong>${escapeHtml(c.partnerName || "Imobiliária / Corretor Parceiro")}</strong></td>
            <td>${100 - (Number(c.mySharePct) || 100)}%</td>
            <td><strong>${formatBRL(c.partnerVal)}</strong></td>
            <td>${c.partnerPaid ? "Repasse Quitado" : "Repasse Programado"}</td>
          </tr>` : ""}
        </tbody>
      </table>
    </div>
    <div class="pdf-sig-grid">
      <div class="pdf-sig-box">
        <div style="height:56px;"></div>
        <div style="border-top:1px solid #334155; padding-top:4px; font-weight:800;">Pagador / Fonte Pagadora (${escapeHtml(c.dealLabel)})</div>
        <div style="font-size:7.5pt; color:#475569;">Assinatura / Visto Opcional</div>
      </div>
      <div class="pdf-sig-box">
        ${brokerSig ? `<img src="${brokerSig}" class="pdf-sig-img" alt="Assinatura Corretor" />` : `<div style="height:56px;"></div>`}
        <div style="border-top:1px solid #334155; padding-top:4px; font-weight:800;">${escapeHtml(b.name)}</div>
        <div style="font-size:7.5pt; color:#475569;">${escapeHtml(getBrokerCredentialLine())}</div>
      </div>
    </div>
    <div class="pdf-foot">
      <span>Local e Data: ${escapeHtml(b.cityBase || "Governador Valadares")}/${escapeHtml(b.ufBase || "MG")}, ${nowStr}</span>
      <span>Ref. Interna: ${escapeHtml(c.id)}</span>
    </div>
  `;
  window.print();
}

function renderFinanceTab() {
  const kpiEl = document.getElementById("financeKpis");
  const listEl = document.getElementById("financeInstallmentsList");
  if (!kpiEl || !listEl) return;

  populateFinancePropertySelector();

  const list = Array.isArray(appVault.commissionInstallments) ? appVault.commissionInstallments : [];
  const todayIso = new Date().toISOString().slice(0, 10);

  let totGross = 0, totPartner = 0, totPartnerPend = 0, myReceived = 0, myPending = 0, overdueCount = 0;
  list.forEach(c => {
    totGross += Number(c.grossVal) || 0;
    totPartner += Number(c.partnerVal) || 0;
    if (Number(c.partnerVal) > 0 && !c.partnerPaid) totPartnerPend += Number(c.partnerVal) || 0;
    if (c.received) {
      myReceived += Number(c.myNetVal) || 0;
    } else {
      myPending += Number(c.myNetVal) || 0;
      if (c.dueDate && c.dueDate < todayIso) overdueCount++;
    }
  });

  kpiEl.innerHTML = `
    <div class="kpi-box"><div class="kpi-label">💼 Comissão Bruta Lançada</div><div class="kpi-val">${formatBRL(totGross)}</div><div class="kpi-sub">${list.length} parcela(s) monitorada(s)</div></div>
    <div class="kpi-box"><div class="kpi-label">🤝 Repasses (Imob. / Parceiros)</div><div class="kpi-val">${formatBRL(totPartner)}</div><div class="kpi-sub">Pendente repassar: ${formatBRL(totPartnerPend)}</div></div>
    <div class="kpi-box kpi-emerald"><div class="kpi-label">✅ Seu Líquido Já na Conta</div><div class="kpi-val emerald">${formatBRL(myReceived)}</div><div class="kpi-sub">Caixa líquido efetivado</div></div>
    <div class="kpi-box kpi-gold"><div class="kpi-label">⏳ Seu Líquido a Receber</div><div class="kpi-val gold">${formatBRL(myPending)}</div><div class="kpi-sub">${overdueCount > 0 ? ("⚠️ " + overdueCount + " parcela(s) vencida(s) p/ cobrar!") : "Pipeline Bancário / Cartório em dia"}</div></div>
  `;

  const filterVal = (document.getElementById("finFilterStatus") || {}).value || "ALL";
  const filtered = list.filter(c => {
    if (filterVal === "PENDING") return !c.received;
    if (filterVal === "RECEIVED") return Boolean(c.received);
    if (filterVal === "REPASSE_PEND") return Number(c.partnerVal) > 0 && !c.partnerPaid;
    return true;
  });

  if (!filtered.length) {
    listEl.innerHTML = `<div style="font-size:0.82rem; color:var(--text-muted); padding:14px; border:1px dashed var(--border-light); border-radius:10px;">Nenhuma parcela encontrada neste filtro. Utilize o gerador acima quando fechar uma venda ou locação.</div>`;
    return;
  }

  const milestonesOpts = [
    "📝 Sinal / Assinatura Contrato",
    "🏦 Análise Crédito / Engenharia Banco",
    "📜 Contrato Banco + ITBI",
    "🏛️ Registro Cartório RI (FGTS/Banco)",
    "📜 Parcela Contratual",
    "🔑 1º Vencimento Locação",
    "💸 Liberado na Conta"
  ];

  listEl.innerHTML = filtered.map(c => {
    const isOverdue = !c.received && c.dueDate && c.dueDate < todayIso;
    const cardCls = c.received ? "paid" : (isOverdue ? "overdue" : "");
    const msSelectHtml = milestonesOpts.map(m =>
      `<option value="${escapeHtml(m)}" ${c.milestone === m ? "selected" : ""}>${escapeHtml(m)}</option>`
    ).join("");

    return `
      <div class="fin-inst-card ${cardCls}">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; flex-wrap:wrap;">
          <div style="flex:1; min-width:240px;">
            <div style="display:flex; align-items:center; gap:7px; flex-wrap:wrap;">
              <span class="badge badge-amber">${escapeHtml(c.propertyCode)}</span>
              <strong style="font-size:0.92rem;">${escapeHtml(c.installmentLabel)}</strong>
              ${c.received ? `<span class="badge badge-green">✅ Recebido (${escapeHtml(c.receivedAt || "OK")})</span>` : (isOverdue ? `<span class="badge badge-red">⚠️ Prazo Vencido — Cobrar Banco/Cartório</span>` : `<span class="badge badge-blue">⏳ Aguardando Liberação</span>`)}
            </div>
            <div style="font-size:0.79rem; color:var(--text-muted); margin-top:4px;">
              👤 Negócio: <strong style="color:var(--text-main);">${escapeHtml(c.dealLabel)}</strong> •
              Bruto Parcela: <strong>${formatBRL(c.grossVal)}</strong> •
              ${Number(c.partnerVal) > 0 ? `Repasse (${escapeHtml(c.partnerName || "Parceiro")}): <strong>${formatBRL(c.partnerVal)}</strong> • ` : ""}
              <strong style="color:var(--gold-text);">Seu Líquido: ${formatBRL(c.myNetVal)}</strong>
            </div>
          </div>

          <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;">
            <select style="width:auto; font-size:0.76rem; padding:5px 8px;" onchange="updateInstallmentMilestone('${c.id}', this.value)">${msSelectHtml}</select>
            <input type="date" value="${escapeHtml(c.dueDate || "")}" style="width:auto; font-size:0.76rem; padding:5px 8px;" onchange="updateInstallmentDueDate('${c.id}', this.value)" />
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-top:10px; padding-top:8px; border-top:1px solid var(--border);">
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button type="button" class="btn ${c.received ? 'btn-secondary' : 'btn-primary'} btn-sm" onclick="toggleInstallmentReceived('${c.id}')">
              ${c.received ? "↩️ Desfazer Recebimento" : "✅ Confirmar Entrada na Conta"}
            </button>
            ${Number(c.partnerVal) > 0 ? `
              <button type="button" class="btn ${c.partnerPaid ? 'btn-secondary' : 'btn-amber'} btn-sm" onclick="toggleInstallmentRepasse('${c.id}')">
                ${c.partnerPaid ? "🤝 Repasse Quitado ✓" : "🤝 Marcar Repasse Pago"}
              </button>
            ` : ""}
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button type="button" class="btn btn-secondary btn-sm" onclick="printCommissionReceiptPDF('${c.id}')">🧾 Recibo PDF</button>
            <button type="button" class="btn btn-secondary btn-sm" onclick="scheduleInstallmentReminder('${c.id}')">📅 Agenda</button>
            <button type="button" class="btn btn-danger btn-sm" onclick="deleteCommissionInstallment('${c.id}')">🗑️</button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}
