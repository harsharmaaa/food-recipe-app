// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './Component/Layout/Layout';
import Home from './Pages/HOme';
import Login from './Pages/Login';
import MyRecipe from './Pages/MyRecipe';
import Myfav from './Pages/Myfav';
import PrivateRoute from './Component/PrivateRoute/PrivateRoute';
import AddFoodRecipe from './Pages/AddFoodRecipe';

function App() {
  return (
    <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            {/* ✅ Make Home PUBLIC - no login required */}
            <Route index element={<Home />} />

            {/* ✅ Login is public */}
            <Route path="/login" element={<Login />} />

            {/* ✅ Protected Routes - require login */}
            <Route
              path="/my-recipe"
              element={
                <PrivateRoute>
                  <MyRecipe />
                </PrivateRoute>
              }
            />
            <Route
              path="/favorites"
              element={
                <PrivateRoute>
                  <Myfav />
                </PrivateRoute>
              }
            />
            <Route path='/AddFoodRecipe'
              element={
                <PrivateRoute>
                  <AddFoodRecipe/>
                </PrivateRoute>
              }
            />
          </Route>
        </Routes>
      </Router>
  );
}

export default App;