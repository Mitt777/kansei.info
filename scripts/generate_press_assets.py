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
DOCX_FONT = 'Arial Unicode MS'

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

def kit_pdf(path, title, kicker, pages):
    """Build a deliberately paginated press-kit document.

    Each item in pages is a list of (heading, paragraphs) pairs. Keeping page
    breaks explicit makes future editorial updates predictable and prevents a
    short addition from unexpectedly changing the whole document.
    """
    doc = SimpleDocTemplate(str(path), pagesize=LETTER, rightMargin=inch, leftMargin=inch,
                            topMargin=.78*inch, bottomMargin=.82*inch, title=title,
                            author='Kansei Research Project')
    story = []
    for page_index, sections in enumerate(pages):
        page_title = title if page_index == 0 else f'{title} — {page_index + 1}'
        story.extend([Paragraph(kicker.upper(), SUBTITLE), Paragraph(page_title, TITLE), Spacer(1, 4)])
        for heading, paragraphs in sections:
            story.append(KeepTogether([Paragraph(heading, H1), Paragraph(paragraphs[0], BODY)]))
            story.extend(Paragraph(p, BODY) for p in paragraphs[1:])
        if page_index == len(pages) - 1:
            story += [Spacer(1, 14), Paragraph(PHILOSOPHY, QUOTE), Spacer(1, 12), Paragraph(CONTACT, SMALL)]
        else:
            story.append(PageBreak())
    doc.build(story, onFirstPage=footer, onLaterPages=footer)

