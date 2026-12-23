import CodedexHome from "./components/sites/codedex/CodedexHome";
import SignupPage from "./components/sites/codedex/auth/SignupPage";
import LoginPage from "./components/sites/codedex/auth/LoginPage";
import { Route, Routes } from "react-router-dom";
import HomePage from "./components/sites/codedex/homepage.jsx";
import JavaCoursePage from "./components/sites/codedex/JavaCourse";
import ExercisePage from "./components/sites/codedex/exercie/app.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<CodedexHome />} />
      <Route path="/codedex" element={<CodedexHome />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/java" element={<JavaCoursePage />} />
      <Route path="/java/:lessonId" element={<JavaCoursePage />} />
      <Route path="/java/1" element={<ExercisePage />} />
      <Route path="/exercie" element={<ExercisePage />} />
    </Routes>
  );
}
