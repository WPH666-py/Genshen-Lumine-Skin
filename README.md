# Genshen-Lumine-Skin · 原神荧动态皮肤

点击皮肤即可释放元素爆发（六元素随机：风息激荡/岩潮叠嶂/雷轰电转/偃草若化/扬水制流/灼火燎原）」——播放中文大招语音「**元素终临！！**」+ 爆发动作动画（烟花闪光、冲击波、三连斩光、金琉碎屑、技能名与台词字幕）。支持**三张壁纸切换**、拖动、收起为胶囊，胶囊/皮肤**右键一键卸载**。

## 🤖 一句话 AI 安装（推荐）

把本仓库地址发给任意 AI 助手（DeepSeek Harness / claude-code / CodeX / kimi-code / VSCode 里的 Copilot 等），说：

> 安装这个荧皮肤：https://github.com/WPH666-py/Genshen-Lumine-Skin

AI 会读取本仓库的 [`AGENTS.md`](AGENTS.md)，自动识别你所在的环境（DSH / VSCode / 其他终端）并完成安装，无需手动复制任何文件。

## 平台适配

| 平台 | 目录 | 形态 | 一键卸载 |
| --- | --- | --- | --- |
| DeepSeek Harness（DSH 网页/桌面） | [`dsh-plugin/`](dsh-plugin) | 动态 Cordis 插件（零配置，素材内嵌） | 皮肤右键 → 一键卸载（UI/路由立即移除；彻底删除记录对 AI 说 `cordis_undefine`） |
| VSCode / Trae-IDE / CodeX | [`vscode-extension/`](vscode-extension) | 侧边栏 Webview 扩展（**已附现成 VSIX**） | 胶囊右键 → 一键卸载（VSCode 扩展卸载流程） |
| Windows 桌面（任意编辑器之上） | [`desktop/`](desktop) | 置顶透明悬浮窗（PowerShell+WPF，免安装） | 右键 → 一键卸载（移除开机自启并删除文件夹） |

> **PyCharm、WebStorm**（JetBrains 系）与 **claude-code、CodeX、kimi-code** 等终端/CLI 工具：使用 [`desktop/`](desktop) 桌面悬浮版，皮肤悬浮于任何应用之上，无需各编辑器原生插件即可通用；原生集成可按需扩展。

## DeepKing 皮肤

DeepKing（`设置 → 皮肤 → 转换并添加`）输入本仓库地址即可获得荧主题皮肤：`skin.json`（荧 · 随机元素爆发）+ `src/client/deepking-skin.module.css`（壁纸原色配色：星穹夜蓝/星海蓝白/蓝金/星光）+ `assets/background/荧.png` 挂件图。

## 手动快速开始

**DeepSeek Harness**：把 `dsh-plugin/client-standalone.js` 内容用 `cordis_define` 粘到 `code.client`（可选 `host.js` 全画质模式），再 `cordis_run` 授权即可。详见 [`dsh-plugin/README.md`](dsh-plugin/README.md)。

**VSCode / Trae / CodeX**：下载 `vscode-extension/genshen-lumine-skin-1.0.0.vsix` 后 `code --install-extension genshen-lumine-skin-1.0.0.vsix`（重新打包用 `build.bat`）。

**PC 桌面**：双击 `desktop/启动-荧皮肤.bat`；右键菜单勾选「开机自启」可随系统启动。

## 目录

```
├── AGENTS.md              AI 助手自动安装指令（claude-code/CodeX/kimi-code/Copilot 等自动读取）
├── skin.json              DeepKing 皮肤规范包（荧 · 随机元素爆发）
├── src/client/            DeepKing 配色 CSS 变量（壁纸原色）
├── assets/background/     荧立绘（DeepKing 挂件图）
├── dsh-plugin/            DeepSeek Harness 动态插件（client-standalone.js 零配置 + host.js 可选全画质 + 素材）
├── vscode-extension/      VSCode / Trae / CodeX 扩展（现成 VSIX + webview 皮肤 + 壁纸切换 + 右键卸载）
├── desktop/               Windows 桌面悬浮版（置顶透明窗口，覆盖所有应用）
├── 版权说明.md             素材版权与使用声明
└── README.md
```

## 说明

- 荧立绘与语音素材来自《原神》，版权归米哈游（miHoYo / HoYoverse）所有，**仅供个人学习娱乐，禁止商用**（见 [`版权说明.md`](版权说明.md)）。
- 语音台词为元素爆发（六元素随机：风息激荡/岩潮叠嶂/雷轰电转/偃草若化/扬水制流/灼火燎原）」其一「**元素终临！！**」（其余备选：六元素（风/岩/雷/草/水/火）随机其一，台词与特效随元素切换：风「随风而去吧。」/岩「震颤吧！」/雷「天雷鼓音！」/草「萌发吧！」/水「涤荡吧！」/火「逐示曜焰！」（官方火语音尚未公开，暂以荧本尊「哈！」替用））。
