import { AiOutlineClose } from 'react-icons/ai';
import { PiBookOpenTextLight } from 'react-icons/pi';
import { BiUserCircle } from 'react-icons/bi';

const BookModal = ({ book, onClose }) => {
  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center"
      onClick={onClose}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="w-[600px] max-w-full max-h-[80vh] bg-white rounded-xl p-6 flex flex-col relative shadow-xl overflow-y-auto"
      >
        {/* Close Button */}
        <AiOutlineClose
          className="absolute top-4 right-4 text-3xl text-red-600 cursor-pointer hover:text-red-800 transition-colors"
          onClick={onClose}
        />

        {/* Publish Year Badge */}
        <span className="absolute top-4 left-4 px-3 py-1 bg-red-200 text-red-800 rounded-full font-semibold text-sm">
          {book.publishYear}
        </span>

        {/* Book ID */}
        <p className="text-gray-400 text-xs mt-2 truncate">{book._id}</p>

        {/* Title */}
        <div className="flex items-center gap-2 mt-4">
          <PiBookOpenTextLight className="text-red-400 text-2xl" />
          <h2 className="text-lg font-semibold text-gray-800">{book.title}</h2>
        </div>

        {/* Author */}
        <div className="flex items-center gap-2 mt-2">
          <BiUserCircle className="text-red-400 text-xl" />
          <p className="text-gray-600">{book.author}</p>
        </div>

        {/* Modal Content */}
        <div className="mt-4 text-gray-700 space-y-2">
          <p className="font-medium text-gray-800">Description:</p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Magni quia
            voluptatum sint. Nisi impedit libero eveniet cum vitae qui expedita
            necessitatibus assumenda laboriosam, facilis iste cumque a pariatur
            nesciunt cupiditate voluptas? Quis atque earum voluptate dolor nisi
            dolorum est? Deserunt placeat cumque quo dicta architecto, dolore
            vitae voluptate sequi repellat!
          </p>
        </div>
      </div>
    </div>
  );
};

export default BookModal;
