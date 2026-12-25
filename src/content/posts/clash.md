---
title: 软件设置代理
published: 2025-10-07 12:00:00
pinned: false
description: 代理
tags: [pnpm, clash]
category: 开发工具
image: ./images/firefly3.avif
slug: clash
---

# 删除 HTTP 代理
```bash
pnpm config delete proxy
pnpm config delete https-proxy
```

# 添加 HTTP 代理
```bash
pnpm config set proxy http://127.0.0.1:7890
pnpm config set https-proxy http://127.0.0.1:7890
```