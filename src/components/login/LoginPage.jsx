// // src/components/Login/LoginPage.jsx
// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// const LoginPage = () => {
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const navigate = useNavigate();

//   const handleLogin = (e) => {
//     e.preventDefault();
//     // Replace with real authentication logic
//     if (username === 'admin' && password === 'admin') {
//       localStorage.setItem('authenticated', 'true');
//       navigate('/');
//     } else {
//       alert('Invalid username or password');
//     }
//   };

//   return (
//     <div style={{ padding: '50px', maxWidth: '400px', margin: 'auto' }}>
//       <h2>Login</h2>
//       <form onSubmit={handleLogin}>
//         <div style={{ marginBottom: '15px' }}>
//           <label>Username:</label><br />
//           <input
//             type="text"
//             value={username}
//             onChange={(e) => setUsername(e.target.value)}
//             required
//             style={{ width: '100%', padding: '8px' }}
//           />
//         </div>
//         <div style={{ marginBottom: '15px' }}>
//           <label>Password:</label><br />
//           <input
//             type="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//             style={{ width: '100%', padding: '8px' }}
//           />
//         </div>
//         <button type="submit" style={{ padding: '10px 20px' }}>Login</button>
//       </form>
//     </div>
//   );
// };

// export default LoginPage;



import React, { useState } from 'react';
import { Button, TextField, Box, Typography, Container } from '@mui/material';
import axios from 'axios';
import { useAuth } from '../auth/AuthContext';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

const Login = () => {
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // const handleLogin = async () => {
  //   try {
  //     const res = await axios.post('http://localhost:8080/api/auth/login', {
  //       username,
  //       password,
  //     });

  //        console.log('Login response:', res.data); 

  //     const token = res.data.token;
  //      const role = res.data.role;

  //     if (token && role) {
  //       login(token, role);
  //       setError('');
  //       navigate('/dashboard');
  //       console.log(role)
  //       console.log(token)
  //     } else {
  //       setError('Token not received');
  //     }
  //   } catch {
  //     setError('Login failed. Please check your userName and password.');
  //   }
  // };




  
const handleLogin = async () => {
  try {
    const res = await axios.post('http://localhost:8080/api/auth/login', {
      username,
      password,
    });

    const token = res.data.token;

    if (token) {
      const decoded = jwtDecode(token);
      console.log('Decoded token:', decoded); // See full structure

       const id = decoded.id 
      const username = decoded.username 
      const email = decoded.email;

      // console.log('User Details:');
      // console.log('ID:', id);
      // console.log('Name:', name);
      // console.log('Email:', email);

      console.log('User Details:', { id, username, email});

      // You may need to adjust the key based on your backend's JWT structure
      const role = decoded.role || decoded.authorities?.[0]?.authority || 'user';

      login(token, role); // pass both token and role
      setError('');
      navigate('/dashboard');
    } else {
      setError('Token not received');
    }
  } catch (err) {
    console.error('Login error:', err);
    setError('Login failed. Please check your userName and password.');
  }
};


  const handleRegister = () => {
    navigate('/register');
  };

  return (
    <Container maxWidth="xs">
      <Box sx={{ mt: 8 }}>
        <Typography variant="h4" gutterBottom>
          Login
        </Typography>
        <TextField
          label="UserName"
          fullWidth
          margin="normal"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <TextField
          label="Password"
          type="password"
          fullWidth
          margin="normal"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <Typography color="error">{error}</Typography>}
        <Button variant="contained" fullWidth sx={{ mt: 2 }} onClick={handleLogin}>
          Login
        </Button>
         <Button
          variant="outlined"
          fullWidth
          sx={{ mt: 1 }}
          onClick={handleRegister}
        >
          Register
        </Button>
      </Box>
    </Container>
  );
};

export default Login;
