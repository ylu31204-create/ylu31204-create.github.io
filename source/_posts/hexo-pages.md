---
title: 用 Hexo 和 GitHub Pages 搭建个人博客
date: 2026-12-13 07:50:00
categories: 技术
tags: [Hexo, GitHub, 博客搭建]
sticky: 10
description: 一篇 Markdown 文件怎样变成网页？从本地预览到自动部署，沿着一篇文章走一遍。
cover: /cabin.svg
---

一篇文章从写完到上线，会经过三个地方：存放 Markdown 的源码目录、Hexo 生成的静态目录，以及 GitHub Pages 提供的网址。分清这三个地方，排查问题就容易得多。

## 先在本地看一眼

在这个博客的项目目录打开终端，首次使用时运行 `npm ci` 安装依赖。之后可以这样新建文章并启动预览：

```sh
npm run new -- "雨后的山路"
npm start
```

打开终端显示的本机地址。刚刚创建的文件在 `source/_posts/` 里，顶部的 `title` 是标题，`categories` 是分类，`description` 是首页显示的摘要。第二条分隔线下面才是正文。

## 从源码到页面

运行 `npm run build` 后，Hexo 会把文章和主题合在一起，生成 `public/`。如果想换标题，应该改 Markdown 文件。直接修改生成的 HTML，下次构建时改动就会消失。

## 交给 GitHub 发布

这个站点把源码保存在以账号名加 `.github.io` 命名的仓库里。Pages 的发布来源选 GitHub Actions。每次主分支收到更新，工作流都会安装依赖、生成站点、检查链接，最后上传静态页面。

如果线上还没看到新文章，先确认本机可以看到，再查看仓库的 Actions 记录。构建失败时，展开第一个报错的步骤，通常比反复刷新网页有用。

参考了 [Byron4j 的建站笔记](https://github.com/Byron4j/CookBook/blob/master/Git/0-基于Github从零开始搭建个人博客.md) 和 [Hexo 发布指南](https://hexo.io/docs/github-pages)。
