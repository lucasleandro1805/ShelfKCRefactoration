#!/usr/bin/env python3
"""
Gera js/gen-layouts.js: as telas do v1 e do v2 atual desenhadas a partir dos layouts XML reais.

Para cada tela do inventário (js/inventory.js) lê o layout principal (+ includes, itens de lista e
componentes próprios do app), resolve textos, cores, tamanhos e visibilidade, e produz HTML.
Também liga a navegação (botões → telas que esta tela abre, segundo o inventário) e prepara, por
estado do inventário, quais views o código mostra/esconde (ids citados em "Mostra"/"Esconde").

Uso:  python3 tools/gen_layouts.py
Só lê os repositórios v1 e v2; escreve apenas js/gen-layouts.js.
"""
import glob, html, json, os, re, subprocess, sys, unicodedata
import xml.etree.ElementTree as ET

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
PROTO = os.path.join(ROOT, "v2-prototype")
REPOS = {"v1": os.path.join(ROOT, "v1"), "v2a": os.path.join(ROOT, "v2")}
A = "{http://schemas.android.com/apk/res/android}"
APP = "{http://schemas.android.com/apk/res-auto}"
TOOLS = "{http://schemas.android.com/tools}"
PRIMARY = {"v1": "#0B877D", "v2a": "#0B877D"}
PRIMARY_DARK = {"v1": "#0b6f67", "v2a": "#035E57"}


def strip_ns(tag):
    return tag.split("}")[-1]


def norm(t):
    t = unicodedata.normalize("NFD", t or "").encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", " ", t).strip()


# ---------------------------------------------------------------- recursos
class Res:
    def __init__(self, ver):
        self.ver = ver
        repo = REPOS[ver]
        mains = [os.path.join(repo, "app/src/main"), os.path.join(repo, "priceComponents/src/main"),
                 os.path.join(repo, "app/src/pricefy")]
        self.layouts = {}
        for m in mains:
            for f in glob.glob(os.path.join(m, "res/**/layout/*.xml"), recursive=True) + glob.glob(os.path.join(m, "res/layout/*.xml")):
                self.layouts.setdefault(os.path.basename(f)[:-4], f)
        self.strings, self.colors, self.dimens, self.drawables, self.plurals = {}, {}, {}, {}, {}
        for m in mains:
            for f in glob.glob(os.path.join(m, "res/values/*.xml")):
                self._values(f)
            for f in glob.glob(os.path.join(m, "res/drawable*/*.xml")):
                self.drawables.setdefault(os.path.basename(f)[:-4], f)
            for f in glob.glob(os.path.join(m, "res/drawable*/*.png")) + glob.glob(os.path.join(m, "res/mipmap*/*.png")):
                self.drawables.setdefault(os.path.basename(f)[:-4], f)
        # componentes próprios: classe -> layout que ela infla
        self.comp = {}
        srcs = []
        for m in [os.path.join(repo, "app/src/main/java"), os.path.join(repo, "priceComponents/src/main/java")]:
            srcs += glob.glob(os.path.join(m, "**/*.kt"), recursive=True) + glob.glob(os.path.join(m, "**/*.java"), recursive=True)
        self.src_by_class = {}
        for f in srcs:
            self.src_by_class[os.path.basename(f).rsplit(".", 1)[0]] = f

    def _values(self, f):
        try:
            root = ET.parse(f).getroot()
        except ET.ParseError:
            return
        for e in root:
            n = e.get("name")
            if not n:
                continue
            tag = strip_ns(e.tag)
            txt = "".join(e.itertext()).strip()
            if tag == "string":
                self.strings.setdefault(n, txt.replace("\\n", "\n").replace("\\'", "'").replace('\\"', '"'))
            elif tag == "color":
                self.colors.setdefault(n, txt)
            elif tag == "dimen":
                self.dimens.setdefault(n, txt)
            elif tag == "plurals":
                items = {i.get("quantity"): "".join(i.itertext()).strip() for i in e}
                self.plurals.setdefault(n, items.get("other") or next(iter(items.values()), ""))

    def text(self, v):
        if not v:
            return ""
        if v.startswith("@string/") or v.startswith("@android:string/"):
            k = v.split("/", 1)[1]
            return self.strings.get(k, {"ok": "OK", "cancel": "Cancelar", "yes": "Sim", "no": "Não"}.get(k, k))
        if v.startswith("@{"):
            m = re.search(r"@string/([a-zA-Z0-9_]+)", v)
            return self.strings.get(m.group(1), "—") if m else "—"
        return v.replace("\\n", "\n")

    def color(self, v, depth=0):
        if not v or depth > 5:
            return None
        if v.startswith("#"):
            h = v[1:]
            if len(h) == 8:  # AARRGGBB
                a = int(h[:2], 16) / 255
                return f"rgba({int(h[2:4],16)},{int(h[4:6],16)},{int(h[6:8],16)},{a:.2f})"
            if len(h) == 3:
                h = "".join(c * 2 for c in h)
            return "#" + h[:6]
        if v.startswith("@color/") or v.startswith("@android:color/"):
            k = v.split("/", 1)[1]
            if k in self.colors:
                return self.color(self.colors[k], depth + 1)
            return {"white": "#fff", "black": "#000", "transparent": "transparent", "darker_gray": "#aaa"}.get(k)
        if v.startswith("?"):
            k = v.split("/")[-1].split(":")[-1]
            return {"colorPrimary": PRIMARY[self.ver], "colorPrimaryDark": PRIMARY_DARK[self.ver], "colorAccent": "#EF8943",
                    "colorOnPrimary": "#fff", "colorSurface": "#fff", "colorOnSurface": "#222", "textColorPrimary": "#222",
                    "textColorSecondary": "#757575", "colorSecondary": "#EF8943", "colorControlNormal": "#666",
                    "colorBackground": "#fafafa", "colorError": "#B3261E"}.get(k)
        return None

    def dp(self, v, depth=0):
        if not v or depth > 4:
            return None
        if v.startswith("@dimen/"):
            return self.dp(self.dimens.get(v[7:], ""), depth + 1)
        m = re.match(r"^(-?[\d.]+)(dp|dip|sp|px)$", v)
        return float(m.group(1)) if m else None

    def shape(self, name):
        """Fundo vindo de drawable <shape>/<selector>: cor sólida, borda e cantos."""
        f = self.drawables.get(name)
        if not f or not f.endswith(".xml"):
            return {}
        try:
            root = ET.parse(f).getroot()
        except ET.ParseError:
            return {}
        css = {}
        shape = root if strip_ns(root.tag) == "shape" else root.find(".//shape")
        if strip_ns(root.tag) in ("selector", "ripple", "layer-list") and shape is None:
            for it in root.iter():
                if strip_ns(it.tag) == "item" and it.get(A + "drawable", "").startswith("@drawable/"):
                    return self.shape(it.get(A + "drawable")[10:])
                if strip_ns(it.tag) == "shape":
                    shape = it
                    break
        if shape is None:
            return {}
        if shape.get(A + "shape") == "oval":
            css["border-radius"] = "50%"
        for c in shape:
            t = strip_ns(c.tag)
            if t == "solid":
                col = self.color(c.get(A + "color"))
                if col:
                    css["background"] = col
            elif t == "corners":
                r = self.dp(c.get(A + "radius", "")) or self.dp(c.get(A + "topLeftRadius", ""))
                if r:
                    css["border-radius"] = f"{r:g}px"
            elif t == "stroke":
                w = self.dp(c.get(A + "width", "1dp")) or 1
                col = self.color(c.get(A + "color")) or "#ccc"
                css["border"] = f"{w:g}px solid {col}"
        return css

    def component_layout(self, cls):
        """Layout que um componente próprio (ex.: M3BigCard) infla no código."""
        short = cls.split(".")[-1]
        if short in self.comp:
            return self.comp[short]
        f = self.src_by_class.get(short)
        lay = None
        if f:
            src = open(f, encoding="utf-8", errors="ignore").read()
            m = re.search(r"R\.layout\.([a-z0-9_]+)", src)
            if m:
                lay = m.group(1)
            else:
                m = re.search(r"\b([A-Z][A-Za-z0-9]+)Binding\.inflate", src)
                if m:
                    snake = re.sub(r"(?<!^)(?=[A-Z])", "_", m.group(1)).lower()
                    lay = snake if snake in self.layouts else None
        self.comp[short] = lay
        return lay


