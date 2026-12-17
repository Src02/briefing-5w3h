// main.js

const CONFIG = {
    canvas_width: 1240,
    canvas_height: 1754,
    padding: 60,
    primary_color: '#2563eb',
    secondary_color: '#64748b',
    border_color: '#e2e8f0',
    text_color: '#1e293b',
    background_color: '#f8fafc',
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

    clearBtn.addEventListener('click', clearForm);
    generateBtn.addEventListener('click', generatePNG);
    pdfBtn.addEventListener('click', () => window.print());
    downloadBtn.addEventListener('click', downloadPNG);

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navItems.forEach(n => n.classList.remove('active'));
            item.classList.add('active');
        });
    });

    modalClose.addEventListener('click', () => modal.classList.remove('active'));
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('active');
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
    modal.classList.remove('active');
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
    const width = CONFIG.canvas_width;
    const pad = CONFIG.padding;
    const contentWidth = width - pad * 2;
    const innerWidth = contentWidth - 40;

    const tempCanvas = document.createElement('canvas');
    const tempCtx = tempCanvas.getContext('2d');
    tempCtx.font = `400 18px ${CONFIG.font_family}`;

    let estimatedHeight = pad + 100;
    const preparedSections = SECTION_SCHEMA.map(sec => {
        let secHeight = 58;
        const items = sec.fields.map(fieldKey => {
            const label = t[fieldKey];
            const rawValue = (formData.get(fieldKey) || '').toString().trim() || CONFIG.n_a_text;
            const lines = wrapText(tempCtx, `${label}: ${rawValue}`, innerWidth);
            secHeight += lines.length * 26 + 10;
            return { label, lines };
        });
        secHeight += 14;
        estimatedHeight += secHeight + 20;
        return { ...sec, title: t[sec.key], items, height: secHeight };
    });

    const totalHeight = Math.max(CONFIG.canvas_height, estimatedHeight + pad + 40);

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = totalHeight;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, totalHeight);

    let currentY = pad;
    ctx.fillStyle = CONFIG.primary_color;
    ctx.font = `700 38px ${CONFIG.font_family}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Briefing 5W3H', pad, currentY);

    ctx.fillStyle = CONFIG.secondary_color;
    ctx.font = `400 20px ${CONFIG.font_family}`;
    ctx.fillText(t.subtitle, pad, currentY + 46);

    currentY += 80;
    ctx.strokeStyle = CONFIG.primary_color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(pad, currentY);
    ctx.lineTo(width - pad, currentY);
    ctx.stroke();

    currentY += 28;

    for (const sec of preparedSections) {
        ctx.fillStyle = CONFIG.background_color;
        ctx.fillRect(pad, currentY, contentWidth, sec.height);
        ctx.strokeStyle = CONFIG.border_color;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(pad, currentY, contentWidth, sec.height);

        ctx.fillStyle = CONFIG.primary_color;
        ctx.fillRect(pad + 20, currentY + 14, 42, 30);
        ctx.fillStyle = '#ffffff';
        ctx.font = `700 16px ${CONFIG.font_family}`;
        ctx.textAlign = 'center';
        ctx.fillText(sec.num, pad + 41, currentY + 21);

        ctx.fillStyle = CONFIG.primary_color;
        ctx.font = `700 20px ${CONFIG.font_family}`;
        ctx.textAlign = 'left';
        ctx.fillText(sec.title.toUpperCase(), pad + 74, currentY + 19);

        ctx.strokeStyle = CONFIG.primary_color;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(pad + 20, currentY + 50);
        ctx.lineTo(width - pad - 20, currentY + 50);
        ctx.stroke();

        let fieldY = currentY + 62;
        ctx.fillStyle = CONFIG.text_color;
        ctx.font = `400 18px ${CONFIG.font_family}`;
        for (const item of sec.items) {
            for (const line of item.lines) {
                ctx.fillText(line, pad + 20, fieldY);
                fieldY += 26;
            }
            fieldY += 10;
        }

        currentY += sec.height + 20;
    }

    ctx.strokeStyle = CONFIG.border_color;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(pad, currentY + 2);
    ctx.lineTo(width - pad, currentY + 2);
    ctx.stroke();

    ctx.fillStyle = CONFIG.secondary_color;
    ctx.font = `500 15px ${CONFIG.font_family}`;
    ctx.textAlign = 'center';
    ctx.fillText(`${t.generated_with} Briefing 5W3H • Luccas Magalhães Bezerra • luccasmagal@gmail.com`, width / 2, currentY + 18);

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
