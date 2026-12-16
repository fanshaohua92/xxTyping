# -*- coding: utf-8 -*-
"""生成课程数据并把 style/markup/app 组装成单文件 HTML"""
import json, re, os, sys, base64
from pypinyin import pinyin, Style

HERE = os.path.dirname(os.path.abspath(__file__))
OUT_DIR = os.path.dirname(HERE)

# ---------------- 课程原文 ----------------
FINGER = [
    ("基准键 ASDF JKL", [["asdf", "jkl"], ["as", "df", "jk", "l"], ["sad", "lad"], ["fall", "asks"]]),
    ("上排 QWER UIOP", [["qwer", "uiop"], ["q", "w", "e", "r"], ["up", "we", "or"], ["tree", "wrote"]]),
    ("下排 ZXCV BNM", [["zxcv", "bnm"], ["z", "x", "c", "v"], ["mix", "cab"], ["zebra", "vex"]]),
    ("左手全排", [["qaz", "wsx"], ["edc", "rfv"], ["tgb", "qwer"], ["asdf", "zxcv"]]),
    ("右手全排", [["yhn", "ujm"], ["ik", "olp"], ["poi", "lkj"], ["mnb", "hgf"]]),
    ("双手混合", [["asdf", "jkl", "qwer"], ["uiop", "zxcv", "bnm"], ["sad", "hat", "van"], ["jump", "kids"]]),
]

PINYIN = [
    ("声母 b p m f d t n l", ["爸爬妈佛", "大兔拿鹿"]),
    ("声母 g k h j q x", ["哥哭河鸡", "七西下洗"]),
    ("声母 zh ch sh r z c s y w", ["猪车书日", "字草伞鸭", "蛙鱼雨五"]),
    ("韵母 ai ei ui ao ou iu ie üe er", ["白黑水猫", "狗牛叶月", "耳"]),
    ("前后鼻韵母 an ang en eng in ing", ["山门林云", "裙羊灯星", "熊"]),
    ("整体认读 zhi chi shi ri zi ci si yi", ["知吃诗日", "字词四一"]),
]

UP = [
    ("天地人", ["天地人。", "你我他。"]),
    ("金木水火土", ["一二三四五，", "金木水火土。", "天地分上下，", "日月照今古。"]),
    ("口耳目手足", ["站如松，", "坐如钟。", "行如风，", "卧如弓。"]),
    ("日月山川", ["日月山川。", "水火田禾。"]),
    ("对韵歌", ["云对雨，", "雪对风。", "花对树，", "鸟对虫。", "山清对水秀，", "柳绿对桃红。"]),
    ("日月明", ["日月明，", "田力男。", "小大尖，", "小土尘。", "二人从，", "三人众。", "双木林，", "三木森。"]),
    ("小书包", ["我的小书包，", "宝贝真不少。", "课本作业本，", "铅笔转笔刀。"]),
    ("升国旗", ["五星红旗，", "我们的国旗。", "国歌声中，", "徐徐升起。", "迎风飘扬，", "多么美丽。"]),
    ("秋天", ["天气凉了，", "树叶黄了，", "一片片叶子从树上落下来。", "天空那么蓝，", "那么高。"]),
    ("江南", ["江南可采莲，", "莲叶何田田。", "鱼戏莲叶间。", "鱼戏莲叶东，", "鱼戏莲叶西，"]),
    ("雪地里的小画家", ["下雪啦，", "下雪啦！", "雪地里来了一群小画家。", "小鸡画竹叶，", "小狗画梅花，", "小鸭画枫叶，", "小马画月牙。"]),
    ("四季", ["草芽尖尖，", "他对小鸟说：", "我是春天。", "荷叶圆圆，", "他对青蛙说：", "我是夏天。"]),
    ("小小的船", ["弯弯的月儿小小的船，", "小小的船儿两头尖。", "我在小小的船里坐，", "只看见闪闪的星星蓝蓝的天。"]),
    ("影子", ["影子在前，", "影子在后，", "影子常常跟着我，", "就像一条小黑狗。"]),
    ("两件宝", ["人有两件宝，", "双手和大脑。", "双手会做工，", "大脑会思考。"]),
    ("比尾巴", ["谁的尾巴长？", "谁的尾巴短？", "谁的尾巴好像一把伞？", "猴子的尾巴长。", "兔子的尾巴短。"]),
    ("乌鸦喝水", ["一只乌鸦口渴了，", "到处找水喝。", "乌鸦看见一个瓶子，", "瓶子里有水。"]),
    ("雨点儿", ["数不清的雨点儿，", "从云彩里飘落下来。", "半空中，", "大雨点儿问小雨点儿：", "你要到哪里去？"]),
    ("咏鹅", ["鹅，鹅，鹅，", "曲项向天歌。", "白毛浮绿水，", "红掌拨清波。"]),
    ("悯农", ["锄禾日当午，", "汗滴禾下土。", "谁知盘中餐，", "粒粒皆辛苦。"]),
    ("古朗月行", ["小时不识月，", "呼作白玉盘。", "又疑瑶台镜，", "飞在青云端。"]),
    ("风", ["解落三秋叶，", "能开二月花。", "过江千尺浪，", "入竹万竿斜。"]),
]

