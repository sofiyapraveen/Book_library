import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Spinner from '../components/Spinner';
import { Link } from 'react-router-dom';
import { MdOutlineAddBox } from 'react-icons/md';
import BooksTable from '../components/home/BooksTable';
import BooksCard from '../components/home/BooksCard';

// 👇 Navbar Component
function Navbar() {
  return (
    <nav className="bg-sky-900 text-white px-6 py-3 flex justify-between items-center shadow-md rounded-lg mb-6">
      <div className="text-xl font-bold">📚 Book Library</div>
      <div className="flex gap-6">
        <Link to="/login" className="hover:text-sky-300 transition-colors">
          Login
        </Link>
        <Link to="/BooksTable" className="hover:text-sky-300 transition-colors">
          Books
        </Link>
      </div>
    </nav>
  );
}

const Home = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showType, setShowType] = useState('table');

  useEffect(() => {
    setLoading(true);
    axios
      .get('http://localhost:5556/books')
      .then((response) => {
        setBooks(response.data.data || []);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching books:", error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-r from-sky-200 via-sky-100 to-sky-300 p-6">
      {/* 👇 Navbar add kiya */}
      <Navbar />

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-sky-900 shadow-lg px-4 py-2 rounded-lg bg-white/30 backdrop-blur-sm">
          Books Library
        </h1>
        <Link
          to="/books/create"
          className="mt-4 md:mt-0 flex items-center gap-2 text-white bg-sky-800 hover:bg-sky-700 transition-colors duration-200 px-4 py-2 rounded-xl shadow-lg"
        >
          <MdOutlineAddBox className="text-3xl" /> Add New Book
        </Link>
      </div>

      {/* Toggle Buttons */}
      <div className="flex justify-center items-center gap-6 mb-6">
        <button
          className={`px-6 py-2 rounded-full font-semibold transition-colors duration-200 ${
            showType === 'table'
              ? 'bg-sky-800 text-white shadow-lg'
              : 'bg-white text-sky-800 shadow-md hover:bg-sky-100'
          }`}
          onClick={() => setShowType('table')}
        >
          Table View
        </button>
        <button
          className={`px-6 py-2 rounded-full font-semibold transition-colors duration-200 ${
            showType === 'card'
              ? 'bg-sky-800 text-white shadow-lg'
              : 'bg-white text-sky-800 shadow-md hover:bg-sky-100'
          }`}
          onClick={() => setShowType('card')}
        >
          Card View
        </button>
      </div>

      {/* Books List */}
      {loading ? (
        <div className="flex justify-center mt-10">
          <Spinner />
        </div>
      ) : showType === 'table' ? (
        <div className="bg-white/50 backdrop-blur-md p-4 rounded-xl shadow-lg">
          <BooksTable books={books} />
        </div>
      ) : (
        <BooksCard books={books} />
      )}
    </div>
  );
};

export default Home;
