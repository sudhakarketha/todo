// import React, { useState } from 'react';
// import {
//   TextField,
//   Button,
//   MenuItem,
//   Paper,
//   Typography,
//   Grid,
// } from '@mui/material';
// import axios from 'axios';

// const roles = ['ADMIN', 'USER'];

// const UserCreateForm = ({ onSuccess }) => {
//   const [formData, setFormData] = useState({
//     username: '',
//     email: '',
//     password: '',
//     role: '',
//   });

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');

//     try {
//       const token = localStorage.getItem('token');
//       await axios.post('http://localhost:8080/api/users/', formData, {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });
//       if (onSuccess) onSuccess(); // callback to refresh table
//       setFormData({ username: '', email: '', password: '', role: 'USER' });
//     } catch (err) {
//       console.error(err);
//       setError('Failed to create user.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//    <Paper style={{ padding: 16, marginBottom: 24 }}>
//   <Typography variant="h6" gutterBottom>
//     Create User
//   </Typography>
//   <form onSubmit={handleSubmit}>
//     <Grid container spacing={2}>
//       {/* Column 1 */}
//       <Grid item xs={12} md={6}>
//         <Grid container spacing={2} direction="column">
//           <Grid item>
//             <TextField
//               label="Username"
//               name="username"
//               value={formData.username}
//               onChange={handleChange}
//               fullWidth
//               required
//             />
//           </Grid>
//           <Grid item>
//             <TextField
//               label="Email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               fullWidth
//               required
//               type="email"
//             />
//           </Grid>
//         </Grid>
//       </Grid>

//       {/* Column 2 */}
//       <Grid item xs={12} md={6}>
//         <Grid container spacing={2} direction="column">
//           <Grid item>
//             <TextField
//               label="Password"
//               name="password"
//               value={formData.password}
//               onChange={handleChange}
//               fullWidth
//               required
//               type="password"
//             />
//           </Grid>
//           <Grid item>
//             <TextField
//               label="Role"
//               name="role"
//               select
//               value={formData.role}
//               onChange={handleChange}
//               fullWidth
//               required
//             >
//               {roles.map((role) => (
//                 <MenuItem key={role} value={role}>
//                   {role}
//                 </MenuItem>
//               ))}
//             </TextField>
//           </Grid>
//         </Grid>
//       </Grid>

//       {/* Submit Button */}
//       <Grid item xs={12}>
//         <Button type="submit" variant="contained" color="primary" disabled={loading}>
//           {loading ? 'Creating...' : 'Create User'}
//         </Button>
//         {error && (
//           <Typography color="error" style={{ marginTop: 8 }}>
//             {error}
//           </Typography>
//         )}
//       </Grid>
//     </Grid>
//   </form>
// </Paper>

//   );
// };

// export default UserCreateForm;










// import React, { useState } from 'react';
// import {
//   TextField,
//   Button,
//   MenuItem,
//   Paper,
//   Typography,
//   Grid,
// } from '@mui/material';
// import axios from 'axios';

// const roles = ['ADMIN', 'USER'];

// const UserCreateForm = ({ onSuccess }) => {
//   const [formData, setFormData] = useState({
//     username: '',
//     email: '',
//     password: '',
//     role: 'USER',
//   });

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     setLoading(true);
// //     setError('');

// //     try {
// //       const token = localStorage.getItem('token');
// //       await axios.post('http://localhost:8080/api/users/', formData, {
// //         headers: {
// //           Authorization: `Bearer ${token}`,
// //         },
// //       });
// //       if (onSuccess) onSuccess();
// //       setFormData({ username: '', email: '', password: '', role: 'USER' });
// //     } catch (err) {
// //       console.error(err);
// //       setError('Failed to create user.');
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// const handleSubmit = async (e) => {
//   e.preventDefault();
//   setLoading(true);
//   setError('');

//   try {
//     const token = localStorage.getItem('token');
//     await axios.post('http://localhost:8080/api/users/', formData, {
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     });
//     if (onSuccess) onSuccess();
//     setFormData({ username: '', email: '', password: '', role: 'USER' });
//   } catch (err) {
//     console.error(err);

