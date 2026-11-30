# X 帖子一键复制链接 · One-click Copy Link for X Posts

一个轻量的 Tampermonkey 用户脚本：鼠标悬停在 X（Twitter）帖子上时显示悬浮按钮，点击即可复制该帖子的链接。

A lightweight Tampermonkey userscript that shows a floating button when you hover over a post on X (Twitter), so you can copy the post link with one click.

## 功能 Features

- 在 X 和 Twitter 的帖子卡片右上角显示复制按钮。
- Copies the permalink of the hovered post.
- 支持快捷键 `Alt+C`，可作为悬浮按钮的备用操作。
- 使用浏览器原生剪贴板 API，不请求外部服务。
- Uses the browser's native Clipboard API and makes no external network requests.

## 安装 Installation

### 方法一：从 GitHub 安装 From GitHub

1. 安装 [Tampermonkey](https://www.tampermonkey.net/)。
2. 打开本仓库中的 [`x-copy-link-hover-button.user.js`](./x-copy-link-hover-button.user.js) 文件。
3. 点击 GitHub 页面右上角的 **Raw**，Tampermonkey 会提示安装。
4. 确认安装后，刷新 X 页面。

1. Install [Tampermonkey](https://www.tampermonkey.net/).
2. Open [`x-copy-link-hover-button.user.js`](./x-copy-link-hover-button.user.js) in this repository.
3. Click **Raw** in the upper-right corner of the GitHub file view; Tampermonkey should prompt you to install it.
4. Confirm the installation and refresh X.

### 方法二：手动安装 Manual installation

1. 复制 `x-copy-link-hover-button.user.js` 的完整内容。
2. 在 Tampermonkey 中新建脚本。
3. 粘贴内容并保存。

1. Copy the full contents of `x-copy-link-hover-button.user.js`.
2. Create a new script in Tampermonkey.
3. Paste the contents and save.

## 使用 Usage

1. 打开 [x.com](https://x.com/) 或 [twitter.com](https://twitter.com/)。
2. 将鼠标移到一条可见的帖子上。
3. 点击帖子右上方的 🔗 按钮，链接会复制到剪贴板。
4. 如果按钮不方便点击，可在鼠标悬停帖子后按 `Alt+C`。

1. Open [x.com](https://x.com/) or [twitter.com](https://twitter.com/).
2. Hover over a visible post.
3. Click the 🔗 button near the post's top-right corner to copy its link.
4. As an alternative, hover over the post and press `Alt+C`.

## 权限与隐私 Permissions & privacy

- 脚本只匹配 `x.com` 和 `twitter.com`。
- `@grant none`：脚本不申请 Tampermonkey 特殊权限。
- 脚本只读取当前帖子中的链接，并调用浏览器剪贴板接口；不会上传帖子链接，也没有远程脚本依赖。
- 剪贴板写入是否成功取决于浏览器权限和当前页面环境。

- The script only runs on `x.com` and `twitter.com`.
- It uses `@grant none` and requests no special Tampermonkey permissions.
- It reads the link from the current post and uses the browser Clipboard API; it does not upload links or load remote code.
- Clipboard access depends on the browser's permission policy and the current page context.

## 已知限制 Known limitations

- 脚本依赖 X 当前页面的帖子 DOM 结构；如果 X 改变页面结构，按钮或链接识别可能暂时失效。
- 目前只处理页面中能识别到 `/status/` 链接的帖子卡片。
- 这是面向桌面浏览器的悬浮按钮脚本，移动端体验不在目标范围内。
- 如果没有出现按钮，请先确认脚本已启用、页面已刷新，并检查浏览器控制台是否有错误。

- The script depends on X's current post DOM structure; UI changes by X may temporarily break the button or link detection.
- It currently handles post cards that expose a `/status/` link.
- It is designed for desktop browsers with a mouse; mobile behavior is not a target.
- If the button does not appear, verify that the script is enabled, refresh the page, and check the browser console for errors.

## 开发 Development

这是一个无构建步骤的单文件项目。修改 `.user.js` 后，可在 Tampermonkey 中直接保存测试。

This is a single-file project with no build step. After editing the `.user.js` file, save it in Tampermonkey and test it directly.

## 许可证 License

本项目采用 [MIT License](./LICENSE)。

This project is released under the [MIT License](./LICENSE).

## 贡献 Contributing

欢迎提交 Issue 或 Pull Request。提交前请在 X 的实际帖子列表中测试：悬停显示、复制成功、快捷键和滚动后的按钮位置。

Issues and pull requests are welcome. Before submitting, test the hover state, copying, keyboard shortcut, and button position while scrolling through a real X timeline.
