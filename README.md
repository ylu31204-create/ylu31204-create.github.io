# 山间手记

[打开博客](https://ylu31204-create.github.io/) · [查看发布进度](https://github.com/ylu31204-create/ylu31204-create.github.io/actions)

用 Hexo 和自制主题生成的中文个人博客。GitHub Pages 只部署生成的静态站点，仓库内的源文件也对公众可见。

## 在网页上写文章

进入 [文章目录](https://github.com/ylu31204-create/ylu31204-create.github.io/tree/main/source/_posts)，选择 **Add file → Create new file**，取一个不重复的文件名，如 `my-first-post.md`。复制以下格式，调整日期并写入正文。

```markdown
---
title: 雨后的山路
date: 2026-12-13 09:00:00
categories: 随笔
description: 一句话概括这篇文章。
---

这里是第一段。

## 小标题

在这里接着写。
```

选择 **Commit changes**，提交到 main 分支后自动发布。若在 GitHub 上改过文章，回到本地编辑之前先运行 `git pull --ff-only`。未公开的草稿、密钥和个人资料请留在仓库之外。

## 在电脑上写文章

在项目目录使用 Node.js 22。新电脑首次运行 `npm ci`，再按需执行以下命令。

```sh
npm run new -- "文章标题"
npm start
```

预览地址是 http://127.0.0.1:4000/ 。按 Ctrl+C 结束预览。修改后构建、检查，再提交要发布的文件。

```sh
npm run build
npm test
git add source/_posts
git diff --cached --stat
git commit -m "发布新文章"
git push
```

## 修改站点

- `_config.yml` 中的 title、subtitle、description 分别是站名、副标题、简介。
- `source/about/index.md` 是关于页。`source/_posts/` 中的文件是文章。移除示例时也要修改其他文章中引用它的链接。
- 文章可以省略封面，或把图片放在 `source/images/`，在文章头部添加 `cover: /images/photo.jpg`。内置封面有 `/hills.svg`、`/cabin.svg` 和 `/lake.svg`。
- 页面模板和样式位于 `themes/shanjian/`，插图由 `scripts/landscape.js` 生成。
- `.github/workflows/pages.yml` 在推送 main 时自动运行。发布设置参考 [Hexo 官方指南](https://hexo.io/docs/github-pages)。
