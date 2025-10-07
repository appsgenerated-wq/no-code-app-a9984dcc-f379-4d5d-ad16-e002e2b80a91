import React, { useState, useEffect, useCallback } from 'react';
import Manifest from '@mnfst/sdk';
import LandingPage from './screens/LandingPage';
import DashboardPage from './screens/DashboardPage';
import config from './constants.js';
import { testBackendConnection } from './services/apiService.js';
import './index.css';

function App() {
  const [user, setUser] = useState(null);
  const [recipes, setRecipes] = useState([]);
  const [currentScreen, setCurrentScreen] = useState('landing');
  const [backendConnected, setBackendConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const manifest = new Manifest(config.BACKEND_URL);

  useEffect(() => {
    const initializeApp = async () => {
      console.log('🚀 [APP] Starting backend connection test...');
      const connectionResult = await testBackendConnection();
      setBackendConnected(connectionResult.success);

      if (connectionResult.success) {
        console.log('✅ [APP] Backend connection successful.');
        try {
          const currentUser = await manifest.from('User').me();
          setUser(currentUser);
          setCurrentScreen('dashboard');
        } catch (error) {
          setUser(null);
          setCurrentScreen('landing');
          console.log('ℹ️ [APP] No active session found.');
        }
      } else {
        console.error('❌ [APP] Backend connection failed:', connectionResult.error);
      }
      setIsLoading(false);
    };

    initializeApp();
  }, []);

  const login = async (email, password) => {
    await manifest.login(email, password);
    const loggedInUser = await manifest.from('User').me();
    setUser(loggedInUser);
    setCurrentScreen('dashboard');
  };

  const logout = async () => {
    await manifest.logout();
    setUser(null);
    setRecipes([]);
    setCurrentScreen('landing');
  };

  const loadRecipes = useCallback(async () => {
    if (!user) return;
    try {
        const response = await manifest.from('Recipe').find({
            include: ['author'],
            sort: { createdAt: 'desc' }
        });
        if(response && response.data) {
            setRecipes(response.data);
        }
    } catch(error) {
        console.error("Failed to load recipes:", error);
    }
  }, [user]);

  const createRecipe = async (recipeData) => {
    const newRecipe = await manifest.from('Recipe').create(recipeData);
    // To get author data, we need to refetch or manually add it.
    const newRecipeWithOwner = { ...newRecipe, author: user };
    setRecipes([newRecipeWithOwner, ...recipes]);
  };

  const deleteRecipe = async (recipeId) => {
    await manifest.from('Recipe').delete(recipeId);
    setRecipes(recipes.filter(recipe => recipe.id !== recipeId));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-600">Loading FlavorFusion...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="fixed top-4 right-4 z-50 flex items-center space-x-2">
          <div className={`w-3 h-3 rounded-full ${backendConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
          <span className={`text-sm font-medium ${backendConnected ? 'text-gray-700' : 'text-red-600'}`}>
              {backendConnected ? 'API Connected' : 'API Disconnected'}
          </span>
      </div>

      {currentScreen === 'landing' ? (
        <LandingPage onLogin={login} />
      ) : (
        <DashboardPage
          user={user}
          recipes={recipes}
          onLogout={logout}
          onLoadRecipes={loadRecipes}
          onCreateRecipe={createRecipe}
          onDeleteRecipe={deleteRecipe}
        />
      )}
    </div>
  );
}

export default App;