# ---------------------------------------------------------------- ícones
ICON_RULES = [
    ("arrow_back", "arrow_back"), ("back", "arrow_back"), ("close", "close"), ("clear", "close"), ("search", "search"), ("lupa", "search"),
    ("camera", "photo_camera"), ("photo", "photo_camera"), ("bar_code", "barcode_scanner"), ("barcode", "barcode_scanner"), ("scan", "barcode_scanner"),
    ("print", "print"), ("printer", "print"), ("plus", "add"), ("add", "add"), ("delete", "delete"), ("trash", "delete"), ("lixeira", "delete"),
    ("edit", "edit"), ("pencil", "edit"), ("check_circle", "check_circle"), ("check", "check"), ("done", "check"), ("filter", "filter_list"),
    ("more_vert", "more_vert"), ("more", "more_horiz"), ("menu", "menu"), ("config", "settings"), ("setting", "settings"), ("gear", "settings"),
    ("bluetooth", "bluetooth"), ("wifi", "wifi"), ("info", "info"), ("warning", "warning"), ("alert", "warning"), ("error", "error"),
    ("calendar", "calendar_month"), ("date", "calendar_month"), ("question", "help"), ("help", "help"), ("faq", "help"), ("home", "home"),
    ("less", "remove"), ("minus", "remove"), ("notif", "notifications"), ("list", "list"), ("person", "person"), ("user", "person"), ("profile", "account_circle"), ("store", "storefront"), ("loja", "storefront"),
    ("eletronic", "tablet_android"), ("electronic", "tablet_android"), ("esl", "tablet_android"), ("offer", "sell"), ("tag", "sell"),
    ("poster", "request_quote"), ("cartaz", "request_quote"), ("history", "history"), ("historic", "history"), ("download", "download"),
    ("upload", "upload"), ("share", "share"), ("refresh", "refresh"), ("sync", "sync"), ("flash", "flashlight_on"), ("torch", "flashlight_on"),
    ("arrow_right", "chevron_right"), ("chevron_right", "chevron_right"), ("arrow_forward", "arrow_forward"), ("arrow_down", "expand_more"),
    ("expand", "expand_more"), ("arrow_up", "expand_less"), ("image", "image"), ("gallery", "photo_library"), ("star", "star"), ("lock", "lock"),
    ("eye", "visibility"), ("visib", "visibility"), ("send", "send"), ("link_off", "link_off"), ("unlink", "link_off"), ("link", "link"),
    ("dashboard", "dashboard"), ("chart", "bar_chart"), ("ribbon", "bookmark"), ("fita", "bookmark"), ("facing", "view_column"),
    ("rebaixa", "trending_down"), ("demote", "trending_down"), ("communication", "campaign"), ("comunicado", "campaign"), ("box", "inventory_2"),
    ("product", "inventory_2"), ("logout", "logout"), ("exit", "logout"), ("clipboard", "assignment_turned_in"), ("sad", "sentiment_dissatisfied"),
    ("empty", "inbox"), ("not_found", "search_off"), ("keyboard", "keyboard"), ("radio", "radio_button_unchecked"), ("plate", "restaurant"),
]
ICON_RULES.insert(0, ("search", "search"))
ICON_RULES.insert(1, ("toolbarprint", "print"))
FA = {"boxes": "inventory_2", "box": "inventory_2", "tags": "sell", "tag": "sell", "barcode": "barcode_scanner", "print": "print", "search": "search",
      "check": "check", "times": "close", "exclamation": "priority_high", "info": "info", "camera": "photo_camera", "clipboard-check": "assignment_turned_in",
      "file-invoice-dollar": "request_quote", "history": "history", "calendar": "calendar_month", "trash": "delete", "plus": "add"}


def icon_for(name):
    n = (name or "").lower()
    for k, v in ICON_RULES:
        if k in n:
            return v
    return None