DOWN = [
    ("春夏秋冬", ["春风，", "夏雨，", "秋霜，", "冬雪。", "春风吹，", "夏雨落，", "秋霜降，", "冬雪飘。"]),
    ("姓氏歌", ["你姓什么？", "我姓李。", "什么李？", "木子李。", "他姓什么？", "他姓张。"]),
    ("小青蛙", ["河水清清天气晴，", "小小青蛙大眼睛。", "保护禾苗吃害虫，", "做了不少好事情。"]),
    ("猜字谜", ["左边绿，", "右边红，", "左右相遇起凉风。", "绿的喜欢及时雨，", "红的最怕水来攻。"]),
    ("动物儿歌", ["蜻蜓半空展翅飞，", "蝴蝶花间捉迷藏。", "蚯蚓土里造宫殿，", "蚂蚁地上运食粮。"]),
    ("古对今", ["古对今，", "圆对方。", "严寒对酷暑，", "春暖对秋凉。", "晨对暮，", "雪对霜。"]),
    ("操场上", ["铃声响，", "下课了。", "操场上，", "真热闹。", "跳绳踢毽丢沙包，", "天天锻炼身体好。"]),
    ("人之初", ["人之初，", "性本善。", "性相近，", "习相远。", "苟不教，", "性乃迁。"]),
    ("吃水不忘挖井人", ["瑞金城外有个村子叫沙洲坝。", "村子里没有水井。", "乡亲们吃水要到很远的地方去挑。"]),
    ("我多想去看看", ["妈妈告诉我，", "沿着弯弯的小路，", "就会走出天山。", "遥远的北京城，", "有一座雄伟的天安门。"]),
    ("一个接一个", ["月夜，", "正玩着踩影子，", "就听大人叫着：", "快回家睡觉！", "我好想再多玩一会儿。"]),
    ("四个太阳", ["我画了个绿绿的太阳，", "挂在夏天的天空。", "我画了个金黄的太阳，", "送给秋天。"]),
    ("小公鸡和小鸭子", ["小公鸡和小鸭子一块儿出去玩。", "他们走进草地里。", "小鸭子捉不到虫子，", "急得直哭。"]),
    ("树和喜鹊", ["从前，", "这里只有一棵树，", "树上只有一个鸟窝，", "鸟窝里只有一只喜鹊。"]),
    ("怎么都快乐", ["一个人玩，", "很好！", "两个人玩，", "很好！", "三个人玩，", "很好！", "许多人玩，", "更好！"]),
    ("静夜思", ["床前明月光，", "疑是地上霜。", "举头望明月，", "低头思故乡。"]),
    ("夜色", ["我从前胆子很小很小，", "天一黑就不敢往外瞧。", "妈妈把勇敢的故事讲了又讲，"]),
    ("端午粽", ["粽子是用青青的箬竹叶包的，", "里面裹着白白的糯米，", "中间有一颗红红的枣。"]),
    ("彩虹", ["雨停了，", "天上有一座美丽的桥。", "爸爸，", "你那把浇花用的水壶呢？"]),
    ("池上", ["小娃撑小艇，", "偷采白莲回。", "不解藏踪迹，", "浮萍一道开。"]),
    ("小池", ["泉眼无声惜细流，", "树阴照水爱晴柔。", "小荷才露尖尖角，", "早有蜻蜓立上头。"]),
    ("荷叶圆圆", ["荷叶圆圆的，", "绿绿的。", "小水珠说：", "荷叶是我的摇篮。"]),
    ("要下雨了", ["燕子飞得很低，", "小鱼游到水面上来，", "蚂蚁忙着搬家。", "要下雨了。"]),
    ("文具的家", ["铅笔只用了一次，", "不知丢到哪里去了。", "橡皮只擦了一回，", "再想擦就找不着了。"]),
    ("一分钟", ["元元打了个哈欠，", "翻了个身，", "心想：", "再睡一分钟吧，", "就一分钟。"]),
    ("动物王国开大会", ["动物王国要开大会，", "老虎让狗熊通知大家。", "狗熊用喇叭大声喊：", "大家注意！"]),
    ("小猴子下山", ["小猴子下山来，", "走到一块玉米地里。", "他看见玉米结得又大又多，", "非常高兴。"]),
    ("棉花姑娘", ["棉花姑娘生病了，", "叶子上有许多可恶的蚜虫。", "她多么盼望有医生来给她治病啊！"]),
    ("咕咚", ["一个木瓜熟了，", "从高高的树上掉进湖里，", "咕咚一声！", "兔子吓了一跳，", "拔腿就跑。"]),
    ("小壁虎借尾巴", ["小壁虎在墙角捉蚊子，", "一条蛇咬住了他的尾巴。", "小壁虎一挣，", "挣断尾巴逃走了。"]),
]

