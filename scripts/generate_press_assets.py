from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import LETTER
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak, KeepTogether
from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor

ROOT = Path(__file__).resolve().parents[1]
RELEASE_DIR = ROOT / 'public' / 'press' / 'releases'
KIT_DIR = ROOT / 'public' / 'press' / 'kit'
RELEASE_DIR.mkdir(parents=True, exist_ok=True)
KIT_DIR.mkdir(parents=True, exist_ok=True)

pdfmetrics.registerFont(TTFont('PressSans', '/System/Library/Fonts/Supplemental/Arial Unicode.ttf'))
pdfmetrics.registerFont(TTFont('PressSerif', '/System/Library/Fonts/Supplemental/Arial Unicode.ttf'))
INK = colors.HexColor('#202333')
MUTED = colors.HexColor('#666978')
GOLD = colors.HexColor('#9A7A29')
RULE = colors.HexColor('#DED9CF')

styles = getSampleStyleSheet()
TITLE = ParagraphStyle('PressTitle', parent=styles['Title'], fontName='PressSerif', fontSize=25, leading=34, textColor=INK, spaceAfter=20)
SUBTITLE = ParagraphStyle('PressSubtitle', parent=styles['Normal'], fontName='PressSans', fontSize=9, leading=15, textColor=GOLD, spaceAfter=10, tracking=1.4)
H1 = ParagraphStyle('PressH1', parent=styles['Heading1'], fontName='PressSerif', fontSize=16, leading=23, textColor=INK, spaceBefore=17, spaceAfter=9)
BODY = ParagraphStyle('PressBody', parent=styles['BodyText'], fontName='PressSans', fontSize=10, leading=18, textColor=INK, spaceAfter=8)
SMALL = ParagraphStyle('PressSmall', parent=BODY, fontSize=8, leading=13, textColor=MUTED)
QUOTE = ParagraphStyle('PressQuote', parent=BODY, fontName='PressSerif', fontSize=14, leading=23, textColor=INK, leftIndent=16, borderColor=GOLD, borderWidth=1.5, borderPadding=10)

PHILOSOPHY = 'Research begins in the field. Its value is tested through research. Its purpose is to return to society.'
CONTACT = 'Kansei Research Project / 株式会社エックスブレーンズ / 藤井 実彦 / mitfujii@gmail.com / 〒203-0053 東京都東久留米市本町2-3-1'

def footer(canvas, doc):
    canvas.saveState()
    canvas.setStrokeColor(RULE)
    canvas.line(inch, .62 * inch, 7.5 * inch, .62 * inch)
    canvas.setFont('PressSans', 7)
    canvas.setFillColor(MUTED)
    canvas.drawString(inch, .42 * inch, 'KANSEI RESEARCH PRESS CENTER')
    canvas.drawRightString(7.5 * inch, .42 * inch, str(doc.page))
    canvas.restoreState()

def pdf(path, title, kicker, sections):
    doc = SimpleDocTemplate(str(path), pagesize=LETTER, rightMargin=inch, leftMargin=inch, topMargin=.85*inch, bottomMargin=.82*inch, title=title, author='Kansei Research Project')
    story = [Paragraph(kicker.upper(), SUBTITLE), Paragraph(title, TITLE), Spacer(1, 6)]
    for heading, paragraphs in sections:
        story.append(KeepTogether([Paragraph(heading, H1), Paragraph(paragraphs[0], BODY)]))
        story.extend(Paragraph(p, BODY) for p in paragraphs[1:])
    story += [Spacer(1, 20), Paragraph(PHILOSOPHY, QUOTE), Spacer(1, 16), Paragraph(CONTACT, SMALL)]
    doc.build(story, onFirstPage=footer, onLaterPages=footer)

release_title = '那須発のSNS観光研究が、国際会議HCII 2026でBest Paper Awardを受賞'
release_sections = [
    ('発表概要', ['Kansei Research Project（主宰：藤井実彦）は、栃木県那須地域をフィールドとして実施したSNS観光研究「Save → Plan → Impulse」が、国際会議HCI International 2026においてBest Paper Awardを受賞したことをお知らせします。', '本研究は、Instagram、YouTube、TikTokが観光客の意思決定の異なる段階を支える可能性を、60日間・468本の動画観測と視聴者反応の分析から示したものです。']),
    ('研究の主な発見', ['Instagramは将来の訪問候補を記憶する「Save」、YouTubeは比較・学習・準備を進める「Plan」、TikTokは即時的な好奇心と訪問意欲を生む「Impulse」として機能する傾向が示されました。', '本研究はプラットフォームの優劣を示すものではなく、旅行者の意思決定段階に応じて、各SNSが異なる役割を担いうることを提案しています。']),
    ('那須から始まった研究', ['研究の出発点は研究室ではなく、那須地域の飲食店、カフェ、観光施設を訪ねる現場活動でした。魅力ある場所の価値がオンライン上で十分に届いていないという課題を、実践、データ、国際研究へつなげました。']),
    ('論文情報', ['Paper: Save → Plan → Impulse: A Cross-Platform Sequential Model of Short-Form Video Influence on Tourist Mobility in Car-Centric Rural Regions', 'Conference: HCI International 2026 / Publisher: Springer Nature / Series: Lecture Notes in Computer Science', 'DOI: 10.1007/978-3-032-31407-9_5']),
    ('今後について', ['今後は実際の来訪、多地域・多業種での比較、長期的な行動変化、AIを活用した観光体験へ研究を広げます。研究成果は、地域事業者、自治体、観光組織が活用できる実践的な情報設計へ還元していきます。']),
    ('取材・共同研究', ['取材、講演、共同研究、自治体・観光協会との連携については、Kansei Research Press Centerまたは上記連絡先へお問い合わせください。']),
]

