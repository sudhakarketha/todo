
// import './App.css';
// import MilkEntryTable from './components/Milk/Pages/MilkEntryTable';

// function App() {
//   return (
//     <div className="App">
//       <MilkEntryTable/>
//     </div>
//   );
// }

// export default App;




// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import MilkEntryTable from './components/Milk/Pages/MilkEntryTable';
// import CreateMilkEntry from './components/Milk/Pages/CreateMilkEntry';

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<MilkEntryTable />} />
//         <Route path="/create" element={<CreateMilkEntry />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;





import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './components/auth/AuthContext';
import Register from './components/login/Register';
import LoginPage from './components/login/LoginPage';
import PrivateRoute from './components/auth/PrivateRoute';
import MilkEntryTable from './components/Milk/Pages/MilkEntryTable';
import CreateMilkEntry from './components/Milk/Pages/CreateMilkEntry';
import Dashboard from './components/Milk/Pages/Dashboard'; // Your secure page
import UserTable from './components/user/UserTable';
import UserForm from './components/user/UserForm';
import UserEditWrapper from './components/user/UserEditWrapper';

const App = () => (
  <Router>
    <AuthProvider>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<LoginPage />} />
         <Route path="/dashboard" element={<Dashboard />}/>
        <Route path="dashboard/milk" element={<MilkEntryTable />} />
        <Route path="/create" element={<CreateMilkEntry />} />
          <Route path="/users/create" element={<UserForm />} />
          <Route path="/users/edit/:id" element={<UserEditWrapper />} />


        <Route
          path="/MilkEntry"
          element={
            <PrivateRoute>
              <MilkEntryTable />
            </PrivateRoute>
          }
        />


       {/* <Route path="/dashboard" element={<Dashboard />}> */}
  <Route path="/milk" element={<MilkEntryTable />} />
  <Route path="users" element={<UserTable />} />
{/* </Route> */}


        <Route path="*" element={<LoginPage />} />
      </Routes>
    </AuthProvider>
  </Router>
);

export default App;






// // App.jsx

// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import { AuthProvider } from './components/auth/AuthContext';
// import PrivateRoute from './components/auth/PrivateRoute';
// import LoginPage from './components/login/LoginPage';
// import Register from './components/login/Register';
// import Dashboard from './components/Milk/Pages/Dashboard';
// import MilkEntryTable from './components/Milk/Pages/MilkEntryTable';
// import CreateMilkEntry from './components/Milk/Pages/CreateMilkEntry';

// const App = () => (
//   <Router>
//     <AuthProvider>
//       <Routes>
//         <Route path="/login" element={<LoginPage />} />
//         <Route path="/register" element={<Register />} />

//         {/* Protected dashboard route */}
//         <Route
//           path="/dashboard"
//           element={
//             <PrivateRoute>
//               <Dashboard />
//             </PrivateRoute>
//           }
//         />

//         {/* Optional protected subpages */}
//         <Route
//           path="/dashboard/milk"
//           element={
//             <PrivateRoute>
//               <MilkEntryTable />
//             </PrivateRoute>
//           }
//         />
//         <Route
//           path="/dashboard/create"
//           element={
//             <PrivateRoute>
//               <CreateMilkEntry />
//             </PrivateRoute>
//           }
//         />

//         {/* Default fallback */}
//         <Route path="*" element={<LoginPage />} />
//       </Routes>
//     </AuthProvider>
//   </Router>
// );

// export default App;
