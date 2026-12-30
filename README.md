# ROX LAVA · 官网静态还原（可直接改内容）

按 1920 设计稿 1:1 还原的四个页面：**Home / Models(LAVA) / Details / Network**。
不是"整页图片 + 热区"的截图稿，而是真实 DOM：每张图、每行字都是独立元素，图片先用色块占位，替换即可上线。

---

## 1. 怎么打开

- 直接双击 `index.html` 就能看（全部相对路径，无网络依赖、无水印、无外部 CDN）。
- 想更接近线上效果（字体、并发加载）建议起个本地服务：

```bash
cd rox-lava-site
python3 -m http.server 8080
# 打开 http://localhost:8080
```

- 页面通过 hash 切换：`#home` `#models` `#details` `#network`，可以直接分享链接。

---

## 2. 目录结构

```
rox-lava-site/
├── index.html            ← 所有页面结构 + 每条文案 + 每个坐标
├── css/
│   ├── base.css          ← 变量、字体、导航、下拉菜单、语言面板、页脚、基础组件
│   └── pages.css         ← 四个页面各自的区块样式、轮播、配置器、相册、地图
├── js/
│   ├── data.js           ← 可循环的内容：后装套件、相册、经销商
│   └── app.js            ← 全部交互（路由、轮播、配置器、筛选、弹窗…）
├── fonts/                ← TT Norms Pro（Light/Regular/Medium/Bold，OTF）
├── images/               ← 45 张占位图，按页面分目录
└── 图片位清单.csv         ← 每个图片位的：文件、页面、设计坐标、尺寸、建议像素
```

---

## 3. 尺寸系统（重要）

**1 个设计像素 = 1 个 `--u`**，`--u = 浏览器宽度 / 1920`（JS 实时写入）。

所以代码里所有数字都能直接对着设计稿读：

```html
<!-- 设计稿上：x=160 y=1292 宽=1032 高=688 -->
<div class="ph" style="--x:160;--y:1292;--w:1032;--h:688">
  <img src="images/home/vision-01.webp" alt="">
</div>
```

```html
<!-- 设计稿上：字号 42 / 行高 52 / 字距 2 / 颜色 #111 -->
<h2 class="tx" style="--x:160;--y:1180;--w:640;--fs:42;--lh:52;--ls:2">OUR VISION &amp; PHILOSOPHY</h2>
```

| 变量 | 含义 |
|---|---|
| `--x --y --w --h` | 设计稿坐标与尺寸 |
| `--fs --lh --ls --fw` | 字号 / 行高 / 字距 / 字重 |
| `--c` | 文字颜色 |
| `--z` | 层级（默认图片 1、文字 2、按钮 4） |
| `--py` | 视差位移，由 JS 写入，不用手改 |

页面总高写在各页 CSS 第一条：`#home{--h:6879}` `#models{--h:10499}` `#details{--h:3732}` `#network{--h:2810}`。
改了内容导致变高，同步改这个数字即可。

---

## 4. 换图（最常做的事）

1. 打开 `图片位清单.csv`，找到想换的位置（有设计坐标、宽高、建议像素）。
2. 把新图按**同名**覆盖到 `images/...` 下 —— 不用改任何代码。
3. 想改文件名，就改 `index.html` 里对应的 `src="images/..."`（全文搜索文件名即可）。

建议：

- 位图按 2 倍图准备（清单里已给建议像素），浏览器会按容器裁切（`object-fit: cover`）。
- 前装/后装主车图建议用**透明底 PNG**（`preinstall-car.webp` / `postinstall-car.webp`），这样换车色不会连背景一起变色。
- 图片不要带任何角标/水印；导出时去掉 EXIF。

**轮毂图（配置器 WHEELS 面板）**：10 张，放在 `images/models/wheels/`，文件名即尺寸+样式：
`19-silver / 19-black / 20-five-spoke / 20-multi-spoke / 20-silver / 20-dark / 20-black / 20-steel / 22-silver / 22-dark`。
换图只需同名覆盖（建议 136×136 透明底或白底 PNG），页面上显示 62px。选中态是按钮外 1px 方框，改 `--wc` 已不再需要。

---

## 5. 改文案

文案全部是真实文本节点，直接在 `index.html` 里改字即可，不用调坐标（除非字数变化很大需要改 `--w` 换行宽度）。

常见位置：

| 位置 | 在哪 |
|---|---|
| 首屏标题 / 副标 / 按钮 | `#home` 开头的 `h1`、`p`、`.btn` |
| 各区块标题 | 搜 `--fs:42` 的那些 `h2` |
| 新闻三卡 | 搜 `news-card` |
| 规格对比表 | 搜 `spec-table__row` |
| 页脚 | `<footer class="footer">` |
| 导航菜单 | `<header class="nav">`（`.nav__cell` 是左侧 logo 单元格底板，`.nav-link` 用 `--lx` 定位） |
| 语言面板 | `#langPanel` 下 6 个 `.lang-grp`，每个用 `--x/--y` 定位（1101/1410/1703 × 120/236），组内 `<h3>` 是区域名、`<a>` 是语言项（间距 32px），当前语言加 `is-active` |
| 页脚 | 全绝对定位：logo 168/54（139×23）、说明 1143/55、Contact Us 168/158、邮箱行 168/195（复制图标 716 与 1262、竖线 763、第二段 796）、社交 168/256（40px，间距 32）、分割线 168/336（宽 1591）、链接行 377（168/282/395/547/711）、版权 1480/377 |

