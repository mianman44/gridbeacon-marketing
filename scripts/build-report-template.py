"""Builds public/downloads/local-seo-report-template.docx.

The free Word template offered on /local-seo-report-template. Uses only
the standard library: a .docx is a zip of XML parts. Run from the
repository root after changing the wording, and keep the section order
the same as the page's:  python scripts/build-report-template.py
"""
import zipfile
from xml.sax.saxutils import escape

OUT = "public/downloads/local-seo-report-template.docx"
W = "http://schemas.openxmlformats.org/wordprocessingml/2006/main"
WIDTH = 9746  # usable page width in twentieths of a point


def run(text, bold=False, colour=None, italic=False):
    props = ("<w:b/>" if bold else "") + ("<w:i/>" if italic else "") + (f'<w:color w:val="{colour}"/>' if colour else "")
    return f'<w:r><w:rPr>{props}</w:rPr><w:t xml:space="preserve">{escape(text)}</w:t></w:r>'


def para(text, style=None, **kw):
    pr = f'<w:pPr><w:pStyle w:val="{style}"/></w:pPr>' if style else ""
    return f"<w:p>{pr}{run(text, **kw)}</w:p>"


def hint(text):
    return para(text, "Hint")


def bullet(text):
    return f'<w:p><w:pPr><w:pStyle w:val="ListBullet"/><w:numPr><w:ilvl w:val="0"/><w:numId w:val="1"/></w:numPr></w:pPr>{run(text)}</w:p>'


def table(header, rows, widths, height=None):
    scale = WIDTH / sum(widths)
    widths = [int(w * scale) for w in widths]

    def cell(text, width, head):
        shade = '<w:shd w:val="clear" w:color="auto" w:fill="EAF1FE"/>' if head else ""
        return (f'<w:tc><w:tcPr><w:tcW w:w="{width}" w:type="dxa"/>{shade}</w:tcPr>'
                f'<w:p><w:pPr><w:spacing w:before="60" w:after="60"/></w:pPr>{run(text, bold=head)}</w:p></w:tc>')

    def row(cells, head=False):
        rule = f'<w:trHeight w:val="{height}"/>' if height and not head else ""
        repeat = "<w:tblHeader/>" if head else ""
        return f'<w:tr><w:trPr><w:cantSplit/>{rule}{repeat}</w:trPr>{"".join(cell(c, w, head) for c, w in zip(cells, widths))}</w:tr>'

    borders = "".join(f'<w:{side} w:val="single" w:sz="4" w:space="0" w:color="C9D5E6"/>' for side in ("top", "left", "bottom", "right", "insideH", "insideV"))
    grid = "".join(f'<w:gridCol w:w="{w}"/>' for w in widths)
    return (f'<w:tbl><w:tblPr><w:tblW w:w="{sum(widths)}" w:type="dxa"/><w:tblBorders>{borders}</w:tblBorders>'
            f'<w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="100" w:type="dxa"/><w:right w:w="100" w:type="dxa"/></w:tblCellMar></w:tblPr>'
            f'<w:tblGrid>{grid}</w:tblGrid>{row(header, True)}{"".join(row(r) for r in rows)}</w:tbl><w:p/>')


body = "".join([
    para("Local SEO Report", "Title"),
    table(["Business", "Location", "Reporting period", "Prepared by"], [["[Business name]", "[City or service area]", "[Month and year]", "[Your name or agency]"]], [3, 3, 2, 3]),

    para("1. The headline", "Heading1"),
    hint("Two or three sentences. Did visibility go up or down, why, and what happens next? Write this part last."),
    para("Visibility for [main keyword] went [up/down] from [x]% to [y]% this month. The biggest change was in [area]. Next month we will [main priority]."),

    para("2. Scorecard", "Heading1"),
    hint("Use the same keywords, grid, centre and radius as last month, or the numbers can't be compared."),
    table(["Measure", "Last month", "This month", "Change"], [
        ["Visibility (share of points in the top 10)", "", "", ""],
        ["Map pack share (share of points in the top 3)", "", "", ""],
        ["Average rank (where the business appears)", "", "", ""],
        ["Total average rank (every point)", "", "", ""],
        ["Calls from the Google profile", "", "", ""],
        ["Direction requests", "", "", ""],
        ["Website clicks", "", "", ""],
        ["Google reviews (total)", "", "", ""],
        ["Average star rating", "", "", ""],
    ], [5, 2, 2, 2]),

    para("3. Rankings on the map", "Heading1"),
    hint("Paste last month's heatmap on the left and this month's on the right."),
    table(["Last month: [date]", "This month: [date]"], [["[Paste heatmap]", "[Paste heatmap]"]], [1, 1], height=3400),
    para("Strongest area: [area and why]"),
    para("Weakest area: [area and likely reason]"),

    para("4. Keywords", "Heading1"),
    table(["Keyword", "Visibility last month", "Visibility this month", "Average rank", "Note"], [["[Keyword]", "", "", "", ""] for _ in range(5)], [4, 2, 2, 2, 3]),

    para("5. Competitors", "Heading1"),
    hint("Name the businesses that rank above this one, and where. Three is enough."),
    table(["Competitor", "Average rank", "Reviews and rating", "Where they beat us"], [["[Competitor]", "", "", ""] for _ in range(3)], [3, 2, 2, 4]),

    para("6. Work completed", "Heading1"),
    table(["Date", "What we did", "Why"], [["", "", ""] for _ in range(4)], [2, 5, 4]),

    para("7. Next month", "Heading1"),
    hint("Two or three priorities. Give each an owner, especially if you need something from the client."),
    table(["Priority", "Owner", "Due"], [["", "", ""] for _ in range(3)], [6, 3, 2]),
    para("What we need from you: [photos, approvals, access or answers]"),

    para("8. How we measured this", "Heading1"),
    bullet("Grid: [size, for example 7 × 7], radius [miles], centred on [address or area]"),
    bullet("Scans run on: [dates]"),
    bullet("Points where the business didn't appear count as rank [21] in the total average"),
    bullet("Calls, direction requests and website clicks are from Google Business Profile performance"),
    para("Google decides rankings, and results vary by searcher, place and time. This report shows positions on the dates above.", "Hint"),
    para("Free template by GridBeacon. You can delete this line. gridbeaconhq.com", colour="8291A7"),
])

