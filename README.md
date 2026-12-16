# AI演示合集

用于集中管理 HTML 汇报演示文稿，并通过 GitHub Pages 提供访问入口。

## 在线访问

> ⚠️ 如果下方链接打不开，请先在仓库 **Settings → Pages** 中开启 Pages：Branch 选择 `main`，目录选择 `/ (root)`。

- 演示合集首页：[https://wanchenghhh.github.io/ai-decks/](https://wanchenghhh.github.io/ai-decks/)
- 第一份汇报：[https://wanchenghhh.github.io/ai-decks/ai-intro-deck/](https://wanchenghhh.github.io/ai-decks/ai-intro-deck/)
- 第二份汇报：RAG 知识库演进（从六格图到完整架构）：[https://wanchenghhh.github.io/ai-decks/rag-deck/](https://wanchenghhh.github.io/ai-decks/rag-deck/)

## 目录结构

```text
ai-decks/
├── index.html                  # 汇报合集首页
├── README.md
├── ai-intro-deck/
│   ├── index.html
│   ├── styles.css
│   ├── app.js
│   └── assets/
└── rag-deck/
    ├── index.html
    ├── styles.css
    └── app.js
```

## 新增一份汇报

1. 在仓库根目录新建文件夹，例如 `product-roadmap/`。
2. 将该汇报的 `index.html`、CSS、JS、图片素材放入该文件夹。
3. 资源引用使用相对路径，例如 `assets/hero.png`、`styles.css`。
4. 在根目录 `index.html` 的卡片列表中新增链接：`product-roadmap/index.html`。

## 本地预览

直接用浏览器打开根目录 `index.html` 即可预览合集首页。