pdf(RELEASE_DIR / 'kansei-research-hcii2026-best-paper-release-ja.pdf', release_title, 'PRESS RELEASE / 2026', release_sections)

txt = [release_title, '', 'PRESS RELEASE / 2026', '']
for heading, paragraphs in release_sections:
    txt += [heading, *paragraphs, '']
txt += [PHILOSOPHY, '', CONTACT]
(RELEASE_DIR / 'kansei-research-hcii2026-best-paper-release-ja.txt').write_text('\n'.join(txt), encoding='utf-8')

doc = Document()
section = doc.sections[0]
section.page_width, section.page_height = Inches(8.5), Inches(11)
section.top_margin = section.bottom_margin = section.left_margin = section.right_margin = Inches(1)
normal = doc.styles['Normal']
normal.font.name, normal.font.size = 'Arial Unicode MS', Pt(10.5)
normal._element.rPr.rFonts.set(qn('w:ascii'), 'Arial Unicode MS')
normal._element.rPr.rFonts.set(qn('w:hAnsi'), 'Arial Unicode MS')
normal._element.rPr.rFonts.set(qn('w:eastAsia'), 'Arial Unicode MS')
normal.paragraph_format.space_after, normal.paragraph_format.line_spacing = Pt(6), 1.1
for name, size, before, after in [('Title', 25, 0, 12), ('Heading 1', 16, 16, 8), ('Heading 2', 13, 12, 6), ('Heading 3', 12, 8, 4)]:
    st = doc.styles[name]
    st.font.name, st.font.size, st.font.color.rgb = 'Arial Unicode MS', Pt(size), RGBColor(32, 35, 51)
    st._element.rPr.rFonts.set(qn('w:ascii'), 'Arial Unicode MS')
    st._element.rPr.rFonts.set(qn('w:hAnsi'), 'Arial Unicode MS')
    st._element.rPr.rFonts.set(qn('w:eastAsia'), 'Arial Unicode MS')
    st.paragraph_format.space_before, st.paragraph_format.space_after = Pt(before), Pt(after)
p = doc.add_paragraph()
p.add_run('PRESS RELEASE / 2026').bold = True
p.runs[0].font.color.rgb = RGBColor(154, 122, 41)
title_p = doc.add_paragraph()
title_p.paragraph_format.space_after = Pt(16)
title_run = title_p.add_run(release_title)
title_run.font.name = 'Arial Unicode MS'
title_run._element.rPr.rFonts.set(qn('w:eastAsia'), 'Arial Unicode MS')
title_run.font.size = Pt(24)
title_run.font.color.rgb = RGBColor(32, 35, 51)
for heading, paragraphs in release_sections:
    doc.add_heading(heading, level=1)
    for body in paragraphs: doc.add_paragraph(body)
q = doc.add_paragraph()
q.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = q.add_run(PHILOSOPHY)
r.italic = True
doc.add_paragraph(CONTACT)
doc.save(RELEASE_DIR / 'kansei-research-hcii2026-best-paper-release-ja.docx')

