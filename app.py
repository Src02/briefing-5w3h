from flask import Flask, request, send_file, send_from_directory
from flask_cors import CORS
from PIL import Image, ImageDraw, ImageFont
import io
import os
import textwrap

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

app = Flask(__name__, static_folder=BASE_DIR, template_folder=BASE_DIR)
CORS(app)

TRANSLATIONS = {
    'pt': {
        'title': 'Briefing 5W3H - Design Gráfico',
        'sections': {
            'context': ('01', 'Contexto do Projeto'),
            'client': ('02', 'Informações do Cliente'),
            'what': ('03', 'O QUE (Entregáveis)'),
            'who': ('04', 'QUEM (Público-Alvo)'),
            'where': ('05', 'ONDE (Distribuição)'),
            'when': ('06', 'QUANDO (Prazos)'),
            'why': ('07', 'POR QUE (Objetivos)'),
            'how': ('08', 'COMO (Estilo)'),
            'how_much': ('09', 'QUANTO (Orçamento)'),
            'how_many': ('10', 'QUANTOS (Volume & Revisões)'),
            'additional': ('11', 'Observações Adicionais'),
        },
        'fields': {
            'project_name': 'Nome do Projeto',
            'project_type': 'Tipo de Projeto',
            'project_description': 'Descrição Detalhada',
            'client_name': 'Nome do Cliente',
            'client_contact': 'Contato',
            'client_industry': 'Setor/Indústria',
            'deliverables': 'Entregáveis',
            'key_messages': 'Mensagens Chave',
            'target_audience': 'Público-Alvo',
            'audience_age': 'Faixa Etária',
            'audience_characteristics': 'Características do Público',
            'distribution_channels': 'Canais de Distribuição',
            'location': 'Localização',
            'start_date': 'Data Início',
            'end_date': 'Data Término',
            'deadlines': 'Prazos Importantes',
            'objectives': 'Objetivos Principais',
            'goals': 'Metas Específicas',
            'style': 'Estilo Visual',
            'tone': 'Tom de Voz',
            'color_palette': 'Paleta de Cores',
            'fonts': 'Tipografia',
            'budget_range': 'Faixa de Orçamento',
            'budget_currency': 'Moeda',
            'budget_notes': 'Observações Financeiras',
            'quantity_items': 'Quantidade de Peças / Telas',
            'revision_rounds': 'Rodadas de Revisão',
            'quantity_notes': 'Variações e Formatos',
            'additional_info': 'Informações Adicionais',
        }
    },
    'en': {
        'title': '5W3H Briefing - Graphic Design',
        'sections': {
            'context': ('01', 'Project Context'),
            'client': ('02', 'Client Information'),
            'what': ('03', 'WHAT (Deliverables)'),
            'who': ('04', 'WHO (Target Audience)'),
            'where': ('05', 'WHERE (Distribution)'),
            'when': ('06', 'WHEN (Timeline)'),
            'why': ('07', 'WHY (Objectives)'),
            'how': ('08', 'HOW (Style & Approach)'),
            'how_much': ('09', 'HOW MUCH (Budget)'),
            'how_many': ('10', 'HOW MANY (Volume & Revisions)'),
            'additional': ('11', 'Additional Notes'),
        },
        'fields': {
            'project_name': 'Project Name',
            'project_type': 'Project Type',
            'project_description': 'Detailed Description',
            'client_name': 'Client Name',
            'client_contact': 'Contact',
            'client_industry': 'Industry/Sector',
            'deliverables': 'Deliverables',
            'key_messages': 'Key Messages',
            'target_audience': 'Target Audience',
            'audience_age': 'Age Range',
            'audience_characteristics': 'Audience Characteristics',
            'distribution_channels': 'Distribution Channels',
            'location': 'Location',
            'start_date': 'Start Date',
            'end_date': 'End Date',
            'deadlines': 'Important Deadlines',
            'objectives': 'Main Objectives',
            'goals': 'Specific Goals',
            'style': 'Visual Style',
            'tone': 'Tone of Voice',
            'color_palette': 'Color Palette',
            'fonts': 'Typography',
            'budget_range': 'Budget Range',
            'budget_currency': 'Currency',
            'budget_notes': 'Financial Notes',
            'quantity_items': 'Number of Assets / Screens',
            'revision_rounds': 'Revision Rounds',
            'quantity_notes': 'Variations & Formats',
            'additional_info': 'Additional Information',
        }
    }
}

FIELD_MAPPINGS = {
    'context': ['project_name', 'project_type', 'project_description'],
    'client': ['client_name', 'client_contact', 'client_industry'],
    'what': ['deliverables', 'key_messages'],
    'who': ['target_audience', 'audience_age', 'audience_characteristics'],
    'where': ['distribution_channels', 'location'],
    'when': ['start_date', 'end_date', 'deadlines'],
    'why': ['objectives', 'goals'],
    'how': ['style', 'tone', 'color_palette', 'fonts'],
    'how_much': ['budget_range', 'budget_currency', 'budget_notes'],
    'how_many': ['quantity_items', 'revision_rounds', 'quantity_notes'],
    'additional': ['additional_info']
}


@app.route('/')
def index():
    return send_from_directory(BASE_DIR, 'index.html')


@app.route('/<path:filename>')
def static_files(filename):
    return send_from_directory(BASE_DIR, filename)


@app.route('/api/generate-png', methods=['POST'])
def generate_png():
    data = request.get_json() or {}
    lang = data.get('lang', 'pt')
    t = TRANSLATIONS.get(lang, TRANSLATIONS['pt'])

    width, height = 1240, 1754
    padding = 70
    img = Image.new('RGB', (width, height), color='#ffffff')
    draw = ImageDraw.Draw(img)

    try:
        font_title = ImageFont.truetype("arial.ttf", 36)
        font_section = ImageFont.truetype("arial.ttf", 22)
        font_body = ImageFont.truetype("arial.ttf", 16)
    except IOError:
        font_title = ImageFont.load_default()
        font_section = ImageFont.load_default()
        font_body = ImageFont.load_default()

    y = padding
    draw.text((padding, y), t['title'], fill='#2563eb', font=font_title)
    y += 60
    draw.line([(padding, y), (width - padding, y)], fill='#2563eb', width=3)
    y += 30

    for sec_key, fields in FIELD_MAPPINGS.items():
        num, sec_title = t['sections'][sec_key]
        draw.text((padding, y), f"{num}  {sec_title.upper()}", fill='#2563eb', font=font_section)
        y += 32

        for field_key in fields:
            label = t['fields'][field_key]
            value = str(data.get(field_key, '')).strip() or 'N/A'
            wrapped_lines = textwrap.wrap(f"{label}: {value}", width=95)
            for line in wrapped_lines:
                if y > height - padding - 40:
                    break
                draw.text((padding + 10, y), line, fill='#1e293b', font=font_body)
                y += 22
        y += 18

    footer_prefix = 'Gerado via' if lang == 'pt' else 'Generated with'
    footer_text = f"{footer_prefix} Briefing 5W3H • Luccas Magalhães Bezerra • luccasmagal@gmail.com"
    draw.line([(padding, height - padding - 28), (width - padding, height - padding - 28)], fill='#e2e8f0', width=1)
    draw.text((padding, height - padding - 18), footer_text, fill='#64748b', font=font_body)

    buffer = io.BytesIO()
    img.save(buffer, format='PNG')
    buffer.seek(0)
    return send_file(
        buffer,
        mimetype='image/png',
        as_attachment=True,
        download_name=f'briefing-5w3h-{lang}.png'
    )


if __name__ == '__main__':
    app.run(debug=True, port=5000)
