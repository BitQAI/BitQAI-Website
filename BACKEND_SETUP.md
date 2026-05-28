# Backend Server Setup and Running Guide

## 概述
本项目现在使用后端服务器来处理邮件发送，以保护 Resend API Key 等敏感信息。

## 环境配置

### 1. 更新 `.env` 文件
确保你的 `.env` 文件包含以下内容：

```env
# Frontend API configuration
VITE_API_URL=http://localhost:3001

# Server-side Resend configuration (never expose with VITE_ prefix)
RESEND_API_KEY=your_api_key_here
RESEND_FROM_EMAIL=your_verified_email@domain.com
```

### 2. 运行后端服务器

#### 开发环境
```bash
# 使用 tsx (推荐开发环境)
npx tsx server.ts

# 或使用 node (需要先编译 TypeScript)
npm run build:server
node dist/server.js
```

#### 生产环境
```bash
# 编译 TypeScript
npx tsc server.ts --outDir dist --module commonjs --target es2020

# 运行编译后的服务器
node dist/server.js
```

## API 端点

### POST /api/send-email
发送联系表单邮件

**请求体:**
```json
{
  "name": "张三",
  "email": "zhang@example.com",
  "phone": "15323411996",
  "subject": "咨询主题",
  "message": "邮件内容"
}
```

**成功响应 (200):**
```json
{
  "success": true,
  "message": "邮件发送成功！我们会尽快回复您。",
  "data": {
    "id": "email_id_from_resend"
  }
}
```

**错误响应 (400/500):**
```json
{
  "success": false,
  "error": "错误消息描述"
}
```

## 同时运行前后端

### 方式 1: 分开运行 (推荐开发)
```bash
# Terminal 1: 运行前端开发服务器 (3000 或 3001)
npm run dev

# Terminal 2: 运行后端服务器 (3001)
npx tsx server.ts
```

### 方式 2: 使用 concurrently (同时运行)
```bash
# 先安装 concurrently
npm install --save-dev concurrently

# 在 package.json 中添加脚本
# "dev:all": "concurrently \"npm run dev\" \"npx tsx server.ts\""

npm run dev:all
```

## 安全性说明

### 关键改进
- ✅ **API Key 保护**: Resend API Key 只存储在服务器环境变量中，不会暴露到客户端
- ✅ **CORS 支持**: 服务器配置了 CORS，允许来自前端的跨域请求
- ✅ **输入验证**: 服务器验证邮箱格式和必填字段
- ✅ **错误处理**: 详细的错误日志和用户友好的错误信息
- ✅ **速率限制就绪**: 代码框架已为添加速率限制做好准备

### 不要做的事情
- ❌ 不要将 `RESEND_API_KEY` 添加 `VITE_` 前缀
- ❌ 不要将敏感的服务器配置提交到版本控制
- ❌ 不要在生产环境中使用 localhost 作为 API_URL

## 故障排除

### 连接被拒绝
```
Error: Failed to fetch http://localhost:3001/api/send-email
```
**解决方案**: 确保后端服务器正在运行 (`npx tsx server.ts`)

### 邮件发送失败
```
Error: HTTP 401 - Unauthorized
```
**解决方案**: 检查 `RESEND_API_KEY` 是否正确设置在 `.env` 文件中

### 邮件域名未验证
```
Error: HTTP 422 - Invalid from email
```
**解决方案**: 在 [Resend Dashboard](https://resend.com/domains) 验证你的域名和发件人邮箱

## 部署到生产环境

### Vercel (推荐)
1. 在 Vercel 上创建项目
2. 连接你的 Git 仓库
3. 在 Environment Variables 中设置:
   - `RESEND_API_KEY`
   - `RESEND_FROM_EMAIL`
4. 设置 API_URL 指向生产服务器 URL

### Docker 部署
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY . .
RUN npm install
EXPOSE 3001
CMD ["npm", "run", "server:prod"]
```

## 监控和日志

后端服务器会输出以下日志信息:
- 服务器启动消息
- 接收到的请求日志
- 邮件发送成功/失败日志
- 详细的错误信息用于调试