kit_specs = {
    'research-one-page.pdf': ('Kansei Research — One Page', 'RESEARCH ONE PAGE', [('研究テーマ', ['AI時代に、人は何に心を動かされ、どのように意思決定し、実際の行動へ移るのか。']), ('研究の方法', ['心理学、Human-Computer Interaction、地域観光、AI、マーケティング、情報デザインを、現場の実践と国際研究を通じて横断します。']), ('主な研究領域', ['Human Decision Making / HCI / Psychology / Regional Tourism / Artificial Intelligence / Marketing / Digital Experience / Information Design']), ('社会への還元', ['研究成果を論文や書籍にとどめず、地域観光DX、情報発信、事業者支援、教育的な仕組みへ翻訳します。'])]),
    'research-timeline.pdf': ('From Local Practice to International Research', 'TIMELINE', [('01 — Field', ['那須地域の店舗・観光地を訪ね、価値がオンラインで十分に伝わらない課題を観察。']), ('02 — Practice', ['SNS動画を制作・公開し、プラットフォームごとの視聴者反応を継続的に記録。']), ('03 — Research', ['60日間・468本・300万超のインプレッションを背景に、コメントを行動意図として分類・分析。']), ('04 — Publication', ['Save → Plan → ImpulseモデルとしてHCII 2026で発表し、Springer LNCSに掲載。']), ('05 — Return', ['成果を地域事業者、自治体、観光組織が使える情報設計と実践へ還元。'])]),
    'mitsuhiko-fujii-profile.pdf': ('藤井 実彦 / Mitsuhiko Fujii', 'RESEARCHER PROFILE', [('Profile', ['Kansei Research Project 主宰。株式会社エックスブレーンズ代表。青山学院大学文学部教育学科心理学専攻卒業。']), ('Focus', ['WEBマーケティング、漫画制作、地域フィールドワークを通じて、人が何に心を動かされ、どのように行動へ移るのかを研究しています。']), ('Research Areas', ['Human Decision Making / Human-Computer Interaction / Regional Tourism / AI / Digital Experience']), ('Activities', ['書籍、フィールド調査、国際学会発表、地域観光DX、情報発信支援を横断し、現場から研究、研究から社会実装への循環を構築しています。'])]),
    'research-faq.pdf': ('Kansei Research — FAQ', 'MEDIA & RESEARCH FAQ', [('Q. Kansei Researchとは何ですか？', ['AI時代の人間の意思決定と行動を、心理学、HCI、地域観光、AIなどを横断して研究するプロジェクトです。']), ('Q. HCII 2026研究の要点は？', ['Instagram=Save、YouTube=Plan、TikTok=Impulseという、観光意思決定における異なる役割を提案しました。']), ('Q. 実際の来訪を証明した研究ですか？', ['いいえ。SNSコメントに表れた行動意図の分類が中心です。実来訪との関係は今後の検証課題です。']), ('Q. 図版や文章を引用できますか？', ['掲載前に用途、媒体、公開日をご連絡ください。学術引用はSpringer掲載論文の書誌情報をご使用ください。']), ('Q. 取材・共同研究は可能ですか？', ['可能です。メディア取材、講演、大学・研究者との共同研究、自治体・観光組織との連携を受け付けています。'])]),
    'research-summary.pdf': ('Save → Plan → Impulse', 'HCII 2026 RESEARCH SUMMARY', [('Research Question', ['異なるSNSプラットフォームは、旅行者の意思決定に異なる影響を与えるのか。']), ('Field & Data', ['栃木県那須地域 / 60日間 / 468本の動画 / Instagram・YouTube・TikTok / 総インプレッション300万超 / 評定者間信頼性 κ = 0.82']), ('Main Finding', ['Instagramは将来訪問のための保存、YouTubeは比較・学習・計画、TikTokは即時的な好奇心・衝動を支える傾向が示されました。']), ('Interpretation', ['自動車移動を前提とする那須では、旅行者が情報を保存し、比較し、同行者と相談してから移動するため、意思決定の段階を観測しやすい環境でした。']), ('Publication', ['HCI International 2026 / Springer Nature / Lecture Notes in Computer Science / DOI: 10.1007/978-3-032-31407-9_5'])]),
    'contact-sheet.pdf': ('Kansei Research — Contact', 'MEDIA / RESEARCH / PARTNERSHIP', [('お問い合わせ内容', ['研究取材 / メディアインタビュー / 講演依頼 / 共同研究 / 自治体・観光協会との連携 / 研究資料・図版の確認']), ('Contact', ['Kansei Research Project', '株式会社エックスブレーンズ', '藤井 実彦 / Mitsuhiko Fujii', 'Email: mitfujii@gmail.com', '〒203-0053 東京都東久留米市本町2-3-1']), ('Web', ['Press Center: https://kansei.info/press', 'Research: https://kansei.info/research/hcii2026', 'Profile: https://kansei.info/about'])]),
}

for filename, (title, kicker, sections) in kit_specs.items():
    pdf(KIT_DIR / filename, title, kicker, sections)

zip_path = ROOT / 'public' / 'press' / 'kansei-research-press-kit.zip'
with ZipFile(zip_path, 'w', ZIP_DEFLATED) as archive:
    for path in sorted(RELEASE_DIR.iterdir()):
        archive.write(path, Path('Press Release') / path.name)
    for path in sorted(KIT_DIR.iterdir()):
        archive.write(path, Path('Press Kit') / path.name)

print(f'Generated {1 + len(kit_specs)} PDFs, 1 DOCX, 1 TXT, and 1 ZIP')