# ---------------------------------------------------------------- render
CLICKABLE = {"Button", "MaterialButton", "AppCompatButton", "ImageButton", "FloatingActionButton", "ExtendedFloatingActionButton", "PrintButton"}


class Ctx:
    def __init__(self, res, items):
        self.res = res
        self.items = list(items)
        self.ids = set()
        self.clicks = []  # (index, text, id, kind)
        self.depth = 0


def css_of(d):
    return ";".join(f"{k}:{v}" for k, v in d.items() if v is not None)


def size(res, v, axis, parent_dir, weight):
    if v in ("match_parent", "fill_parent"):
        return {"align-self": "stretch"} if axis == ("width" if parent_dir == "column" else "height") else {"flex": "1 1 auto", axis: "auto"} if axis == ("height" if parent_dir == "column" else "width") else {axis: "100%"}
    if v == "0dp" or v == "0px":
        if weight:
            return {"flex": f"{weight} 1 0", "min-" + axis: "0"}
        return {"align-self": "stretch"} if axis == ("width" if parent_dir == "column" else "height") else {"flex": "1 1 0"}
    if v == "wrap_content" or v is None:
        return {}
    d = res.dp(v)
    return {axis: f"{d:g}px", "flex-shrink": "0"} if d is not None else {}


def box_css(el, res, parent_dir):
    g = el.get
    css = {}
    w = g(A + "layout_weight")
    css.update(size(res, g(A + "layout_width"), "width", parent_dir, w))
    css.update(size(res, g(A + "layout_height"), "height", parent_dir, w))
    # padding / margin
    for kind, pre in (("padding", "padding"), ("margin", "layout_margin")):
        allv = res.dp(g(A + pre, "") or "")
        hv = res.dp(g(A + pre + "Horizontal", "") or "")
        vv = res.dp(g(A + pre + "Vertical", "") or "")
        sides = {}
        for side, names in (("top", ["Top"]), ("bottom", ["Bottom"]), ("left", ["Left", "Start"]), ("right", ["Right", "End"])):
            val = None
            for n in names:
                val = res.dp(g(A + pre + n, "") or "") if val is None else val
            if val is None:
                val = vv if side in ("top", "bottom") else hv
            if val is None:
                val = allv
            if val:
                sides[side] = val
        for side, val in sides.items():
            css[f"{kind}-{side}"] = f"{val:g}px"
    bg = g(A + "background") or g(APP + "backgroundTint") or g(APP + "cardBackgroundColor")
    if bg:
        col = res.color(bg)
        if col:
            css["background"] = col
        elif bg.startswith("@drawable/"):
            css.update(res.shape(bg[10:]))
    if g(A + "visibility") == "gone":
        css["display"] = "none"
    elif g(A + "visibility") == "invisible":
        css["visibility"] = "hidden"
    if g(A + "alpha"):
        css["opacity"] = g(A + "alpha")
    lg = (g(A + "layout_gravity") or "")
    if "center_horizontal" in lg or lg == "center":
        css["align-self"] = "center"
    elif "end" in lg or "right" in lg:
        css["align-self"] = "flex-end"
    if g(APP + "cardCornerRadius"):
        r = res.dp(g(APP + "cardCornerRadius"))
        if r is not None:
            css["border-radius"] = f"{r:g}px"
    if g(A + "elevation") or g(APP + "cardElevation"):
        e = res.dp(g(A + "elevation") or g(APP + "cardElevation")) or 0
        if e:
            css["box-shadow"] = f"0 {min(e,8):g}px {min(e*2,16):g}px rgba(0,0,0,.18)"
    return css


def text_css(el, res):
    g = el.get
    css = {}
    ts = res.dp(g(A + "textSize", "") or "")
    if ts:
        css["font-size"] = f"{ts:g}px"
    col = res.color(g(A + "textColor", "") or "")
    if col:
        css["color"] = col
    st = g(A + "textStyle", "") or ""
    if "bold" in st:
        css["font-weight"] = "700"
    if "italic" in st:
        css["font-style"] = "italic"
    ff = g(A + "fontFamily", "") or ""
    if "medium" in ff or "semibold" in ff:
        css["font-weight"] = "500"
    if "bold" in ff:
        css["font-weight"] = "700"
    gr = g(A + "gravity", "") or g(A + "textAlignment", "") or ""
    if "center" in gr and "center_vertical" not in gr:
        css["text-align"] = "center"
    elif "end" in gr or "right" in gr:
        css["text-align"] = "right"
    if g(A + "textAllCaps") == "true":
        css["text-transform"] = "uppercase"
    ml = g(A + "maxLines") or ("1" if g(A + "singleLine") == "true" else None)
    if ml == "1":
        css.update({"white-space": "nowrap", "overflow": "hidden", "text-overflow": "ellipsis"})
    return css


def layout_dir(el, tag):
    if tag in ("LinearLayout", "RadioGroup", "TableRow") or tag.endswith("LinearLayout") or tag.endswith("LinearLayoutCompat"):
        return "row" if (el.get(A + "orientation") or "horizontal") == "horizontal" and tag != "RadioGroup" or (tag == "RadioGroup" and el.get(A + "orientation") == "horizontal") else "column"
    if tag in ("FlexboxLayout", "ChipGroup"):
        return "row-wrap"
    return "column"


def gravity_css(el, d):
    gr = el.get(A + "gravity") or ""
    css = {}
    main, cross = ("justify-content", "align-items") if d.startswith("row") else ("align-items", "justify-content")
    # para row: horizontal = justify; para column: horizontal = align-items
    if d.startswith("row"):
        if "center_horizontal" in gr or gr == "center":
            css["justify-content"] = "center"
        if "end" in gr or "right" in gr:
            css["justify-content"] = "flex-end"
        if "center_vertical" in gr or gr == "center":
            css["align-items"] = "center"
    else:
        if "center_horizontal" in gr or gr == "center":
            css["align-items"] = "center"
        if "end" in gr or "right" in gr:
            css["align-items"] = "flex-end"
        if "center_vertical" in gr or gr == "center":
            css["justify-content"] = "center"
    return css


