// main.js

const CONFIG = {
    canvas_width: 1240,
    canvas_height: 1754,
    padding: 60,
    primary_color: '#0f172a',
    secondary_color: '#52525b',
    border_color: '#d4d4d8',
    text_color: '#09090b',
    background_color: '#fafafa',
    font_family: 'Inter, Arial, sans-serif',
    n_a_text: 'N/A'
};

const translations = {
    pt: {
        subtitle: "Planejamento Estratégico para Projetos Criativos",
        nav_context: "Contexto do Projeto",
        nav_client: "Informações do Cliente",
        nav_what: "O QUE",
        nav_what_sub: "Entregáveis",
        nav_who: "QUEM",
        nav_who_sub: "Público-Alvo",
        nav_where: "ONDE",
        nav_where_sub: "Distribuição",
        nav_when: "QUANDO",
        nav_when_sub: "Prazos & Cronograma",
        nav_why: "POR QUE",
        nav_why_sub: "Objetivos",
        nav_how: "COMO",
        nav_how_sub: "Estilo & Direção",
        nav_budget: "QUANTO",
        nav_budget_sub: "Orçamento",
        nav_how_many: "QUANTOS",
        nav_how_many_sub: "Volume & Revisões",
        nav_additional: "Notas Adicionais",
        desc_context: "Defina o nome, tipo e descrição principal do projeto",
        project_context: "Contexto do Projeto",
        project_name: "Nome do Projeto",
        project_type: "Tipo de Projeto",
        project_description: "Descrição Detalhada",
        client_info: "Informações do Cliente",
        client_name: "Nome do Cliente",
        client_contact: "Contato (E-mail/Tel)",
        client_industry: "Setor / Indústria",
        what: "O QUE",
        deliverables: "Entregáveis",
        key_messages: "Mensagens Chave",
        who: "QUEM",
        target_audience: "Público-Alvo",
        audience_age: "Faixa Etária",
        audience_characteristics: "Características do Público",
        where: "ONDE",
        distribution_channels: "Canais de Distribuição",
        location: "Localização",
        when: "QUANDO",
        start_date: "Data Início",
        end_date: "Data Término",
        deadlines: "Prazos Importantes",
        why: "POR QUE",
        objectives: "Objetivos Principais",
        goals: "Metas Específicas",
        how: "COMO",
        style: "Estilo Visual",
        tone: "Tom de Voz",
        color_palette: "Paleta de Cores",
        fonts: "Tipografia",
        how_much: "QUANTO",
        budget_range: "Faixa de Orçamento",
        budget_currency: "Moeda",
        budget_notes: "Observações Financeiras",
        how_many: "QUANTOS",
        quantity_items: "Quantidade de Peças / Telas",
        revision_rounds: "Rodadas de Revisão",
        quantity_notes: "Variações e Formatos",
        additional_notes: "Notas Adicionais",
        additional_info: "Informações Adicionais",
        preview_title: "Pré-visualização do Documento A4",
        modal_title: "Preview do PNG (A4)",
        clear: "Limpar Formulário",
        random_briefing: "Briefing Aleatório",
        generate: "Gerar PNG",
        download_pdf: "Baixar PDF",
        download: "Baixar PNG",
        doc_title: "Briefing 5W3H — Planejamento Estratégico",
        created_by: "Desenvolvido por",
        generated_with: "Gerado via",
        page_title: "Briefing 5W3H — Planejamento Estratégico para Projetos Criativos",
        opt_select: "Selecione...",
        opt_branding: "Branding / Identidade Visual",
        opt_print: "Publicidade Impressa",
        opt_social: "Digital / Social Media",
        opt_packaging: "Embalagem",
        opt_web: "Web Design",
        opt_uiux: "UI/UX Design",
        opt_poster: "Poster / Flyer",
        opt_other: "Outro",
        ph_project_name: "Ex: Campanha de Verão 2026 - Resort Sol & Mar",
        ph_project_description: "Descreva o projeto em detalhes...",
        ph_client_name: "Nome completo",
        ph_client_contact: "Email ou telefone",
        ph_client_industry: "Ex: Varejo, Tecnologia, Saúde",
        ph_deliverables: "Arquivos, formatos, quantidades...",
        ph_key_messages: "O que deve ser comunicado...",
        ph_target_audience: "Descrição do público",
        ph_audience_age: "Ex: 18-35 anos",
        ph_audience_characteristics: "Gênero, renda, interesses, valores...",
        ph_distribution_channels: "Onde o projeto será veiculado...",
        ph_location: "Cidade, país, região...",
        ph_deadlines: "Entregas, revisões, aprovações...",
        ph_objectives: "O que se espera alcançar...",
        ph_goals: "Métricas, KPIs, resultados...",
        ph_style: "Minimalista, moderno, clássico...",
        ph_tone: "Formal, descontraído, profissional...",
        ph_color_palette: "Cores principais e secundárias",
        ph_fonts: "Fontes principais e secundárias...",
        ph_budget_range: "Ex: R$ 5.000 - R$ 10.000",
        ph_budget_notes: "Restrições, expectativas...",
        ph_quantity_items: "Ex: 10 posts, 3 banners, 5 páginas...",
        ph_revision_rounds: "Ex: Até 3 rodadas de ajustes",
        ph_quantity_notes: "Desdobramentos de tamanho, idiomas, versões...",
        ph_additional_info: "Qualquer outra informação relevante..." 
    },
    en: {
        subtitle: "Strategic Planning for Creative Projects",
        nav_context: "Project Context",
        nav_client: "Client Information",
        nav_what: "WHAT",
        nav_what_sub: "Deliverables",
        nav_who: "WHO",
        nav_who_sub: "Target Audience",
        nav_where: "WHERE",
        nav_where_sub: "Distribution",
        nav_when: "WHEN",
        nav_when_sub: "Timeline & Deadlines",
        nav_why: "WHY",
        nav_why_sub: "Objectives",
        nav_how: "HOW",
        nav_how_sub: "Style & Direction",
        nav_budget: "HOW MUCH",
        nav_budget_sub: "Budget",
        nav_how_many: "HOW MANY",
        nav_how_many_sub: "Volume & Revisions",
        nav_additional: "Additional Notes",
        desc_context: "Define the project name, type and main description",
        project_context: "Project Context",
        project_name: "Project Name",
        project_type: "Project Type",
        project_description: "Detailed Description",
        client_info: "Client Information",
        client_name: "Client Name",
        client_contact: "Contact (Email/Phone)",
        client_industry: "Industry / Sector",
        what: "WHAT",
        deliverables: "Deliverables",
        key_messages: "Key Messages",
        who: "WHO",
        target_audience: "Target Audience",
        audience_age: "Age Range",
        audience_characteristics: "Audience Characteristics",
        where: "WHERE",
        distribution_channels: "Distribution Channels",
        location: "Location",
        when: "WHEN",
        start_date: "Start Date",
        end_date: "End Date",
        deadlines: "Important Deadlines",
        why: "WHY",
        objectives: "Main Objectives",
        goals: "Specific Goals",
        how: "HOW",
        style: "Visual Style",
        tone: "Tone of Voice",
        color_palette: "Color Palette",
        fonts: "Typography",
        how_much: "HOW MUCH",
        budget_range: "Budget Range",
        budget_currency: "Currency",
        budget_notes: "Financial Notes",
        how_many: "HOW MANY",
        quantity_items: "Number of Assets / Screens",
        revision_rounds: "Revision Rounds",
        quantity_notes: "Variations & Formats",
        additional_notes: "Additional Notes",
        additional_info: "Additional Information",
        preview_title: "A4 Document Live Preview",
        modal_title: "PNG Preview (A4)",
        clear: "Clear Form",
        random_briefing: "Random Briefing",
        generate: "Generate PNG",
        download_pdf: "Download PDF",
        download: "Download PNG",
        doc_title: "5W3H Briefing — Strategic Planning",
        created_by: "Created by",
        generated_with: "Generated with",
        page_title: "5W3H Briefing — Strategic Planning for Creative Projects",
        opt_select: "Select...",
        opt_branding: "Branding / Visual Identity",
        opt_print: "Print Advertising",
        opt_social: "Digital / Social Media",
        opt_packaging: "Packaging",
        opt_web: "Web Design",
        opt_uiux: "UI/UX Design",
        opt_poster: "Poster / Flyer",
        opt_other: "Other",
        ph_project_name: "e.g., Summer Campaign 2026 - Sun & Sea Resort",
        ph_project_description: "Describe the project in detail...",
        ph_client_name: "Full name",
        ph_client_contact: "Email or phone",
        ph_client_industry: "e.g., Retail, Technology, Healthcare",
        ph_deliverables: "Files, formats, quantities...",
        ph_key_messages: "What needs to be communicated...",
        ph_target_audience: "Audience description",
        ph_audience_age: "e.g., 18-35 years old",
        ph_audience_characteristics: "Gender, income, interests, values...",
        ph_distribution_channels: "Where the project will be published...",
        ph_location: "City, country, region...",
        ph_deadlines: "Deliveries, revisions, approvals...",
        ph_objectives: "What you expect to achieve...",
        ph_goals: "Metrics, KPIs, results...",
        ph_style: "Minimalist, modern, classic...",
        ph_tone: "Formal, casual, professional...",
        ph_color_palette: "Primary and secondary colors",
        ph_fonts: "Primary and secondary fonts...",
        ph_budget_range: "e.g., $1,000 - $2,500",
        ph_budget_notes: "Constraints, expectations...",
        ph_quantity_items: "e.g., 10 posts, 3 banners, 5 pages...",
        ph_revision_rounds: "e.g., Up to 3 revision rounds",
        ph_quantity_notes: "Size variations, languages, versions...",
        ph_additional_info: "Any other relevant information..." 
    }
};

