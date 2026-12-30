import CodedexHome from "./components/sites/codedex/CodedexHome";
import SignupPage from "./components/sites/codedex/auth/SignupPage";
import LoginPage from "./components/sites/codedex/auth/LoginPage";
import { Route, Routes, useParams } from "react-router-dom";
import HomePage from "./components/sites/codedex/homepage.jsx";
import JavaCoursePage from "./components/sites/codedex/JavaCourse";
import ExercisePage from "./components/sites/codedex/exercie/app.jsx";
import CampusPage from "./components/sites/codedex/campus/CampusPage";

/** `/java/2` (numérique) reste la page de cours ; `/java/01-first-program` ouvre l'exercice. */
function JavaRoute() {
  const { slug } = useParams();
  return slug && /^\d+$/.test(slug) ? <JavaCoursePage /> : <ExercisePage />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<CodedexHome />} />
      <Route path="/codedex" element={<CodedexHome />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/java" element={<JavaCoursePage />} />
      <Route path="/java/:slug" element={<JavaRoute />} />
      <Route path="/exercie" element={<ExercisePage />} />
      <Route path="/exercie/:slug" element={<ExercisePage />} />
      <Route path="/campus" element={<CampusPage />} />
      <Route path="/codecampus" element={<CampusPage />} />
    </Routes>
  );
}