def esc(t):
    return html.escape(t or "", quote=True).replace("\n", "<br>")


def ident(el):
    i = el.get(A + "id") or ""
    return i.split("/")[-1] if i else ""


def attrs_texts(el, res):
    out = []
    for k, v in el.attrib.items():
        if k.startswith(APP) and v and not v.startswith("@drawable") and not v.startswith("@color") and not v.startswith("?") and not re.match(r"^[-\d.]+(dp|sp)?$", v) and v not in ("true", "false"):
            name = k[len(APP):].lower()
            if any(s in name for s in ("title", "desc", "text", "label", "subtitle", "value", "hint", "header", "caption", "message")):
                out.append(res.text(v))
    return out


def attrs_icon(el):
    for k, v in el.attrib.items():
        if "icon" in k.lower() and v.startswith("@drawable/"):
            return icon_for(v[10:]) or "circle"
    return None


def render(el, c, parent_dir="column"):
    res = c.res
    tag = strip_ns(el.tag)
    short = tag.split(".")[-1]
    if c.depth > 40:
        return ""
    c.depth += 1
    try:
        return _render(el, c, parent_dir, tag, short)
    finally:
        c.depth -= 1


def _render(el, c, parent_dir, tag, short):
    res = c.res
    g = el.get
    if short in ("data", "variable", "import", "requestFocus", "Guideline", "Barrier", "Group", "Placeholder", "tag"):
        return ""
    if short == "layout":  # data binding
        return "".join(render(ch, c, parent_dir) for ch in el if strip_ns(ch.tag) != "data")
    i = ident(el)
    if i:
        c.ids.add(i)
    css = box_css(el, res, parent_dir)
    did = f' data-id="{i}"' if i else ""

    if short == "include":
        lay = (g("layout") or "").split("/")[-1]
        if lay in res.layouts:
            inner = load(res, lay)
            if inner is not None:
                h = render(inner, c, parent_dir)
                if g(A + "visibility") == "gone":
                    h = f'<div style="display:none"{did}>{h}</div>'
                elif i:
                    h = f'<div{did} style="display:contents">{h}</div>'
                return h
        return ""
    if short == "merge":
        return "".join(render(ch, c, parent_dir) for ch in el)
    if short in ("Space",):
        return f'<div class="gx-space"{did} style="{css_of(css)}"></div>'

    # ---- containers de rolagem / listas
    if short in ("RecyclerView", "ListView", "GridView", "SwipeMenuListView", "ExpandableListView", "ViewPager", "ViewPager2", "SwipeControlViewPager"):
        item = (g(TOOLS + "listitem") or "").split("/")[-1]
        if not item and c.items:
            item = c.items.pop(0)
        body = ""
        if item and item in res.layouts:
            node = load(res, item)
            if node is not None:
                n = 1 if short.startswith("ViewPager") or "Pager" in short else 3
                lst = c.items
                body = "".join(f'<div class="gx-item" data-go-auto="item">{render(node, Ctx(res, []) if k else c, "column")}</div>' for k in range(n))
                c.items = lst
        if not body:
            rows = [("ARROZ TIO JOÃO TIPO 1 5KG", "7896006716112 · R$ 24,90"), ("FEIJÃO CARIOCA KICALDO 1KG", "7896116900029 · R$ 8,49"), ("CAFÉ PILÃO TRADICIONAL 500G", "7896089011983 · R$ 18,90")]
            body = "".join(f'<div class="gx-item gx-phrow" data-go-auto="item"><span class="icon">inventory_2</span><div><div class="a">{esc(t)}</div><div class="b">{esc(d)}</div></div></div>' for t, d in rows[: (1 if "Pager" in short else 3)])
        horizontal = g(APP + "layoutManager", "").endswith("GridLayoutManager") or g(A + "orientation") == "horizontal"
        css.setdefault("flex", "1 1 auto")
        return f'<div class="gx-list{" gx-grid" if horizontal else ""}"{did} style="{css_of(css)}">{body}</div>'

    if short in ("ScrollView", "NestedScrollView", "HorizontalScrollView"):
        css.setdefault("flex", "1 1 auto")
        inner = "".join(render(ch, c, "column") for ch in el)
        return f'<div class="gx-scroll{" gx-hscroll" if short.startswith("Horizontal") else ""}"{did} style="{css_of(css)}">{inner}</div>'

    # ---- barras
    if short in ("Toolbar", "MaterialToolbar") or (short == "AppBarLayout"):
        if short == "AppBarLayout":
            inner = "".join(render(ch, c, "column") for ch in el)
            return f'<div class="gx-appbar"{did} style="{css_of(css)}">{inner}</div>'
        title = res.text(g(APP + "title") or g(A + "title") or "")
        nav = g(APP + "navigationIcon")
        kids = "".join(render(ch, c, "row") for ch in el)
        css.pop("height", None)
        if "background" not in css:
            css["background"] = PRIMARY[res.ver]
        navb = f'<button class="gx-ib" data-go="back">{icon("arrow_back")}</button>' if nav else ""
        return f'<div class="gx-toolbar"{did} style="{css_of(css)}">{navb}{f"<span class=gx-tt>{esc(title)}</span>" if title else ""}{kids}</div>'
    if short in ("TabLayout", "IndicatorTabLayout"):
        tabs = [res.text(t.get(A + "text") or "") for t in el if strip_ns(t.tag).endswith("TabItem")]
        if not tabs:
            tabs = ["Aba 1", "Aba 2"]
        return f'<div class="gx-tabs"{did} style="{css_of(css)}">' + "".join(f'<button class="{"on" if k == 0 else ""}">{esc(t)}</button>' for k, t in enumerate(tabs)) + "</div>"
    if short == "NavigationView":
        return ""
    if short in ("BottomNavigationView",):
        return f'<div class="gx-bnav"{did}>{"".join("<span>"+icon(x)+"</span>" for x in ("home","sell","request_quote","more_horiz"))}</div>'

    # ---- botões
    if short in ("FloatingActionButton",):
        ic = icon_for(g(A + "src") or g(APP + "srcCompat") or "") or "add"
        c.clicks.append(("fab", "", i))
        return f'<button class="gx-fab"{did} data-click="{len(c.clicks)-1}" style="{css_of({k: v for k, v in css.items() if k == "display"})}">{icon(ic)}</button>'
    if short == "ExtendedFloatingActionButton":
        t = res.text(g(A + "text") or "")
        ic = icon_for(g(APP + "icon") or "") or "add"
        c.clicks.append(("fab", t, i))
        return f'<button class="gx-efab"{did} data-click="{len(c.clicks)-1}" style="{css_of({k: v for k, v in css.items() if k == "display"})}">{icon(ic)}{esc(t)}</button>'
    if short in ("Button", "MaterialButton", "AppCompatButton", "PrintButton") or (short == "Button" and tag.startswith("v2")):
        t = res.text(g(A + "text") or g(TOOLS + "text") or "") or ("Imprimir" if short == "PrintButton" else "")
        style = (g("style") or "").lower()
        kind = "outlined" if "outlined" in style else "text" if "textbutton" in style or "borderless" in style else "filled"
        css.update(text_css(el, res))
        if "background" not in css and kind == "filled":
            css["background"] = res.color(g(APP + "backgroundTint") or "") or PRIMARY[res.ver]
        ic = icon_for(g(APP + "icon") or "")
        c.clicks.append(("button", t, i))
        return f'<button class="gx-btn {kind}"{did} data-click="{len(c.clicks)-1}" style="{css_of(css)}">{icon(ic) if ic else ""}{esc(t)}</button>'
    if short in ("ImageButton",):
        src = g(A + "src") or g(APP + "srcCompat") or ""
        ic = icon_for(i) or icon_for(src) or "radio_button_unchecked"
        c.clicks.append(("back" if ic == "arrow_back" else "icon", i, i))
        col = res.color(g(APP + "tint") or g(A + "tint") or "") or None
        st = {k: v for k, v in css.items() if k in ("display", "margin-left", "margin-right", "margin-top", "align-self")}
        if col:
            st["color"] = col
        return f'<button class="gx-ib"{did} data-click="{len(c.clicks)-1}" style="{css_of(st)}">{icon(ic)}</button>'

    # ---- campos
    if short in ("TextInputLayout",):
        hint = res.text(g(A + "hint") or "")
        inner = "".join(render(ch, c, "column") for ch in el)
        return f'<div class="gx-til"{did} style="{css_of(css)}">{f"<label>{esc(hint)}</label>" if hint else ""}{inner}</div>'
    if short in ("EditText", "TextInputEditText", "AutoCompleteTextView", "AppCompatEditText", "MaterialAutoCompleteTextView", "TextFieldView", "TextAreaFieldView", "MonetaryFieldView", "DateFieldView"):
        hint = res.text(g(A + "hint") or g(APP + "hint") or "")
        val = res.text(g(A + "text") or g(TOOLS + "text") or "")
        css.update(text_css(el, res))
        return f'<div class="gx-input"{did} style="{css_of(css)}"><input placeholder="{esc(hint)}" value="{esc(val)}"></div>'
    if short in ("Spinner", "AppCompatSpinner"):
        return f'<div class="gx-spinner"{did} style="{css_of(css)}"><span>Selecione</span>{icon("arrow_drop_down")}</div>'
    if short in ("CheckBox", "MaterialCheckBox", "AppCompatCheckBox", "RadioButton", "MaterialRadioButton", "Switch", "SwitchCompat", "SwitchMaterial", "MaterialSwitch"):
        t = res.text(g(A + "text") or "")
        kind = "radio" if "Radio" in short else "switch" if "Switch" in short else "check"
        on = g(A + "checked") == "true"
        css.update(text_css(el, res))
        return f'<label class="gx-ctl {kind}{" on" if on else ""}"{did} style="{css_of(css)}"><span class="mk"></span>{esc(t)}</label>'

    # ---- imagens
    if short in ("ImageView", "AppCompatImageView", "ShapeableImageView", "RoundedImageView", "CircleImageView"):
        src = g(A + "src") or g(APP + "srcCompat") or g(TOOLS + "src") or ""
        nm = src.split("/")[-1]
        if "logo" in nm or "pricefy" in nm or "shelf" in nm and "shelf_" not in nm:
            st = css_of({k: v for k, v in css.items() if k in ("width", "height", "display", "margin-top", "margin-bottom", "align-self", "margin-left", "margin-right")})
            return f'<img class="gx-logo"{did} src="assets/brand/ic_logo_pricefy_horizontal.svg" alt="" style="{st}">'
        ic = icon_for(nm) or icon_for(i) or "image"
        col = res.color(g(APP + "tint") or g(A + "tint") or "") or None
        st = {k: v for k, v in css.items() if k in ("display", "margin-top", "margin-bottom", "margin-left", "margin-right", "align-self", "width", "height", "background", "border-radius", "padding-top", "padding-left", "padding-right", "padding-bottom")}
        wpx = res.dp(g(A + "layout_width") or "") or 24
        st["font-size"] = f"{max(16, min(wpx, 96)):g}px"
        if col:
            st["color"] = col
        return f'<span class="gx-img icon"{did} style="{css_of(st)}">{ic}</span>'
    if short in ("IconAwesome",):
        name = g(APP + "iconName") or ""
        st = css_of({**{k: v for k, v in css.items() if k in ("display", "margin-top", "margin-bottom", "align-self")}, **text_css(el, res)})
        return f'<span class="gx-img icon"{did} style="{st}">{FA.get(name, icon_for(name) or "circle")}</span>'

    # ---- outros simples
    if short in ("ProgressBar", "CircularProgressIndicator", "LinearProgressIndicator", "ContentLoadingProgressBar"):
        hor = "Horizontal" in (g("style") or "") or "Linear" in short
        return f'<div class="{"gx-bar" if hor else "gx-spin"}"{did} style="{css_of({k: v for k, v in css.items() if k in ("display", "align-self", "margin-top", "margin-bottom", "visibility")})}"></div>'
    if short in ("WebView",):
        css.setdefault("flex", "1 1 auto")
        return f'<div class="gx-web"{did} style="{css_of(css)}">conteúdo web (prévia do cartaz)</div>'
    if short in ("PreviewView", "TextureView", "SurfaceView", "CameraSourcePreview", "GraphicOverlay", "GraphicOverlayNew", "GraphicOverlayOCR"):
        css.setdefault("flex", "1 1 auto")
        return f'<div class="gx-cam"{did} style="{css_of(css)}"><div class="fr"></div></div>'
    if short in ("View", "MaterialDivider"):
        hpx = res.dp(g(A + "layout_height") or "")
        wpx = res.dp(g(A + "layout_width") or "")
        if (hpx is not None and hpx <= 2) or (wpx is not None and wpx <= 2) or short == "MaterialDivider":
            css.setdefault("background", "#e0e0e0")
            if short == "MaterialDivider":
                css["height"] = "1px"
        return f'<div{did} style="{css_of(css)}"></div>'
    if short in ("TextView", "MaterialTextView", "AppCompatTextView", "Chip", "CheckedTextView") or short.endswith("TextView"):
        t = res.text(g(A + "text") or "") or res.text(g(TOOLS + "text") or "")
        if not t and g(A + "hint"):
            t = res.text(g(A + "hint"))
        css.update(text_css(el, res))
        ic = icon_for((g(A + "drawableStart") or g(A + "drawableLeft") or g(APP + "drawableStartCompat") or "").split("/")[-1])
        cls = "gx-chip" if short == "Chip" else "gx-tx"
        if el.get(A + "clickable") == "true" or el.get(A + "onClick"):
            c.clicks.append(("text", t, i))
            return f'<div class="{cls} gx-link"{did} data-click="{len(c.clicks)-1}" style="{css_of(css)}">{icon(ic) if ic else ""}{esc(t)}</div>'
        return f'<div class="{cls}"{did} style="{css_of(css)}">{icon(ic) if ic else ""}{esc(t)}</div>'

    # ---- containers (Linear, Frame, Constraint, Relative, Card e componentes próprios)
    is_card = short in ("CardView", "MaterialCardView", "DefaultCardView", "ShadowCardView")
    comp = None
    known = ("LinearLayout", "FrameLayout", "ConstraintLayout", "RelativeLayout", "CoordinatorLayout", "TableLayout", "TableRow", "RadioGroup",
             "FlexboxLayout", "ChipGroup", "DrawerLayout", "LinearLayoutCompat", "CardView", "MaterialCardView", "FragmentContainerView", "fragment")
    if short not in known and not is_card and "." in tag:
        lay = res.component_layout(tag)
        if lay and lay in res.layouts:
            comp = load(res, lay)
    if short in ("FragmentContainerView", "fragment"):
        nm = (g(A + "name") or "").split(".")[-1]
        return f'<div class="gx-frag"{did} style="{css_of(css)}">{esc(nm or "conteúdo")}</div>'
    d = layout_dir(el, short)
    if short == "ConstraintLayout" or short == "RelativeLayout":
        inner = constraint_rows(el, c)
    else:
        if short in ("FrameLayout", "CoordinatorLayout"):
            # filhos com layout_gravity bottom/end (ex.: botões flutuantes) ficam por cima
            parts = []
            for ch in el:
                lg = ch.get(A + "layout_gravity") or ""
                h = render(ch, c, d)
                if h and ("bottom" in lg) and strip_ns(ch.tag).split(".")[-1] not in ("FloatingActionButton", "ExtendedFloatingActionButton"):
                    h = f'<div class="gx-float-bottom">{h}</div>'
                parts.append(h)
            inner = "".join(parts)
        else:
            inner = "".join(render(ch, c, d) for ch in el)
    if comp is not None:
        texts = attrs_texts(el, res)
        ic = attrs_icon(el)
        sub = Ctx(res, [])
        ch = render(comp, sub, "column")
        # preenche os textos vazios do componente com os atributos (título, descrição…)
        for t in texts:
            ch = re.sub(r'(<div class="gx-tx"[^>]*>)(</div>)', lambda m: m.group(1) + esc(t) + m.group(2), ch, count=1)
        if ic:
            ch = ch.replace('>image</span>', f'>{ic}</span>', 1)
        c.ids |= sub.ids
        # cores dos atributos do componente (…TitleTint, …DescriptionTint, …BackgroundTint, …IconTint)
        tints = {}
        for k, v in el.attrib.items():
            kl = k.lower()
            if kl.endswith("tint") or kl.endswith("color"):
                col = res.color(v)
                if not col:
                    continue
                if "background" in kl:
                    tints["bg"] = col
                elif "icon" in kl:
                    tints["icon"] = col
                elif "title" in kl:
                    tints["title"] = col
                elif "desc" in kl or "subtitle" in kl:
                    tints["desc"] = col
        if "bg" in tints:
            css["background"] = tints["bg"]
            css.setdefault("border-radius", "12px")
        n = [0]
        def tint_text(m):
            n[0] += 1
            col = tints.get("title") if n[0] == 1 else tints.get("desc") if n[0] == 2 else None
            return m.group(0)[:-1] + (f';color:{col}"' if col else '"')
        ch = re.sub(r'<div class="gx-tx"[^>]*style="[^"]*"', tint_text, ch)
        if "icon" in tints:
            ch = ch.replace('class="gx-img icon"', f'class="gx-img icon" data-tint="1" style="color:{tints["icon"]}" ', 1)
        c.clicks.append(("card", " ".join(texts), i))
        return f'<div class="gx-comp" data-click="{len(c.clicks)-1}"{did} style="{css_of(css)}">{ch}{inner}</div>'
    if "." in tag and short not in known and not is_card:
        texts = attrs_texts(el, res)
        ic = attrs_icon(el)
        if texts or ic:
            c.clicks.append(("card", " ".join(texts), i))
            return (f'<div class="gx-card gx-comp" data-click="{len(c.clicks)-1}"{did} style="{css_of(css)}">'
                    + (f'<span class="gx-img icon" style="font-size:28px">{ic}</span>' if ic else "")
                    + "".join(f'<div class="gx-tx" style="{"font-weight:500" if k == 0 else "color:#666;font-size:13px"}">{esc(t)}</div>' for k, t in enumerate(texts)) + inner + "</div>")
    clickable = el.get(A + "clickable") == "true" or el.get(A + "onClick") or is_card and el.get(A + "clickable") != "false" and el.get(A + "id")
    attrs = ""
    if clickable:
        c.clicks.append(("card", "", i))
        attrs = f' data-click="{len(c.clicks)-1}"'
    if is_card:
        css.setdefault("background", "#fff")
        css.setdefault("border-radius", "8px")
        css.setdefault("box-shadow", "0 1px 3px rgba(0,0,0,.18)")
    css["display"] = css.get("display", "flex")
    if css["display"] != "none":
        css["flex-direction"] = "row" if d.startswith("row") else "column"
        if d == "row-wrap":
            css["flex-wrap"] = "wrap"
        css.update({k: v for k, v in gravity_css(el, d).items() if k not in css})
    if short in ("FrameLayout", "CoordinatorLayout", "DrawerLayout"):
        css["position"] = "relative"
    return f'<div class="gx-box"{did}{attrs} style="{css_of(css)}">{inner}</div>'