**注意**：`25,000 KM / DUAL GT JOURNEY` 这种两行标题用的是 `white-space:pre-line`，改文字时保留换行符。

---

## 6. 轮播（原稿没做完的部分已补全）

三处轮播 + 一处背景轮播，全部支持 **按钮 / 拖拽滑动 / 键盘左右键 / 计数**：

| 轮播 | 位置 | 数量 |
|---|---|---|
| OUR VISION | Home | 8 张 |
| Designed for Life | Models | 4 张（同时可见 2 张） |
| LAVA Album | Models 弹窗 | 5 张 |
| SPACE UPON SPACE | Models 背景 | 8 张，5.2s 自动淡入 |

**加一张图**：复制一个 `<article class="cslide">…</article>` 粘在 `.carousel__track` 里，改 `src` 即可 —— 总数、计数、"到头禁用"都是 JS 自动算的。

```html
<article class="cslide">
  <div class="cslide__media"><img src="images/home/vision-09.webp" alt=""></div>
</article>
```

**改同时可见数量**：在 `.carousel` 上加 `data-visible="2"`（默认 1），并把 `--sw`（卡宽）、`--gap`（间距）改成设计稿数值。

**改自动播放**：`js/app.js` 里 `space()` 中的 `5200`（毫秒），传 `0` 或不调用即关闭。

---

## 7. 配置器（前装 / 后装）

**外观颜色**：5 个色板。两种用法：

- 只有一张车图（默认）：点色板会给车图叠一层 CSS 滤镜做近似换色 —— 占位阶段够用。
- **有 5 张分色车图（推荐）**：给每个色板加 `data-src`，点它就直接换图，不再用滤镜：

```html
<button class="swatch" data-color="forest" data-src="images/models/car-forest.png">…</button>
```

**Hood / Front Bumper / 轮毂**：同组内单选（`data-opt="hood"` 为同一组），选中态是 `is-active` 类。

**后装 5 个套件**：改 `js/data.js` 的 `posts` 数组（每套 3 张图 + 标题），tab 名称也在这里。
想加第 6 个套件：在 `index.html` 的 `.post-tabs` 里加一个 `button`，再给 `posts` 加一项。
（每个 tab 的横向位置在 `pages.css` 的 `.post-tabs button:nth-child(n)` 里，按设计稿 x 坐标写死。）

**相册**：改 `js/data.js` 的 `gallery` 数组（图片 + 说明），缩略图和计数自动生成。

---

## 8. 经销商（Network）

- 数据：`js/data.js` 的 `dealers`，每条含 `name / region / type / address / email / phone / hours / pin{x,y}`。
- `pin` 是在地图上的百分比坐标（`x:78.5, y:50` = 地图宽 78.5%、高 50% 处）。
- 筛选（地区 / 服务类型）、搜索、计数、地图 pin 与列表联动、面板折叠全部自动。
- 换地图：直接覆盖 `images/network/map.webp`，pin 会按百分比跟着走。

---

## 9. 已实现的交互清单

**全局**
- hash 路由 + 切页回到顶部 + 页面淡入
- 导航：滚动变白底黑字（Details / Network 恒定白底）、当前页下划线
- Models 悬停下拉（两张车型卡）
- 语言面板：点击 EN 展开（右上角下拉，设计稿 x1001 y60，919×351 半透明暗底 + 模糊），Esc / 点空白 / 滚动关闭；当前语言与鼠标移入为**文字下划线**（与导航一致），不再用金色
- 全站滚动渐显（`prefers-reduced-motion` 下自动关闭动效）
- 图片 hover 缓慢放大、全幅图视差滚动

**Home**：8 图轮播（按钮 / 拖拽 / 键盘）、新闻卡悬停、MORE 按钮描边反色
**Models**：数字滚动统计（进入视口触发）、4 图轮播（同时露 2 张）、配置器 4 个 tab、9 款轮毂、后装 5 tab、右图悬停出文案、相册弹窗（缩略图 / 键盘 / 滑动 / 全屏）、背景 8 图自动轮播
**Details**：图文三段 hover 缩放
**Network**：双筛选 + 搜索 + 结果计数、地图 pin 悬停提示、点 pin 定位到列表行、面板收起

---

## 10. 字体

`fonts/` 内是 TT Norms Pro 四个字重，`base.css` 顶部已用 `@font-face` 声明（300/400/500/700）。
换字体：把新字体放进 `fonts/`，改 `base.css` 前 35 行的 `src` 与 `font-family` 即可。

> 字体为商业字体，正式上线请确认授权。

---

## 11. 上线前自查

- [ ] 45 张占位图已全部替换（对比 `图片位清单.csv`）
- [ ] 前装/后装主车图用透明 PNG，或已给色板配 `data-src`
- [ ] 文案里的占位描述（如 "replace with…"）已清理
- [ ] 导航外链（Services / Community / ROX LIFE / About Us）指向真实落地页
- [ ] 页脚邮箱、版权年份确认
- [ ] 移动端：1920 画板等比缩放，小屏可读；如需专门的移动版布局，另开断点（当前 `@media (max-width:900px)` 仅做了基础收缩）