PUNCT = set("，。！？、；：“”‘’（）《》…—,.!?;:'\"()[]")
# 固定读音（避免变调让孩子困惑）
FIX = {"一": "yī", "不": "bù", "得": "de", "佛": "fó"}
# 叠词第二个字读轻声
REDUP = set("爸妈哥姐弟妹爷奶叔婶")
NUM = set("一二两三四五六七八九十")


def to_tokens(text):
    out = []
    chars = list(text)
    for i, ch in enumerate(chars):
        prev = chars[i - 1] if i > 0 else ""
        nxt = chars[i + 1] if i + 1 < len(chars) else ""
        if ch in PUNCT:
            out.append({"h": ch, "d": "", "p": None})
        elif "\u4e00" <= ch <= "\u9fa5":
            if ch in FIX:
                d = FIX[ch]
            elif ch == "只" and prev in NUM:
                d = "zhī"            # 一只、两只
            elif ch == "长" and prev == "巴":
                d = "cháng"          # 尾巴长
            elif ch == "觉" and prev == "睡":
                d = "jiào"
            elif ch == "数" and nxt == "不":
                d = "shǔ"
            elif ch == "着" and prev == "不":
                d = "zháo"           # 找不着
            elif ch == "巴" and prev == "尾":
                d = "ba"
            elif ch == "诉" and prev == "告":
                d = "su"
            elif ch == "娘" and prev == "姑":
                d = "niang"
            elif ch == "恶" and nxt == "的":
                d = "wù"              # 可恶
            elif ch in REDUP and prev == ch:
                d = pinyin(ch, style=Style.NORMAL, heteronym=False)[0][0]  # 妈妈、爸爸（轻声）
            else:
                d = pinyin(ch, style=Style.TONE, heteronym=False)[0][0]
            out.append({"h": ch, "d": d, "p": tone_strip(d)})
        elif ch.strip() == "":
            continue
        else:
            out.append({"h": "", "d": ch, "p": ch.lower()})
    return out


def tone_strip(s):
    m = {"ā": "a", "á": "a", "ǎ": "a", "à": "a", "ē": "e", "é": "e", "ě": "e", "è": "e",
         "ī": "i", "í": "i", "ǐ": "i", "ì": "i", "ō": "o", "ó": "o", "ǒ": "o", "ò": "o",
         "ū": "u", "ú": "u", "ǔ": "u", "ù": "u", "ǖ": "v", "ǘ": "v", "ǚ": "v", "ǜ": "v",
         "ü": "v"}
    return "".join(m.get(c, c.lower()) for c in s)


