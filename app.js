const searchButton = document.getElementById("searchButton");
const searchInput = document.getElementById("searchInput");
const resultsContainer = document.getElementById("resultContainer"); // Renamed for consistency

searchButton.addEventListener('click', () => {
    // FIX 1: .trim() is a function and needs parentheses to be called.
    const ingredient = searchInput.value.trim();
    console.log("user is searching for ", ingredient);

    if (ingredient) {
        searchRecipes(ingredient); // Corrected function name convention
    }
});


async function searchRecipes(ingredient) { // Corrected function name convention
    const apiUrl = `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`;

    try {
        const response = await fetch(apiUrl);
        const data = await response.json();

        console.log(" the data ", data);
        // FIX 2: The API returns a property called 'meals' (plural).
        displayRecipes(data.meals);

    } catch (error) {
        console.log("the error", error);
    }
}


function displayRecipes(recipes) {
    resultsContainer.innerHTML = '';

    if (!recipes) {
        resultsContainer.innerHTML = '<p> no recipe is found </p>';
        return;
    }

    recipes.forEach(recipe => {
        const recipeCard = document.createElement('div');
        recipeCard.className = 'recipe-card';

        // FIX 3: The correct HTML tag for an image is 'img'.
        const recipeImage = document.createElement('img');
        recipeImage.src = recipe.strMealThumb;
        recipeImage.alt = recipe.strMeal;

        const recipeTitle = document.createElement('p');
        recipeTitle.textContent = recipe.strMeal;

        recipeCard.appendChild(recipeImage);
        recipeCard.appendChild(recipeTitle);

        resultsContainer.appendChild(recipeCard);
    });
}