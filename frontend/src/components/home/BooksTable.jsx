
import React, { useState } from "react";

const BooksTable = () => {
  const [books, setBooks] = useState([
    { _id: "1", title: "Harry Potter", author: "J.K. Rowling" },
    { _id: "2", title: "The Alchemist", author: "Paulo Coelho" },
    { _id: "3", title: "The Hobbit", author: "J.R.R. Tolkien" },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [newBook, setNewBook] = useState({ title: "", author: "" });

  const handleAddBook = (e) => {
    e.preventDefault();
    if (newBook.title && newBook.author) {
      setBooks([
        ...books,
        { _id: Date.now().toString(), title: newBook.title, author: newBook.author },
      ]);
      setNewBook({ title: "", author: "" });
      setShowModal(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 p-4">
      <h2 className="text-2xl font-bold mb-4 text-center text-gray-800">Book Collection</h2>
      
      {/* Add Book Button */}
      <div className="flex justify-end mb-4">
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
        >
          Add Book
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
          <thead className="bg-blue-500 text-white">
            <tr>
              <th className="py-3 px-6 text-left">Title</th>
              <th className="py-3 px-6 text-left">Author</th>
            </tr>
          </thead>
          <tbody className="text-gray-700">
            {books.map((book) => (
              <tr
                key={book._id}
                className="border-b hover:bg-gray-100 transition-colors duration-200"
              >
                <td className="py-3 px-6">{book.title}</td>
                <td className="py-3 px-6">{book.author}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded shadow-lg w-96">
            <h3 className="text-xl font-bold mb-4">Add New Book</h3>
            <form onSubmit={handleAddBook}>
              <input
                type="text"
                placeholder="Book Title"
                className="border p-2 w-full mb-3 rounded"
                value={newBook.title}
                onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
              />
              <input
                type="text"
                placeholder="Author"
                className="border p-2 w-full mb-3 rounded"
                value={newBook.author}
                onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded border"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded bg-blue-500 text-white hover:bg-blue-600 transition"
                >
                  Add
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default BooksTable;


