import React from 'react';
import { ToastContainer } from 'react-toastify';

import ChatPage from './Chat/ChatPage.jsx';
import Nav from './common/Nav.jsx';

const App = () => (
  <>
    <div className="d-flex flex-column h-100">
      <Nav />
      <ChatPage />
    </div>
    <ToastContainer
      position="top-right"
      autoClose={5000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="light"
    />
  </>
);

export default App;
