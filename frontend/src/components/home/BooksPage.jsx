
import React from "react";
import { useNavigate } from "react-router-dom";
import { books } from "../../data/booksData";

const BooksPage = () => {
  const navigate = useNavigate();

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">Books Library</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {books.map((book) => (
          <div
            key={book.id}
            className="border p-4 rounded shadow hover:shadow-lg cursor-pointer transition"
            onClick={() => navigate(`/books/${book.id}`)}
          >
            <img
              src={book.image}
              alt={book.title}
              className="h-60 w-full object-cover rounded mb-4"
            />
            <h2 className="font-bold text-xl mb-1">{book.title}</h2>
            <p className="text-gray-600">{book.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BooksPage;
