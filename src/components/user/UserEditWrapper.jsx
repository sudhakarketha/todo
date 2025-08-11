// import React, { useEffect, useState } from 'react';
// import { useParams } from 'react-router-dom';
// import axios from 'axios';
// import UserCreateForm from './UserCreateForm';
// import { CircularProgress, Typography } from '@mui/material';

// const UserEditWrapper = () => {
//   const { id } = useParams();
//   const [userToEdit, setUserToEdit] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');

//   useEffect(() => {
//     const fetchUser = async () => {
//       try {
//         const token = localStorage.getItem('token');
//         const res = await axios.get(`http://localhost:8080/api/users/${id}`, {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });
//         setUserToEdit(res.data); // Adjust if API wraps user in `data.user`
//       } catch (err) {
//         console.error('Failed to fetch user:', err);
//         setError('Failed to load user data.');
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchUser();
//   }, [id]);

//   if (loading) return <CircularProgress />;
//   if (error) return <Typography color="error">{error}</Typography>;

//   return<UserCreateForm isEditMode={true} userToEdit={userToEdit} />;

// };

// export default UserEditWrapper;








import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import UserCreateForm from './UserCreateForm';
import { CircularProgress, Typography, Box } from '@mui/material';

const UserEditWrapper = () => {
  const { id } = useParams();
  const [userToEdit, setUserToEdit] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get(`http://localhost:8080/api/users/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setUserToEdit(res.data); // Update this if API response is wrapped like { user: { ... } }
      } catch (err) {
        console.error('Failed to fetch user:', err);
        setError('Failed to load user data.');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchUser();
    } else {
      setError('Invalid user ID.');
      setLoading(false);
    }
  }, [id]);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Typography color="error" align="center">
        {error}
      </Typography>
    );
  }

  return <UserCreateForm isEditMode={true} userToEdit={userToEdit} />;
};

export default UserEditWrapper;