release_title = '那須発のSNS観光研究が、国際会議HCII 2026でBest Paper Awardを受賞'
release_sections = [
    ('発表概要', ['Kansei Research Project（主宰：藤井実彦）は、栃木県那須地域をフィールドとして実施したSNS観光研究「Save → Plan → Impulse」が、国際会議HCI International 2026においてBest Paper Awardを受賞したことをお知らせします。', '本研究は、Instagram、YouTube、TikTokが観光客の意思決定の異なる段階を支える可能性を、60日間・468本の動画観測と視聴者反応の分析から示したものです。']),
    ('HCIIについて', ['HCI International（HCII）は、1984年に始まった、人とコンピュータの関係を扱うHuman-Computer Interaction（HCI）分野の国際会議です。2026年大会は第28回としてカナダ・モントリオールで開催され、94か国から大学・研究機関・企業・政府機関の7,435人が研究成果を投稿しました。査読を経た1,463本の論文と360本のショート研究論文が、Springerの国際学術シリーズに収録されています。']),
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
normal.font.name, normal.font.size = DOCX_FONT, Pt(10.5)
normal._element.rPr.rFonts.set(qn('w:ascii'), DOCX_FONT)
normal._element.rPr.rFonts.set(qn('w:hAnsi'), DOCX_FONT)
normal._element.rPr.rFonts.set(qn('w:eastAsia'), DOCX_FONT)
normal.paragraph_format.space_after, normal.paragraph_format.line_spacing = Pt(6), 1.1
for name, size, before, after in [('Title', 25, 0, 12), ('Heading 1', 16, 16, 8), ('Heading 2', 13, 12, 6), ('Heading 3', 12, 8, 4)]:
    st = doc.styles[name]
    st.font.name, st.font.size, st.font.color.rgb = DOCX_FONT, Pt(size), RGBColor(32, 35, 51)
    st._element.rPr.rFonts.set(qn('w:ascii'), DOCX_FONT)
    st._element.rPr.rFonts.set(qn('w:hAnsi'), DOCX_FONT)
    st._element.rPr.rFonts.set(qn('w:eastAsia'), DOCX_FONT)
    st.paragraph_format.space_before, st.paragraph_format.space_after = Pt(before), Pt(after)
p = doc.add_paragraph()
p.add_run('PRESS RELEASE / 2026').bold = True
p.runs[0].font.color.rgb = RGBColor(154, 122, 41)
title_p = doc.add_paragraph()
title_p.paragraph_format.space_after = Pt(16)
title_run = title_p.add_run(release_title)
title_run.font.name = DOCX_FONT
title_run._element.rPr.rFonts.set(qn('w:ascii'), DOCX_FONT)
title_run._element.rPr.rFonts.set(qn('w:hAnsi'), DOCX_FONT)
title_run._element.rPr.rFonts.set(qn('w:eastAsia'), DOCX_FONT)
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
    'research-one-page.pdf': ('Kansei Research — Overview', 'PRESS KIT / VERSION 1.1', [
        [('研究テーマ', ['AI時代に、人は何に心を動かされ、どのように意思決定し、実際の行動へ移るのか。Kansei Researchは、この問いを現場観察、デジタルデータ、心理学、Human-Computer Interaction（HCI）を通して研究します。']),
         ('研究の特徴', ['研究室だけで問いを立てるのではなく、地域の店舗、観光地、オンライン上の反応を起点にします。現場で見つけた課題を検証可能な形にし、国際研究を経て、再び社会で使える方法へ翻訳します。']),
         ('主な研究領域', ['Human Decision Making / Human-Computer Interaction / Psychology / Regional Tourism / Artificial Intelligence / Marketing / Digital Experience / Information Design']),
         ('代表研究', ['HCII 2026発表「Save → Plan → Impulse」は、Instagram、YouTube、TikTokが観光意思決定の異なる段階を支える可能性を示し、Best Paper Awardを受賞しました。'])],
        [('研究データ', ['観察期間60日間、動画468本、3プラットフォーム、総インプレッション300万超。視聴者コメントに表れた行動意図を分類し、評定者間信頼性 κ = 0.82を確認しました。']),
         ('社会への還元', ['研究成果を論文や書籍にとどめず、地域観光DX、情報発信、事業者支援、教育的な仕組みへ翻訳します。目的は技術そのものではなく、人が納得して次の行動を選べる環境をつくることです。']),
         ('想定される活用', ['自治体・観光組織：旅行前から来訪までの情報設計。地域事業者：媒体ごとの役割に合わせた発信。研究者・大学：HCI、観光行動、プラットフォーム比較の共同研究。メディア：AI時代の意思決定と地域実践に関する取材。']),
         ('関連情報', ['Research: https://kansei.info/research/hcii2026', 'Press Center: https://kansei.info/press', 'DOI: https://doi.org/10.1007/978-3-032-31407-9_5'])]
    ]),
    'research-timeline.pdf': ('From Local Practice to International Research', 'RESEARCH TIMELINE / VERSION 1.1', [
        [('01 — Field Observation', ['那須地域の飲食店、カフェ、観光施設を継続的に訪問。魅力ある体験が存在しても、その価値がオンライン上で十分に届かず、来訪の意思決定につながらない課題を観察しました。']),
         ('02 — Practical Communication', ['SNS動画を制作・公開し、Instagram、YouTube、TikTokでの反応を記録。媒体によって「保存」「比較」「すぐ行きたい」といった反応が異なることに着目しました。']),
         ('03 — Research Design', ['現場の気づきを「異なるSNSは観光意思決定の異なる段階を支えるのか」という研究質問へ転換。60日間・468本の動画を観測対象としました。']),
         ('04 — Analysis', ['視聴者コメントに表れた行動意図を分類し、複数評定者によるコーディングを実施。評定者間信頼性 κ = 0.82を確認しました。'])],
        [('05 — Model Formation', ['Instagram = Save、YouTube = Plan、TikTok = Impulseという順次モデルを提案。これはプラットフォームの優劣ではなく、意思決定段階ごとの役割の違いを表します。']),
         ('06 — International Publication', ['研究成果をHCI International 2026で発表し、Springer NatureのLecture Notes in Computer Scienceに掲載。DOI: 10.1007/978-3-032-31407-9_5']),
         ('07 — Recognition', ['HCII 2026においてBest Paper Awardを受賞。現場起点の観光研究が、HCIの国際的な研究コミュニティで評価されました。']),
         ('08 — Return & Future', ['成果を地域事業者、自治体、観光組織の情報設計へ還元。今後は実来訪、多地域・多業種、長期的行動、AI支援型観光体験へ検証を広げます。'])]
    ]),
    'mitsuhiko-fujii-profile.pdf': ('藤井 実彦 / Mitsuhiko Fujii', 'RESEARCHER PROFILE / VERSION 1.1', [
        [('公式プロフィール', ['Kansei Research Project主宰、株式会社エックスブレーンズ代表。青山学院大学文学部教育学科心理学専攻卒業。WEBマーケティング、漫画制作、地域フィールドワークを通じて、人が何に心を動かされ、どのように行動へ移るのかを研究しています。']),
         ('研究の焦点', ['Human Decision Making / Human-Computer Interaction / Regional Tourism / Artificial Intelligence / Digital Experience / Information Design']),
         ('活動', ['書籍、フィールド調査、国際学会発表、地域観光DX、情報発信支援を横断し、「現場から研究へ、研究から社会へ」という循環を構築しています。']),
         ('代表的研究成果', ['Save → Plan → Impulse: A Cross-Platform Sequential Model of Short-Form Video Influence on Tourist Mobility in Car-Centric Rural Regions. HCII 2026 / Springer LNCS / Best Paper Award.'])],
        [('English Bio', ['Mitsuhiko Fujii is the founder of the Kansei Research Project and Xbrains Inc. He studied psychology at Aoyama Gakuin University. His work explores how people discover value, form intentions, and move from digital experience to real-world action.']),
         ('Research Approach', ['His research connects fieldwork, psychology, Human-Computer Interaction, regional tourism, marketing, and AI. Rather than studying technology in isolation, he examines how digital systems can support meaningful human decisions.']),
         ('For Media', ['Recommended attribution: “Mitsuhiko Fujii, researcher and founder of the Kansei Research Project.” For Japanese media: 「Kansei Research Project主宰・藤井実彦」.']),
         ('Links', ['Profile: https://kansei.info/about', 'Research: https://kansei.info/research/hcii2026', 'Press Center: https://kansei.info/press'])]
    ]),
    'research-faq.pdf': ('Kansei Research — FAQ', 'MEDIA & RESEARCH FAQ / VERSION 1.1', [
        [('Q1. Kansei Researchとは何ですか？', ['AI時代の人間の意思決定と行動を、心理学、HCI、地域観光、AIなどを横断して研究するプロジェクトです。']),
         ('Q2. 研究はどこから始まったのですか？', ['那須地域の店舗や観光地を訪ねる中で、現地の価値がオンラインで十分に伝わらないという課題に出会ったことが出発点です。']),
         ('Q3. HCII 2026研究の要点は？', ['Instagram = Save、YouTube = Plan、TikTok = Impulseという、観光意思決定における異なる役割を提案しました。']),
         ('Q4. プラットフォームの優劣を示す研究ですか？', ['いいえ。それぞれが異なる意思決定段階を支える可能性を示したもので、単純な効果ランキングではありません。'])],
        [('Q5. どのようなデータを使いましたか？', ['60日間に公開された468本の動画と視聴者反応を対象に、Instagram、YouTube、TikTokを比較しました。総インプレッションは300万を超えています。']),
         ('Q6. コメントはどのように分析しましたか？', ['将来の訪問候補として覚える反応、比較・計画につながる反応、即時的な訪問意欲など、行動意図として分類しました。']),
         ('Q7. 分類の信頼性は確認されていますか？', ['複数評定者によるコーディングを行い、評定者間信頼性は κ = 0.82でした。']),
         ('Q8. 実際の来訪を証明した研究ですか？', ['いいえ。中心となるのはSNSコメントに表れた行動意図です。実来訪との関係は、位置情報、調査、事業者データ等を用いた今後の検証課題です。']),
         ('Q9. どこまで一般化できますか？', ['那須という自動車中心の地方観光地で得られた結果です。他地域、交通条件、業種、年齢層で同じ傾向が得られるかは追加検証が必要です。'])],
        [('Q10. 地域ではどう活用できますか？', ['保存される素材、比較・計画を助ける説明、即時的な関心を生む短尺表現を、旅行者の意思決定段階に合わせて組み合わせる際の設計仮説になります。']),
         ('Q11. 論文を引用するには？', ['Springer掲載論文の書誌情報とDOIをご使用ください。DOI: 10.1007/978-3-032-31407-9_5']),
         ('Q12. 図版や文章を報道で使用できますか？', ['掲載前に用途、媒体、公開予定日をご連絡ください。提供可能な素材とクレジット表記をご案内します。']),
         ('Q13. 詳しい学術Q&Aはありますか？', ['方法論、理論的貢献、限界、一般化可能性、実務的示唆、将来研究を整理した日英のAcademic Q&AをPress Centerで公開しています。']),
         ('Q14. 取材・共同研究は可能ですか？', ['可能です。メディア取材、講演、大学・研究者との共同研究、自治体・観光組織との連携を受け付けています。'])]
    ]),
    'research-summary.pdf': ('Save → Plan → Impulse', 'HCII 2026 RESEARCH SUMMARY / VERSION 1.1', [
        [('Executive Summary', ['本研究は、短尺動画プラットフォームが観光意思決定の異なる段階を支える可能性を検討しました。Instagramは将来訪問のための保存、YouTubeは比較・学習・計画、TikTokは即時的な好奇心・衝動と結びつく傾向が示されました。']),
         ('Research Question', ['異なるSNSプラットフォームは、旅行者の意思決定に異なる影響を与えるのか。']),
         ('Field', ['対象地域は栃木県那須地域です。自動車移動を前提とし、旅行者が情報を保存し、比較し、同行者と相談してから移動する環境は、意思決定段階を観察する上で重要な研究文脈となりました。']),
         ('At a Glance', ['観察期間：60日間 / 動画：468本 / プラットフォーム：Instagram・YouTube・TikTok / 総インプレッション：300万超 / 評定者間信頼性：κ = 0.82'])],
        [('Method', ['同一地域に関する動画と視聴者反応をプラットフォーム横断で観察し、コメントに表れた行動意図を分類しました。媒体ごとに現れる反応の分布を比較し、意思決定段階との関係を検討しました。']),
         ('Save — Instagram', ['場所や体験を将来の候補として覚え、後から見返す行動と結びつく反応が見られました。旅行が直ちに実行されなくても、選択肢として保持される段階です。']),
         ('Plan — YouTube', ['場所、メニュー、移動、体験内容を詳しく知り、他の選択肢と比較しながら準備する反応が見られました。不確実性を下げ、旅行計画を具体化する段階です。']),
         ('Impulse — TikTok', ['短時間で好奇心を生み、「行ってみたい」「今度行く」といった即時的な動機づけにつながる反応が見られました。感情が行動意図へ近づく段階です。'])],
        [('Interpretation', ['3つの媒体は競合するだけでなく、発見から記憶、比較、計画、行動意図までを分担する可能性があります。地域の情報発信は、単一媒体の再生数だけでなく、旅行者が今どの段階にいるかを考慮して設計する必要があります。']),
         ('What the Study Does Not Claim', ['本研究は、個人が必ずInstagramからYouTube、TikTokへ順番に移動することを追跡したものではありません。また、コメントで表明された意図と実際の来訪が同一であることを証明するものでもありません。']),
         ('Practical Implications', ['保存しやすい視覚情報、計画に必要な詳しい説明、瞬間的な関心を生む表現を役割別に設計し、Webサイト、地図、予約、現地体験へつなぐことが考えられます。']),
         ('Future Research', ['実来訪の測定、多地域・多業種での再検証、長期的な行動変化、AIによる個別支援、デジタル体験から現実行動へ至る過程の精緻化を予定しています。'])],
        [('Publication', ['Paper: Save → Plan → Impulse: A Cross-Platform Sequential Model of Short-Form Video Influence on Tourist Mobility in Car-Centric Rural Regions', 'Conference: HCI International 2026', 'Publisher: Springer Nature / Series: Lecture Notes in Computer Science', 'DOI: https://doi.org/10.1007/978-3-032-31407-9_5']),
         ('Award', ['Best Paper Award, HCI International 2026.']),
         ('Academic Resources', ['発表資料と、方法論・理論的貢献・限界・一般化可能性・実務的示唆・将来研究を整理した日英のAcademic Q&AはPress Centerから閲覧できます。']),
         ('Contact for Collaboration', ['HCI、AI、観光、意思決定、地域実装に関する共同研究・取材・講演のご相談を受け付けています。https://kansei.info/press'])]
    ]),
    'contact-sheet.pdf': ('Kansei Research — Contact', 'MEDIA / RESEARCH / PARTNERSHIP / VERSION 1.1', [
        [('お問い合わせ内容', ['研究取材 / メディアインタビュー / 講演依頼 / 共同研究 / 自治体・観光協会との連携 / 研究資料・図版の確認']),
         ('Contact', ['Kansei Research Project', '株式会社エックスブレーンズ', '藤井 実彦 / Mitsuhiko Fujii', 'Email: mitfujii@gmail.com', '〒203-0053 東京都東久留米市本町2-3-1']),
         ('ご連絡時にお知らせください', ['媒体・組織名、企画または研究テーマ、ご希望内容、公開・実施予定日、回答期限、オンラインまたは対面の希望をお書き添えください。']),
         ('対応テーマ', ['AI時代の人間の意思決定 / HCI / SNSと観光行動 / 地域観光DX / デジタル体験 / 研究成果の社会実装'])],
        [('提供可能な資料', ['研究概要、研究者プロフィール、タイムライン、FAQ、プレスリリース、発表スライド、日英Academic Q&A。写真・図版の使用については、用途と掲載条件を確認した上で個別にご案内します。']),
         ('学術的なお問い合わせ', ['論文の方法論、理論的貢献、研究上の限界については、まずAcademic Resourcesをご参照ください。共同研究のご提案では、対象地域、データ、期間、期待する成果をお知らせください。']),
         ('Web', ['Press Center: https://kansei.info/press', 'Research: https://kansei.info/research/hcii2026', 'Profile: https://kansei.info/about', 'DOI: https://doi.org/10.1007/978-3-032-31407-9_5']),
         ('表記', ['日本語：Kansei Research Project主宰・藤井実彦', 'English: Mitsuhiko Fujii, researcher and founder of the Kansei Research Project'])]
    ])
}

for filename, (title, kicker, pages) in kit_specs.items():
    kit_pdf(KIT_DIR / filename, title, kicker, pages)

zip_path = ROOT / 'public' / 'press' / 'kansei-research-press-kit.zip'
with ZipFile(zip_path, 'w', ZIP_DEFLATED) as archive:
    for path in sorted(RELEASE_DIR.iterdir()):
        archive.write(path, Path('Press Release') / path.name)
    for path in sorted(KIT_DIR.iterdir()):
        archive.write(path, Path('Press Kit') / path.name)

print(f'Generated {1 + len(kit_specs)} PDFs, 1 DOCX, 1 TXT, and 1 ZIP')
