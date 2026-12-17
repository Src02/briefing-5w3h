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
// ==========================================================================
// v6.5 — Motor Combinatório Procedural + Hook Pronto para IA Externa
// ==========================================================================
const PROCEDURAL_BANK = {
    pt: {
        projectPrefixes: [
            "Rebranding Completo", "Campanha de Lançamento", "Redesign de Interface",
            "Identidade Visual", "Linha de Embalagens", "Landing Page de Conversão",
            "Kit de Mídia Social", "Direção de Arte Sazonal", "Manual de Marca",
            "Sistema Visual e UI"
        ],
        sectors: [
            {
                sector: "Alimentos & Bebidas",
                brands: ["Torra Sul", "Forno Nobre", "Grão & Folha", "Cervejaria Aurora", "Mel da Serra"],
                projectTypes: ["Branding / Identidade Visual", "Embalagem", "Digital / Social Media"],
                audience: "Consumidores urbanos interessados em produtos artesanais",
                characteristics: "Valorizam origem, ingredientes selecionados, embalagens limpas e compra prática pelo celular.",
                deliverables: "Logo principal e variações, paleta de cores, rótulos de embalagem e guia de aplicação.",
                messages: "Qualidade artesanal de origem controlada, frescor e presença marcante no dia a dia.",
                channels: "Instagram, e-commerce próprio, Mercado Livre e pontos de venda parceiros."
            },
            {
                sector: "Tecnologia / Fintech",
                brands: ["FinUp", "NuvemPay", "Kora Labs", "PulseData", "SaldoClaro"],
                projectTypes: ["UI/UX Design", "Web Design", "Digital / Social Media"],
                audience: "Profissionais autônomos, freelancers e PMEs digitais",
                characteristics: "Conectados, buscam produtividade, clareza financeira e interfaces diretas sem fricção.",
                deliverables: "Fluxo de telas no Figma, sistema de componentes, banners de app store e criativos de aquisição.",
                messages: "Simplicidade, controle total em poucos cliques e segurança sem burocracia.",
                channels: "Google Play, App Store, LinkedIn, Instagram e campanhas de tráfego pago."
            },
            {
                sector: "Saúde & Bem-estar",
                brands: ["Clínica Vértice", "Studio Equilíbrio", "Instituto Plena", "Sora Odonto", "Vida em Movimento"],
                projectTypes: ["Web Design", "Branding / Identidade Visual", "Publicidade Impressa"],
                audience: "Adultos e famílias em busca de atendimento especializado",
                characteristics: "Priorizam credibilidade, acolhimento, clareza nas informações e agendamento rápido.",
                deliverables: "Landing page responsiva (desktop/mobile), papelaria institucional e templates educativos.",
                messages: "Atendimento humanizado, diagnóstico preciso e cuidado contínuo em todas as etapas.",
                channels: "Site oficial, Google Ads, WhatsApp Business e perfil no Instagram."
            },
            {
                sector: "Arquitetura & Interiores",
                brands: ["Atelier Linha", "Casa Concreto", "Forma Sul", "Norte Arquitetura", "Estúdio Terra"],
                projectTypes: ["Branding / Identidade Visual", "Web Design", "Poster / Flyer"],
                audience: "Clientes residenciais e comerciais de médio e alto padrão",
                characteristics: "Apreciam estética atemporal, materiais naturais, fotografia autoral e atenção ao detalhe.",
                deliverables: "Identidade visual minimalista, portfólio digital, apresentação comercial em PDF e cartões de visita.",
                messages: "Espaços funcionais que traduzem identidade, luz natural e sofisticação silenciosa.",
                channels: "Instagram, Pinterest, site portfólio e apresentações presenciais."
            },
            {
                sector: "Moda Sustentável",
                brands: ["Trama Livre", "Algodão Cru", "Vento Norte", "Corpo & Fibra", "Atelier Briz"],
                projectTypes: ["Branding / Identidade Visual", "Digital / Social Media", "Embalagem"],
                audience: "Público jovem-adulto adepto do consumo consciente",
                characteristics: "Buscam durabilidade, design versátil, transparência na produção e estilo minimalista.",
                deliverables: "Tag e embalagem ecológica, lookbook digital, carrosséis de coleção e banners para loja virtual.",
                messages: "Peças atemporais feitas para durar, com baixo impacto e máxima elegância.",
                channels: "Instagram, TikTok, e-commerce próprio e feiras autorais."
            }
        ],
        firstNames: ["Mariana", "Rafael", "Camila", "Henrique", "Beatriz", "Lucas", "Fernanda", "Gabriel", "Juliana", "Eduardo"],
        lastNames: ["Costa", "Oliveira", "Almeida", "Nogueira", "Ribeiro", "Mendes", "Freitas", "Cardoso", "Barbosa", "Teixeira"],
        locations: [
            "Maringá e Região - PR", "Curitiba - PR", "São Paulo - SP",
            "João Pessoa - PB", "Sul e Sudeste do Brasil", "Brasil (nacional)",
            "Florianópolis - SC", "Belo Horizonte - MG"
        ],
        ages: ["18–32 anos", "22–38 anos", "25–42 anos", "28–48 anos", "30–60 anos"],
        styles: [
            "Minimalista, editorial, alto contraste e tipográfico",
            "Moderno, geométrico, limpo e objetivo",
            "Orgânico, sofisticado, leve e atemporal",
            "Arquitetônico, sóbrio, estruturado e confiável",
            "Contemporâneo, modular e com foco em legibilidade"
        ],
        tones: [
            "Direto, confiante e profissional",
            "Acolhedor, claro e humano",
            "Sofisticado, sereno e objetivo",
            "Prático, inteligente e sem jargões"
        ],
        palettes: [
            "Preto carvão (#18181b), branco puro (#ffffff) e cinza pedra (#71717a)",
            "Azul petróleo (#164e63), gelo (#f4f4f5) e grafite (#0f172a)",
            "Verde oliva escuro (#3f4a3c), bege areia (#e7e0d2) e off-white (#fafaf9)",
            "Grafite (#0f172a), branco (#ffffff) e verde esmeralda (#10b981)",
            "Terracota suave (#9a4a3a), creme (#f5f0e8) e preto (#111111)"
        ],
        fonts: [
            "Playfair Display para títulos e Inter para textos corridos.",
            "Plus Jakarta Sans para títulos e Inter para leitura.",
            "Montserrat para destaques e Inter para corpo de texto.",
            "DM Serif Display para manchetes e Inter para interface.",
            "Inter em diferentes pesos para máxima sobriedade e precisão."
        ],
        budgets: [
            { range: "R$ 2.800 - R$ 4.200", notes: "Pagamento em 2 parcelas: 50% na aprovação e 50% na entrega final." },
            { range: "R$ 4.500 - R$ 6.800", notes: "Verba exclusiva para criação; produção gráfica ou mídia paga à parte." },
            { range: "R$ 6.500 - R$ 9.500", notes: "Possibilidade de aditivo caso haja expansão de escopo ou novos formatos." },
            { range: "R$ 8.000 - R$ 12.000", notes: "Inclui direção de arte, entregas editáveis e suporte no handoff." }
        ],
        objectives: [
            "Aumentar a percepção de valor da marca e profissionalizar toda a comunicação visual.",
            "Gerar reconhecimento rápido e elevar a taxa de conversão nos canais digitais.",
            "Unificar a identidade entre ponto de venda, redes sociais e site oficial.",
            "Posicionar a empresa como referência contemporânea e confiável no seu segmento."
        ],
        goals: [
            "+25% de conversão nas páginas de produto e maior consistência visual.",
            "Reduzir em 30% o tempo de aprovação de novas peças com um sistema modular.",
            "Elevar o engajamento orgânico em 40% nos primeiros 90 dias após o lançamento.",
            "Padronizar 100% dos materiais comerciais e digitais até o fim do trimestre."
        ],
        quantities: [
            "1 kit principal + 6 templates editáveis + 4 peças de apoio.",
            "10 posts (feed/carrossel), 5 stories e 3 banners estáticos.",
            "1 landing page com 7 seções (desktop e mobile) + guia de estilo.",
            "1 manual de marca (PDF), 3 aplicações principais e papelaria básica."
        ],
        revisions: [
            "Até 2 rodadas de revisão incluídas.",
            "Até 3 rodadas de ajustes consolidados por etapa.",
            "Até 3 rodadas de revisão; alterações extras orçadas à parte."
        ],
        quantityNotes: [
            "Arquivos finais em PDF/X-1a (CMYK) para gráfica e PNG/SVG para digital.",
            "Desdobramentos em 1080×1080, 1080×1350 e 1080×1920.",
            "Handoff organizado com assets em SVG, PNG em alta e WebP otimizado."
        ]
    },
    en: {
        projectPrefixes: [
            "Full Rebranding", "Launch Campaign", "Interface Redesign",
            "Visual Identity", "Packaging Line", "Conversion Landing Page",
            "Social Media Kit", "Brand Guidelines"
        ],
        sectors: [
            {
                sector: "Food & Beverage",
                brands: ["South Roast", "Grain & Leaf", "Aurora Bakery", "Peak Honey"],
                projectTypes: ["Branding / Visual Identity", "Packaging", "Digital / Social Media"],
                audience: "Urban specialty food and coffee lovers",
                characteristics: "Value local origin, clean packaging, and everyday convenience.",
                deliverables: "Primary logo, variants, color palette, packaging labels, and brand guide.",
                messages: "Small-batch craft quality designed for everyday balance.",
                channels: "Instagram, DTC website, Amazon, and partner stores."
            },
            {
                sector: "Technology / Fintech",
                brands: ["FinUp", "CloudPay", "Kora Labs", "PulseData"],
                projectTypes: ["UI/UX Design", "Web Design", "Digital / Social Media"],
                audience: "Freelancers, solo founders, and digital SMBs",
                characteristics: "Connected, efficiency-driven, seeking clear and frictionless tools.",
                deliverables: "Figma UI screens, component library, app store banners, and ad creatives.",
                messages: "Total clarity and control in just a few clicks.",
                channels: "Google Play, App Store, LinkedIn, and paid social."
            }
        ],
        firstNames: ["Claire", "Lucas", "Emma", "Daniel", "Sofia", "Noah"],
        lastNames: ["Bennett", "Carter", "Hayes", "Brooks", "Reed", "Foster"],
        locations: ["United States (West Coast)", "United Kingdom", "Canada", "Global (remote)"],
        ages: ["22–38", "25–42", "28–48", "30–55"],
        styles: ["Minimalist, editorial, high-contrast", "Modern, geometric, clean", "Organic, refined, timeless"],
        tones: ["Direct, confident, professional", "Warm, clear, human", "Practical, sharp, jargon-free"],
        palettes: [
            "Charcoal (#18181b), pure white (#ffffff), stone gray (#71717a)",
            "Deep teal (#164e63), ice (#f4f4f5), slate (#0f172a)",
            "Deep olive (#3f4a3c), warm sand (#e7e0d2), off-white (#fafaf9)"
        ],
        fonts: [
            "Playfair Display for headlines and Inter for body copy.",
            "Plus Jakarta Sans and Inter.",
            "Montserrat for headings and Inter for UI text."
        ],
        budgets: [
            { range: "$2,500 - $4,000", notes: "50% upfront on approval, 50% on final delivery." },
            { range: "$4,500 - $7,500", notes: "Design scope only; paid media managed separately." }
        ],
        objectives: [
            "Elevate brand perception and unify all visual touchpoints.",
            "Drive awareness and improve conversion rates across digital channels."
        ],
        goals: [
            "+25% product page conversion and unified brand consistency.",
            "30% faster asset turnaround using a modular design system."
        ],
        quantities: [
            "1 core kit + 6 editable templates + 4 support assets.",
            "10 social posts, 5 stories, and 3 static banners."
        ],
        revisions: ["Up to 2 revision rounds included.", "Up to 3 consolidated revision rounds."],
        quantityNotes: ["Print-ready CMYK PDFs plus PNG/SVG digital exports.", "Sizes: 1080×1080, 1080×1350, and 1080×1920."]
    }
};