//     if (
//       err.response &&
//       err.response.status === 409 // assuming backend sends 409 for duplicate username
//     ) {
//       setError('This username already exists.');
//     } else if (
//       err.response &&
//       err.response.data &&
//       typeof err.response.data === 'string' &&
//       err.response.data.toLowerCase().includes('username')
//     ) {
//       setError('This username already exists.');
//     } else {
//       setError('Failed to create user.');
//     }
//   } finally {
//     setLoading(false);
//   }
// };


//   return (
//     <Paper style={{ padding: 16, marginBottom: 24 }}>
//       <Typography variant="h6" gutterBottom>
//         Create User
//       </Typography>
//       <form onSubmit={handleSubmit}>
//         <Grid container spacing={2} direction="column">
//           <Grid item>
//             <TextField
//               label="Username"
//               name="username"
//               value={formData.username}
//               onChange={handleChange}
//               fullWidth
//               required
//             />
//           </Grid>
//           <Grid item>
//             <TextField
//               label="Email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               fullWidth
//               required
//               type="email"
//             />
//           </Grid>
//           <Grid item>
//             <TextField
//               label="Password"
//               name="password"
//               value={formData.password}
//               onChange={handleChange}
//               fullWidth
//               required
//               type="password"
//             />
//           </Grid>
//           <Grid item>
//             <TextField
//               label="Role"
//               name="role"
//               select
//               value={formData.role}
//               onChange={handleChange}
//               fullWidth
//               required
//             >
//               {roles.map((role) => (
//                 <MenuItem key={role} value={role}>
//                   {role}
//                 </MenuItem>
//               ))}
//             </TextField>
//           </Grid>
//           <Grid item>
//             <Button type="submit" variant="contained" color="primary" disabled={loading}>
//               {loading ? 'Creating...' : 'Create User'}
//             </Button>
//           </Grid>
//           {error && (
//             <Grid item>
//               <Typography color="error">{error}</Typography>
//             </Grid>
//           )}
//         </Grid>
//       </form>
//     </Paper>
//   );
// };

// export default UserCreateForm;








import React, { useState, useEffect } from 'react';
import {
  TextField,
  Button,
  MenuItem,
  Paper,
  Typography,
  Grid,
} from '@mui/material';
import axios from 'axios';

const roles = ['ADMIN', 'USER'];

