
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { books } from "../../data/booksData";

const BookDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const book = books.find((b) => b.id === parseInt(id));

  if (!book) return <p className="text-center mt-20">Book not found!</p>;

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
      >
        ← Back
      </button>

      <h1 className="text-3xl font-bold mb-2">{book.title}</h1>
      <p className="text-gray-600 mb-4">{book.author}</p>

     <iframe
  src={book.contentUrl}
  className="w-full min-h-[calc(100vh-200px)] border rounded-lg"
  title={book.title}
/>

    </div>
  );
};

export default BookDetail;