function _pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function _pad2(n) {
    return String(n).padStart(2, '0');
}

function _formatDateISO(d) {
    return `${d.getFullYear()}-${_pad2(d.getMonth() + 1)}-${_pad2(d.getDate())}`;
}

function _formatDateShort(d, lang) {
    return lang === 'pt'
        ? `${_pad2(d.getDate())}/${_pad2(d.getMonth() + 1)}`
        : d.toLocaleDateString('en-US', { month: 'short', day: '2-digit' });
}

function generateProceduralBriefing(lang) {
    const bank = PROCEDURAL_BANK[lang] || PROCEDURAL_BANK.pt;
    const sec = _pick(bank.sectors);
    const brand = _pick(sec.brands);
    const prefix = _pick(bank.projectPrefixes);
    const first = _pick(bank.firstNames);
    const last = _pick(bank.lastNames);
    const budget = _pick(bank.budgets);

    const slug = `${first}.${last}`.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const domain = brand.toLowerCase().replace(/[^a-z0-9]/g, '') + (lang === 'pt' ? '.com.br' : '.co');

    // Datas dinâmicas coerentes a partir de hoje
    const startOffset = 5 + Math.floor(Math.random() * 20);
    const durationDays = 21 + Math.floor(Math.random() * 35);
    const start = new Date();
    start.setDate(start.getDate() + startOffset);
    const mid = new Date(start);
    mid.setDate(start.getDate() + Math.round(durationDays * 0.45));
    const end = new Date(start);
    end.setDate(start.getDate() + durationDays);

    const description = lang === 'pt'
        ? `Desenvolvimento de ${prefix.toLowerCase()} para a marca ${brand} (${sec.sector}), com foco em clareza visual, consistência estratégica e aplicação profissional nos canais digitais e impressos.`
        : `Development of a ${prefix.toLowerCase()} for ${brand} (${sec.sector}), focused on visual clarity, strategic consistency, and polished digital/print execution.`;

    const deadlines = lang === 'pt'
        ? `Conceito inicial: ${_formatDateShort(mid, 'pt')} • Revisões e fechamento: ${_formatDateShort(end, 'pt')}.`
        : `Initial concept: ${_formatDateShort(mid, 'en')} • Final delivery: ${_formatDateShort(end, 'en')}.`;

    const phone = lang === 'pt'
        ? `(44) 9${Math.floor(8100 + Math.random() * 1800)}-${Math.floor(1000 + Math.random() * 8999)}`
        : `+1 (415) 555-0${Math.floor(100 + Math.random() * 899)}`;

    return {
        project_name: `${prefix} — ${brand}`,
        project_type: _pick(sec.projectTypes),
        project_description: description,
        client_name: `${first} ${last}`,
        client_contact: `${slug}@${domain} • ${phone}`,
        client_industry: sec.sector,
        deliverables: sec.deliverables,
        key_messages: sec.messages,
        target_audience: sec.audience,
        audience_age: _pick(bank.ages),
        audience_characteristics: sec.characteristics,
        distribution_channels: sec.channels,
        location: _pick(bank.locations),
        start_date: _formatDateISO(start),
        end_date: _formatDateISO(end),
        deadlines: deadlines,
        objectives: _pick(bank.objectives),
        goals: _pick(bank.goals),
        style: _pick(bank.styles),
        tone: _pick(bank.tones),
        color_palette: _pick(bank.palettes),
        fonts: _pick(bank.fonts),
        budget_range: budget.range,
        budget_currency: lang === 'pt' ? 'BRL' : 'USD',
        budget_notes: budget.notes,
        quantity_items: _pick(bank.quantities),
        revision_rounds: _pick(bank.revisions),
        quantity_notes: _pick(bank.quantityNotes)
    };
}

