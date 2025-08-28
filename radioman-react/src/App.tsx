import { BrowserRouter, Routes, Route } from "react-router-dom";
import SessionPage from "./SessionPage";
import SettingsPage from "./SettingsPage.tsx";
import LoginPage from "./LoginPage.tsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SettingsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/session" element={<SessionPage />} />
      </Routes>
    </BrowserRouter>
  );
}


export default App;