def build_lessons():
    lessons = []
    n = 0
    for title, lines in FINGER:
        n += 1
        ls = [[{"h": "", "d": w, "p": w} for w in line] for line in lines]
        lessons.append({"id": f"fi{n}", "cat": "finger", "title": title, "lines": ls})
    n = 0
    for title, lines in PINYIN:
        n += 1
        lessons.append({"id": f"py{n}", "cat": "pinyin", "title": title,
                        "lines": [to_tokens(l) for l in lines]})
    n = 0
    for title, lines in UP:
        n += 1
        tl = to_tokens("《" + title + "》")
        for x in tl: x["ns"] = 1   # 标题行：字与字之间不用按空格
        lessons.append({"id": f"up{n}", "cat": "up", "title": title,
                        "lines": [tl] + [to_tokens(l) for l in lines]})
    n = 0
    for title, lines in DOWN:
        n += 1
        tl = to_tokens("《" + title + "》")
        for x in tl: x["ns"] = 1
        lessons.append({"id": f"dn{n}", "cat": "down", "title": title,
                        "lines": [tl] + [to_tokens(l) for l in lines]})
    return lessons


def build_dict():
    d = {}
    for code in range(0xB0A1, 0xF8FF):
        try:
            ch = bytes([code >> 8, code & 0xFF]).decode("gb2312")
        except Exception:
            continue
        if not ("\u4e00" <= ch <= "\u9fa5"):
            continue
        try:
            py = pinyin(ch, style=Style.TONE, heteronym=False)[0][0]
        except Exception:
            continue
        if ch in FIX:
            py = FIX[ch]
        d[ch] = py
    return d


def main():
    lessons = build_lessons()
    dct = build_dict()
    css = open(os.path.join(HERE, "style.css"), encoding="utf-8").read()
    markup = open(os.path.join(HERE, "markup.html"), encoding="utf-8").read()
    # 城堡插画内联成 data URI，保证单文件离线可用
    _img = os.path.join(HERE, "img", "castle.jpg")
    if os.path.exists(_img):
        _b64 = base64.b64encode(open(_img, "rb").read()).decode()
        markup = markup.replace("__CASTLE__", "data:image/jpeg;base64," + _b64)
    js = open(os.path.join(HERE, "app.js"), encoding="utf-8").read()
    # 按键音内联（打字鸭原版音效），保证单文件离线也能响
    _sfx_info = []
    for _ph, _rel in (("__SND_CLICK__", "snd/click.mp3"), ("__SND_ERROR__", "snd/error.mp3")):
        _p = os.path.join(HERE, _rel)
        if os.path.exists(_p):
            _raw = open(_p, "rb").read()
            js = js.replace(_ph, base64.b64encode(_raw).decode())
            _sfx_info.append("%s=%dB" % (_ph.replace("__SND_", "").replace("__", "").lower(), len(_raw)))
        else:
            print("ERROR: 缺少音效文件 %s" % _rel)
    if "__SND_" in js:
        print("ERROR: 音效占位符没有被替换，检查 build/snd/ 目录")
        sys.exit(1)

    data = "window.LESSONS=" + json.dumps(lessons, ensure_ascii=False, separators=(",", ":")) + ";\n"
    data += "window.DICT=" + json.dumps(dct, ensure_ascii=False, separators=(",", ":")) + ";\n"

    html = f"""<!DOCTYPE html>
<html lang="zh-CN" data-skin="magic">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="apple-mobile-web-app-capable" content="yes">
<title>心心的打字乐园 · 一年级拼音打字</title>
<style>
{css}
</style>
</head>
<body>
{markup}
<script>
{data}
</script>
<script>
{js}
</script>
</body>
</html>
"""
    out = os.path.join(OUT_DIR, "心心的打字乐园.html")
    with open(out, "w", encoding="utf-8") as f:
        f.write(html)
    print("lessons:", len(lessons), "dict:", len(dct), "bytes:", len(html.encode("utf-8")), "sfx:", " ".join(_sfx_info) or "none")

    # 检查 p/d 长度一致
    bad = []
    for l in lessons:
        for line in l["lines"]:
            for t in line:
                if t["p"] is not None and len(t["p"]) != len(t["d"]):
                    bad.append((l["title"], t))
    print("len mismatch:", len(bad), bad[:8])

    # 输出全部拼音供人工校对
    for l in lessons:
        if l["cat"] in ("up", "down", "pinyin"):
            print("\n#" + l["title"])
            for line in l["lines"]:
                print("  " + " ".join(t["d"] for t in line if t["p"] is not None))


if __name__ == "__main__":
    main()