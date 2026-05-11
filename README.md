# Storify

> Modern file infrastructure for developers.

Storify is a fast, scalable, and developer-first file storage, upload, and media serving platform built with Bun, Elysia, React, S3, and SQLite.

Upload, manage, transform, and deliver files effortlessly through a clean API and powerful dashboard.

---

## ✨ Features

* ⚡ Ultra-fast uploads powered by Bun & Elysia
* 📁 S3-compatible object storage
* 🔒 Secure signed URLs & access control
* 🖼️ On-the-fly image transformations
* 📤 Drag & drop uploads
* 🔄 Resumable & chunked uploads
* 📊 Storage analytics dashboard
* 🌐 CDN-friendly file delivery
* 🧩 Simple REST API & SDK support
* 🐳 Self-hostable with Docker
* 🗂️ Bucket & workspace management
* 📡 Real-time upload progress

---

## 🛠️ Tech Stack

| Technology | Purpose                         |
| ---------- | ------------------------------- |
| Bun        | Runtime & server performance    |
| Elysia     | Backend framework               |
| React      | Frontend dashboard              |
| Amazon S3  | Object storage                  |
| SQLite     | Metadata & application database |

---

## 🚀 Getting Started

### Prerequisites

* Bun >= 1.0
* Node.js >= 18
* S3-compatible storage
* SQLite

---

### Installation

```bash
# Clone repository
git clone https://github.com/yourusername/storify.git

# Navigate into project
cd storify

# Install dependencies
bun install
```

---

### Environment Variables

Create a `.env` file:

```env
PORT=3000
DATABASE_URL=./storify.db

S3_ENDPOINT=https://s3.amazonaws.com
S3_REGION=us-east-1
S3_BUCKET=storify
S3_ACCESS_KEY=your_access_key
S3_SECRET_KEY=your_secret_key
```

---

### Start Development Server

```bash
bun run dev
```

Server will run at:

```txt
http://localhost:3000
```

---

## 📦 Upload Example

```ts
const file = input.files[0]

const formData = new FormData()
formData.append('file', file)

await fetch('/upload', {
  method: 'POST',
  body: formData,
})
```

---

## 🖼️ Image Transformations

Resize and optimize images dynamically.

```txt
/images/photo.jpg?w=800&format=webp
```

Supported transformations:

* Resize
* Crop
* WebP/AVIF conversion
* Blur placeholders
* Compression optimization

---

## 🔐 Security

Storify includes:

* Signed URLs
* Token-based authentication
* File validation
* MIME type restrictions
* Rate limiting
* Expiring links

---

## 📡 API Overview

| Method | Endpoint      | Description         |
| ------ | ------------- | ------------------- |
| POST   | `/upload`     | Upload file         |
| GET    | `/files/:id`  | Get file metadata   |
| DELETE | `/files/:id`  | Delete file         |
| GET    | `/serve/:key` | Serve file          |
| POST   | `/sign`       | Generate signed URL |

---

## 🐳 Docker

```bash
docker build -t storify .
docker run -p 3000:3000 storify
```

---

## 🧠 Future Plans

* AI-powered file tagging
* OCR support
* Video transcoding
* Multi-storage providers
* Team workspaces
* Webhooks
* Edge caching
* CLI tools
* SDK generation

---

## 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Open a pull request

---

## 📄 License

MIT License © 2026 Storify

---

## 💬 About

Storify is designed for modern developers who need reliable, scalable, and high-performance file infrastructure without unnecessary complexity.

Built for speed. Built for scale. Built for developers.
