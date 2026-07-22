from pathlib import Path
import re

from docx import Document
from pypdf import PdfReader, PdfWriter
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import PageBreak, Paragraph, SimpleDocTemplate, Spacer

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / 'public' / 'press' / 'academic'
OUTPUT.mkdir(parents=True, exist_ok=True)

SOURCE_DIR = Path('/Users/mitsuhikofujii/Desktop/なすぱらTV/HCII論文学会発表資料files')
SOURCE_SLIDES = SOURCE_DIR / '0731_1600_S334_Paper4268.pdf'
SOURCE_QA_EN = SOURCE_DIR / 'HCII2026_Fujii_QA_Combined.docx'
SOURCE_QA_JA = SOURCE_DIR / 'HCII2026_Fujii_QA_Combined_JP.docx'

FONT_PATH = '/System/Library/Fonts/Supplemental/Arial Unicode.ttf'
pdfmetrics.registerFont(TTFont('AcademicSans', FONT_PATH))

INK = colors.HexColor('#202333')
MUTED = colors.HexColor('#666978')
GOLD = colors.HexColor('#9A7A29')
RULE = colors.HexColor('#DED9CF')

base = getSampleStyleSheet()
KICKER = ParagraphStyle('Kicker', parent=base['Normal'], fontName='AcademicSans', fontSize=8, leading=12, textColor=GOLD, spaceAfter=8, tracking=1.2)
TITLE = ParagraphStyle('Title', parent=base['Title'], fontName='AcademicSans', fontSize=22, leading=30, textColor=INK, spaceAfter=10)
LEAD = ParagraphStyle('Lead', parent=base['Normal'], fontName='AcademicSans', fontSize=10, leading=17, textColor=MUTED, spaceAfter=16)
CATEGORY = ParagraphStyle('Category', parent=base['Heading1'], fontName='AcademicSans', fontSize=15, leading=22, textColor=INK, spaceBefore=16, spaceAfter=10)
QUESTION = ParagraphStyle('Question', parent=base['Heading2'], fontName='AcademicSans', fontSize=11.5, leading=18, textColor=INK, spaceBefore=13, spaceAfter=6, keepWithNext=True)
ANSWER = ParagraphStyle('Answer', parent=base['BodyText'], fontName='AcademicSans', fontSize=9, leading=15, textColor=INK, leftIndent=8, borderColor=RULE, borderWidth=.6, borderPadding=8, spaceAfter=8)
FOOT = ParagraphStyle('Foot', parent=base['Normal'], fontName='AcademicSans', fontSize=7, leading=11, textColor=MUTED, alignment=TA_CENTER)

CATEGORY_EN = {
    '1.': 'Platform Roles and Core Research Question',
    '2.': 'Theoretical Contribution',
    '3.': 'Methodology and Data Validity',
    '4.': 'Limitations and Generalizability',
    '5.': 'Practical Implications and Future Work',
    '6.': 'Research Origin and Reflection',
}

STOP_MARKERS = ('🧠', '🔁', '🚫', '💡', 'なぜこの質問', '教授の追加質問')

def clean(value: str) -> str:
    value = value.strip().strip('"')
    return re.sub(r'\s+', ' ', value).strip()

def extract_qa(path: Path, lang: str):
    document = Document(path)
    paragraphs = document.paragraphs
    category = ''
    records = []

    for index, paragraph in enumerate(paragraphs):
        text = paragraph.text.strip()
        style = paragraph.style.name if paragraph.style else ''
        if style == 'Heading 1' and re.match(r'\d+\.', text):
            category = CATEGORY_EN.get(text[:2], text) if lang == 'en' else text
        if style != 'Heading 2' or not re.match(r'Q\d+', text):
            continue

        block = []
        cursor = index + 1
        while cursor < len(paragraphs):
            next_style = paragraphs[cursor].style.name if paragraphs[cursor].style else ''
            if next_style in ('Heading 1', 'Heading 2'):
                break
            if paragraphs[cursor].text.strip():
                block.append(paragraphs[cursor].text.strip())
            cursor += 1

        if lang == 'en':
            question = next((clean(line) for line in block if line.startswith('"') and '?' in line), '')
        else:
            question = next((clean(line) for line in block if ('？' in line or '?' in line) and not line.startswith(('（原文）', '教授'))), '')

        answer_index = next((i for i, line in enumerate(block) if '回答' in line and ('💬' in line or '回答内容' in line)), None)
        answer_lines = []
        if answer_index is not None:
            for line in block[answer_index + 1:]:
                if line.startswith(STOP_MARKERS):
                    break
                answer_lines.append(line)

        answer = clean(' '.join(answer_lines))
        if not question or not answer:
            raise ValueError(f'Could not extract public Q&A for {text} from {path.name}')
        records.append({'number': re.match(r'Q\d+', text).group(0), 'category': category, 'question': question, 'answer': answer})

    if len(records) != 30:
        raise ValueError(f'Expected 30 questions in {path.name}; found {len(records)}')
    return records

