# Interview AI 🚀

Interview AI is a modern, full-stack application designed to help software engineers prepare for technical interviews through AI-powered simulations, customized roadmaps, and deep skill gap analysis.

## ✨ Key Features

- **🤖 AI Interview Simulation**: Practice with a realistic AI interviewer that adapts to your responses and provides instant feedback.
- **🗺️ Custom SDE Roadmaps**: Get a personalized learning path tailored to your target role and current skill level.
- **📊 Skill Gap Analysis**: Detailed visualization of your strengths and weaknesses to help you focus your preparation.
- **💻 Interactive Code Editor**: Solve problems directly in the browser using the integrated Monaco Editor.
- **📈 Progress Tracking**: Monitor your improvement over time with dynamic charts and analytics.

## 🛠️ Tech Stack

### Frontend
- **Framework**: [React 19](https://react.dev/)
- **Bundler**: [Vite](https://vitejs.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Charts**: [Recharts](https://recharts.org/)
- **Editor**: [@monaco-editor/react](https://github.com/suren-atoyan/monaco-react)

### Backend
- **Framework**: [FastAPI](https://fastapi.tiangolo.com/)
- **Language**: Python 3.x
- **Validation**: [Pydantic](https://docs.pydantic.dev/)
- **Server**: [Uvicorn](https://www.uvicorn.org/)

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- Python (v3.10+)

### Backend Setup
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run the backend server:
   ```bash
   uvicorn main:app --reload
   ```

### Frontend Setup
1. Navigate to the root directory:
   ```bash
   cd .. # if you are in backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

## 📂 Project Structure

- `src/`: React frontend source code.
  - `components/`: Reusable UI components.
  - `pages/`: Page-level components.
  - `api.js/`: Frontend API client logic.
- `backend/`: FastAPI backend source code.
  - `routers/`: API route handlers.
  - `data/`: Mock data or database storage logic.
- `public/`: Static assets.

---