def constraint_rows(el, c):
    """Aproxima ConstraintLayout/RelativeLayout: agrupa em linhas os filhos presos lado a lado."""
    kids = [ch for ch in el if strip_ns(ch.tag).split(".")[-1] not in ("Guideline", "Barrier", "Group")]
    rows, where = [], {}
    side_keys = [APP + "layout_constraintStart_toEndOf", APP + "layout_constraintLeft_toRightOf", APP + "layout_constraintEnd_toStartOf",
                 APP + "layout_constraintRight_toLeftOf", A + "layout_toEndOf", A + "layout_toRightOf", A + "layout_toStartOf", A + "layout_toLeftOf"]
    for ch in kids:
        placed = None
        for k in side_keys:
            ref = (ch.get(k) or "").split("/")[-1]
            if ref and ref != "parent" and ref in where:
                placed = where[ref]
                break
        if placed is None:
            for k in (APP + "layout_constraintTop_toTopOf", APP + "layout_constraintBaseline_toBaselineOf", A + "layout_alignTop", A + "layout_alignBaseline"):
                ref = (ch.get(k) or "").split("/")[-1]
                if ref and ref != "parent" and ref in where and any((o.get(sk) or "").split("/")[-1] == ident(ch) for o in rows[where[ref]] for sk in side_keys):
                    placed = where[ref]
                    break
        if placed is None:
            rows.append([ch])
            placed = len(rows) - 1
        else:
            rows[placed].append(ch)
        if ident(ch):
            where[ident(ch)] = placed
    out = []
    for r in rows:
        if len(r) == 1:
            ch = r[0]
            h = render(ch, c, "column")
            right = (ch.get(APP + "layout_constraintEnd_toEndOf") == "parent" and not ch.get(APP + "layout_constraintStart_toStartOf")) or ch.get(A + "layout_alignParentEnd") == "true" or ch.get(A + "layout_alignParentRight") == "true"
            center = ch.get(APP + "layout_constraintEnd_toEndOf") == "parent" and ch.get(APP + "layout_constraintStart_toStartOf") == "parent" and ch.get(A + "layout_width") in ("wrap_content",)
            bottom = (ch.get(APP + "layout_constraintBottom_toBottomOf") == "parent" and not ch.get(APP + "layout_constraintTop_toTopOf") and not ch.get(APP + "layout_constraintTop_toBottomOf")) or ch.get(A + "layout_alignParentBottom") == "true"
            if bottom and strip_ns(ch.tag).split(".")[-1] not in ("FloatingActionButton", "ExtendedFloatingActionButton"):
                h = f'<div class="gx-push-bottom">{h}</div>'
            elif right:
                h = f'<div class="gx-right">{h}</div>'
            elif center:
                h = f'<div class="gx-center">{h}</div>'
            out.append(h)
        else:
            out.append('<div class="gx-row">' + "".join(render(ch, c, "row") for ch in r) + "</div>")
    return "".join(out)