const SECTION_SCHEMA = [
    { id: 'sec-context', key: 'project_context', num: '01', fields: ['project_name', 'project_type', 'project_description'] },
    { id: 'sec-client', key: 'client_info', num: '02', fields: ['client_name', 'client_contact', 'client_industry'] },
    { id: 'sec-what', key: 'what', num: '03', fields: ['deliverables', 'key_messages'] },
    { id: 'sec-who', key: 'who', num: '04', fields: ['target_audience', 'audience_age', 'audience_characteristics'] },
    { id: 'sec-where', key: 'where', num: '05', fields: ['distribution_channels', 'location'] },
    { id: 'sec-when', key: 'when', num: '06', fields: ['start_date', 'end_date', 'deadlines'] },
    { id: 'sec-why', key: 'why', num: '07', fields: ['objectives', 'goals'] },
    { id: 'sec-how', key: 'how', num: '08', fields: ['style', 'tone', 'color_palette', 'fonts'] },
    { id: 'sec-budget', key: 'how_much', num: '09', fields: ['budget_range', 'budget_currency', 'budget_notes'] },
    { id: 'sec-how-many', key: 'how_many', num: '10', fields: ['quantity_items', 'revision_rounds', 'quantity_notes'] },
    { id: 'sec-additional', key: 'additional_notes', num: '11', fields: ['additional_info'] }
];

