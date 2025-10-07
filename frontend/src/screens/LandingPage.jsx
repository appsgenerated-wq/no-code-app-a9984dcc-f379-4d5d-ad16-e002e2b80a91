import React from 'react';
import config from '../constants.js';
import { FireIcon } from '@heroicons/react/24/solid';

const LandingPage = ({ onLogin }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="absolute inset-x-0 top-0 z-50">
        <nav className="flex items-center justify-between p-6 lg:px-8" aria-label="Global">
          <div className="flex lg:flex-1">
            <a href="#" className="-m-1.5 p-1.5 flex items-center">
              <FireIcon className="h-8 w-auto text-blue-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">FlavorFusion</span>
            </a>
          </div>
        </nav>
      </header>

      <div className="relative isolate px-6 pt-14 lg:px-8">
        <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              Share Your Culinary Creations
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Discover, create, and share your favorite recipes with a community of food lovers. Your next great meal is just a click away.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <button
                onClick={() => onLogin('user@manifest.build', 'password')}
                className="rounded-md bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors"
              >
                Try Demo User
              </button>
              <a
                href={`${config.BACKEND_URL}/admin`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold leading-6 text-gray-900 hover:text-gray-700"
              >
                Admin Panel <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
