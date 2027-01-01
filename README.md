# Yifan Hua · 花一帆

复旦大学可信具身智能研究院 · 助理教授、博士生导师

这是一个纯静态学术主页。解压后双击根目录的 `index.html` 即可预览。无需安装软件、配置数据库或运行构建命令。论文全文、出版平台和代码仓库等外部链接需要联网。

## 在 GitHub Pages 发布

1. 登录 GitHub，创建一个公开仓库，仓库名为 `你的GitHub用户名.github.io`。如果你已有该仓库，先保留原有内容的备份。
2. 打开仓库的上传页面。空仓库可点击 **uploading an existing file**，已有仓库可选 **Add file → Upload files**。
3. 打开解压后的文件夹，全选里面的文件和子文件夹，拖入上传区域，保留各层目录结构。提交到 `main` 分支。请确认仓库首页能直接看到 `index.html`、`assets` 和 `publications`。不要将整个压缩包或外层文件夹作为网站入口上传。
4. 进入 **Settings → Pages → Build and deployment**，选择 **Deploy from a branch**，再选择 **main** 和 **/(root)**，点击 **Save**。
5. 部署成功后，在 Pages 设置页点击 **Visit site**。网址通常是 `https://你的GitHub用户名.github.io/`。也可使用普通项目仓库，网址会多一层仓库名。

目录内有可选的隐藏文件 `.nojekyll`。网页上传时如果未显示该文件，其余文件仍可以正常使用。网站使用相对路径，同时支持本地文件和 GitHub Pages 的项目子目录。

## 日常维护

| 要修改的内容 | 文件 |
| --- | --- |
| 个人介绍、招生交流、学术服务 | `index.html` |
| 照片 | `assets/yifan-hua.jpg`，建议保持方形、白色背景 |
| 学术账号、办公室和在线表单 | `assets/profile.js`，在相应的英文双引号内填写，留空则自动隐藏 |
| 论文与筛选 | `publications/index.html` |
| 完整论文表与著作 | `publications/all/index.html` |
| 论文详情 | `publications/论文简称/index.html` |
| 科研项目 | `projects/index.html` |
| 教学及课程详情 | `teaching/index.html` 和各课程子目录 |
| 个人荣誉和活动照片 | `misc/index.html` 内有相册条目示例 |
| 联系方式 | `contact/index.html` 和 `assets/email.svg` |
| 公开简历 | `cv/index.html` |
| 全站样式和交互 | `assets/site.css`、`assets/site.js` |
| 论文订阅 | `feed.xml` |

### 更换邮箱

全站搜索并替换 HTML 文件中的 `huayifan@pku.edu.cn`，再修改首页的 `huayifan AT pku DOT edu DOT cn`。请同步替换 `assets/email.svg` 为内容为 `mailto:新邮箱` 的二维码，或移除联系页的 `figure` 元素。联系页的邮件草稿功能会打开访客设备的邮件应用，由访客添加附件并发送。网站不保存表单数据。

### 添加论文

在论文页复制一个完整的 `article`，更新标题、作者、出处、资源链接、唯一的 `id` 以及 `data-year`、`data-tier`。出现新年份时，在 `select id="year"` 中添加相应选项。复制一份论文详情子目录并同步更新完整列表和订阅文件。PDF 链接目前指向合作者公开提供的论文页面，若自行托管有权公开的版本，可替换为本地相对路径。

## 参考

- [郑圣安老师个人主页](https://venero.github.io/)及[合作论文列表](https://venero.github.io/publications/)
- [复旦大学可信具身智能研究院](https://teai.fudan.edu.cn/)
- [GitHub Pages 官方快速入门](https://docs.github.com/zh/pages/quickstart)
