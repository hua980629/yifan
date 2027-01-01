# Yifan Hua · 花一帆

本项目为静态学术主页。双击根目录的 `index.html` 即可预览，无需安装依赖。

## GitHub Pages

将网站文件放在 `yifan` 仓库的发布目录中，确保 `index.html` 和 `assets` 位于同一层。沿用原来的 GitHub Pages 设置即可。更新已发布的仓库时，若只用浏览器上传覆盖，旧文件仍可能通过原地址被访问。请对照新版目录，清理不再需要的旧论文详情目录、旧的 `publications/all/` 和邮箱二维码 `assets/email.svg`。

## 栏目维护

| 栏目 | 文件 |
| --- | --- |
| 个人介绍、招生交流、团队条件和合作 | `index.html` |
| 发表论文 | `publications/index.html` |
| 发明专利 | `patents/index.html` |
| 科研项目 | `projects/index.html` |
| 荣誉奖励 | `honors-and-awards/index.html` |
| 学术服务 | `academic-service/index.html` |
| 其他活动 | `misc/index.html` |
| 联系邮箱 | `contact/index.html` |
| 个人简历存档（无站内入口） | `cv/index.html` |
| 头像原图 | `assets/yifan-hua.jpg` |
| 可选学术账号 | `assets/profile.js` |
| 网站样式和菜单 | `assets/site.css`、`assets/site.js` |
| 论文订阅 | `feed.xml` |

论文和专利均为编号列表，在对应 HTML 的 `ol` 中增删 `li` 即可自动编号。更新论文后可同步更新订阅文件。更换邮箱时，请全站搜索旧邮箱和首页的 AT、DOT 展示文本。全站采用相对路径，更新导航时请同步修改各个页面。
