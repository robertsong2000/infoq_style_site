import { Article, Category, Author, User } from '@/types';

export const categories: Category[] = [
  { id: '1', name: '架构', slug: 'architecture', description: '软件架构设计与实践' },
  { id: '2', name: '前端', slug: 'frontend', description: '前端开发技术与框架' },
  { id: '3', name: '后端', slug: 'backend', description: '后端开发与服务端技术' },
  { id: '4', name: '云计算', slug: 'cloud', description: '云原生与云计算技术' },
  { id: '5', name: 'AI', slug: 'ai', description: '人工智能与机器学习' },
  { id: '6', name: 'DevOps', slug: 'devops', description: '开发运维与自动化' },
  { id: '7', name: '数据库', slug: 'database', description: '数据库技术与优化' },
  { id: '8', name: '安全', slug: 'security', description: '网络安全与信息安全' },
];

export const authors: Author[] = [
  {
    id: '1',
    name: '张明',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhang',
    bio: '资深架构师，10年互联网开发经验',
    company: '阿里巴巴',
    position: '技术专家',
  },
  {
    id: '2',
    name: '李华',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=li',
    bio: '前端技术布道者，开源爱好者',
    company: '腾讯',
    position: '前端架构师',
  },
  {
    id: '3',
    name: '王芳',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wang',
    bio: 'AI研究员，专注于大模型应用',
    company: '字节跳动',
    position: 'AI算法工程师',
  },
  {
    id: '4',
    name: '陈强',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=chen',
    bio: '云原生技术专家，Kubernetes贡献者',
    company: '华为',
    position: '云计算架构师',
  },
];

