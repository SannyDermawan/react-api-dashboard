import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [meals, setMeals] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("Seafood");
  const [search, setSearch] = useState("");

  // LOADING & ERROR
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchMealsByCategory(selectedCategory);
  }, [selectedCategory]);

  // FETCH CATEGORY
  const fetchCategories = async () => {
    try {
      const response = await axios.get(
        "https://www.themealdb.com/api/json/v1/1/categories.php"
      );

      setCategories(response.data.categories);
    } catch (error) {
      console.error(error);
      setError("Gagal mengambil kategori.");
    }
  };

  // FETCH MEALS
  const fetchMealsByCategory = async (category) => {
    setLoading(true);
    setError(null);

    try {
      const response = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
      );

      setMeals(response.data.meals);
    } catch (error) {
      console.error(error);
      setError("Gagal mengambil data makanan.");
    } finally {
      setLoading(false);
    }
  };

  // SEARCH
  const filteredMeals = meals?.filter((meal) =>
    meal.strMeal.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      {/* TITLE */}
      <h1 className="text-4xl font-bold text-center mb-10 text-orange-500">
        🍔 Food Recipe Dashboard
      </h1>

      {/* SEARCH */}
      <div className="max-w-xl mx-auto mb-6">
        <input
          type="text"
          placeholder="Cari makanan..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-4 rounded-xl border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
      </div>

      {/* CATEGORY */}
      <div className="flex flex-wrap gap-3 justify-center mb-10">
        {categories.map((category) => (
          <button
            key={category.idCategory}
            onClick={() => setSelectedCategory(category.strCategory)}
            className={`px-4 py-2 rounded-xl font-semibold transition
              ${
                selectedCategory === category.strCategory
                  ? "bg-orange-500 text-white"
                  : "bg-white text-gray-700"
              }
            `}
          >
            {category.strCategory}
          </button>
        ))}
      </div>

      {/* ERROR */}
      {error && (
        <div className="bg-red-100 text-red-700 p-4 rounded-xl text-center mb-6">
          {error}
        </div>
      )}

      {/* LOADING */}
      {loading ? (
        <div className="flex justify-center items-center mt-20">
          <div className="w-16 h-16 border-4 border-orange-300 border-t-orange-500 rounded-full animate-spin"></div>
        </div>
      ) : (
        /* GRID */
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredMeals?.map((meal) => (
            <div
              key={meal.idMeal}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:scale-105 transition duration-300"
            >
              <img
                src={meal.strMealThumb}
                alt={meal.strMeal}
                className="w-full h-52 object-cover"
              />

              <div className="p-4">
                <h2 className="text-lg font-bold">{meal.strMeal}</h2>

                <p className="text-gray-500 text-sm mt-2">
                  Meal ID: {meal.idMeal}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;