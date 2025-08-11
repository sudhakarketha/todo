// // src/pages/Dashboard.jsx
// import React from 'react';
// import { Box, Drawer, List, ListItemButton, ListItemText } from '@mui/material';
// import { useAuth } from '../../../components/auth/AuthContext';
// import { Outlet, useNavigate } from 'react-router-dom';

// const Dashboard = () => {
//   const { role } = useAuth();
//   const navigate = useNavigate();

//   return (
//     <Box display="flex">
//       <Drawer
//         variant="permanent"
//         sx={{
//           width: 240,
//           flexShrink: 0,
//           [`& .MuiDrawer-paper`]: { width: 240, boxSizing: 'border-box' },
//         }}
//       >
//         <List>
//           {role === 'ADMIN' && (
//             <ListItemButton onClick={() => navigate('/dashboard/users')}>
//               <ListItemText primary="Users" />
//             </ListItemButton>
//           )}
//           <ListItemButton onClick={() => navigate('/dashboard/milk-entries')}>
//             <ListItemText primary="Milk" />
//           </ListItemButton>
//         </List>
//       </Drawer>
//       <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
//         <Outlet /> {/* This will render the child routes */}
//       </Box>
//     </Box>
//   );
// };

// export default Dashboard;






import React, { useState } from 'react';
import { Box, Drawer, List, ListItem, ListItemText, Typography } from '@mui/material';
import MilkEntryTable from './MilkEntryTable';
import UserTable from '../../user/UserTable';
import { useAuth } from '../../../components/auth/AuthContext';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState(''); // default to milk
  const { role } = useAuth(); // <-- get role directly
   const navigate = useNavigate();

   console.log('Current user role:', role);
  const renderContent = () => {
    switch (activeTab) {
      case 'milk':
        return <MilkEntryTable />;
      case 'users':
        return <UserTable />;
      default:
        return <Typography>Select a tab</Typography>;
    }
  };

   const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === 'milk') {
      navigate(`${tab}`); // <-- navigate to the milk route
    }
    //  if (tab === 'users') {
    //   navigate(`${tab}`); // <-- navigate to the milk route
    // }
  };

  return (
    <Box sx={{ display: 'flex' }}>
      {/* Sidebar */}
      <Drawer
        variant="permanent"
        anchor="left"
        sx={{
          width: 240,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: { width: 240, boxSizing: 'border-box' },
        }}
      >
        <List>
          {/* Show "Users" tab only for admin */}
          {role === 'ADMIN' && (
            <ListItem button onClick={() => handleTabChange('users')}>
              <ListItemText primary="Users" />
            </ListItem>
          )}

          {/* Show "Milk" tab for everyone */}
          <ListItem button onClick={() => handleTabChange('milk')}>
            <ListItemText primary="Milk" />
          </ListItem>
        </List>
      </Drawer>

      {/* Main Content */}
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        {renderContent()}
      </Box>
    </Box>
  );
};

export default Dashboard;







// import React from 'react';
// import { Box, Drawer, List, ListItem, ListItemText } from '@mui/material';
// import { Outlet, useNavigate } from 'react-router-dom';
// import { useAuth } from '../../../components/auth/AuthContext';

// const Dashboard = () => {
//   const { role } = useAuth();
//   const navigate = useNavigate();

//   return (
//     <Box sx={{ display: 'flex' }}>
//       {/* Sidebar */}
//       <Drawer
//         variant="permanent"
//         anchor="left"
//         sx={{
//           width: 240,
//           flexShrink: 0,
//           [`& .MuiDrawer-paper`]: { width: 240, boxSizing: 'border-box' },
//         }}
//       >
//         <List>
//           {role === 'ADMIN' && (
//             <ListItem button onClick={() => navigate('/dashboard/users')}>
//               <ListItemText primary="Users" />
//             </ListItem>
//           )}
//           <ListItem button onClick={() => navigate('/dashboard/milk')}>
//             <ListItemText primary="Milk" />
//           </ListItem>
//         </List>
//       </Drawer>

//       {/* Main Content */}
//       <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
//         <Outlet />
//       </Box>
//     </Box>
//   );
// };

// export default Dashboard;