document = (f'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="{W}"><w:body>{body}'
            '<w:sectPr><w:pgSz w:w="12240" w:h="15840"/><w:pgMar w:top="1100" w:right="1247" w:bottom="1100" w:left="1247" w:header="600" w:footer="600" w:gutter="0"/></w:sectPr>'
            '</w:body></w:document>')


def style(sid, name, size, colour, bold=False, italic=False, before=0, after=120, keep=False, level=None):
    ppr = ("<w:keepNext/>" if keep else "") + f'<w:spacing w:before="{before}" w:after="{after}"/>' + (f'<w:outlineLvl w:val="{level}"/>' if level is not None else "")
    rpr = ("<w:b/>" if bold else "") + ("<w:i/>" if italic else "") + f'<w:color w:val="{colour}"/><w:sz w:val="{size}"/><w:szCs w:val="{size}"/>'
    return f'<w:style w:type="paragraph" w:styleId="{sid}"><w:name w:val="{name}"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr>{ppr}</w:pPr><w:rPr>{rpr}</w:rPr></w:style>'


styles = (f'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles xmlns:w="{W}">'
          '<w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/><w:sz w:val="22"/><w:szCs w:val="22"/><w:lang w:val="en-US"/></w:rPr></w:rPrDefault>'
          '<w:pPrDefault><w:pPr><w:spacing w:after="120" w:line="264" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>'
          '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>'
          + style("Title", "Title", 48, "0F172A", bold=True, after=200)
          + style("Heading1", "heading 1", 28, "1D4ED8", bold=True, before=320, after=100, keep=True, level=0)
          + style("Hint", "Hint", 20, "64748B", italic=True, after=140, keep=True)
          + style("ListBullet", "List Bullet", 22, "0F172A", after=60)
          + "</w:styles>")

numbering = (f'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:numbering xmlns:w="{W}"><w:abstractNum w:abstractNumId="0"><w:multiLevelType w:val="singleLevel"/>'
             '<w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="bullet"/><w:lvlText w:val="•"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="420" w:hanging="260"/></w:pPr></w:lvl></w:abstractNum>'
             '<w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num></w:numbering>')

REL = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
PKG = "http://schemas.openxmlformats.org/package/2006"
MAIN = "application/vnd.openxmlformats-officedocument.wordprocessingml"
HEAD = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
parts = {
    "[Content_Types].xml": f'{HEAD}<Types xmlns="{PKG}/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="{MAIN}.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="{MAIN}.styles+xml"/><Override PartName="/word/numbering.xml" ContentType="{MAIN}.numbering+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>',
    "_rels/.rels": f'{HEAD}<Relationships xmlns="{PKG}/relationships"><Relationship Id="rId1" Type="{REL}/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="{PKG}/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>',
    "word/_rels/document.xml.rels": f'{HEAD}<Relationships xmlns="{PKG}/relationships"><Relationship Id="rId1" Type="{REL}/styles" Target="styles.xml"/><Relationship Id="rId2" Type="{REL}/numbering" Target="numbering.xml"/></Relationships>',
    "docProps/core.xml": f'{HEAD}<cp:coreProperties xmlns:cp="{PKG}/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:title>Local SEO Report Template</dc:title><dc:creator>GridBeacon</dc:creator></cp:coreProperties>',
    "word/document.xml": document,
    "word/styles.xml": styles,
    "word/numbering.xml": numbering,
}
with zipfile.ZipFile(OUT, "w", zipfile.ZIP_DEFLATED) as archive:
    for name, content in parts.items():
        # A fixed timestamp, so rebuilding unchanged wording changes nothing.
        archive.writestr(zipfile.ZipInfo(name, (2026, 1, 1, 0, 0, 0)), content.encode("utf-8"), zipfile.ZIP_DEFLATED)
print("wrote", OUT)
