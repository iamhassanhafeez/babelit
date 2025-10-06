# ⚡ JavaScript Babel + Webpack Starter

A simple JavaScript project bundled with **Webpack** and **transpiled** using **Babel**, then deployed to **GitHub Pages**.

---

## 🚀 Live Demo
👉 [View Demo on GitHub Pages]([https://YOUR_USERNAME.github.io/YOUR_REPO_NAME](https://iamhassanhafeez.github.io/babelit/index.html))

---

## 📦 Features
- ✅ ES6+ JavaScript support via **Babel**
- ✅ Bundling and asset optimization with **Webpack**
- ✅ Hot reload & dev server
- ✅ Deployed on **GitHub Pages**
- ✅ Easily scalable for larger JS projects

---

## 🛠️ Setup Instructions

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME
````

### 2. Install dependencies

```bash
npm install
```

### 3. Run locally

Start the dev server:

```bash
npm run start
```

> Opens automatically at `http://localhost:8080`

### 4. Build for production

```bash
npm run build
```

> Compiles code into `/dist` using Babel + Webpack.

---

## ⚙️ Configuration Overview

### **Babel**

`.babelrc` or `babel.config.json`

```json
{
  "presets": ["@babel/preset-env"]
}
```

### **Webpack**

`webpack.config.js`

```js
module.exports = {
  entry: './src/index.js',
  output: {
    filename: 'bundle.js',
    path: __dirname + '/dist',
  },
  module: {
    rules: [
      {
        test: /\.m?js$/,
        exclude: /node_modules/,
        use: { loader: 'babel-loader' },
      },
    ],
  },
  devServer: { static: './dist', open: true },
  mode: 'development'
};
```

---

## 🌐 Deployment (GitHub Pages)

### 1. Add GH Pages package

```bash
npm install gh-pages --save-dev
```

### 2. Add scripts in `package.json`

```json
"scripts": {
  "build": "webpack",
  "deploy": "gh-pages -d dist"
}
```

### 3. Deploy

```bash
npm run build
npm run deploy
```

> Your project will be live at:
> `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME`

---

## 🧱 Project Structure

```
📁 src
 ┣ 📜 index.js
 ┣ 📜 index.html
📁 dist
 ┣ 📜 bundle.js
📜 package.json
📜 webpack.config.js
📜 .babelrc
```

---

## 🧩 How to Scale It

As the project grows, you can:

* Add **CSS/SASS loaders** for styling
* Add **image/file loaders**
* Add **React** or **TypeScript** support
* Use **env variables** and separate prod/dev configs
* Split chunks and use caching for optimization

---

## 🧑‍💻 Author

**Hassan Hafeez**
💼 [Portfolio](https://iamhassanhafeez.github.io/portfolio)
🔗 [LinkedIn](https://www.linkedin.com/in/iamhassanhafeez/)
💻 [GitHub](https://github.com/iamhassanhafeez)

---

### 📝 License

MIT License © 2025 Hassan Hafeez

```
