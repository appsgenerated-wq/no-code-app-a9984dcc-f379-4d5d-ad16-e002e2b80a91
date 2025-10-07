import React, { useEffect, useState } from 'react';
import config from '../constants.js';
import { PhotoIcon, PlusIcon, TrashIcon, UserCircleIcon, XMarkIcon, ArrowUpOnSquareIcon, FireIcon } from '@heroicons/react/24/outline';

// Feature-Aware Component: ImageUploader
const ImageUploader = ({ onFileSelect, preview }) => {
  const [dragActive, setDragActive] = useState(false);

  const handleFileChange = (selectedFile) => {
    if (selectedFile && selectedFile.type.startsWith('image/')) {
      onFileSelect(selectedFile);
    }
  };

  return (
    <div 
      className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${dragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}`}
      onDragEnter={(e) => { e.preventDefault(); e.stopPropagation(); setDragActive(true); }}
      onDragLeave={(e) => { e.preventDefault(); e.stopPropagation(); setDragActive(false); }}
      onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); }}
      onDrop={(e) => { 
        e.preventDefault(); 
        e.stopPropagation(); 
        setDragActive(false); 
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
          handleFileChange(e.dataTransfer.files[0]);
        }
      }}
    >
      <input type="file" id="file-upload" className="hidden" accept="image/*" onChange={(e) => handleFileChange(e.target.files[0])} />
      <label htmlFor="file-upload" className="cursor-pointer">
        {preview ? (
          <img src={preview} alt="Preview" className="mx-auto max-h-32 rounded" />
        ) : (
          <div className='flex flex-col items-center'>
            <PhotoIcon className="mx-auto h-12 w-12 text-gray-400" />
            <p className="mt-2 text-sm text-gray-600">Drag & drop or <span className='font-semibold text-blue-600'>browse</span></p>
            <p className='text-xs text-gray-500'>PNG, JPG up to 10MB</p>
          </div>
        )}
      </label>
    </div>
  );
};

// Feature-Aware Component: ChoiceSelector
const ChoiceSelector = ({ options, selected, onSelect }) => {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onSelect(option)}
          className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${selected === option ? 'bg-blue-600 text-white shadow' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
        >
          {option}
        </button>
      ))}
    </div>
  );
};

const DashboardPage = ({ user, recipes, onLogout, onLoadRecipes, onCreateRecipe, onDeleteRecipe }) => {
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [newRecipe, setNewRecipe] = useState({
    title: '',
    description: '',
    instructions: '',
    prepTime: 30,
    cookTime: 45,
    category: 'Dinner',
    photo: null
  });
  const [imagePreview, setImagePreview] = useState(null);
  const recipeCategories = ['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snack'];

  useEffect(() => {
    onLoadRecipes();
  }, [onLoadRecipes]);

  const handleFileSelect = (file) => {
    setNewRecipe({ ...newRecipe, photo: file });
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleCreateRecipe = async (e) => {
    e.preventDefault();
    await onCreateRecipe(newRecipe);
    // Reset form
    setNewRecipe({
        title: '', description: '', instructions: '', 
        prepTime: 30, cookTime: 45, category: 'Dinner', photo: null
    });
    setImagePreview(null);
    setIsFormVisible(false);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
           <div className="flex items-center">
              <FireIcon className="h-8 w-auto text-blue-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">FlavorFusion</span>
            </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
                <p className="font-semibold text-gray-800">{user.name}</p>
                <p className="text-sm text-gray-500 capitalize">{user.role}</p>
            </div>
            <UserCircleIcon className="h-10 w-10 text-gray-400" />
             <a href={`${config.BACKEND_URL}/admin`} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-600 p-2 rounded-full"><ArrowUpOnSquareIcon className="h-6 w-6"/></a>
            <button onClick={onLogout} className="text-sm font-medium text-red-600 hover:text-red-800">Logout</button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Your Recipe Collection</h1>
            <button onClick={() => setIsFormVisible(!isFormVisible)} className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition-colors">
                {isFormVisible ? <XMarkIcon className="h-5 w-5 mr-2"/> : <PlusIcon className="h-5 w-5 mr-2"/>}
                {isFormVisible ? 'Cancel' : 'Add Recipe'}
            </button>
        </div>

        {isFormVisible && (
            <div className="bg-white p-6 rounded-lg shadow-md mb-8">
                <h2 className="text-xl font-semibold mb-4 text-gray-800">Create a New Recipe</h2>
                <form onSubmit={handleCreateRecipe} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Photo</label>
                        <ImageUploader onFileSelect={handleFileSelect} preview={imagePreview} />
                    </div>
                    <div>
                        <label htmlFor="title" className="block text-sm font-medium text-gray-700">Title</label>
                        <input type="text" id="title" value={newRecipe.title} onChange={(e) => setNewRecipe({...newRecipe, title: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-blue-500 focus:border-blue-500" required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Category</label>
                        <ChoiceSelector options={recipeCategories} selected={newRecipe.category} onSelect={(cat) => setNewRecipe({...newRecipe, category: cat})} />
                    </div>
                    <div>
                        <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
                        <textarea id="description" rows="3" value={newRecipe.description} onChange={(e) => setNewRecipe({...newRecipe, description: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-blue-500 focus:border-blue-500"></textarea>
                    </div>
                     <div>
                        <label htmlFor="instructions" className="block text-sm font-medium text-gray-700">Instructions</label>
                        <textarea id="instructions" rows="5" value={newRecipe.instructions} onChange={(e) => setNewRecipe({...newRecipe, instructions: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-blue-500 focus:border-blue-500"></textarea>
                    </div>
                     <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="prepTime" class="block text-sm font-medium text-gray-700">Prep Time (minutes)</label>
                          <input type="number" id="prepTime" value={newRecipe.prepTime} onChange={(e) => setNewRecipe({...newRecipe, prepTime: parseInt(e.target.value)})} class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-blue-500 focus:border-blue-500" />
                        </div>
                        <div>
                          <label htmlFor="cookTime" class="block text-sm font-medium text-gray-700">Cook Time (minutes)</label>
                          <input type="number" id="cookTime" value={newRecipe.cookTime} onChange={(e) => setNewRecipe({...newRecipe, cookTime: parseInt(e.target.value)})} class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-blue-500 focus:border-blue-500" />
                        </div>
                     </div>
                    <button type="submit" className="w-full bg-blue-600 text-white py-2.5 rounded-lg shadow hover:bg-blue-700 transition-colors font-semibold">Save Recipe</button>
                </form>
            </div>
        )}

        {recipes && recipes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recipes.map(recipe => (
                    <div key={recipe.id} className="bg-white rounded-lg shadow-md overflow-hidden group relative">
                       {recipe.photo && recipe.photo.thumbnail ? (
                         <img src={recipe.photo.thumbnail} alt={recipe.title} className="w-full h-48 object-cover" />
                       ) : (
                         <div className="w-full h-48 bg-gray-200 flex items-center justify-center"><PhotoIcon className="h-16 w-16 text-gray-400" /></div>
                       )}
                       <div className="p-4">
                           <p className="text-sm font-medium text-blue-600">{recipe.category}</p>
                           <h3 className="text-lg font-semibold text-gray-900 mt-1">{recipe.title}</h3>
                           <p className="text-sm text-gray-500 mt-1">By {recipe.author ? recipe.author.name : 'Unknown'}</p>
                           <p className="text-sm text-gray-600 mt-2 line-clamp-2">{recipe.description}</p>
                       </div>
                       {recipe.authorId === user.id && (
                           <button onClick={() => onDeleteRecipe(recipe.id)} className="absolute top-2 right-2 bg-red-500 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                               <TrashIcon className="h-5 w-5"/>
                           </button>
                       )}
                    </div>
                ))}
            </div>
        ) : (
            <div className="text-center bg-white py-12 px-6 rounded-lg shadow-md">
                 <h3 className="text-lg font-medium text-gray-800">No recipes yet!</h3>
                 <p className="text-gray-500 mt-2">Click 'Add Recipe' to share your first culinary creation.</p>
            </div>
        )}
      </main>
    </div>
  );
};

export default DashboardPage;
