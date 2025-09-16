# Marsmind.co - AI-Powered Business Excellence Platform

## 🚀 Project Overview

**Project Name:** Marsmind Website Redesign  
**Goal:** Create a modern, professional B2B website that clearly communicates Marsmind's AI-powered solutions for sales and customer service excellence  
**Target Audience:** US-based enterprises looking for AI automation solutions

## 🎯 Main Features

### 最新更新（2025-09-15）
- **导航栏与英雄区图标尺寸调整**：
  - **桌面端图标调整**：
    - 英雄区四个特性卡片的图标容器从 36x36px 调整为 44x44px
    - 图标字体大小从 1rem (16px) 调整为 24px
  - **移动端图标调整**：
    - 英雄区特性卡片图标容器从 40x40px 调整为 48x48px
    - 图标字体大小统一设置为 24px
  - **语言下拉菜单修复（根本原因已解决）**：
    - **根本原因**：`.nav-pill` 容器设置了 `overflow: hidden`，导致下拉菜单被裁剪无法显示
    - **解决方案**：
      - 从 `css/style.css` 中移除 `.nav-pill` 的 `overflow: hidden` 属性
      - 在 `css/lang-menu-fix.css` 中强制设置 `overflow: visible !important`
    - **技术实现**：
      - 创建了专门的 `css/lang-menu-fix.css` 文件，使用 !important 确保样式优先级
      - 使用 opacity 和 visibility 属性实现平滑的显示/隐藏效果
      - 提高 z-index 到 99999 确保菜单始终在最上层
      - 添加 pointer-events 控制，确保隐藏时不可点击
    - **用户体验**：
      - 桌面端：鼠标悬停自动显示（0.3s 过渡效果）
      - 移动端：点击显示功能
    - **测试验证**：
      - `test-dropdown.html` - 基础功能测试
      - `test-overflow.html` - overflow问题演示和验证

### 之前更新（2025-09-14）
- **导航语言切换改造（桌面 + 移动一致）**：
  - 将原“English / 中文 / 日本語”文本链接，收纳为右上角地球图标下拉菜单
  - 桌面端：.nav-end 内新增 .lang-menu，点击 <i class="fas fa-globe"></i> 展开三语链接；点击外部、滚动、或按 ESC 自动关闭
  - 移动端：移动菜单底部新增 .mobile-lang-menu，同样采用图标 + 下拉的交互
  - 新增 JS：initLangDropdown() 负责开合与关闭逻辑；与现有移动菜单事件兼容
  - 新增 CSS：css/overrides.css 中的 .lang-menu/.mobile-lang-menu/.lang-dropdown 样式（阴影、圆角、hover）
  - 视觉微调（最新）：语言图标按钮去除白底与边框，改为透明底 + 蓝色图标（#2563EB，hover #1D4ED8）；影响选择器：.nav-end .lang-menu .lang-toggle 与 .mobile-lang-menu .lang-toggle
- **Process Section 胶囊样式统一化**：
  - 将 Connect & Integrate 卡片的胶囊样式修改为与 Train your AI Sales Assistant 卡片相同的样式
  - 将 Deploy & Scale 卡片的胶囊样式修改为与 Train your AI Sales Assistant 卡片相同的样式
  - 所有胶囊现在使用统一的边框和背景填充样式
  - 文字和图标统一使用白色，提升视觉一致性
- **Success Stories Section 徽章样式优化**：
  - 将两个客户成功卡片内的结果徽章从绿色渐变改为纯蓝色填充（#005CFF）
  - 移除渐变效果，使用更简洁的纯色设计
  - 更新相关阴影和背景色以匹配新的蓝色主题
  - 提升整体品牌色彩一致性

### 之前的更新（2025-09-14）
- **How It Works流程卡片顺序调整**：
  - 互换了前两个步骤卡片的位置
  - Step 1 现在是："Train your AI Sales Assistant"（原Step 2）
  - Step 2 现在是："Connect & Integrate"（原Step 1）
  - 保持了左右交替布局不变，只调整了内容顺序
  - 优化了用户理解AI部署的逻辑流程

### 之前的更新（2025-09-14）
- **Section Label间距统一化和优化**：
  - 修复了Core Solutions section-header的重复样式定义问题
  - 统一所有section的section-label与section顶部边缘的距离为50px（从38px调整）
  - 更新了以下sections的padding-top：
    - `.why-marsmind`: 调整为50px
    - `.solutions`: 调整为50px
    - `.testimonials`: 调整为50px
    - `.platform-features`: 调整为50px
    - `.how-it-works`: 调整为50px
  - 同时更新了移动端响应式样式，保持一致性
  - 解决了Core Solutions视觉不一致的问题
  - 提升整体页面的视觉一致性和专业度

