# 七夕 · 给你的一点小东西

一个移动端优先的七夕私人网页。它是纯静态项目，不需要后端、登录、数据库或构建工具。

## 项目结构

```text
qixi-private-web/
├── index.html
├── styles.css
├── app.js
├── data.js
├── assets/
│   ├── photos/
│   └── texture/
│       └── night-water.jpg
└── README.md
```

## 修改内容

所有可替换内容都在 `data.js`。

- 六张卡片：修改 `cards` 数组里的 `title`、`text`、`date`、`image`
- 更换照片：把图片放到 `assets/photos/`，然后把卡片的 `image` 改成类似 `./assets/photos/01.jpg`
- 背景质感：`assets/texture/night-water.jpg` 是低透明夜水纹理，可替换但建议保持暗色、低对比
- 开场文字：修改 `opening`
- 中间互动：修改 `mood.options` 和 `mood.messages`
- 最后一屏：修改 `ending.lines`
- 隐藏彩蛋：修改 `easterEggText`

## 本地预览

直接双击 `index.html` 可以打开。

如果想模拟手机浏览环境，可以在本目录运行：

```powershell
python -m http.server 8000
```

然后打开：

```text
http://localhost:8000
```

## 分享静态版本

整个 `qixi-private-web` 文件夹就是可分享版本。上传到任意静态托管服务，或压缩后发给对方打开 `index.html` 即可。