/**
 * HOOK PRONTO PARA IA EXTERNA (Opção 2)
 * Para ativar futuramente: defina AI_BRIEFING_CONFIG.endpoint (ex: Cloudflare Worker / API própria)
 * e AI_BRIEFING_CONFIG.enabled = true. O endpoint deve retornar um JSON com as mesmas chaves do formulário
 * (sem preencher 'additional_info').
 */
const AI_BRIEFING_CONFIG = {
    enabled: false,
    endpoint: '', // ex: 'https://seu-backend.com/api/generate-briefing'
    model: 'gemini-2.5-flash'
};

async function generateBriefingWithAI(lang) {
    if (!AI_BRIEFING_CONFIG.enabled || !AI_BRIEFING_CONFIG.endpoint) {
        return null;
    }
    const res = await fetch(AI_BRIEFING_CONFIG.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            lang,
            model: AI_BRIEFING_CONFIG.model,
            exclude: ['additional_info']
        })
    });
    if (!res.ok) throw new Error(`AI endpoint error: ${res.status}`);
    return await res.json();
}

function applyBriefingData(data) {
    if (!form || !data) return;
    Object.entries(data).forEach(([key, value]) => {
        if (key === 'additional_info') return; // Nunca preenche Notas Adicionais
        const field = form.elements.namedItem(key);
        if (field && value !== undefined && value !== null) {
            field.value = value;
        }
    });
    const notesField = form.elements.namedItem('additional_info');
    if (notesField) notesField.value = '';
    updateLivePreviewAndStatus();
}

async function fillRandomBriefing() {
    if (!form) return;
    let briefingData = null;

    // Tenta IA externa se estiver habilitada; caso contrário, usa o Motor Procedural local
    if (AI_BRIEFING_CONFIG.enabled && AI_BRIEFING_CONFIG.endpoint) {
        try {
            briefingData = await generateBriefingWithAI(currentLang);
        } catch (err) {
            console.warn('Falha na IA externa, usando motor procedural local:', err);
        }
    }

    if (!briefingData) {
        briefingData = generateProceduralBriefing(currentLang);
    }

    applyBriefingData(briefingData);

    if (typeof showToast === 'function') {
        showToast(currentLang === 'pt'
            ? 'Novo briefing original gerado (Notas mantidas vazias).'
            : 'New original briefing generated (Notes left blank).');
    }
}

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

document.addEventListener('DOMContentLoaded', () => {
    const randomBtn = document.getElementById('btn-random');
    if (randomBtn) randomBtn.addEventListener('click', fillRandomBriefing);
});
