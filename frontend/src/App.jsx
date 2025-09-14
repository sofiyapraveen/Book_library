// import React from 'react';
// import { Routes, Route } from 'react-router-dom';
// import Home from './pages/Home';
// import CreateBook from './pages/CreateBooks';
// import ShowBook from './pages/ShowBook';
// import EditBook from './pages/EditBook';
// import DeleteBook from './pages/DeleteBook';
// import BooksPage from './components/home/BooksPage';

// // 👇 Login, Signup aur BooksTable import karo
// import Login from './pages/Login';
// import Signup from './pages/Signup';
// import BooksTable from './components/home/BooksTable';
// import BookDetail from './components/home/BookDetail';


// const App = () => {
//   return (
//     <Routes>
//       {/* Existing routes */}
//       <Route path='/' element={<Home />} />
//       <Route path='/books/create' element={<CreateBook />} />
//       <Route path='/books/details/:id' element={<ShowBook />} />
//       <Route path='/books/edit/:id' element={<EditBook />} />
//       <Route path='/books/delete/:id' element={<DeleteBook />} />

//       {/* 👇 Login, Signup & BooksTable routes */}
//       <Route path='/login' element={<Login />} />
//       <Route path='/signup' element={<Signup />} />
//       <Route path='/BooksTable' element={<BooksTable />} />
//       <Route path='/books' element={<BooksPage />} />
//       <Route path='/books/:id' element={<BookDetail />} />



//     </Routes>
//   );
// };

// export default App;


import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import CreateBook from './pages/CreateBooks';
import ShowBook from './pages/ShowBook';
import EditBook from './pages/EditBook';
import DeleteBook from './pages/DeleteBook';
import BooksPage from './components/home/BooksPage';
import Login from './pages/Login';
import Signup from './pages/Signup';
import BooksTable from './components/home/BooksTable';
import BookDetail from './components/home/BookDetail';
import Layout from './components/Layout'; // 👈 Layout import

const App = () => {
  return (
    <Routes>
      {/* Layout ke andar sare main routes */}
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/books/create" element={<CreateBook />} />
        <Route path="/books/details/:id" element={<ShowBook />} />
        <Route path="/books/edit/:id" element={<EditBook />} />
        <Route path="/books/delete/:id" element={<DeleteBook />} />
        <Route path="/BooksTable" element={<BooksTable />} />
        <Route path="/books" element={<BooksPage />} />
        <Route path="/books/:id" element={<BookDetail />} />
      </Route>

      {/* Login & Signup alag rakhna hai (without Layout) */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
    </Routes>
  );
};

export default App;
