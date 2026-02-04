import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import MealCategories from "./MyComponents/MealCategories";
import MealsByCategory from "./MyComponents/MealsByCategory";
// import MealDetails from "./MyComponents/MealDetails"; 

function App() {
  return (
    <Router>
      <div>
        <h1>Meal Explorer</h1>
        <nav>
          <Link to="/categories">All Categories</Link>
        </nav>

        <Routes>
          <Route path="/categories" element={<MealCategories />} />
          <Route path="/categories/:name" element={<MealsByCategory />} />
          {/* <Route path="/meal/:id" element={<MealDetails />} />  */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