export const articles: Article[] = [
  {
    id: '1',
    title: '2024年前端技术趋势：从React 19到新一代构建工具',
    summary: '本文深入分析2024年前端领域的重大技术变革，包括React 19的新特性、Vite和Turbopack的竞争，以及AI辅助开发工具的兴起。',
    content: `
## 前言

2024年是前端技术快速发展的一年，从框架到构建工具，从开发体验到性能优化，各个方面都有重大突破。

## React 19 新特性

React 19 带来了许多令人兴奋的新特性：

### 1. React Compiler
React Compiler 是一个革命性的工具，它可以自动优化你的React代码，无需手动添加useMemo和useCallback。

\`\`\`jsx
// 以前需要手动优化
const memoizedValue = useMemo(() => computeExpensiveValue(a, b), [a, b]);

// 现在编译器自动处理
const value = computeExpensiveValue(a, b);
\`\`\`

### 2. Server Components
Server Components 已经成为React的核心特性，允许组件在服务器端渲染，减少客户端JavaScript体积。

### 3. Actions
新的Actions API简化了表单处理和数据变更：

\`\`\`jsx
async function submitForm(formData) {
  'use server';
  await saveToDatabase(formData);
}

<form action={submitForm}>
  <input name="email" />
  <button type="submit">提交</button>
</form>
\`\`\`

## 构建工具革命

### Vite 5.0
Vite继续主导现代前端构建工具市场，5.0版本带来了更快的冷启动和更好的生产构建优化。

### Turbopack
Vercel的Turbopack逐渐成熟，在Next.js项目中提供了极致的开发体验。

## AI辅助开发

GitHub Copilot、Cursor等AI工具已经成为前端开发者的标配，显著提高了开发效率。

## 总结

2024年前端技术的发展方向是：
- 更好的开发体验
- 更高的性能
- AI驱动的开发流程

作为前端开发者，我们需要持续学习，拥抱变化。
    `,
    author: authors[1],
    category: categories[1],
    tags: ['React', 'Vite', 'AI', '前端开发'],
    coverImage: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop',
    publishedAt: '2024-01-15',
    readTime: 12,
    views: 15680,
    likes: 892,
    comments: [
      {
        id: 'c1',
        content: '非常全面的总结，React Compiler确实是今年最令人期待的特性！',
        author: authors[0],
        createdAt: '2024-01-15T10:30:00',
        likes: 45,
      },
      {
        id: 'c2',
        content: 'Turbopack什么时候能稳定支持所有项目呢？',
        author: authors[3],
        createdAt: '2024-01-15T14:20:00',
        likes: 23,
      },
    ],
  },
  {
    id: '2',
    title: '微服务架构实战：从单体到分布式的演进之路',
    summary: '详细介绍如何将一个单体应用逐步拆分为微服务架构，包括服务划分策略、通信机制选择、数据一致性保障等核心问题。',
    content: `
## 为什么要微服务

当单体应用规模增长到一定程度，会面临以下问题：
- 代码复杂度高，维护困难
- 部署周期长，影响范围大
- 技术栈升级困难
- 团队协作效率低下

## 微服务拆分策略

### 1. 按业务领域拆分
使用领域驱动设计（DDD）的方法，根据业务边界划分服务：

\`\`\`
用户服务 - 负责用户注册、登录、信息管理
订单服务 - 负责订单创建、支付、状态流转
商品服务 - 负责商品信息、库存管理
\`\`\`

### 2. 渐进式拆分
不要一次性重构，而是逐步迁移：

1. 识别边界清晰的模块
2. 将其抽取为独立服务
3. 通过API网关统一入口
4. 逐步迁移其他模块

## 服务间通信

### 同步通信
- REST API: 简单直接，适合查询操作
- gRPC: 高性能，适合内部服务通信

### 异步通信
- 消息队列: Kafka、RabbitMQ
- 事件驱动: 解耦服务，提高可扩展性

## 数据一致性

微服务中的数据一致性是最大挑战之一：

### Saga模式
\`\`\`
创建订单 -> 扣减库存 -> 扣减余额 -> 完成
    ↓           ↓           ↓
  补偿事务    补偿事务    补偿事务
\`\`\`

## 总结

微服务不是银弹，需要根据团队能力和业务需求谨慎选择。
    `,
    author: authors[0],
    category: categories[0],
    tags: ['微服务', '架构设计', 'DDD', '分布式'],
    coverImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop',
    publishedAt: '2024-01-14',
    readTime: 15,
    views: 12450,
    likes: 756,
    comments: [],
  },
  {
    id: '3',
    title: 'Kubernetes生产环境最佳实践：从入门到精通',
    summary: '分享在生产环境中运维Kubernetes集群的经验，包括资源管理、安全配置、监控告警、故障排查等方面的最佳实践。',
    content: `
## K8s生产环境要点

运维Kubernetes集群需要关注以下几个核心领域：

### 1. 资源管理

合理设置资源请求和限制：

\`\`\`yaml
resources:
  requests:
    memory: "256Mi"
    cpu: "250m"
  limits:
    memory: "512Mi"
    cpu: "500m"
\`\`\`

### 2. 安全配置

- 启用RBAC
- 使用Network Policy
- 定期更新镜像
- 使用Pod Security Standards

### 3. 监控告警

推荐监控栈：
- Prometheus + Grafana
- ELK/EFK 日志系统
- Jaeger 链路追踪

## 总结

生产环境的K8s运维需要持续投入，建议建立完善的SRE体系。
    `,
    author: authors[3],
    category: categories[3],
    tags: ['Kubernetes', '云原生', 'DevOps', '运维'],
    coverImage: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&h=400&fit=crop',
    publishedAt: '2024-01-13',
    readTime: 18,
    views: 9870,
    likes: 634,
    comments: [],
  },
  {
    id: '4',
    title: '大语言模型应用开发指南：RAG架构详解',
    summary: '深入介绍检索增强生成（RAG）架构的原理和实现，帮助开发者构建更准确、更可控的AI应用。',
    content: `
## 什么是RAG

RAG (Retrieval-Augmented Generation) 是一种结合检索和生成的AI架构，通过从外部知识库检索相关信息来增强大语言模型的回答质量。

### RAG的优势

1. **减少幻觉**: 基于真实数据生成回答
2. **知识可更新**: 无需重新训练模型
3. **可追溯**: 回答可以引用来源
4. **成本低**: 不需要微调大模型

## RAG架构

\`\`\`
用户提问 -> 向量化 -> 检索相似文档 -> 构建Prompt -> LLM生成 -> 返回答案
\`\`\`

### 核心组件

1. **文档处理**: 分块、清洗、向量化
2. **向量数据库**: Pinecone, Milvus, Chroma
3. **检索策略**: 相似度搜索、混合搜索
4. **Prompt工程**: 上下文注入、指令优化

## 代码示例

\`\`\`python
from langchain import OpenAI, VectorDBQA
from langchain.embeddings import OpenAIEmbeddings
from langchain.vectorstores import Chroma

# 初始化
embeddings = OpenAIEmbeddings()
vectordb = Chroma(embedding_function=embeddings)

# 检索并生成
qa = VectorDBQA.from_chain_type(
    llm=OpenAI(),
    chain_type="stuff",
    vectorstore=vectordb
)

answer = qa.run("什么是微服务架构？")
\`\`\`

## 最佳实践

1. 文档分块大小: 512-1024 tokens
2. 检索数量: 3-5个相关片段
3. 定期更新知识库
4. 评估和优化检索质量

## 总结

RAG是目前企业应用LLM的主流方案，平衡了效果和成本。
    `,
    author: authors[2],
    category: categories[4],
    tags: ['AI', 'LLM', 'RAG', 'ChatGPT'],
    coverImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop',
    publishedAt: '2024-01-12',
    readTime: 14,
    views: 18920,
    likes: 1243,
    comments: [],
  },
  {
    id: '5',
    title: 'PostgreSQL性能优化：从查询分析到索引设计',
    summary: '系统性介绍PostgreSQL数据库性能优化方法，包括EXPLAIN分析、索引策略、查询重写、配置调优等实用技巧。',
    content: `
## 性能分析工具

### EXPLAIN ANALYZE

\`\`\`sql
EXPLAIN ANALYZE SELECT * FROM users WHERE email = 'test@example.com';
\`\`\`

关注指标：
- Actual Time: 实际执行时间
- Rows: 返回行数
- Loops: 循环次数

## 索引优化

### B-Tree索引
适用于等值和范围查询：

\`\`\`sql
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_orders_created ON orders(created_at DESC);
\`\`\`

### 复合索引
遵循最左前缀原则：

\`\`\`sql
CREATE INDEX idx_orders_user_status ON orders(user_id, status);
\`\`\`

### 部分索引
只索引需要的数据：

\`\`\`sql
CREATE INDEX idx_active_users ON users(email) WHERE status = 'active';
\`\`\`

## 查询优化

1. 避免SELECT *
2. 使用LIMIT分页
3. 合理使用JOIN
4. 避免在WHERE中使用函数

## 配置调优

\`\`\`
shared_buffers = 25% of RAM
effective_cache_size = 75% of RAM
work_mem = 256MB
maintenance_work_mem = 512MB
\`\`\`

## 总结

数据库优化是一个持续的过程，需要结合监控数据不断调整。
    `,
    author: authors[0],
    category: categories[6],
    tags: ['PostgreSQL', '数据库', '性能优化', 'SQL'],
    coverImage: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&h=400&fit=crop',
    publishedAt: '2024-01-11',
    readTime: 16,
    views: 7650,
    likes: 489,
    comments: [],
  },
  {
    id: '6',
    title: 'Web安全防护实战：XSS和CSRF攻击防御指南',
    summary: '详细讲解常见Web安全漏洞的原理和防御方法，帮助开发者构建更安全的Web应用。',
    content: `
## XSS攻击防御

### 什么是XSS
跨站脚本攻击（XSS）是指攻击者在网页中注入恶意脚本。

### 防御措施

1. **输出编码**
\`\`\`javascript
function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
\`\`\`

2. **Content Security Policy**
\`\`\`
Content-Security-Policy: default-src 'self'; script-src 'self'
\`\`\`

3. **HttpOnly Cookie**
\`\`\`
Set-Cookie: session=abc123; HttpOnly; Secure
\`\`\`

## CSRF攻击防御

### 什么是CSRF
跨站请求伪造（CSRF）是指攻击者诱导用户执行非预期的操作。

### 防御措施

1. **CSRF Token**
\`\`\`html
<form method="POST">
  <input type="hidden" name="_csrf" value="random-token">
  ...
</form>
\`\`\`

2. **SameSite Cookie**
\`\`\`
Set-Cookie: session=abc123; SameSite=Strict
\`\`\`

3. **验证Referer**

## 其他安全建议

- 使用HTTPS
- 定期更新依赖
- 实施最小权限原则
- 记录安全日志

## 总结

安全是一个持续的过程，需要在开发的各个阶段都保持警惕。
    `,
    author: authors[0],
    category: categories[7],
    tags: ['安全', 'XSS', 'CSRF', 'Web开发'],
    coverImage: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800&h=400&fit=crop',
    publishedAt: '2024-01-10',
    readTime: 10,
    views: 6890,
    likes: 412,
    comments: [],
  },
];

export const currentUser: User = {
  id: 'user1',
  name: '技术爱好者',
  email: 'user@example.com',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user',
  bio: '热爱编程，持续学习中',
  company: '某科技公司',
  position: '高级开发工程师',
  followers: 128,
  following: 56,
  articles: articles.slice(0, 2),
  favorites: articles.slice(2, 5),
};