def icon(name):
    return f'<span class="icon">{name}</span>' if name else ""


_cache = {}


def load(res, name):
    key = (res.ver, name)
    if key in _cache:
        return _cache[key]
    f = res.layouts.get(name)
    node = None
    if f:
        try:
            node = ET.parse(f).getroot()
        except ET.ParseError:
            node = None
    _cache[key] = node
    return node


# ---------------------------------------------------------------- navegação e estados
def pick_target(text, ident_, targets, used):
    words = set(norm(text + " " + re.sub(r"(?<!^)(?=[A-Z])", " ", ident_ or "").replace("_", " ")).split()) - {"btn", "button", "txt", "img", "ib", "de", "do", "da", "o", "a", "e"}
    best, score = None, 0
    for t in targets:
        tw = set(norm(t["title"] + " " + re.sub(r"(?<!^)(?=[A-Z])", " ", t["id"])).split())
        s = len(words & tw)
        if s > score:
            best, score = t["id"], s
    return best


BACK_WORDS = ("voltar", "cancelar", "fechar", "finalizar", "concluir", "ok", "sair", "entendi", "nao", "pular", "ir para atividades")
FORWARD_WORDS = ("avancar", "proximo", "continuar", "confirmar", "salvar", "enviar", "associar", "iniciar", "selecionar", "aplicar",
                 "entrar", "adicionar", "ler outro", "tirar foto", "substituir", "sim", "imprimir com")