def footer(canvas, document):
    canvas.saveState()
    canvas.setStrokeColor(RULE)
    canvas.line(20 * mm, 13 * mm, 190 * mm, 13 * mm)
    canvas.setFont('AcademicSans', 7)
    canvas.setFillColor(MUTED)
    canvas.drawString(20 * mm, 8 * mm, 'KANSEI RESEARCH / HCII 2026')
    canvas.drawRightString(190 * mm, 8 * mm, str(document.page))
    canvas.restoreState()

def build_qa_pdf(records, lang: str, output: Path):
    if lang == 'en':
        title = 'Academic Q&A — English'
        lead = '30 anticipated academic questions and answers concerning methodology, theoretical contribution, limitations, generalizability, practical implications, and future work.'
        answer_label = 'Answer'
    else:
        title = '研究Q&A — 日本語'
        lead = 'Save–Plan–Impulse研究について想定される学術的な質問と回答を、方法論、理論的貢献、研究上の限界、一般化可能性、実務的示唆、今後の研究課題に分けて整理した公開版です。'
        answer_label = '回答'

    document = SimpleDocTemplate(str(output), pagesize=A4, leftMargin=20 * mm, rightMargin=20 * mm, topMargin=18 * mm, bottomMargin=18 * mm, title=title, author='Kansei Research Project')
    story = [Paragraph('ACADEMIC RESOURCES / PUBLIC EDITION', KICKER), Paragraph(title, TITLE), Paragraph(lead, LEAD)]
    previous = None
    for record in records:
        if record['category'] != previous:
            if previous is not None:
                story.append(PageBreak())
            story.append(Paragraph(record['category'], CATEGORY))
            previous = record['category']
        story.append(Paragraph(f"{record['number']}. {record['question']}", QUESTION))
        story.append(Paragraph(f"<font color='#9A7A29'>{answer_label}</font><br/>{record['answer']}", ANSWER))
    story += [Spacer(1, 12), Paragraph('This public edition excludes presenter-only notes, response tactics, memorization cues, and internal preparation guidance.', FOOT)]
    document.build(story, onFirstPage=footer, onLaterPages=footer)

def sanitize_slides(source: Path, output: Path):
    reader = PdfReader(source)
    writer = PdfWriter()
    for page in reader.pages:
        writer.add_page(page)
    writer.add_metadata({
        '/Title': 'HCII 2026 Presentation Slides — Save → Plan → Impulse',
        '/Author': 'Mitsuhiko Fujii',
        '/Subject': 'Public presentation slides for HCI International 2026',
        '/Keywords': 'HCII 2026, HCI, rural tourism, Save Plan Impulse',
    })
    with output.open('wb') as stream:
        writer.write(stream)

build_qa_pdf(extract_qa(SOURCE_QA_EN, 'en'), 'en', OUTPUT / 'hcii-2026-academic-qa-en.pdf')
build_qa_pdf(extract_qa(SOURCE_QA_JA, 'ja'), 'ja', OUTPUT / 'hcii-2026-research-qa-ja.pdf')
sanitize_slides(SOURCE_SLIDES, OUTPUT / 'hcii-2026-presentation-slides.pdf')

print('Generated 2 public Q&A PDFs and 1 metadata-scrubbed presentation PDF')
