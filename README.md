# Sculpin 中文版 · 个人博客

> 正在持续更新中

一个开箱即用的 Sculpin 中文博客：默认中文、现代简约新视觉、手机优先，写 Markdown 就能发文章。

上游引擎是 [Sculpin](https://github.com/sculpin/sculpin)（MIT 协议），本站是在官方博客骨架基础上做的中文二开：主题、文案、示例文章全部重做，样式和原版完全不一样。

## 做了哪些二开

- **默认中文**：站点标题、导航、按钮、提示、归档、分类、标签、关于页、404 页，全部中文。
- **视觉彻底重做**：2025–2026 现代简约风——暖纸白画布、墨色文字、松绿点缀，大圆角卡片、干净留白、清晰层级，和原版 Bootstrap 深色导航条完全不一样；不做动漫风。
- **手机优先**：单栏布局，390px 实测无横向溢出；导航折叠成菜单按钮，搜索框通栏显示，按钮都按手指大小做。
- **新功能：文章搜索**：顶栏搜索框，输入关键词即时筛选文章（标题、标签、摘要都搜），显示找到几篇，搜不到有空状态提示。索引在构建时生成，不用后端。
- **删干净了**：原版的英文示例文章、Bootstrap / jQuery / node-sass 构建流水线、Disqus 评论、Google Analytics、sculpin.io 和 Twitter 外链、打赏与推广链接，全部删掉。样式和脚本是手写纯 CSS / JS，不用装 Node。
- **自制头像**：松绿圆角方块 +「吾」字 SVG，用做站标和 favicon。

## 快速开始

需要 PHP 8.5 以上（带 mbstring、fileinfo 扩展）和 Composer。

```bash
composer install
./build.sh
```

构建产物在 `output_prod/`，直接传到任何支持静态文件的服务器就能访问。

写文章：在 `source/_posts/` 里新建 Markdown 文件，文件名以日期开头，例如 `2026-12-06-hello-world.md`，开头写上标题、标签和分类。

发布到服务器：

```bash
./publish.sh
```

## 目录结构

- `source/_posts/`：文章（Markdown）
- `source/_layouts/default.html`：整站布局（顶栏、搜索框、页脚）
- `source/_views/post.html`：文章页模板
- `source/build/app.css`、`app.js`：手写样式与脚本（搜索、手机菜单）
- `source/build/avatar.svg`：自制站标
- `tools/build-search-index.php`：构建时生成 `search.json`
- `app/config/sculpin_site.yml`：站点标题、简介等配置

## 协议

MIT。引擎 Sculpin 版权归 Dragonfly Development Inc. 所有（见 LICENSE），本站的中文主题、文案与示例文章为二次开发内容。
