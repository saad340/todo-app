import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import HomeScreen from "./HomeScreen";
import Onboarding from "./Onboarding";
import TaskList from "./TaskList";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Onboarding />} />
        <Route path="/home" element={<HomeScreen />} />
        <Route path="/tasks" element={<TaskList />} />
      </Routes>
    </Router>
  );
}

export default App;