const UserCreateForm = ({ onSuccess, userToEdit = null, isEditMode = false }) => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    role: 'USER',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEditMode && userToEdit) {
      setFormData({
        username: userToEdit.username || '',
        email: userToEdit.email || '',
        password: '', // Leave blank, update only if user sets new password
        role: userToEdit.role || 'USER',
      });
    }
  }, [isEditMode, userToEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const token = localStorage.getItem('token');
      const headers = { Authorization: `Bearer ${token}` };

      if (isEditMode && userToEdit?.id) {
        // Update user
        await axios.put(`http://localhost:8080/api/users/${userToEdit.id}`, formData, { headers });
      } else {
        // Create user
        await axios.post('http://localhost:8080/api/users/', formData, { headers });
      }

      if (onSuccess) onSuccess();
      setFormData({ username: '', email: '', password: '', role: 'USER' });
    } catch (err) {
      console.error(err);

      if (err.response && err.response.status === 409) {
        setError('This username already exists.');
      } else if (
        err.response &&
        err.response.data &&
        typeof err.response.data === 'string' &&
        err.response.data.toLowerCase().includes('username')
      ) {
        setError('This username already exists.');
      } else {
        setError(isEditMode ? 'Failed to update user.' : 'Failed to create user.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper style={{ padding: 16, marginBottom: 24 }}>
      <Typography variant="h6" gutterBottom>
        {isEditMode ? 'Edit User' : 'Create User'}
      </Typography>
      <form onSubmit={handleSubmit}>
        <Grid container spacing={2} direction="column">
          <Grid item>
            <TextField
              label="Username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              fullWidth
              required
              disabled={isEditMode} // Disable editing username
            />
          </Grid>
          <Grid item>
            <TextField
              label="Email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              fullWidth
              required
              type="email"
            />
          </Grid>
          <Grid item>
            <TextField
              label="Password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              fullWidth
              type="password"
              required={!isEditMode} // Required only during creation
              placeholder={isEditMode ? 'Leave blank to keep current password' : ''}
            />
          </Grid>
          <Grid item>
            <TextField
              label="Role"
              name="role"
              select
              value={formData.role}
              onChange={handleChange}
              fullWidth
              required
            >
              {roles.map((role) => (
                <MenuItem key={role} value={role}>
                  {role}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item>
            <Button type="submit" variant="contained" color="primary" disabled={loading}>
              {loading ? (isEditMode ? 'Updating...' : 'Creating...') : isEditMode ? 'Update User' : 'Create User'}
            </Button>
          </Grid>
          {error && (
            <Grid item>
              <Typography color="error">{error}</Typography>
            </Grid>
          )}
        </Grid>
      </form>
    </Paper>
  );
};

export default UserCreateForm;









// import React, { useState, useEffect } from 'react';
// import {
//   TextField,
//   Button,
//   MenuItem,
//   Paper,
//   Typography,
//   Grid,
// } from '@mui/material';
// import axios from 'axios';
// import { useParams, useNavigate } from 'react-router-dom';

// const roles = ['ADMIN', 'USER'];

// const UserCreateForm = ({ onSuccess }) => {
//   const { id } = useParams();
//   const isEditMode = !!id;
//   const [formData, setFormData] = useState({
//     username: '',
//     email: '',
//     password: '',
//     role: 'USER',
//   });

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchUser = async () => {
//       if (!isEditMode) return;
//       try {
//         const token = localStorage.getItem('token');
//         const { data } = await axios.get(`http://localhost:8080/api/users/${id}`, {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         setFormData({
//           username: data.username || '',
//           email: data.email || '',
//           password: '',
//           role: data.role || 'USER',
//         });
//       } catch (err) {
//         console.error('Failed to fetch user for editing:', err);
//       }
//     };
//     fetchUser();
//   }, [id, isEditMode]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');

//     try {
//       const token = localStorage.getItem('token');
//       const headers = { Authorization: `Bearer ${token}` };

//       const payload = { ...formData };
//       if (!payload.password) delete payload.password;

//       if (isEditMode) {
//         await axios.put(`http://localhost:8080/api/users/${id}`, payload, { headers });
//       } else {
//         await axios.post(`http://localhost:8080/api/users/`, payload, { headers });
//       }

//       if (onSuccess) onSuccess();
//       navigate('/users');
//     } catch (err) {
//       console.error(err);
//       if (err.response?.status === 409 || err.response?.data?.toLowerCase().includes('username')) {
//         setError('This username already exists.');
//       } else {
//         setError(isEditMode ? 'Failed to update user.' : 'Failed to create user.');
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Paper style={{ padding: 16, marginBottom: 24 }}>
//       <Typography variant="h6" gutterBottom>
//         {isEditMode ? 'Edit User' : 'Create User'}
//       </Typography>
//       <form onSubmit={handleSubmit}>
//         <Grid container spacing={2} direction="column">
//           <Grid item>
//             <TextField
//               label="Username"
//               name="username"
//               value={formData.username}
//               onChange={handleChange}
//               fullWidth
//               required
//               disabled={isEditMode}
//             />
//           </Grid>
//           <Grid item>
//             <TextField
//               label="Email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               fullWidth
//               required
//               type="email"
//             />
//           </Grid>
//           <Grid item>
//             <TextField
//               label="Password"
//               name="password"
//               value={formData.password}
//               onChange={handleChange}
//               fullWidth
//               type="password"
//               required={!isEditMode}
//               placeholder={isEditMode ? 'Leave blank to keep current password' : ''}
//             />
//           </Grid>
//           <Grid item>
//             <TextField
//               label="Role"
//               name="role"
//               select
//               value={formData.role}
//               onChange={handleChange}
//               fullWidth
//               required
//             >
//               {roles.map((role) => (
//                 <MenuItem key={role} value={role}>
//                   {role}
//                 </MenuItem>
//               ))}
//             </TextField>
//           </Grid>
//           <Grid item>
//             <Button type="submit" variant="contained" color="primary" disabled={loading}>
//               {loading ? (isEditMode ? 'Updating...' : 'Creating...') : isEditMode ? 'Update User' : 'Create User'}
//             </Button>
//           </Grid>
//           {error && (
//             <Grid item>
//               <Typography color="error">{error}</Typography>
//             </Grid>
//           )}
//         </Grid>
//       </form>
//     </Paper>
//   );
// };

// export default UserCreateForm;