const form = document.getElementById('briefing-form');
const navItems = document.querySelectorAll('.nav-item');
const clearBtn = document.getElementById('btn-clear');
const generateBtn = document.getElementById('btn-generate');
const pdfBtn = document.getElementById('btn-pdf');
const modal = document.getElementById('preview-modal');
const modalClose = document.getElementById('modal-close');
const downloadBtn = document.getElementById('btn-download');
const previewContainer = document.getElementById('preview-container');
const livePreviewBody = document.getElementById('live-preview-body');

function detectUserLanguage() {
    const browserLang = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
    return browserLang.startsWith('pt') ? 'pt' : 'en';
}

let currentLang = detectUserLanguage();
let generatedCanvas = null;

function init() {
    updateLanguage();
    updateLivePreviewAndStatus();
    setupEventListeners();
    setupScrollSpy();
}

function updateLanguage() {
    const t = translations[currentLang];
    document.documentElement.lang = currentLang === 'pt' ? 'pt-BR' : 'en';
    if (t.page_title) document.title = t.page_title;

    document.querySelectorAll('[data-key]').forEach(el => {
        const key = el.dataset.key;
        if (t[key]) {
            el.textContent = t[key];
        }
    });

    document.querySelectorAll('[data-placeholder]').forEach(el => {
        const key = el.dataset.placeholder;
        if (t[key]) {
            el.setAttribute('placeholder', t[key]);
        }
    });

    updateLivePreviewAndStatus();
}

function updateLivePreviewAndStatus() {
    const t = translations[currentLang];
    const formData = new FormData(form);
    let html = '';

    SECTION_SCHEMA.forEach(sec => {
        let hasContent = false;
        let fieldsHtml = '';

        sec.fields.forEach(fieldKey => {
            const val = (formData.get(fieldKey) || '').toString().trim();
            if (val && fieldKey !== 'budget_currency') {
                hasContent = true;
            }
            if (val) {
                fieldsHtml += `<div class="mini-field"><strong>${t[fieldKey]}:</strong> ${escapeHtml(val)}</div>`;
            }
        });

        const navEl = document.querySelector(`.nav-item[data-target="${sec.id}"]`);
        if (navEl) {
            navEl.classList.toggle('filled', hasContent);
        }

        if (fieldsHtml) {
            html += `<div class="mini-sec"><div class="mini-sec-title">${sec.num}. ${t[sec.key]}</div>${fieldsHtml}</div>`;
        }
    });

    livePreviewBody.innerHTML = html || `<p style="color:#94a3b8;text-align:center;margin-top:40px;">${currentLang === 'pt' ? 'Preencha os campos para visualizar aqui.' : 'Fill in the fields to preview here.'}</p>`;
}

function escapeHtml(text) {
    return text.replace(/[&<>"']/g, ch => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[ch]);
}

function setupEventListeners() {
    form.addEventListener('input', updateLivePreviewAndStatus);
    form.addEventListener('change', updateLivePreviewAndStatus);

    if (clearBtn) clearBtn.addEventListener('click', clearForm);
    if (generateBtn) generateBtn.addEventListener('click', generatePNG);
    if (pdfBtn) pdfBtn.addEventListener('click', exportUniversalPDF);
    if (downloadBtn) downloadBtn.addEventListener('click', downloadPNG);

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navItems.forEach(n => n.classList.remove('active'));
            item.classList.add('active');
        });
    });

    if (modalClose && modal) modalClose.addEventListener('click', () => modal.classList.remove('active'));
    if (modal) modal.addEventListener('click', (e) => {
        if (e.target === modal) if (modal) modal.classList.remove('active');
    });
}

