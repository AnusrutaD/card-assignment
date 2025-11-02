# 🖥️ Card Assignment — React + Vite

This project showcases a **modern job listings dashboard** built using **React** and **Vite**.  
Each card represents a **job opening** from top companies with details like position, pay, location, and tags — all styled with a clean and responsive UI.

---

## 🚀 Tech Stack
- ⚛️ **React.js** — Component-based UI  
- ⚡ **Vite** — Lightning-fast build tool  
- 💅 **CSS** — For styling and layout  
- 🧩 **ESLint** — Ensures code consistency and quality  

---

## 📸 Preview
![Job Openings Dashboard](./src/assets/image.png)

---

## ✨ Features
- 📋 **Dynamic job listings** — All cards rendered using an array of job objects  
- 🧠 **Component-based structure** — Separate components for cleaner code  
- 💼 **Modern design** — Minimalist and visually balanced layout  
- 🏷️ **Job tags** — Displayed as styled labels (e.g., Full Time, Remote, Mid Level)  
- 💰 **Clear pay info** — Displays hourly or yearly compensation  
- 🕒 **Posted timeline** — Shows how recent the job posting is  
- 🔘 **Apply Now button** — Interactive UI element on each card  

---

## ⚙️ How It Works
1. The job openings are stored in an array of objects.  
2. Each job object contains data such as `organization`, `position`, `tags`, `pay`, and `location`.  
3. The `CardList` component maps through the array to render multiple `Card` components dynamically.  
4. Each card is styled consistently to maintain a professional appearance.  

---

## 🧾 Example Data
```js
const jobs = [
  {
    organization: 'Amazon',
    imgUrl: 'https://cdn0.iconfinder.com/data/icons/most-usable-logos/120/Amazon-1024.png',
    postedAt: '5 days ago',
    position: 'Senior UI/UX Designer',
    tags: ['Part Time', 'Senior level'],
    pay: '$120/hr',
    location: 'Mumbai, India'
  },
  {
    organization: 'Google',
    imgUrl: 'https://static.vecteezy.com/system/resources/previews/022/613/027/non_2x/google-icon-logo-symbol-free-png.png',
    postedAt: '5 days ago',
    position: 'Graphics Designer',
    tags: ['Part Time', 'Flexible Schedule'],
    pay: '$150-220k',
    location: 'Kochi, India'
  }
];
```
---

## 🛠️ Setup & Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/card-assignment.git

```

### 2. Navigate to the project directory

```bash
cd card-assignment
```

### 3. Install dependencies

```bash
yarn
```

### 4. Run the development server

```bash
yarn dev
```

### 5. Open http://localhost:5173 in your browser

---

## 🔍 Recommended Plugins

- [`@vitejs/plugin-react`](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) Uses **Babel** for Fast Refresh.

- [`@vitejs/plugin-react-swc`](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) Uses **SWC** for Fast Refresh.

---

## 👩‍💻 Author

**Anusruta Dutta**  
*Java & React Developer*  
📍 *Bangalore, India*

🔗 [LinkedIn](https://www.linkedin.com/in/anusruta-dutta/)  
💻 [GitHub](https://github.com/anusruta-dutta)  
🧩 [LeetCode](https://leetcode.com/u/anusruta_dutta/)