def fallback(kind, text, ident_, eid, ids, targets, used):
    """Destino de um clique que o inventário não liga a nenhuma tela. Devolve (go, toast)."""
    t = norm(text)
    iid = (ident_ or "").lower()
    if "toolbarprint" in iid:
        return ("etiquetasImprimir" if "etiquetasImprimir" in ids else "impressoras"), ""
    if "scan" in iid and "toolbar" in iid:
        leitor = next((x["id"] for x in targets if x["id"].startswith("leitor")), None)
        return (leitor or "consulta"), ""
    if "profile" in iid:
        return ("perfil" if "perfil" in ids else "menu"), ""
    if "notif" in iid:
        return "", "Notificações"
    if iid in ("less", "ibtnless", "plus", "ibtnplus") or "less" in iid or "plus" in iid:
        return "", "Quantidade alterada"
    if "search" in iid:
        return "", "Busca feita (resultado aparece na lista)"
    if "ir para atividades" in t:
        return ("atividades" if "atividades" in ids else "menu"), ""
    if any(t == w or t.startswith(w + " ") for w in ("download", "baixar")):
        return "", "PDF baixado"
    if t.endswith("imprimir") or t.startswith("imprimir") or t.startswith("enviar para impressao") or "print" in iid:
        return "", "Enviado para a impressora"
    if any(t == w or t.startswith(w) for w in FORWARD_WORDS):
        rest = [x["id"] for x in targets if x["id"] not in used]
        if rest:
            return rest[0], ""
        return "back" if t.startswith(("salvar", "confirmar", "sim", "aplicar", "enviar", "associar")) else "", (text.strip() or "Ação") + ": feito"
    if any(t == w or t.startswith(w) for w in BACK_WORDS):
        return "back", ""
    if kind == "item" or text.strip() == "":
        return "", "Item selecionado"
    return "", (text.strip()[:40] or "Ação") + ": feito"


