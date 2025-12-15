# 🧠 Developer Notes — npm, Git & More

## ⚙️ What is **npm**?
**npm (Node Package Manager)** is the default package manager for **Node.js**.  
It helps developers **install**, **share**, and **manage** JavaScript libraries and dependencies easily.

---

## 🚀 `npm init`
Initializes a new Node.js project by creating a **`package.json`** file.  
This file holds project metadata like name, version, scripts, and dependencies.  

- `npm init` → interactive setup  
- `npm init -y` → quick setup with defaults

---

## 📦 `^` vs `~` in `package.json`
| Symbol | Allows updates | Example | Installs versions |
|:--:|:--|:--|:--|
| `^` | Minor & patch updates | `"^1.2.3"` | `1.2.3` → `<2.0.0` |
| `~` | Only patch updates | `"~1.2.3"` | `1.2.3` → `<1.3.0` |

---

## 🧩 `dependencies` vs `devDependencies`
- **dependencies** → Needed in **production**  
  `npm install <package>`  
- **devDependencies** → Needed **only for development** (e.g., testing, linting)  
  `npm install <package> -D`

💡 During deployment, usually only **dependencies** are installed.

---

## 🚫 `.gitignore`
A `.gitignore` file tells Git **which files/folders to skip** when committing.  
Useful for ignoring:
- Build folders (`/dist`, `/build`)
- Node modules (`/node_modules`)
- Environment files (`.env`)
- Logs or temp files

---

✨ **Tip:** Always review your `.gitignore` before pushing — keep your repo clean & secure!
