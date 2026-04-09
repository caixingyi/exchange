# Capybara Exchange App

一个前后端分离的小型示例项目，包含汇率换算、用户注册登录、资讯阅读和点赞互动。

项目由以下部分组成：

- `frontend`：Vue 3 + Vite + Pinia + Element Plus
- `backend`：Go + Gin + GORM
- `mysql`：持久化用户、文章、汇率数据
- `redis`：文章列表缓存与点赞计数

## 功能概览

- 汇率数据查询与换算
- 用户注册、登录和 JWT 鉴权
- 文章列表、文章详情
- Redis 缓存文章列表
- Redis 点赞计数
- Docker Compose 一键部署

## 技术栈

- Frontend: Vue 3, Vite, TypeScript, Pinia, Axios, Element Plus, Tailwind CSS
- Backend: Go, Gin, GORM, MySQL, Redis, JWT
- Deployment: Docker, Docker Compose, Nginx

## 项目结构

```text
.
├── backend
│   ├── config
│   ├── controllers
│   ├── global
│   ├── middlewares
│   ├── models
│   ├── router
│   └── utils
├── frontend
│   ├── src
│   └── nginx.conf
├── docker-compose.yml
└── README.md
```

## 本地开发

### 1. 启动依赖

你需要先准备：

- MySQL
- Redis
- Go 1.26.1
- Node.js 22+ / npm

### 2. 配置后端

复制配置模板：

```bash
cp backend/config/config.example.yml backend/config/config.yml
```

按你的本地环境修改 `backend/config/config.yml`。

后端也支持环境变量覆盖，常用变量包括：

- `APP_PORT`
- `DATABASE_HOST`
- `DATABASE_PORT`
- `DATABASE_USER`
- `DATABASE_PASSWORD`
- `DATABASE_NAME`
- `DATABASE_MAX_IDLE_CONNECTIONS`
- `DATABASE_MAX_OPEN_CONNECTIONS`
- `DATABASE_CONNECTION_MAX_LIFETIME`
- `REDIS_ADDR`
- `REDIS_PASSWORD`
- `REDIS_DB`
- `AUTH_JWT_SECRET`
- `CORS_ALLOW_ORIGINS`

### 3. 启动后端

```bash
cd backend
go run main.go
```

默认监听：

```text
http://localhost:3000
```

### 4. 启动前端

前端默认通过 Vite 代理把 `/api` 请求转发到 `http://localhost:3000`。

如需自定义前端环境变量，可复制：

```bash
cp frontend/.env.example frontend/.env.local
```

启动前端：

```bash
cd frontend
npm install
npm run dev
```

默认访问：

```text
http://localhost:5173
```

## Docker 部署

### 1. 准备环境变量

复制根目录模板：

```bash
cp .env.example .env
```

至少建议修改这些值：

- `MYSQL_ROOT_PASSWORD`
- `MYSQL_PASSWORD`
- `JWT_SECRET`

国内网络默认使用以下镜像源变量：

- `MYSQL_IMAGE=swr.cn-north-4.myhuaweicloud.com/ddn-k8s/docker.io/mysql:8.4`
- `REDIS_IMAGE=docker.m.daocloud.io/library/redis:7-alpine`

上面的 MySQL 默认值更适合常见的 `x86_64` Linux 服务器。

如果你是 Apple Silicon / ARM64 机器，建议改成：

```env
MYSQL_IMAGE=swr.cn-north-4.myhuaweicloud.com/ddn-k8s/docker.io/mysql:8.4-linuxarm64
```

如果你的网络可以直接访问 Docker Hub，也可以改回官方镜像：

```env
MYSQL_IMAGE=mysql:8.4
REDIS_IMAGE=redis:7-alpine
```

### 2. 一键启动

在项目根目录执行：

```bash
docker compose up --build -d
```

启动完成后访问：

```text
http://localhost:8080
```

### 3. 停止服务

```bash
docker compose down
```

### 4. 清空数据卷

```bash
docker compose down -v
```

### Docker 部署说明

- `frontend` 容器使用 Nginx 提供静态文件服务
- 浏览器访问的 `/api` 会被 Nginx 反向代理到 `backend`
- `backend` 通过环境变量连接 `mysql` 和 `redis`
- `mysql` 数据存储在 `mysql_data` volume
- `redis` 数据存储在 `redis_data` volume
- 基础镜像默认走可覆盖的国内友好镜像源，避免直接访问 Docker Hub 失败

## 主要接口

### 认证

- `POST /api/auth/register`
- `POST /api/auth/login`

### 汇率

- `GET /api/exchangeRates`
- `POST /api/exchangeRates` 需要登录

### 文章

- `POST /api/articles` 需要登录
- `GET /api/articles` 需要登录
- `GET /api/articles/:id` 需要登录

### 点赞

- `POST /api/articles/:id/like` 需要登录
- `GET /api/articles/:id/like` 需要登录
