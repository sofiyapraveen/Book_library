import { Link } from 'react-router-dom';
import { PiBookOpenTextLight } from 'react-icons/pi';
import { BiUserCircle, BiShow } from 'react-icons/bi';
import { AiOutlineEdit } from 'react-icons/ai';
import { BsInfoCircle } from 'react-icons/bs';
import { MdOutlineDelete } from 'react-icons/md';
import { useState } from 'react';
import BookModal from './BookModal';

const BookSingleCard = ({ book }) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="bg-white border-2 border-gray-200 rounded-xl p-6 m-4 shadow-md hover:shadow-xl transition-shadow duration-300 relative flex flex-col justify-between">
      {/* Publish Year Badge */}
      <span className="absolute top-3 right-3 px-3 py-1 bg-red-200 text-red-800 rounded-full font-semibold text-sm">
        {book.publishYear}
      </span>

      {/* Book ID */}
      <p className="text-gray-400 text-xs truncate">{book._id}</p>

      {/* Title */}
      <div className="flex items-center gap-2 mt-2">
        <PiBookOpenTextLight className="text-red-400 text-2xl" />
        <h2 className="text-lg font-semibold text-gray-800">{book.title}</h2>
      </div>

      {/* Author */}
      <div className="flex items-center gap-2 mt-1">
        <BiUserCircle className="text-red-400 text-xl" />
        <p className="text-gray-600">{book.author}</p>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end items-center gap-3 mt-4">
        <BiShow
          onClick={() => setShowModal(true)}
          className="text-blue-700 text-2xl cursor-pointer hover:text-blue-900 transition-colors"
        />
        <Link to={`/books/details/${book._id}`}>
          <BsInfoCircle className="text-green-600 text-2xl hover:text-green-800 transition-colors" />
        </Link>
        <Link to={`/books/edit/${book._id}`}>
          <AiOutlineEdit className="text-yellow-500 text-2xl hover:text-yellow-700 transition-colors" />
        </Link>
        <Link to={`/books/delete/${book._id}`}>
          <MdOutlineDelete className="text-red-600 text-2xl hover:text-red-800 transition-colors" />
        </Link>
      </div>

      {/* Modal */}
      {showModal && <BookModal book={book} onClose={() => setShowModal(false)} />}
    </div>
  );
};

export default BookSingleCard;