def state_ops(entry, ids):
    """Para cada estado: ids de views citadas em Mostra/Esconde que existem no layout."""
    out = {}
    lookup = {}
    for i in ids:
        lookup[i.lower()] = i
        lookup[re.sub(r"_([a-z0-9])", lambda m: m.group(1).upper(), i).lower()] = i  # snake -> camel
    for s in entry.get("states") or []:
        ops = {"show": [], "hide": []}
        for k, key in (("shows", "show"), ("hides", "hide")):
            for w in re.findall(r"[A-Za-z_][A-Za-z0-9_]{3,}", s.get(k) or ""):
                hit = lookup.get(w.lower())
                if hit and hit not in ops[key]:
                    ops[key].append(hit)
        if ops["show"] or ops["hide"]:
            out[s["id"]] = ops
    return out


def main():
    inv_js = open(os.path.join(PROTO, "js/inventory.js"), encoding="utf-8").read()
    data = json.loads(subprocess.run(["node", "-e", "const vm=require('vm');const w={};vm.runInContext(require('fs').readFileSync(0,'utf8'),vm.createContext({window:w}));process.stdout.write(JSON.stringify(w.INVENTORY))"],
                                     input=inv_js, capture_output=True, text=True, check=True).stdout)
    out = {"v1": {}, "v2a": {}}
    missing = []
    for ver in ("v1", "v2a"):
        res = Res(ver)
        entries = data[ver]
        by_id = {e["id"]: e for e in entries}
        for e in entries:
            names = re.findall(r"[a-z][a-z0-9_]+", (e.get("layout") or "").split("—")[0])
            names = [n for n in names if n in res.layouts]
            if not names:
                missing.append(f"{ver}:{e['id']} ({e.get('layout')})")
                continue
            main_name = names[0]
            extras = [n for n in names[1:] if not re.search(r"\(\s*[^)]*\b" + re.escape(n) + r"\b", e.get("layout") or "")]
            items = [n for n in names[1:] if n not in extras]
            c = Ctx(res, items)
            root = load(res, main_name)
            body = render(root, c, "column")
            for x in extras:
                node = load(res, x)
                if node is not None:
                    body += f'<div class="gx-overlay">{render(node, c, "column")}</div>'
            # navegação: telas que esta tela abre (inventário, campo "from")
            targets = [t for t in entries if e["id"] in (t.get("from") or []) and t.get("reachable", True)]
            used, mapping = set(), {}
            toasts = {}
            ids_ver = set(by_id)
            for k, (kind, text, ident_) in enumerate(c.clicks):
                if kind == "back":
                    mapping[k] = "back"
                    continue
                if "toolbar" in (ident_ or "").lower() or "profile" in (ident_ or "").lower():
                    go, tt = fallback(kind, text, ident_, e["id"], ids_ver, targets, used)
                    if go and (go == "back" or go in ids_ver):
                        mapping[k] = go
                        continue
                t = pick_target(text, ident_, [x for x in targets if x["id"] not in used] or targets, used)
                if not t and kind == "fab":
                    rest = [x for x in targets if x["id"] not in used]
                    t = rest[0]["id"] if rest else None
                if t:
                    used.add(t)
                    mapping[k] = t
                else:
                    go, tt = fallback(kind, text, ident_, e["id"], ids_ver, targets, used)
                    if go and go != "back" and go not in ids_ver:
                        go = ""
                    mapping[k] = go
                    if not go or tt:
                        toasts[k] = tt or "Ação feita"
            item_target = next((x["id"] for x in targets if x["id"] not in used), targets[0]["id"] if targets else "")
            body = re.sub(r'data-click="(\d+)"', lambda m: f'data-go="{mapping.get(int(m.group(1)), "")}"' + (f' data-toast="{html.escape(toasts[int(m.group(1))], quote=True)}"' if int(m.group(1)) in toasts else ""), body)
            body = body.replace('data-go-auto="item"', f'data-go="{item_target}"' if item_target else 'data-go="" data-toast="Item selecionado"')
            out[ver][e["id"]] = {
                "html": body,
                "kind": e.get("kind"),
                "states": state_ops(e, c.ids),
                "targets": [{"id": t["id"], "title": t["title"]} for t in targets],
            }
    js = "/* Gerado por tools/gen_layouts.py a partir dos layouts XML do v1 e do v2. Não editar à mão. */\nwindow.GEN = " + json.dumps(out, ensure_ascii=False) + ";\n"
    open(os.path.join(PROTO, "js/gen-layouts.js"), "w", encoding="utf-8").write(js)
    tot = {v: len(out[v]) for v in out}
    st = {v: sum(1 for x in out[v].values() if x["states"]) for v in out}
    print("telas geradas:", tot, "com estados ligados a views:", st, "sem layout encontrado:", len(missing))
    for m in missing:
        print("  sem layout:", m)


if __name__ == "__main__":
    main()
