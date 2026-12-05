---
title: 用 Sculpin 写博客：从安装到发布
tags:
    - Sculpin
    - 静态博客
categories:
    - 教程

---
Sculpin 是一个 PHP 写的静态网站生成器：你写 Markdown，它帮你生成一整套静态网页，传到任何支持静态文件的服务器上就能访问，不用数据库，也不用一直跑着后端程序。

## 准备工作

只需要两样东西：

- PHP 8.5 以上，带 mbstring、fileinfo 扩展
- Composer，用来装 Sculpin 本身

## 新建一个博客

```bash
composer create-project sculpin/blog-skeleton my-blog
cd my-blog
composer install
```

## 写文章

在 `source/_posts/` 里新建一个 Markdown 文件，文件名以日期开头：

```bash
source/_posts/2026-12-06-hello-world.md
```

文件开头写上标题、标签和分类：

```yaml
---
title: 欢迎来到小吾的博客
tags:
    - 随笔
categories:
    - 生活
---
```

下面就是正文，用 Markdown 随便写。

## 生成和发布

```bash
./build.sh
```

这条命令会生成静态文件到 `output_prod/`，再把 `search.json` 也一起生成好。把 `output_prod/` 里的文件传到服务器的网站目录，就发布完了。

写文章、生成、上传，三步就是一次发布。熟练之后，发一篇文章只要几分钟。
