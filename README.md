# 山间手记

[打开博客](https://ylu31204-create.github.io/) · [查看发布进度](https://github.com/ylu31204-create/ylu31204-create.github.io/actions)

用 Hexo 和自制主题生成的中文个人博客。GitHub Pages 只部署生成的静态站点，仓库内的源文件也对公众可见。

## 在本机后台写文章

在安装后台的 Windows 电脑上，双击项目旁边的“打开博客管理后台.cmd”，浏览器会打开本机管理页。首次写文章可以在草稿箱打开模板。通过“文章管理 → 写文章”进入编辑器，填写标题和正文，按需选择分类、标签、摘要、封面和置顶顺序。点击预览，检查后再确认发布。

草稿和未发布的本地图片保存在后台的 data 目录。提交后，在“发布记录”中检查 GitHub Pages 的部署状态。线上博客只提供阅读服务。

## 站点功能

- 在“外观与导航”中可调整菜单、作者头像、个人简介、主题色和列表封面。
- 在“站点设置”中可修改标题、作者、订阅副标题、网站描述和关于页。
- 文章顶部的标签和分类可用于筛选。Ctrl + K 打开全文搜索。阅读时间按每分钟约 320 字估算。
- 文章详情页通过 Hits.sh 计数。首页阅读数和热门排行在部署时读取，暂无数据时展示精选文章。重新运行 Publish blog 可刷新统计。
- 评论和点赞使用公开 GitHub Issues。给对应讨论的首条内容添加 ❤️ 或 👍 都会计入点赞。下架文章不会自动删除讨论、已发布图片或 Git 历史。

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

- `_config.yml` 中的 title、subtitle、description 分别是站名、订阅副标题、简介。shanjian 下配置主题色和导航。
- `source/about/index.md` 是关于页。`source/_posts/` 中的文件是文章。移除示例时也要修改其他文章中引用它的链接。
- 文章可以省略封面，或把图片放在 `source/images/`，在文章头部添加 `cover: /images/photo.jpg`。内置封面有 `/hills.svg`、`/cabin.svg` 和 `/lake.svg`。
- 页面模板和样式位于 `themes/shanjian/`，插图由 `scripts/landscape.js` 生成。
- `.github/workflows/pages.yml` 在推送 main 时自动运行。发布设置参考 [Hexo 官方指南](https://hexo.io/docs/github-pages)。
