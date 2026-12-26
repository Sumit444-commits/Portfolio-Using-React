# 🚀 Sumit Sharma - Portfolio

[![Vercel Deployment](https://img.shields.io/badge/Vercel-Deployed-black?style=for-the-badge&logo=vercel)](https://www.sumitsharma.codes/)

A professional, high-fidelity personal portfolio built using the **MERN stack** (React frontend + Node/Express backend). This project features a modern UI/UX design, smooth motion physics, and a fully integrated backend for contact management and automated emailing.

**🔗 [Live Demo](https://www.sumitsharma.codes/)**

---

## 🚀 Key Features

*   **⚡ Modern Frontend:** Developed with **React 19** and **Vite** for lightning-fast HMR and optimized production builds.
*   **🎭 Fluid Animations:** Utilizes **Framer Motion** for sophisticated scroll reveals, hover effects, and Page transitions.
*   **🎨 Dynamic Styling:** Built with **Tailwind CSS 4.0**, featuring a responsive grid system and custom utility classes for a sleek aesthetic.
*   **📩 Integrated Contact System:** A robust backend powered by **Express 5** and **Nodemailer** to handle contact form submissions with automated email notifications.
*   **💬 Live Chat Integration:** Embedded **Tawk.to** support for real-time visitor interaction.
*   **🧩 Interactive Components:** Includes a custom TypeWriter effect, Tilt images, and Floating Elements for an engaging user experience.
*   **📱 Fully Responsive:** Mobile-first architecture ensuring seamless performance across all device types.

---

## 🛠 Technology Stack

### Frontend
| Technology | Version | Description |
| :--- | :--- | :--- |
| **React** | `^19.1.1` | UI Library |
| **Vite** | `^7.1.2` | Build Tool/Bundler |
| **Framer Motion** | `^12.29.2` | Animation Engine |
| **Tailwind CSS** | `^4.1.12` | Styling Framework |
| **React Router** | `^7.8.2` | Client-side Routing |

### Backend
| Technology | Version | Description |
| :--- | :--- | :--- |
| **Node.js** | LTS | Runtime Environment |
| **Express** | `^5.1.0` | Web Framework |
| **Nodemailer** | `^7.0.6` | Email Service |
| **Dotenv** | `^17.2.1` | Environment Management |

---

## 📂 Directory Structure

```text
.
├── Portfolio/                  # Frontend Application (React + Vite)
│   ├── src/
│   │   ├── components/         # Atomic UI Components
│   │   │   ├── Card/           # Reusable Data Cards
│   │   │   ├── Home/           # Section-based layouts
│   │   │   ├── Modal/          # Overlay Dialogs
│   │   │   └── utils/          # Logic Helpers (TypeWriter, Tilt)
│   │   ├── Context/            # Global State (AppContext)
│   │   ├── pages/              # Main Route Components
│   │   └── assets/             # Static Assets & Icons
│   ├── public/                 # Static Public Files
│   └── vite.config.js          # Vite Configuration
│
└── server/                     # Backend Application (Node.js)
    ├── controller/             # Business Logic (Contact logic)
    ├── middleware/             # Email & Config Middleware
    ├── routes/                 # API Endpoints
    ├── utils/                  # Email Templates
    └── index.js                # Entry Point
```

---

## ⚙️ Getting Started

### Prerequisites
- Node.js (v18.x or higher)
- npm or yarn

### Installation & Setup

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/Sumit444-commits/Portfolio-Using-React.git
    cd Portfolio-Using-React
    ```

2.  **Backend Configuration**
    ```bash
    cd server
    npm install
    ```
    Create a `.env` file in the `server` directory and add:
    ```env
    PORT=5000
    EMAIL_USER=your-email@gmail.com
    EMAIL_PASS=your-app-password
    CLIENT_URL=http://localhost:5173
    ```

3.  **Frontend Configuration**
    ```bash
    cd ../Portfolio
    npm install
    ```

4.  **Running the Project**
    *   Start Backend: `npm run dev` (inside `/server`)
    *   Start Frontend: `npm run dev` (inside `/Portfolio`)

---

## 👤 Author

**Sumit Sharma**
*   **GitHub:** [@Sumit444-commits](https://github.com/Sumit444-commits)
*   **Website:** [sumitsharma.codes](https://www.sumitsharma.codes/)
*   **LinkedIn:** [sumit-sharma-a0b2c7](www.linkedin.com/in/sumit-sharma-a0b2c7)

---

Designed with ❤️ Autome
## Portfolio update (December 2026)

The original portfolio layout and profile photos are preserved. The background stars, meteors and floating hero particles have been replaced with six blue and steel-colored edge gears with continuous opposing rotation, scroll-linked motion and calibration marks. The hero also contains a full-width animated drafting surface, with a coupled gear train, rolling bearing, crank-slider, spring-loaded cam follower and digital signal paths. The engineering motifs are illustrative UI animations, not the author’s mechanical designs or manufacturing drawings. The rest of the page uses the same drafting grid and persistent side gears. The canvas pauses offscreen and respects reduced-motion settings; no watch illustration, mockup, watch concept or design study is included. The portfolio describes horology only as a current learning interest. Add completed original watch concepts later when you have your own documented work.

The profile and downloadable resume now show Karachi, Pakistan, the completed B.E. Software Engineering degree (3.67 CGPA), relevant software experience, GrainUp (live at https://grainup-web.vercel.app/), and Hiring360° as a closed former venture. The interface uses blue and steel accents rather than green. The school teaching entry is excluded.

GrainUp uses the supplied project screenshot, displayed in full without cropping and linked to its live app. Hiring360° retains a text-based cover because a screenshot was not supplied. Experience & Recognition uses the same heading treatment, responsive card grid and accents as the other portfolio sections.

The existing contact API is still supported via `VITE_API`. When not configured, the contact form opens an email draft in the visitor's email client. The original chat integration is preserved. The archive contains the source and a production build in `Portfolio/dist`, but no dependencies, private environment files or Git history.

The Experience & Recognition section also includes the supplied SES MUET newsletter feature and cover, with page 37 and the official newsletter URL. The page previews display only the publication area; opening a preview shows the original screenshot.

The Certifications section includes the supplied DevelopersHub Best Intern Award, ITSOLERA winter internship selection certificate, and updated CodSoft Java internship certificate (the existing record was refreshed, not duplicated). Experience cards link to the relevant supporting award or selection certificate.
