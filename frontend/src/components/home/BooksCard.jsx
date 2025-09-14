// import { Link } from 'react-router-dom';
// import { PiBookOpenTextLight } from 'react-icons/pi';
// import { BiUserCircle } from 'react-icons/bi';
// import { AiOutlineEdit } from 'react-icons/ai';
// import { BsInfoCircle } from 'react-icons/bs';
// import { MdOutlineDelete } from 'react-icons/md';
// import BookSingleCard from './BookSingleCard';

// const BooksCard = ({ books }) => {
//   return (
//     <div className='grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
//       {books.map((item) => (
//         <BookSingleCard key={item._id} book={item} />
//       ))}
//     </div>
//   );
// };

// export default BooksCard;


import React from "react";
import { Link } from "react-router-dom";
import { PiBookOpenTextLight } from "react-icons/pi";
import { BiUserCircle } from "react-icons/bi";
import { AiOutlineEdit } from "react-icons/ai";
import { BsInfoCircle } from "react-icons/bs";
import { MdOutlineDelete } from "react-icons/md";

const BookSingleCard = ({ book }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition">
      {/* Image aur title ko clickable bana diya */}
      <Link to={`/books/${book._id}`}>
        <img
          src={book.image || "https://via.placeholder.com/200x300"}
          alt={book.title}
          className="w-full h-48 object-cover rounded"
        />
        <h2 className="mt-2 text-lg font-semibold">{book.title}</h2>
        <p className="text-gray-600 text-sm">{book.author}</p>
      </Link>

      {/* Optional icons row */}
      <div className="flex justify-between items-center mt-3 text-gray-500">
        <PiBookOpenTextLight size={20} />
        <BiUserCircle size={20} />
        <AiOutlineEdit size={20} />
        <BsInfoCircle size={20} />
        <MdOutlineDelete size={20} />
      </div>
    </div>
  );
};

export default BookSingleCard;