function setupScrollSpy() {
    const sections = document.querySelectorAll('.form-section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navItems.forEach(item => {
                    item.classList.toggle('active', item.dataset.target === id);
                });
            }
        });
    }, { rootMargin: '-25% 0px -60% 0px', threshold: 0 });

    sections.forEach(sec => observer.observe(sec));
}

function clearForm() {
    form.reset();
    updateLanguage();
    if (modal) modal.classList.remove('active');
    generatedCanvas = null;
    previewContainer.innerHTML = '';
}

function wrapText(ctx, text, maxWidth) {
    const paragraphs = text.split('\n');
    const lines = [];
    for (const paragraph of paragraphs) {
        const words = paragraph.split(' ');
        let currentLine = '';
        for (const word of words) {
            const testLine = currentLine ? `${currentLine} ${word}` : word;
            if (ctx.measureText(testLine).width > maxWidth && currentLine) {
                lines.push(currentLine);
                currentLine = word;
            } else {
                currentLine = testLine;
            }
        }
        lines.push(currentLine);
    }
    return lines;
}

function buildCanvasFromForm(formData) {
    const t = translations[currentLang];
    const width = CONFIG.canvas_width; // 1240px (A4 @ 150 DPI)
    const pad = 44; // Margem lateral equilibrada (~7.5mm em escala A4)
    const contentWidth = width - pad * 2;
    const innerWidth = contentWidth - 32;

    const BODY_FONT = 14;
    const LINE_HEIGHT = 19;
    const FIELD_GAP = 4;
    const HEADER_BAND = 32;
    const SEC_GAP = 10;

    const tempCanvas = document.createElement('canvas');
    const tempCtx = tempCanvas.getContext('2d');
    tempCtx.font = `400 ${BODY_FONT}px ${CONFIG.font_family}`;

    let estimatedHeight = pad + 68;
    const preparedSections = SECTION_SCHEMA.map(sec => {
        let secHeight = HEADER_BAND + 12;
        const items = sec.fields.map(fieldKey => {
            const label = t[fieldKey];
            const rawValue = (formData.get(fieldKey) || '').toString().trim() || CONFIG.n_a_text;
            const lines = wrapText(tempCtx, `${label}: ${rawValue}`, innerWidth);
            secHeight += lines.length * LINE_HEIGHT + FIELD_GAP;
            return { label, lines };
        });
        secHeight += 6;
        estimatedHeight += secHeight + SEC_GAP;
        return { ...sec, title: t[sec.key], items, height: secHeight };
    });

    const totalHeight = Math.max(CONFIG.canvas_height, estimatedHeight + pad + 28);

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = totalHeight;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, totalHeight);

    // Cabeçalho executivo compacto
    let currentY = pad;
    ctx.fillStyle = CONFIG.primary_color;
    ctx.font = `700 28px ${CONFIG.font_family}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Briefing 5W3H', pad, currentY);

    ctx.fillStyle = CONFIG.secondary_color;
    ctx.font = `400 14px ${CONFIG.font_family}`;
    ctx.fillText(t.subtitle, pad, currentY + 33);

    currentY += 56;
    ctx.strokeStyle = CONFIG.primary_color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pad, currentY);
    ctx.lineTo(width - pad, currentY);
    ctx.stroke();

    currentY += 14;

    // Seções com escala proporcional de documento profissional
    for (const sec of preparedSections) {
        ctx.fillStyle = CONFIG.background_color;
        ctx.fillRect(pad, currentY, contentWidth, sec.height);
        ctx.strokeStyle = CONFIG.border_color;
        ctx.lineWidth = 1;
        ctx.strokeRect(pad, currentY, contentWidth, sec.height);

        ctx.fillStyle = CONFIG.primary_color;
        ctx.fillRect(pad + 14, currentY + 8, 28, 19);
        ctx.fillStyle = '#ffffff';
        ctx.font = `700 11px ${CONFIG.font_family}`;
        ctx.textAlign = 'center';
        ctx.fillText(sec.num, pad + 28, currentY + 12);

        ctx.fillStyle = CONFIG.primary_color;
        ctx.font = `700 13px ${CONFIG.font_family}`;
        ctx.textAlign = 'left';
        ctx.fillText(sec.title.toUpperCase(), pad + 50, currentY + 11);

        ctx.strokeStyle = CONFIG.border_color;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(pad + 14, currentY + 32);
        ctx.lineTo(width - pad - 14, currentY + 32);
        ctx.stroke();

        let fieldY = currentY + 40;
        ctx.fillStyle = CONFIG.text_color;
        ctx.font = `400 ${BODY_FONT}px ${CONFIG.font_family}`;
        for (const item of sec.items) {
            for (const line of item.lines) {
                ctx.fillText(line, pad + 14, fieldY);
                fieldY += LINE_HEIGHT;
            }
            fieldY += FIELD_GAP;
        }

        currentY += sec.height + SEC_GAP;
    }

    // Rodapé compacto na base do documento
    const footerY = Math.max(currentY + 6, totalHeight - pad - 16);
    ctx.strokeStyle = CONFIG.border_color;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad, footerY - 8);
    ctx.lineTo(width - pad, footerY - 8);
    ctx.stroke();

    ctx.fillStyle = CONFIG.secondary_color;
    ctx.font = `500 11px ${CONFIG.font_family}`;
    ctx.textAlign = 'center';
    ctx.fillText(`${t.generated_with} Briefing 5W3H • Luccas Magalhães Bezerra • luccasmagal@gmail.com`, width / 2, footerY);

    return canvas;
}

function generatePNG() {
    const formData = new FormData(form);
    generatedCanvas = buildCanvasFromForm(formData);

    generatedCanvas.style.maxWidth = '100%';
    generatedCanvas.style.height = 'auto';
    generatedCanvas.style.borderRadius = '8px';
    generatedCanvas.style.boxShadow = '0 10px 15px -3px rgba(0,0,0,0.1)';

    previewContainer.innerHTML = '';
    previewContainer.style.display = 'flex';
    previewContainer.style.justifyContent = 'center';
    previewContainer.appendChild(generatedCanvas);

    modal.classList.add('active');
}

function downloadPNG() {
    if (!generatedCanvas) return;
    const link = document.createElement('a');
    link.download = `briefing-5w3h-${currentLang}.png`;
    link.href = generatedCanvas.toDataURL('image/png', 1.0);
    link.click();
}

document.addEventListener('DOMContentLoaded', init);


// Barra de progresso de leitura/preenchimento na topbar
window.addEventListener('scroll', () => {
    const bar = document.getElementById('scroll-progress');
    if (!bar) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    bar.style.width = `${pct}%`;
}, { passive: true });

// Tema automático por período do dia (Escuro das 18:00 às 05:59)
function applyAutoTheme() {
    const hour = new Date().getHours();
    const isNight = hour >= 18 || hour < 6;
    document.documentElement.setAttribute('data-theme', isNight ? 'dark' : 'light');
}

applyAutoTheme();
setInterval(applyAutoTheme, 60 * 1000); // Reavalia a cada minuto caso o usuário fique com a aba aberta

// Scroll Reveal elegante para as seções do formulário
function setupScrollReveal() {
    const sections = document.querySelectorAll('.form-section');
    if (!sections.length) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px'
    });

    sections.forEach((sec, index) => {
        sec.classList.add('reveal-pending');
        // Primeira seção (e segunda se já estiver no viewport) entra imediatamente com fade suave
        if (index === 0) {
            requestAnimationFrame(() => {
                setTimeout(() => sec.classList.add('reveal-visible'), 60);
            });
        } else {
            revealObserver.observe(sec);
        }
    });
}

document.addEventListener('DOMContentLoaded', setupScrollReveal);

// Intro / Loading Screen Elegante (v3.3)
function runIntroLoader() {
    const loader = document.getElementById('intro-loader');
    if (!loader) return;

    const subtitleEl = document.getElementById('intro-subtitle');
    const metaEl = document.getElementById('intro-meta');
    const isPt = (typeof currentLang !== 'undefined' ? currentLang : 'pt') === 'pt';

    if (subtitleEl) {
        subtitleEl.textContent = isPt
            ? 'Planejamento Estratégico para Projetos Criativos'
            : 'Strategic Planning for Creative Projects';
    }
    if (metaEl) {
        metaEl.textContent = isPt
            ? 'Preparando ambiente de trabalho...'
            : 'Preparing workspace...';
    }

    document.body.classList.add('is-loading');

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reducedMotion ? 250 : 1900;

    setTimeout(() => {
        loader.classList.add('is-hidden');
        document.body.classList.remove('is-loading');
        setTimeout(() => {
            loader.remove();
        }, 750);
    }, duration);
}

document.addEventListener('DOMContentLoaded', runIntroLoader);

// ==========================================================================
// v4.0 — Progresso Real, Toast de Feedback & Auto-Save Local
// ==========================================================================
const STORAGE_KEY = 'briefing_5w3h_draft_v4';

function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function updateCompletionIndicator() {
    const total = SECTION_SCHEMA.length;
    const filled = document.querySelectorAll('.nav-item.filled').length;
    const pct = Math.round((filled / total) * 100);
    const textEl = document.getElementById('completion-text');
    const fillEl = document.getElementById('completion-fill');
    const isPt = currentLang === 'pt';

    if (textEl) {
        textEl.textContent = isPt ? `${filled}/${total} seções` : `${filled}/${total} sections`;
    }
    if (fillEl) {
        fillEl.style.width = `${pct}%`;
    }
}

function saveDraft() {
    if (!form) return;
    const data = {};
    new FormData(form).forEach((value, key) => {
        data[key] = value;
    });
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {}
}

function loadDraft() {
    if (!form) return;
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const data = JSON.parse(raw);
        Object.entries(data).forEach(([key, value]) => {
            const field = form.elements.namedItem(key);
            if (field && value !== undefined && value !== null) {
                field.value = value;
            }
        });
    } catch (e) {}
}

// Conecta ao ciclo existente de forma limpa
const _origUpdateLive = updateLivePreviewAndStatus;
updateLivePreviewAndStatus = function() {
    _origUpdateLive();
    updateCompletionIndicator();
    saveDraft();
};

const _origClearForm = clearForm;
clearForm = function() {
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
    _origClearForm();
    updateCompletionIndicator();
    showToast(currentLang === 'pt' ? 'Formulário limpo com sucesso.' : 'Form cleared.');
};

const _origDownloadPNG = downloadPNG;
downloadPNG = function() {
    _origDownloadPNG();
    showToast(currentLang === 'pt' ? 'PNG em alta resolução baixado!' : 'High-res PNG downloaded!');
};

document.addEventListener('DOMContentLoaded', () => {
    loadDraft();
    updateLivePreviewAndStatus();
});

// ==========================================================================
// v6.2 — Gerador de Briefing Aleatório (preenche tudo, exceto Notas Adicionais)
// ==========================================================================
const RANDOM_BRIEFING_PRESETS = {
    pt: [
        {
            project_name: "Rebranding Linha Urbana — Café Torra Sul",
            project_type: "Branding / Identidade Visual",
            project_description: "Renovação completa da identidade visual para a linha de cafés especiais em grãos e moído, buscando presença moderna em gôndolas e no e-commerce.",
            client_name: "Mariana Costa",
            client_contact: "mariana@torrasul.com.br • (44) 99812-3456",
            client_industry: "Alimentos & Bebidas",
            deliverables: "Logo principal e variações, paleta de cores, tipografia, manual de marca (PDF) e 4 rótulos de embalagem.",
            key_messages: "Café artesanal de origem controlada, torra fresca e sabor equilibrado para o dia a dia.",
            target_audience: "Consumidores urbanos apaixonados por café especial",
            audience_age: "25–42 anos",
            audience_characteristics: "Renda média-alta, valorizam produtos locais, design limpo e praticidade no preparo.",
            distribution_channels: "Instagram, site próprio, Mercado Livre e cafeterias parceiras.",
            location: "Sul e Sudeste do Brasil",
            start_date: "2027-01-12",
            end_date: "2027-02-26",
            deadlines: "Apresentação de conceitos: 22/01 • Ajustes: 05/02 • Arquivos finais: 26/02.",
            objectives: "Reposicionar a marca como referência em café especial acessível e aumentar a percepção de valor.",
            goals: "+30% de conversão nas páginas de produto e padronização de toda a comunicação visual.",
            style: "Minimalista, editorial, orgânico e sofisticado",
            tone: "Acolhedor, direto e confiante",
            color_palette: "Preto carvão (#18181b), bege areia (#e7e0d2) e verde oliva escuro (#3f4a3c)",
            fonts: "Playfair Display para títulos e Inter para textos corridos.",
            budget_range: "R$ 6.500 - R$ 9.000",
            budget_currency: "BRL",
            budget_notes: "Pagamento 50% na aprovação do briefing e 50% na entrega final.",
            quantity_items: "1 manual de marca, 4 rótulos e 6 templates para redes sociais.",
            revision_rounds: "Até 3 rodadas de revisão incluídas.",
            quantity_notes: "Arquivos finais em PDF/X-1a (CMYK) para gráfica e PNG/SVG para digital."
        },
        {
            project_name: "Campanha de Lançamento — App FinUp",
            project_type: "Digital / Social Media",
            project_description: "Série de peças digitais para o lançamento do novo aplicativo de controle financeiro pessoal focado em autônomos e freelancers.",
            client_name: "Rafael Oliveira",
            client_contact: "rafael@finup.app • (11) 98765-4321",
            client_industry: "Tecnologia / Fintech",
            deliverables: "Kit de lançamento com carrosséis educativos, banners para loja de apps e criativos de tráfego pago.",
            key_messages: "Controle seu fluxo de caixa em 2 minutos por dia, sem planilhas complexas.",
            target_audience: "Profissionais autônomos, freelancers e MEIs",
            audience_age: "22–38 anos",
            audience_characteristics: "Conectados, lidam com renda variável e buscam clareza financeira pelo celular.",
            distribution_channels: "Instagram, LinkedIn, TikTok, Google Play e App Store.",
            location: "Brasil (nacional)",
            start_date: "2027-01-18",
            end_date: "2027-02-14",
            deadlines: "KV principal: 25/01 • Lote de posts: 04/02 • Entrega total: 14/02.",
            objectives: "Gerar reconhecimento de marca e impulsionar os primeiros 10 mil downloads.",
            goals: "CTR acima de 2,5% nos anúncios e taxa de instalação superior a 18%.",
            style: "Moderno, alto contraste, geométrico e objetivo",
            tone: "Prático, inteligente e sem jargões bancários",
            color_palette: "Grafite (#0f172a), branco puro (#ffffff) e verde esmeralda (#10b981)",
            fonts: "Plus Jakarta Sans e Inter.",
            budget_range: "R$ 4.000 - R$ 5.800",
            budget_currency: "BRL",
            budget_notes: "Verba exclusiva para criação; mídia paga gerenciada internamente.",
            quantity_items: "12 posts (feed/carrossel), 6 stories e 5 banners estáticos.",
            revision_rounds: "Até 2 rodadas de revisão por lote.",
            quantity_notes: "Desdobramentos em 1080×1080, 1080×1350 e 1080×1920."
        },
        {
            project_name: "Landing Page Institucional — Clínica Vértice",
            project_type: "Web Design",
            project_description: "Criação do layout responsivo e direção visual para a nova página de agendamento de consultas e apresentação das especialidades da clínica.",
            client_name: "Dr. Henrique Almeida",
            client_contact: "contato@clinicavertice.com.br • (41) 99123-7788",
            client_industry: "Saúde & Bem-estar",
            deliverables: "Wireframe, design UI desktop e mobile (Figma) e guia de componentes.",
            key_messages: "Atendimento humanizado, diagnóstico preciso e agendamento rápido online.",
            target_audience: "Pacientes adultos e famílias buscando atendimento especializado",
            audience_age: "30–60 anos",
            audience_characteristics: "Priorizam credibilidade, clareza de informações e facilidade para agendar pelo WhatsApp.",
            distribution_channels: "Site oficial, Google Ads e link da bio no Instagram.",
            location: "Curitiba e Região Metropolitana - PR",
            start_date: "2027-02-01",
            end_date: "2027-03-05",
            deadlines: "Wireframe: 08/02 • Layout desktop: 19/02 • Mobile + handoff: 05/03.",
            objectives: "Transmitir autoridade médica e facilitar o primeiro contato do paciente.",
            goals: "Aumentar em 40% os agendamentos vindos da busca orgânica.",
            style: "Limpo, sereno, arquitetônico e confiável",
            tone: "Respeitoso, claro e acolhedor",
            color_palette: "Azul petróleo (#164e63), cinza gelo (#f4f4f5) e branco (#ffffff)",
            fonts: "Montserrat para títulos e Inter para leitura.",
            budget_range: "R$ 5.500 - R$ 8.000",
            budget_currency: "BRL",
            budget_notes: "Inclui apenas design UI/UX; desenvolvimento em etapa posterior.",
            quantity_items: "1 landing page completa com 7 seções (versões desktop e mobile).",
            revision_rounds: "Até 3 rodadas de ajustes.",
            quantity_notes: "Handoff organizado com assets em SVG e WebP otimizados."
        }
    ],
    en: [
        {
            project_name: "Urban Line Rebranding — South Roast Coffee",
            project_type: "Branding / Visual Identity",
            project_description: "Full visual identity refresh for a specialty whole-bean and ground coffee line targeting modern retail shelves and e-commerce.",
            client_name: "Claire Bennett",
            client_contact: "claire@southroast.co • +1 (415) 555-0194",
            client_industry: "Food & Beverage",
            deliverables: "Primary logo and variants, color palette, typography, brand guidelines (PDF), and 4 packaging labels.",
            key_messages: "Small-batch single-origin coffee roasted fresh for everyday balance.",
            target_audience: "Urban specialty coffee enthusiasts",
            audience_age: "25–42",
            audience_characteristics: "Mid-to-high income, value local craft, clean design, and convenient brewing.",
            distribution_channels: "Instagram, DTC website, Amazon, and partner cafés.",
            location: "United States (West Coast)",
            start_date: "2027-01-12",
            end_date: "2027-02-26",
            deadlines: "Concept deck: Jan 22 • Revisions: Feb 05 • Final files: Feb 26.",
            objectives: "Reposition the brand as an accessible specialty coffee leader.",
            goals: "+30% product page conversion and unified visual consistency.",
            style: "Minimalist, editorial, organic, and refined",
            tone: "Warm, straightforward, and confident",
            color_palette: "Charcoal (#18181b), warm sand (#e7e0d2), and deep olive (#3f4a3c)",
            fonts: "Playfair Display for headlines and Inter for body copy.",
            budget_range: "$3,500 - $5,000",
            budget_currency: "USD",
            budget_notes: "50% upfront on approval, 50% on final delivery.",
            quantity_items: "1 brand book, 4 packaging labels, and 6 social templates.",
            revision_rounds: "Up to 3 revision rounds included.",
            quantity_notes: "Print-ready CMYK PDFs plus PNG/SVG digital exports."
        }
    ]
};

function fillRandomBriefing() {
    if (!form) return;
    const pool = RANDOM_BRIEFING_PRESETS[currentLang] || RANDOM_BRIEFING_PRESETS.pt;
    const preset = pool[Math.floor(Math.random() * pool.length)];

    Object.entries(preset).forEach(([key, value]) => {
        if (key === 'additional_info') return; // Nunca preenche Notas Adicionais
        const field = form.elements.namedItem(key);
        if (field) {
            field.value = value;
        }
    });

    // Garante que Notas Adicionais permaneça limpa/inalterada
    const notesField = form.elements.namedItem('additional_info');
    if (notesField) notesField.value = '';

    updateLivePreviewAndStatus();
    if (typeof showToast === 'function') {
        showToast(currentLang === 'pt'
            ? 'Briefing aleatório preenchido (Notas mantidas vazias).'
            : 'Random briefing filled (Notes left blank).');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const randomBtn = document.getElementById('btn-random');
    if (randomBtn) {
        randomBtn.addEventListener('click', fillRandomBriefing);
    }
});

// ==========================================================================
// v6.3 — Gerador de Documento PDF Universal (Interface Editorial Limpa)
// ==========================================================================
function buildPrintDocumentHTML() {
    const t = translations[currentLang];
    const formData = new FormData(form);
    const today = new Date().toLocaleDateString(currentLang === 'pt' ? 'pt-BR' : 'en-US');
    const projectName = (formData.get('project_name') || '').toString().trim();

    let sectionsHtml = '';
    SECTION_SCHEMA.forEach(sec => {
        let fieldsHtml = '';
        sec.fields.forEach(fieldKey => {
            const rawVal = (formData.get(fieldKey) || '').toString().trim();
            const isFull = sec.fields.length === 1 ||
                ['project_description', 'audience_characteristics', 'distribution_channels',
                 'deadlines', 'objectives', 'goals', 'fonts', 'budget_notes',
                 'quantity_notes', 'additional_info'].includes(fieldKey);
            const valueHtml = rawVal
                ? `<div class="pdf-value">${escapeHtml(rawVal)}</div>`
                : `<div class="pdf-value is-empty">${currentLang === 'pt' ? 'Não informado' : 'Not provided'}</div>`;
            fieldsHtml += `
                <div class="pdf-field ${isFull ? 'pdf-field-full' : ''}">
                    <div class="pdf-label">${t[fieldKey]}</div>
                    ${valueHtml}
                </div>`;
        });

        sectionsHtml += `
            <section class="pdf-section">
                <div class="pdf-section-head">
                    <span class="pdf-sec-num">${sec.num}</span>
                    <span class="pdf-sec-title">${t[sec.key]}</span>
                </div>
                <div class="pdf-grid">${fieldsHtml}</div>
            </section>`;
    });

    return `
        <header class="pdf-header">
            <div class="pdf-brand">
                <h1>Briefing 5W3H</h1>
                <p>${t.subtitle}</p>
            </div>
            <div class="pdf-meta">
                ${projectName ? `<div><strong>${escapeHtml(projectName)}</strong></div>` : ''}
                <div>${currentLang === 'pt' ? 'Emitido em' : 'Issued on'}: ${today}</div>
            </div>
        </header>
        <main>${sectionsHtml}</main>
        <footer class="pdf-footer">
            <span>${t.generated_with} <strong>Briefing 5W3H</strong></span>
            <span>Luccas Magalhães Bezerra • luccasmagal@gmail.com</span>
        </footer>
    `;
}

function exportUniversalPDF() {
    const container = document.getElementById('print-document');
    if (container) {
        container.innerHTML = buildPrintDocumentHTML();
    }
    window.print();
}

// Atualiza o documento de impressão automaticamente caso o usuário aperte Ctrl+P
window.addEventListener('beforeprint', () => {
    const container = document.getElementById('print-document');
    if (container) {
        container.innerHTML = buildPrintDocumentHTML();
    }
});

// ==========================================================================
// v6.4 — Spotlight Interativo Sutil no Plano de Fundo
// ==========================================================================
(function initAmbientSpotlight() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return; // Ignora em touch

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.35;
    let ticking = false;

    window.addEventListener('pointermove', (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(() => {
                document.documentElement.style.setProperty('--mouse-x', `${targetX}px`);
                document.documentElement.style.setProperty('--mouse-y', `${targetY}px`);
                ticking = false;
            });
        }
    }, { passive: true });
})();
