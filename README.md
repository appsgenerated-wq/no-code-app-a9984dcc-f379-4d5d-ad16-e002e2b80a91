# FlavorFusion - A Manifest-powered Recipe App

This is a full-stack recipe sharing application built with React and Manifest. Users can sign up, create, and share their favorite recipes, including photos, categories, and instructions.

## Features

- **User Authentication**: Secure sign-up and login for users.
- **Recipe Management**: Full CRUD (Create, Read, Update, Delete) functionality for recipes.
- **Image Uploads**: Users can upload a photo for each recipe, powered by Manifest's built-in file storage.
- **Categorization**: Recipes can be categorized (e.g., Breakfast, Dinner) using a `choice` field.
- **Ownership Policies**: Users can only edit or delete their own recipes.
- **Admin Panel**: A built-in admin interface is available at `/admin` for managing all data.

## Tech Stack

- **Backend**: Manifest
- **Frontend**: React, Tailwind CSS
- **SDK**: `@mnfst/sdk`

## Getting Started

### Prerequisites

- Node.js
- npm or yarn

### Installation & Setup

1.  **Clone the repository**

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Run the application**:
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.

### Default Credentials

- **Demo User**: `user@manifest.build` / `password`
- **Admin User**: `admin@manifest.build` / `admin` (Access at `${config.BACKEND_URL}/admin`)