### 之前的更新（2025-09-14）
- **Hero区域标题间距调整**：
  - 增加主标题"Deliver Profit-Driving Customer Conversations through AI Sales Assistant"与副标题之间的距离
  - 将 `.hero-headline` 的 `margin-bottom` 从 16px 增加到 54px（增加38px）
  - 改善视觉层次，让主副标题之间的关系更清晰
- **Platform Features 底部间距调整**：
  - 减少了Dashboard说明文字后的留白空间
  - 将 `.platform-features .section-container` 的 `padding-bottom` 从 188px 减少到 38px（减少150px）
  - 优化页面视觉流程，减少不必要的空白区域

### 之前的更新（2025-09-14）
- **Footer 重新设计**：
  - 删除了所有产品、公司、资源相关的链接部分（Product、Company、Resources等）
  - 将社交媒体图标从左侧移动到容器右侧
  - 更新版权年份从 2024 到 2025
  - 简化Footer布局为品牌信息在左，社交媒体在右的简洁设计
  - 更新相关CSS样式以适应新布局，包括响应式设计
- **背景图片路径修复**：
  - 修复了 challenges-background 图片不显示的问题
  - 更新CSS中的路径引用从 `../assets/images/challenges-background.jpg` 到 `../images/your-challenges-bg.jpg`
  - 实际图片文件位于 `images/your-challenges-bg.jpg` (276KB)
- **代码优化清理**：
  - 删除了测试文件 `test-features.html`
  - 清理CSS中未使用的样式规则（`.cta-buttons`, `.btn-cta-primary`, `.btn-cta-secondary`, `.cta-main-title`）
  - 优化 `css/cta-overrides.css` 删除未使用的 `.cta-actions` 相关样式
  - CTA文字内容调整：交换了两段文字的位置和样式，删除了"Start Your Free Trial Today"，表单标题改为黑色
- **图片资源管理优化**：
  - 创建统一的 `assets/images/` 文件夹结构
  - 将所有外部托管图片下载到本地（Logo、背景图、Dashboard截图等）
  - 更新所有HTML和CSS文件中的图片引用路径为本地路径
  - 提升网站加载速度和可靠性，减少对外部资源的依赖
  
### 今日修复（2025-09-13）
- 导航栏链接容器在桌面端改为绝对居中（不受左侧 Logo 和右侧按钮宽度影响），确保视觉中心对齐
- Hero 区域主标题强制 text-align: center，保证各端一致居中
- How It Works section：删除圆点中的数字，保持圆点为空
- Call to Action section：将渐变油画替换为白色方块，按钮颜色反转（黑底白字），箭头圆圈颜色反转（白底黑箭头）
- How It Works section：调整圆点位置计算，确保圆点中心与虚线精确对齐
- How It Works section 内容更新：
  - Train Your AI 卡片：标题改为 "Train your AI Sales Assistant"，描述改为 "Upload simple knowledge and let AI Sales Assistant learn your business"
  - Training Complete 胶囊改为 "1 day Training"
  - Connect & Integrate 卡片：描述改为 "One click to connect your customer touchpoint and channels"
  - Deploy & Scale 卡片：描述改为 "Continuous improvement with real-time Human-Like Dialogue 24/7"
  - Optimize & Grow 卡片：描述改为 "Go live instantly and watch all your metrics improve in one dashboard"
  - 四个步骤卡片标题字号增大：桌面端从 1.25rem 增加到 1.375rem，移动端从 1.125rem 增加到 1.25rem
- Platform Features section 重新排序：
  - 删除 Enterprise Security 卡片
  - 新增 MarsMind GenAI™ 卡片在第一行第二个位置，使用大脑图标，包含技术系统描述
  - Self-Audit Knowledge 卡片移至第一行第三个位置
  - Dynamic Collaboration 卡片移至第三行第一个位置
  - Dashboard 图片下方说明文字字号增大（从 1rem 到 1.125rem），与图片间距增加（从 12px 到 24px）
- Core Solutions section：在右下角添加研究说明小字脚注，与整个容器右边缘对齐，使用最小字号（0.625rem），自动换行为两行
- Hero 标题更新：
  - "Deliver Revenue-Driving Customer Conversations" 改为 "Deliver Profit-Driving Customer Conversations"
  - "with AI Sales Assistant" 改为 "through AI Sales Assistant"
