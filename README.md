# 心心的打字乐园

给一年级小朋友用的拼音打字练习网站。纯本地、单文件、零外部依赖，双击 HTML 就能用。

## 目录

```
心心的打字乐园.html    成品（直接双击用浏览器打开）
build/                 源码与构建脚本
  app.js               全部逻辑
  style.css            样式与皮肤
  markup.html          页面骨架
  gen.py               课程数据 + 注音 + 打包成单文件
  snd/                 按键音素材（打字鸭原版音效）
  img/                 登录页城堡图
  test1.js / test2.js  回归脚本
data/                  个人练习数据（不进 git，见 .gitignore）
```

## 打开方式

用 Chrome / Edge 打开 `心心的打字乐园.html`。

## 个人数据

- 默认存在浏览器的 localStorage 里（按这台电脑、这个浏览器）。
- 想把记录存到项目里：右上角头像 → **数据文件** → **新建数据文件…**，存到 `data/心心打字乐园-数据.json`。
  连上以后每次练完自动写入这个文件；下次打开若提示“允许写入”，点一下即可恢复。
- **选择数据文件…** 可以载入已有的 json；**导出备份 / 导入备份** 仍可用于手动备份。
- `data/*.json` 已在 `.gitignore` 中排除，避免个人记录被推到 GitHub。若想用 git 同步数据，删掉 `.gitignore` 里那行即可。

## Dock 快捷方式

Dock 上的「心心的打字乐园」图标调用的是 `~/Applications/心心的打字乐园.app`（不在本仓库里，图标是单独生成的小兔子）。
它用 Chrome 的独立窗口（无地址栏）打开本目录下的 `心心的打字乐园.html`。如果移动了 HTML 的位置，改一下
`~/Applications/心心的打字乐园.app/Contents/MacOS/launcher` 里的路径（或删掉 Dock 图标后按下面步骤重建）。

## 修改后重新打包

```bash
python3 build/gen.py   # 读取 build/ 下的源码，重新生成 心心的打字乐园.html
```

依赖：Python 3 + `pypinyin`。

## 备用：本机预览（可选）

```bash
python3 -m http.server 8000
# 浏览器打开 http://localhost:8000/心心的打字乐园.html
```