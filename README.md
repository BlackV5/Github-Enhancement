# Github 增强 - 高速下载 (gh-proxy)

一个基于 [gh-proxy.org](https://gh-proxy.org) 的 GitHub 高速下载油猴脚本，支持 Release、Code(ZIP)、Raw、Git Clone 等链接的加速，并支持自定义加速源和 GitHub 自动更新。

## 功能

- **Release / Code(ZIP) 加速**：在 Release 资源、Download ZIP 旁增加加速下载按钮
- **Raw 加速**：在文件页 Raw 按钮旁增加加速按钮
- **单文件快捷下载 (☁)**：在项目文件列表悬停时显示快捷下载图标，支持菜单切换加速源
- **Git Clone 加速**：在 Clone 弹窗中生成加速后的仓库地址，点击即可复制
- **GitHub SSH**：保留 GitHub 官方 443 端口 SSH 地址
- **自定义加速源**：通过脚本菜单设置 Raw / Git Clone / Release(Code ZIP) 的自定义加速地址
- **日夜主题适配**：自动适配 GitHub 的白天 / 夜间模式

## 内置加速源

链接格式为 `https://<加速域名>/{url}`，其中 `{url}` 是完整的原始链接。

| 名称 | 链接格式 |
| --- | --- |
| `v4` | `https://v4.gh-proxy.org/{url}` |
| `gh-proxy` | `https://gh-proxy.org/{url}` |
| `v6` | `https://v6.gh-proxy.org/{url}` |
| `cdn` | `https://cdn.gh-proxy.org/{url}` |

示例：

```text
https://v4.gh-proxy.org/https://github.com/owner/repo/releases/download/v1.0.0/app.zip
https://gh-proxy.org/https://raw.githubusercontent.com/owner/repo/main/README.md
```

## 安装

1. 在浏览器中安装 [Tampermonkey](https://www.tampermonkey.net/)（或兼容的油猴管理器）
2. 打开本仓库中 `Github-Enhancement-High-Speed-Download.user.js` 的 Raw 地址并安装：

```text
https://raw.githubusercontent.com/BlackV5/Github-Enhancement/main/Github-Enhancement-High-Speed-Download.user.js
```

3. 打开 GitHub 仓库页面即可使用；点击 Tampermonkey 扩展图标可以看到脚本菜单

## 配置仓库地址

首次使用前，需要将脚本和 README 中的 `BlackV5`、`Github-Enhancement` 替换为你自己的 GitHub 用户名和仓库名。

在仓库根目录执行（PowerShell，如果本机执行策略限制运行脚本，请带上 `-ExecutionPolicy Bypass`）：

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\setup-github.ps1 -Owner <你的GitHub用户名> -Repo <仓库名>
```

例如：

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\setup-github.ps1 -Owner zhangsan -Repo github-enhancement
```

也可以手动替换以下位置：

- `Github-Enhancement-High-Speed-Download.user.js` 中的 `@homepageURL`、`@supportURL`、`@downloadURL`、`@updateURL`
- `README.md` 中的安装链接

替换完成并推送到 GitHub 后，通过 Raw 地址安装脚本即可启用自动更新。

## GitHub 同步更新说明

脚本头部已配置 `@updateURL` 和 `@downloadURL`，均指向 GitHub Raw 文件：

```text
https://raw.githubusercontent.com/<用户名>/<仓库名>/main/Github-Enhancement-High-Speed-Download.user.js
```

当你在仓库中更新脚本并推送后：

1. 递增脚本头部的 `@version`（例如 `1.0.0` → `1.0.1`）
2. 提交并推送到 `main` 分支
3. 已安装脚本的 Tampermonkey 会按 `@updateURL` 定期检查并自动更新到新版本

> 注意：`@version` 不变时油猴不会触发更新；如果使用其他默认分支名，请同步修改 `@updateURL`、`@downloadURL` 中的 `main` 以及安装链接。

## 使用说明

- 安装后点击浏览器右上角 Tampermonkey 图标，在脚本菜单中可以：
  - 切换 Raw / 快捷下载使用的加速源（`v4`、`gh-proxy`、`v6`、`cdn`）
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
├── .github/workflows/validate.yml                   # GitHub Actions 语法检查
└── scripts/setup-github.ps1                         # 替换 GitHub 仓库信息的脚本
```

## 调试与开发

需要本地安装 Node.js，提交前可运行语法检查：

```powershell
node --check .\Github-Enhancement-High-Speed-Download.user.js
```

每次发布新版本前，请：

1. 修改脚本功能
2. 递增 `@version`
3. 更新 README（如有必要）
4. 提交并推送到 GitHub

## 声明

- 本脚本仅用于生成加速链接，不代理、不存储任何文件
- `gh-proxy.org` 为第三方公共服务，其可用性、速度与隐私政策由服务提供方决定，请自行评估使用
- 请遵守所在地区的法律法规以及 GitHub 和各加速服务的使用条款

## 致谢

- 本项目基于 [XIU2/UserScript](https://github.com/XIU2/UserScript)（GPL-3.0）修改而来，感谢原作者及所有贡献者
- 加速服务由 [gh-proxy.org](https://gh-proxy.org) 提供

## License

[GPL-3.0](LICENSE)