- CTA Section 更新：
  - 背景从蓝色渐变改为白色
  - 保持顶部标题 "Ready to Accelerate Your Business?" 为蓝色 (#005CFF)
  - 添加次级标题 "Start Your Free Trial Today"
  - 副标题："Get a 15-day trial to boost your sales cycles with AI-powered sales assistant"
  - 内容重构为三个痛点解决方案卡片：
    - Save Human Labor Cost (原 Slash Operating Costs)
    - Never Leave Customers Waiting Again
    - Unlock Deep Customer Intelligence
  - 整个 section 的字体改为 light (font-weight: 300)
  - 卡片内容文字行间距减少 20%（从 1.6 改为 1.28）
- CTA Section 表单更新：
  - 标题改为 "See a 10x productivity increase with AI Sales Assistant"，使用 light 字重 (300)
  - 重新设计表单字段布局：Email、First name、Last name、Company name
  - 字段标签改为 "Annually Support Customer Conversations"
  - 表单背景改为纯白色，移除渐变背景
  - 底部说明文字缩小字号 (0.75rem)，Privacy Policy 添加蓝色超链接
  - Submit 按钮样式与 cta-pill-button 统一：蓝底白字，右对齐，包含白色圆圈蓝色箭头
  - 减少按钮与底部横线的间距（最终减至 2px），整体卡片高度收缩
  - 表单所有字体改为统一的非加粗字体 (font-weight: 300-400)
  - Submit 按钮文字改为 "Start a free trial"
- 全页面美式英语拼写和语法检查：
  - "customer touchpoint" 改为 "customer touchpoints" (复数)
  - "1 day Training" 改为 "1-day training" (连字符格式)
  - "Human-Like Dialogue" 改为 "human-like dialogue" (句中小写)
- Process/How It Works section：确保背景图片正常显示，添加最小高度确保背景可见
- 按钮功能更新：
  - Hero Section 的 "Start free trial" 按钮 (.btn-hero-primary) 点击时平滑滚动到 CTA Section
  - 导航栏的 "Get Started" 按钮 (.btn-nav-primary) 点击时平滑滚动到 CTA Section
  - 移动端导航的 "Get Started" 按钮 (.btn-mobile-primary) 点击时平滑滚动到 CTA Section
  - Call to Action Section 中的 "Start free trial" 按钮 (.cta-pill-button) 点击时平滑滚动到 CTA Section


### 今日修复（2025-09-11）
- 导航栏滚动仍保持胶囊形状（修复滚动时变方形问题）
- Hero 标题再减小 8%
- Core Solutions：Knowledge Management 卡牌加宽约 15%，并禁止标题换行
- How It Works：更新为居中垂直虚线主轴 + 左右交替之字形布局（参考 ada.cx）
- 结尾 CTA（Ready to Transform Your Business?）section 背景改为蓝色梯度

### 今日新增（2025-09-11 夜）
- 导航栏 Logo 支持“不规则边缘”显示：已将顶部导航与移动端导航中的 <img> 替换为带遮罩的链接元素（.logo-irregular）。使用 CSS mask（含 -webkit-mask 前缀）让 Logo 的可见区域和阴影都遵循 Logo 轮廓，视觉上不再是矩形边框。
- 导航栏替换 Logo：使用新的 Base64 URL 图标（34c5d538…），桌面高度 28px，移动端 24px；移除“Marsmind”文字，仅保留图标。
- 顶部导航与移动菜单中，将 Process 放在 Features 前（两者位置对调）
- CTA 精简：标题改为“Ready to Accelerate Your Business?”，仅保留一个胶囊按钮“Start Free Trial”，右侧带黑色圆圈+白色箭头
- Footer 重构为 4 栏：左侧为品牌列，右侧为 3 个链接列（Product / Company / Resources）
- Contact 表单移入“Ready to Accelerate Your Business?”（CTA）区块内，改为两栏布局：左侧为标题与120px宽按钮，右侧为联系表单；提交通过 RESTful Table API 写入 contact_messages 表

### Latest Updates (2025-09-11) 🎨

#### Hero Section 全新背景设计（最新调整）
- **背景图片更新**：
  - 使用深蓝色渐变背景图
  - 背景图片扩展到整个Hero section（100vh高度）
  - 背景向上延伸100px覆盖导航栏区域
  - 图片使用cover模式确保完整覆盖
- **导航栏样式调整**：
  - 背景改为半透明白色(rgba(255, 255, 255, 0.95))
  - **导航链接文字改回黑色**（var(--text-primary)）
- Core Solutions 标题文案更新为：Work smarter, not harder. Close more deals.（smarter 使用渐变色）
  - Logo文字保持黑色
  - 按钮样式保持不变
- **Hero文字样式**：
  - 主标题完全改为白色（包括"AI Sales Assistant"部分）
  - 副标题改为白色(90%不透明度)
  - 添加文字阴影确保在深色背景上的可读性
- **内容简化**：移除四个卖点卡片，让Hero section更加简洁
- **视觉效果**：
  - 添加半透明黑色遮罩层(40%透明度)增强文字对比度
  - **Hero section高度设置为888px**，固定高度设计
- **最新调整（2025-09-11）**：
  - **导航栏滚动效果更新**：
    - 滚动时导航栏背景变为完全透明，只保留内容可见
    - 滚动时导航栏形状从胶囊形（圆角）变为长方形（无圆角）
  - **Hero标题优化**：
    - 标题字体在昨晚基础上再小8%：clamp(2.277rem, 4.554vw, 3.188rem)
    - 段落宽度扩展到容器的85%（从70%调整）
    - "AI Sales Assistant"移除渐变，保持与整句一致的白色
  - **Hero section高度调整为777px**
  - **重新设计Hero按钮**：
    - 白色背景的胶囊按钮
    - 右侧嵌入32px黑色圆形
    - 圆形内包含白色向右箭头
    - 悬停时圆形右移效果
  - **内容排序调整**：
    - Core Solutions部分与Call to Action部分位置互换
    - Core Solutions现在位于Call to Action上方

### 最新更新 (2025-09-11 深夜) 🎨

#### 导航栏圆角强化修复与滚动样式统一
- 修复滚动时导航栏变方形的问题，始终保持胶囊（40px圆角）
- 滚动时仍保持半透明白底 + 背景模糊，视觉一致
- 移除“完全透明”策略，避免视觉上像一个矩形条
- 强制圆角：为 .navbar.scrolled .nav-pill 增加 40px 圆角及阴影

#### Hero Section最终调整
- Hero按钮宽度再减少10px（padding从1.5rem调整到1.25rem）
- 标题字体已减小10%
- 副标题宽度设为72%

#### 页面结构重组
- Success Stories section移动到Core Solutions后面
- 删除"Success Metrics"数据展示卡片
- 删除"Trusted By Industry Leaders"公司logo卡片
- 精简后只保留两个客户评价卡片

#### Core Solutions布局优化（Knowledge Management 加宽）
- 桌面端自定义列宽: 24% 24% 29% 23%，第三列“Knowledge Management”加宽约15%
- 对第三张卡片标题应用 white-space: nowrap，避免自动换行
- 间距维持1.2rem，整体对齐不变

#### Footer视觉增强
- 添加深色渐变背景：从#1a1a1a到#0f0f1e
- 顶部添加半透明白色渐变装饰层
- 增强视觉层次感

### 最新更新 (2025-09-11 晚间) 🎨

#### 全站视觉统一性调整
- **Section标题颜色统一**：
  - 所有section的标题统一改为黑色（`var(--text-primary)`）
  - Hero section标题保持白色以保证在深色背景上的可读性
  - gradient-text类彻底修复：
    - 默认显示为紫色渐变（#667EEA到#764BA2）
    - 仅在Hero section中覆盖为白色
    - 解决了Why Marsmind等section中文字不可见的问题
- **导航栏样式保持**：
  - 滚动时保持胶囊形状（border-radius: 40px，使用!important强制覆盖）
  - 彻底修复了之前错误设置为矩形的问题

#### Hero Section优化
- **标题文案和样式**：
  - 恢复原标题："Deliver Revenue-Driving Customer Conversations with AI Sales Assistant"
  - 标题字体大小减小10%：从clamp(2.75rem, 5.5vw, 3.85rem)调整为clamp(2.475rem, 4.95vw, 3.465rem)
  - 标题宽度设置为85%，让文字布局更合理
  - 删除"AI-Powered Business Intelligence"徽章，让页面更加简洁
- **副标题样式调整**：
  - 宽度设置为72%，让文字更加聚焦
  - 副标题单独下移10px（主标题保持原位）
- **按钮优化**：
  - Start free trial按钮高度减少25px（padding调整为0.5rem）
  - 按钮宽度减少15px（左右padding分别减少）
  - 内部圆形图标缩小至24px以匹配新高度

#### Core Solutions布局重构
- **四列并排布局**：
  - 从2x2网格改为1x4并排布局
  - 删除所有"Learn More"按钮，让卡片更加简洁
  - 响应式设计：
    - 桌面端：4列并排
    - 平板端：2x2网格
    - 移动端：单列布局

#### CTA/页尾前的“Ready to Transform Your Business?”区块背景
- 为整个CTA收尾区段添加蓝色渐变背景（#1E3A8A → #2563EB）
- 保持现有内容与布局不变，仅改背景
- 进一步强化转化氛围与视觉节奏

### Latest Updates (2025-09-11) 🎨

#### Call to Action Section 全新设计（优化双层圆形版本）
- **高度调整**: Section 高度设置为 888px
- **纯圆形背景设计**: 
  - 完全移除方块网格，采用纯圆形设计
  - 背景色设为浅灰蓝 #F8FAFC
- **双层圆形系统**:
  - **底层（第一层）**：520个直径96px的大圆形
    - 使用20种深蓝色（#1E3A8A 到 #2874A6）
    - 70%透明度，创造柔和的底层效果
    - 随机分布，z-index: 1
  - **顶层（第二层）**：360个直径36px的小圆形
    - 使用36种浅蓝色（#FAFBFC 到 #94A3B8）
    - 完全不透明，清晰显示在大圆形之上
    - 随机分布，z-index: 2
- **文案样式优化**:
  - 标题颜色改为**黑色**（#1a1a1a）
  - 标题位置调整：到顶边和左边的距离均为30px
  - 使用白色阴影确保在油画上的可读性
- **视觉效果**:
  - **880个圆形总计**（520大 + 360小）
  - 层次关系：深色大圆在底，浅色小圆在顶
  - 大小对比（96px底层 vs 36px顶层）
  - 颜色对比（深蓝底层 vs 浅蓝顶层）
  - 透明叠加创造丰富的深度和空间感
- **中心油画展示**: 
  - 展示梵高风格油画作品（蓝白色调的流动画作）
  - 尺寸固定为 360px × 360px
  - 无圆角和阴影效果，保持原始图片展示
- **文案更新**: 
  - 标题改为 "**Accelerate your sales cycle and never miss an opportunity.**"
  - 使用与Hero section主标题相同的字体样式（font-primary, weight: 300）
  - **字号增大40%**（25%+15%）：
    - 桌面端 clamp(1.82rem, 3.63vw, 2.54rem)
    - 平板端 41px
    - 移动端 26px
  - **行间距减少33%**：line-height从1.2减少到0.8
  - 文字放置在油画上，左对齐，白色文字带多层阴影确保可读性
  - 更紧凑的行间距让多行文字更加紧密
- **交互元素**: 
  - 油画右下角的胶囊按钮包含了黑色圆形箭头
  - 一体化设计：按钮内包含"Start free trial"文字和圆形箭头容器
  - 保留按钮的悬停效果

#### Your Challenges 模块布局与文案调整
- Section 标签由“Why Marsmind”改为“Your Challenges”
- 提示文案由“Click on any pain point…”改为“Click on any challenge…”
- 右侧每个 Solution 的“量化总结”移动到卡片最底部（使用 flex 布局，solution-results 设为 column，margin-top:auto）
- 将原“绿色圆点/绿色胶囊”改为“灰色胶囊”背景，文本置于其上：使用 .result-capsule-row + .result-text 实现
- 统一四个方案的结果样式与位置

#### 修复 Why Marsmind 模块的两个“绿点”问题（样式统一）
- 移除了 Data Intelligence 方案下用于演示的手绘圈与箭头（circle-highlight、annotation-wrapper）
- 取消了 result-badge 的 highlighted 特效，恢复为与其它方案一致的普通样式或灰色胶囊
- 视觉效果与交互保持一致，不再出现“大绿点”遮挡文本

#### Previous Updates - Why Marsmind Section Final Adjustments
- **Unified Design Language**: Updated the Why Marsmind section header to match other sections with consistent styling
- **Two-Column Layout**: Reorganized content into a clean two-column layout:
  - Left column: "Your Challenges" - displays four key business challenges (reordered with Support Costs first)
  - Right column: "Marsmind Solutions" - shows corresponding AI-powered solutions
- **Visual Improvements**:
  - Kept the "Click on any pain point to see how Marsmind solves it" instruction for better user guidance
  - Moved result badges to the bottom of each solution with green gradient and checkmarks
  - Added visual separator (border) between solution content and results
  - Result badges now feature prominent green color with shadow effects
- **Content Order**: Swapped positions of "Support costs crushing margins" and "Knowledge walks out the door" for better priority
- **Interactive Experience**: Click on any challenge to see its corresponding solution
- **Auto-cycling Feature**: Solutions automatically cycle every 8 seconds (pauses on hover)
- **Responsive Design**: Fully responsive layout that stacks on mobile devices

#### Previous Updates (2025-09-09)
- **Vibrant Design System**: Implemented ada.cx-inspired vibrant color system with gradients
- **Floating Navigation**: Created floating pill-style navigation with backdrop blur effect
- **Minimal Spacing**: Reduced all section padding to 1.5rem for tighter, more dynamic layout
- **Playful Interactions**: Added hover effects with cubic-bezier transitions for bounce and life
- **Gradient Backgrounds**: Applied subtle gradient overlays to sections for visual depth
- **Enhanced Cards**: Updated all cards with larger border-radius, colorful shadows, and hover animations
- **Color Updates**:
  - Primary: `#6366F1` (Vibrant indigo)
  - Accent: `#F97316` (Vibrant orange)
  - Multiple gradient presets for various UI elements

### Currently Completed Features ✅

1. **Modern Homepage Design**
   - Hero section with clear value proposition
   - Problem validation section addressing customer pain points
   - Comprehensive solutions showcase
   - Step-by-step "How It Works" guide（已改为从上到下的4个步骤纵向排版）
   - Feature grid highlighting platform capabilities
   - Customer testimonials for social proof
   - Strong CTA section for conversions

2. **Vibrant Design System (Ada.cx Inspired)**
   - Vibrant gradient-based color system with indigo and orange
   - Floating elements with backdrop-filter blur effects
   - Colorful shadows and glow effects for depth
   - Playful micro-interactions and hover animations
   - Minimal section spacing (1.5rem) for tight, modern layout
   - Light font weights (300-500) with Outfit and Inter fonts

3. **Interactive Elements**
   - Smooth scroll navigation
   - Mobile-responsive hamburger menu
   - Scroll-based animations for content reveal
   - Modal forms for demo requests and trial signup
   - Ripple effects on button clicks
   - Active link highlighting based on scroll position

4. **Responsive Design**
   - Fully responsive layout for all screen sizes
   - Mobile-optimized navigation
   - Flexible grid systems
   - Touch-friendly interface elements

5. **Performance Optimizations**
   - Minimal CSS without heavy effects
   - Efficient JavaScript with lazy loading
   - Optimized animations using CSS transforms
   - CDN usage for external libraries

## 📍 Functional Entry Points

### Main Navigation
- `#home` - Landing/Hero section
- `#why-marsmind` - Challenges & solutions
- `#solutions` - AI solutions overview
- `#how-it-works` - Implementation process
- `#features` - Platform features

### Localized Homepages
- `index-cn.html`（中文）：与 index.html 结构一致，替换为简体中文文案；已内置“地球图标下拉语言切换”
- `index-jp.html`（日本語）：与 index.html 结构一致，替换为日本语文案；已内置“地球图标下拉语言切换”

Note: The About link has been removed from the navigation. The contact form now lives in `#cta`.

### Interactive Actions
- **"Get Demo" Button** - Opens demo scheduling modal
- **"Start Free Trial" Button** - Opens trial signup modal
- **"Login" Button** - Redirects to login page (placeholder)
- **"Schedule Demo" Button** - Alternative CTA for demo booking
- **Navigation Links** - Smooth scroll to respective sections

## 🔄 Features Not Yet Implemented

1. **Backend Integration**
   - User authentication system
   - Demo scheduling API
   - Trial signup processing
   - Contact form submission handling

2. **Additional Pages**
   - Detailed solutions pages
   - Case studies section
   - Blog/Resources area
   - Full pricing page
   - Login/Dashboard interface

3. **Advanced Features**
   - Live chat widget
   - Multi-language support
   - A/B testing framework
   - Analytics integration

## 💡 Recommended Next Steps

1. **Content Enhancement**
   - Add real customer testimonials and case studies
   - Include specific ROI metrics and statistics
   - Develop detailed solution descriptions
   - Create industry-specific use cases

2. **Technical Improvements**
   - Implement form validation and error handling
   - Add loading states for async operations
   - Set up proper SEO meta tags
   - Integrate with CRM/marketing automation tools

3. **User Experience**
   - Add more micro-interactions and feedback
   - Implement progressive disclosure for complex information
   - Create interactive product demos
   - Add comparison tables with competitors

4. **Marketing Integration**
   - Set up conversion tracking
   - Implement retargeting pixels
   - Add social proof widgets
   - Create landing pages for campaigns

## 🌐 URLs & Endpoints

### Production URLs
- **Main Website:** `https://marsmind.co` (to be deployed)
- **API Endpoints:** 内置 RESTful Table API（相对路径）：
  - POST tables/contact_messages
  - GET tables/contact_messages?page=1&limit=10

### Development URLs
- **Local Development:** `index.html`
- **Localized Pages:**
  - 简体中文首页：`index-cn.html`
  - 日本語ホーム：`index-jp.html`
- **Assets:** 
  - CSS: `css/style.css`
  - JavaScript: `js/main.js`

## 📊 Data Models & Storage

### Current Implementation
- Static content only
- No database integration yet
- Form data collection ready for backend integration

### Planned Data Structure
```javascript
// User Model (Future)
{
  id: "uuid",
  name: "string",
  email: "string",
  company: "string",
  role: "string",
  trial_status: "enum",
  created_at: "datetime"
}

// Demo Request Model (Future)
{
  id: "uuid",
  user_id: "uuid",
  company_size: "string",
  needs: "text",
  scheduled_date: "datetime",
  status: "enum"
}
```

## 🛠️ Technology Stack

### 导航栏 Logo 不规则边缘实现说明
- 标记：
  - 桌面端：<a href="#home" class="logo-irregular logo-irregular--desktop" style="--logo-url: url('...')"></a>
  - 移动端：<a href="#home" class="logo-irregular logo-irregular--mobile" style="--logo-url: url('...')"></a>
- 样式：css/style.css 中的 .logo-irregular 使用以下策略：
  - background-image: var(--logo-url) 负责显示原始 Logo 色彩
  - mask-image/-webkit-mask-image: var(--logo-url) 负责裁剪可见区域为 Logo 轮廓
  - filter: drop-shadow(...) 实现跟随轮廓的阴影（非 box-shadow）
- 兼容性：
  - 已加入 -webkit-mask-* 前缀以兼容 Safari
  - 老旧浏览器不支持 mask 时将回退为矩形显示（仍能看到 Logo）
- 替换 Logo 的方法：
  - 在 index.html 中，修改对应元素的行内自定义属性 --logo-url 为你的 SVG/PNG 地址：
    style="--logo-url: url('images/your-logo.svg')"
  - 高度：桌面端 28px（.logo-irregular--desktop），移动端 24px（.logo-irregular--mobile）。可在 CSS 中调整。
- 无障碍：通过 aria-label 提供替代文本。

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS variables
- **JavaScript** - Vanilla JS for interactivity
- **Google Fonts** - Inter font family
- **Font Awesome** - Icon library

### Design System
- **Plain Design** - Minimalist, performance-focused
- **Color Palette:**
  - Primary Blue: #2563EB
  - Accent Orange: #EA580C
  - Neutrals: Gray scale
- **Border Radius:** 8px-20px with breaking elements
- **Typography:** Inter font, clear hierarchy

## 📝 Development Notes

### Design Principles
1. **Clarity First** - Clear messaging about AI solutions
2. **Trust Building** - Professional design for B2B audience
3. **Performance** - Fast loading, no heavy effects
4. **Accessibility** - WCAG compliant, semantic HTML
5. **Conversion Focused** - Clear CTAs and value props

### Key Differentiators
- Focus on knowledge retention when employees leave
- 24/7 multilingual support capabilities
- Integration with existing tools
- No credit card required for trial
- Enterprise-grade security

## 🚀 Deployment

To deploy this website:
1. Go to the **Publish tab**
2. Click on publish to make the site live
3. The platform will provide the live URL automatically

## 📧 Contact

- **Partnership:** partnership@marsmind.co
- **Website:** www.marsmind.co
- **Locations:** Shanghai & Shenzhen, China

---

*Last Updated: 2024*  
*Version: 1.0.0*

### 今日更新（2025-09-12 晚）
- 新增覆盖样式文件 css/overrides.css 并作为唯一改动入口，保持 index.html 与 css/style.css 稳定。
- 导航与 Hero 标题居中：
  - .nav-center 采用绝对居中（桌面端），不受左右区域宽度影响；
  - .hero-headline 文本居中。
- 纯 CSS 交换导航项顺序：将 Features 调整到 Process 之前，同时兼容移动端 .mobile-menu-content。
- How It Works 模块系统性重构（不改 HTML）：
  - 整段背景改为蓝色渐变，内文与图标反白；隐藏旧 .central-line 与 .step-connector；删除卡片角标编号（.step-number-large display:none）。
  - 桌面端使用 2×4 网格（grid-template-columns:1fr 1fr），卡片落位 1/4/5/8（对应第1/2/3/4张卡分别位于第1/2/3/4行的左右两列）。
  - 统一中央虚线至 .process-grid::before（4px 粗虚线），在顶部/底部增加三角形指示；每行卡片中点在中线处显示圆点（卡片::after 贴中线，z-index 高于虚线）。
  - 进度条改为浅蓝填充（提高深色背景可读性）；Deploy 胶囊反白蓝字；growth-chart 采用透明白背景 + 边框。
  - 间距缩短：--gap-y=0.4rem, --gap-x=0.8rem；
  - 头部三元素（标签、主/副标题）位置：先下移 100px，现已上调至 50px（.section-header top:50px）。
- CTA painting 标题样式可在 overrides.css 中独立调节（颜色/阴影/行距）。

使用说明：
- 如需再次更换 CTA 中心油画，直接在 index.html 中替换 #painting-image 的 src 即可；若提供新图 URL，我可代为更新。
- 如需精调中线圆点或顶/底三角形位置，请告知像素或相对位置，我可在 overrides.css 中微调 calc 值和 z-index。


### 今日微调（2025-09-11 深夜+1）
- CTA（Ready to Accelerate Your Business?）移除两个圆圈统计卡片（彻底删除 HTML 结构）。
- CTA 标题与胶囊按钮改为居左对齐（文本左对齐、按钮容器向左对齐、单列布局）。
- CTA 标题放大约 50%（.cta-content h2 使用更大的 clamp 尺寸）。
- CTA 胶囊按钮显著缩短（降低左右 padding、缩小黑色圆圈和间距，视觉上减少约 100px；如需精确像素请告知基准宽度）。
- Hero 标题在桌面端（≥1025px）强制为两行：使用 .line-1/.line-2 包裹并在桌面端 display:block + white-space:nowrap，移动端保持自然换行。

---

## 2025-09-11 最新变更（按你最新指示完成）

- 导航 Logo 源替换（使用你提供的 Base64 图片）：
  - 移动端 .mobile-nav-brand → https://page.gensparksite.com/v1/base64_upload/6b08abcd636fcd84f672db6c4da35065
  - 桌面端 .nav-brand → https://page.gensparksite.com/v1/base64_upload/f0df8c34d647c03714d4a91b901ab107
  - 同时移除 class="logo-crop"，避免长条型 Logo 被裁切。高度沿用现有设定：桌面 28px（.logo-img），移动 24px（.mobile-nav-brand .logo-img）。
- CTA（Ready to Accelerate Your Business?）两栏布局已生效：左侧标题+按钮，右侧为联系表单 contact-card。
- CTA 主按钮宽度最终值：168px（css/cta-overrides.css 覆盖）。
- Hero：背景图已替换为你的 Base64；h1.hero-headline 的 max-width 最终为 100%。
- 联系表单：标题为 “Get connected and let us know your question”，提交通过 RESTful Table API 写入 contact_messages 表（前端纯静态实现，无需后端）。

### 导航栏结构与关键选择器（便于后续微调）
- nav.navbar：固定悬浮容器；滚动后增加 .scrolled（保留 40px 胶囊圆角）。
- .nav-pill：半透明白底的主胶囊容器；内含三段：
  - .nav-brand → img.logo-img（桌面 28px 高）
  - .nav-center → a.nav-link（当前区段为 .active；hover 有背景高亮）
  - .nav-end → .btn-nav-ghost / .btn-nav-primary
- 移动端结构：
  - .mobile-nav-brand（左侧 Logo，img.logo-img 高 24px）
  - #mobileToggle（汉堡按钮）
  - .mobile-menu.active（展开的全屏菜单），.mobile-link 为各项入口

关键状态类：.navbar.scrolled、.nav-link.active、.mobile-menu.active。

### 功能入口更新
- 联系表单现位于 #cta（CTA 两栏右侧）。
- 其它入口：#home、#why-marsmind、#solutions、#features、#how-it-works、#call-to-action。

### 数据模型与前端提交（RESTful Table API）
- 表：contact_messages（已存在）字段：id, name, email, subject, message, consent。
- 前端提交（js/main.js → initContactForm）：
  fetch('tables/contact_messages', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, email, subject, message, consent: true }) });

备注：README 旧章节“Features Not Yet Implemented”中的“Contact form submission handling”已不适用，现已用内置 RESTful Table API 完成前端存储。

### 文本清单（多语言）
- 新增文档：docs/text-map.html（含英文原文、简体中文、日语对照表）
- 用途：文案审校 / 术语统一 / 多语言发布准备
- 说明：
  - 表格已按页面层级（Section > 子区块 > 元素类型）罗列；品牌名与专有名词未翻译
  - 自带工具栏（导出 CSV、复制 CSV、包含表头复选）。导出 CSV 注入 UTF-8 BOM，确保 Excel 打开不乱码
  - 页面脚本会在表格最前动态插入“层级1/2/3”三列，增强可读性与定位
- 相关说明：docs/README_text-map.md
