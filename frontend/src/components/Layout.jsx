import React from "react";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <header className="bg-blue-600 text-white p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">My Book App</h1>
        <nav className="hidden md:flex gap-4">
          <a href="/" className="hover:underline">Home</a>
          <a href="/books" className="hover:underline">Books</a>
          <a href="/login" className="hover:underline">Login</a>
          <a href="/signup" className="hover:underline">Signup</a>
        </nav>
        <button className="md:hidden bg-blue-800 px-2 py-1 rounded">Menu</button>
      </header>

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="hidden md:block w-64 bg-gray-100 p-4">
          <h2 className="font-semibold text-lg mb-4">Menu</h2>
          <ul className="space-y-2">
            <li><a href="/" className="block hover:text-blue-600">Dashboard</a></li>
            <li><a href="/books" className="block hover:text-blue-600">Books</a></li>
            <li><a href="/BooksTable" className="block hover:text-blue-600">Books Table</a></li>
            <li><a href="/login" className="block hover:text-blue-600">Login</a></li>
            <li><a href="/signup" className="block hover:text-blue-600">Signup</a></li>
          </ul>
        </aside>

        {/* Outlet => Page content yahan render hoga */}
        <main className="flex-1 p-4">
          <Outlet />
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white text-center p-4">
        <p>© 2025 My Book App</p>
      </footer>
    </div>
  );
};

export default Layout;
