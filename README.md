# Github 增强 - 高速下载 (gh-proxy)

[![点击安装到 Tampermonkey](https://img.shields.io/badge/%E7%82%B9%E5%87%BB%E5%AE%89%E8%A3%85-Tampermonkey-2ea44f?style=for-the-badge)](https://raw.githubusercontent.com/BlackV5/Github-Enhancement/main/Github-Enhancement-High-Speed-Download.user.js)

一个基于 [gh-proxy.org](https://gh-proxy.org) 的 GitHub 高速下载油猴脚本，支持 Release、Code(ZIP)、Raw、Git Clone 等链接的加速，并支持自定义加速源和 GitHub 自动更新。

## 功能

- **Release / Code(ZIP) 加速**：在 Release 资源、Download ZIP 旁增加加速下载按钮
- **Raw 加速**：在文件页 Raw 按钮旁增加加速按钮
- **单文件快捷下载 (☁)**：在项目文件列表悬停时显示快捷下载图标，支持菜单切换加速源
- **Git Clone 加速**：在 Clone 弹窗中生成加速后的仓库地址，点击即可复制
- **GitHub SSH**：保留 GitHub 官方 443 端口 SSH 地址
- **自定义加速源**：通过脚本菜单设置 Raw / Git Clone / Release(Code ZIP) 的自定义加速地址
- **日夜主题适配**：自动适配 GitHub 的白天 / 夜间模式

## 安装

1. 先在浏览器中安装 [Tampermonkey](https://www.tampermonkey.net/)（或兼容的油猴管理器）
2. 点击页面顶部的「点击安装」按钮，或直接打开下面的 Raw 地址；Tampermonkey 会自动弹出安装页面：

```text
https://raw.githubusercontent.com/BlackV5/Github-Enhancement/main/Github-Enhancement-High-Speed-Download.user.js
```

3. 在安装页面点击「安装」即可；打开 GitHub 仓库页面后脚本自动生效，点击 Tampermonkey 扩展图标可以看到脚本菜单

## 内置加速源

> 下表由 `scripts/sync-readme-sources.mjs` 从脚本中的 `proxySources` 自动生成，请勿手动修改表格内容。

链接格式为 `https://<加速域名>/{url}`，其中 `{url}` 是完整的原始 GitHub 链接（如 Release、Raw、Archive 等）。

<!-- PROXY_SOURCES:START -->
| 名称 | 链接格式 |
| --- | --- |
| `v4` | `https://v4.gh-proxy.org/{url}` |
| `gh-proxy` | `https://gh-proxy.org/{url}` |
| `v6` | `https://v6.gh-proxy.org/{url}` |
| `cdn` | `https://cdn.gh-proxy.org/{url}` |
<!-- PROXY_SOURCES:END -->

## 仓库地址配置

脚本头部已配置本仓库地址（`BlackV5/Github-Enhancement`），正常使用无需修改。

如果你 Fork 或重命名了仓库，可在仓库根目录执行（PowerShell）：

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\setup-github.ps1 -Owner <你的GitHub用户名> -Repo <仓库名>
```

脚本会自动更新油猴脚本头部地址和 `README.md` 中的安装链接。也可以手动替换以下位置：

- `Github-Enhancement-High-Speed-Download.user.js` 中的 `@homepageURL`、`@supportURL`、`@downloadURL`、`@updateURL`
- `README.md` 中的安装链接

## GitHub 同步更新说明

脚本头部已配置 `@updateURL` 和 `@downloadURL`，均指向本仓库 `main` 分支的 Raw 文件：

```text
https://raw.githubusercontent.com/BlackV5/Github-Enhancement/main/Github-Enhancement-High-Speed-Download.user.js
```

当你在仓库中更新脚本并推送后：

1. 递增脚本头部的 `@version`（例如 `1.0.0` → `1.0.1`）
2. 提交并推送到 `main` 分支
3. 已安装脚本的 Tampermonkey 会按 `@updateURL` 定期检查并自动更新到新版本

> 注意：`@version` 不变时油猴不会触发更新；如果使用其他默认分支名，请同步修改 `@updateURL`、`@downloadURL` 中的 `main` 以及安装链接。

## 使用说明

- 安装后点击浏览器右上角 Tampermonkey 图标，在脚本菜单中可以：
  - 切换 Raw / 快捷下载使用的加速源（可选值见上方「内置加速源」列表）
  - 开启 / 关闭项目列表单文件快捷下载 (☁)
  - 开启 / 关闭添加 `git clone` 命令
  - 自定义 Raw / Git Clone / Release(Code ZIP) 加速源地址
- GitHub 页面加载和单页路由切换后脚本会自动添加加速按钮
- 加速链接默认在新标签页打开，可使用 `Ctrl + 左键` 或鼠标中键在后台打开

## 项目结构

```text
.
├── Github-Enhancement-High-Speed-Download.user.js   # 油猴脚本
├── LICENSE                                          # GPL-3.0 许可证
├── README.md                                        # 项目说明
├── .gitignore                                       # Git 忽略规则
├── .github/workflows/validate.yml                   # GitHub Actions 语法与 README 同步检查
└── scripts/
    ├── setup-github.ps1                             # 替换 GitHub 仓库信息
    └── sync-readme-sources.mjs                      # 从脚本同步加速源列表到 README
```

## 调试与开发

需要本地安装 Node.js，提交前可运行以下检查：

```powershell
node --check .\Github-Enhancement-High-Speed-Download.user.js
node .\scripts\sync-readme-sources.mjs --check
```

### 新增或修改加速源

1. 在 `Github-Enhancement-High-Speed-Download.user.js` 的 `proxySources` 数组中添加或修改条目，例如：

```js
{ base: 'https://example.com/', name: 'example' },
```

2. 运行下面的命令，自动更新 `README.md` 中的「内置加速源」表格：

```powershell
node .\scripts\sync-readme-sources.mjs
```

3. 递增 `@version`，提交并推送到 GitHub

> GitHub Actions 会检查脚本语法以及 README 加速源表格是否与 `proxySources` 保持同步。

## 声明

- 本脚本仅用于生成加速链接，不代理、不存储任何文件
- 第三方加速服务的可用性、速度与隐私政策由服务提供方决定，请自行评估使用
- 请遵守所在地区的法律法规以及 GitHub 和各加速服务的使用条款

## 致谢

- 本项目基于 [XIU2/UserScript](https://github.com/XIU2/UserScript)（GPL-3.0）修改而来，感谢原作者及所有贡献者
- 加速服务由 [gh-proxy.org](https://gh-proxy.org) 提供

## License

[GPL-3.0](LICENSE)
