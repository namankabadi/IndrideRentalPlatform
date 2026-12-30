// // src/context/AuthContext.js
// import React, { createContext, useState, useEffect } from 'react';
// import jwt_decode from 'jwt-decode'; // Importing jwt_decode as a named import

// const AuthContext = createContext();

// const AuthProvider = ({ children }) => {
//   const [authState, setAuthState] = useState({
//     isAuthenticated: false,
//     user: null,
//   });

//   useEffect(() => {
//     const token = localStorage.getItem('token');
//     if (token) {
//       const decoded = jwt_decode(token);
//       setAuthState({
//         isAuthenticated: true,
//         user: decoded,
//       });
//     }
//   }, []);

//   const login = (token) => {
//     const decoded = jwt_decode(token);
//     setAuthState({
//       isAuthenticated: true,
//       user: decoded,
//     });
//     localStorage.setItem('token', token);
//   };

//   const logout = () => {
//     setAuthState({
//       isAuthenticated: false,
//       user: null,
//     });
//     localStorage.removeItem('token');
//   };

//   return (
//     <AuthContext.Provider value={{ authState, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export { AuthContext, AuthProvider };
