# AI Decks

用于集中管理 HTML 汇报演示文稿，并通过 GitHub Pages 提供访问入口。

## 目录结构

```text
ai-decks/
├── index.html                  # 汇报合集首页
├── README.md
└── ai-intro-deck/
    ├── index.html
    ├── styles.css
    ├── app.js
    └── assets/
```

## 新增一份汇报

1. 在仓库根目录新建文件夹，例如 `product-roadmap/`。
2. 将该汇报的 `index.html`、CSS、JS、图片素材放入该文件夹。
3. 资源引用使用相对路径，例如 `assets/hero.png`、`styles.css`。
4. 在根目录 `index.html` 的卡片列表中新增链接：`product-roadmap/index.html`。

## 本地预览

直接用浏览器打开根目录 `index.html` 即可预览合集首页。

## GitHub Pages

仓库发布到 GitHub 后，在仓库设置中开启 Pages，分支选择 `main`，目录选择根目录 `/ (root)`。开启后：

- 合集首页：`https://<用户名>.github.io/<仓库名>/`
- 单个汇报：`https://<用户名>.github.io/<仓库名>/ai-intro-deck/`
