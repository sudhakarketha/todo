// // import React, { useState } from 'react';
// // import axios from 'axios';
// // import { useNavigate } from 'react-router-dom';

// // const API_URL = 'http://localhost:8080/api/milk-entries/';

// // const CreateMilkEntry = () => {
// //     const [form, setForm] = useState({
// //         customerName: '',
// //         milkType: '',
// //         quantity: '',
// //         rate: '',
// //         entryDate: ''
// //     });

// //     const navigate = useNavigate();

// //     const today = new Date().toISOString().split('T')[0];

// //     const handleChange = e => {
// //         setForm({ ...form, [e.target.name]: e.target.value });
// //     };
// //     const isFormValid = () => {
// //         return (
// //             form.customerName.trim() !== '' &&
// //             form.milkType.trim() !== '' &&
// //             form.quantity !== '' &&
// //             form.rate !== '' &&
// //             form.entryDate !== ''
// //         );
// //     };



// //     const handleSubmit = async e => {
// //         e.preventDefault();
// //         if (!isFormValid()) return;
// //         await axios.post(API_URL, form);
// //         navigate('/');
// //     };

// //     return (
// //         <div style={{ padding: '20px' }}>
// //             <h2>Add Milk Entry</h2>
// //             <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', maxWidth: '300px', gap: '10px' }}>
// //                 <input
// //                     type="text"
// //                     name="customerName"
// //                     placeholder="Customer Name"
// //                     value={form.customerName}
// //                     onChange={handleChange}
// //                     required
// //                 />
// //                 <input
// //                     type="text"
// //                     name="milkType"
// //                     placeholder="Milk Type"
// //                     value={form.milkType}
// //                     onChange={handleChange}
// //                     required
// //                 />
// //                 <input
// //                     type="number"
// //                     name="quantity"
// //                     placeholder="Quantity"
// //                     value={form.quantity}
// //                     onChange={handleChange}
// //                     required
// //                 />
// //                 <input
// //                     type="number"
// //                     name="rate"
// //                     placeholder="Rate"
// //                     value={form.rate}
// //                     onChange={handleChange}
// //                     required
// //                 />
// //                 <input
// //                     type="date"
// //                     name="entryDate"
// //                     value={form.entryDate}
// //                     max={today}
// //                     onChange={handleChange}
// //                     required
// //                 />
// //                 <button
// //                     type="submit"
// //                     disabled={!isFormValid()}
// //                 >
// //                     Add
// //                 </button>
// //             </form>

// //         </div>
// //     );
// // };

// // export default CreateMilkEntry;







// // import React, { useEffect, useState } from 'react';
// // import axios from 'axios';
// // import { useLocation, useNavigate } from 'react-router-dom';

// // const API_URL = 'http://localhost:8080/api/milk-entries/';

// // const CreateMilkEntry = () => {
// //   const navigate = useNavigate();
// //   const location = useLocation();

// //   const editingEntry = location.state?.entry || null;

// //   const [form, setForm] = useState({
// //     customerName: '',
// //     milkType: '',
// //     quantity: '',
// //     rate: '',
// //     entryDate: ''
// //   });

// //   const today = new Date().toISOString().split('T')[0];

// //   useEffect(() => {
// //     if (editingEntry) {
// //       setForm(editingEntry);
// //     }
// //   }, [editingEntry]);

// //   const handleChange = (e) => {
// //     setForm({ ...form, [e.target.name]: e.target.value });
// //   };

// //   const isFormValid = () => {
// //     return (
// //       form.customerName.trim() !== '' &&
// //       form.milkType.trim() !== '' &&
// //       form.quantity !== '' &&
// //       form.rate !== '' &&
// //       form.entryDate !== ''
// //     );
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     if (!isFormValid()) return;

// //     const calculatedAmount = parseFloat(form.quantity) * parseFloat(form.rate);

// //     const payload = {
// //       ...form,
// //       amount: calculatedAmount
// //     };

// //     try {
// //       if (editingEntry) {
// //         // await axios.put(`${API_URL}${editingEntry.id}`, form);
// //         await axios.put(`${API_URL}${editingEntry.id}`, payload);
// //         alert('Entry updated successfully');
// //       } else {
// //         // await axios.post(API_URL, form);
// //         await axios.post(API_URL, payload);
// //         alert('Entry added successfully');
// //       }
// //       navigate('/');
// //     } catch (error) {
// //       console.error('Submit failed:', error);
// //       alert('Failed to submit entry');
// //     }
// //   };

// //   const calculatedAmount = form.quantity && form.rate
// //   ? (parseFloat(form.quantity) * parseFloat(form.rate)).toFixed(2)
// //   : '';

// //   return (
// //     <div style={{ padding: '20px' }}>
// //       <h2>{editingEntry ? 'Edit' : 'Add'} Milk Entry</h2>
// //       <form
// //         onSubmit={handleSubmit}
// //         style={{ display: 'flex', flexDirection: 'column', maxWidth: '300px', gap: '10px' }}
// //       >
// //         <input
// //           type="text"
// //           name="customerName"
// //           placeholder="Customer Name"
// //           value={form.customerName}
// //           onChange={handleChange}
// //           required
// //         />
// //         <input
// //           type="text"
// //           name="milkType"
// //           placeholder="Milk Type"
// //           value={form.milkType}
// //           onChange={handleChange}
// //           required
// //         />
// //         <input
// //           type="number"
// //           name="quantity"
// //           placeholder="Quantity"
// //           value={form.quantity}
// //           onChange={handleChange}
// //           required
// //         />
// //         <input
// //           type="number"
// //           name="rate"
// //           placeholder="Rate"
// //           value={form.rate}
// //           onChange={handleChange}
// //           required
// //         />
// //         <input
// //           type="date"
// //           name="entryDate"
// //           value={form.entryDate}
// //           max={today}
// //           onChange={handleChange}
// //           required
// //         />
// //          <input
// //           type="text"
// //           name="amount"
// //           placeholder="Amount"
// //           value={calculatedAmount}
// //           readOnly
// //         />
// //         <button type="submit" disabled={!isFormValid()}>
// //           {editingEntry ? 'Update' : 'Add'}
// //         </button>
// //       </form>
// //     </div>
// //   );
// // };

// // export default CreateMilkEntry;










import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../components/auth/AuthContext';

const API_URL = 'http://localhost:8080/api/milk-entries/';

const CreateMilkEntry = () => {
   const { token } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const editingEntry = location.state?.entry;

  const [form, setForm] = useState({
    customerName: '',
    milkType: '',
    quantity: '',
    rate: '',
    entryDate: ''
  });

  const today = new Date().toISOString().split('T')[0];

  // useEffect(() => {
  //   if (editingEntry) {
  //     setForm(editingEntry);
  //   }
  // }, [editingEntry]);


   useEffect(() => {
    if (editingEntry) {
      setForm({
        customerName: editingEntry.customerName || '',
        milkType: editingEntry.milkType || '',
        quantity: editingEntry.quantity || '',
        rate: editingEntry.rate || '',
        entryDate: editingEntry.entryDate || ''
      });
    }
  }, [editingEntry]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const isFormValid = () => {
    return (
      form.customerName.trim() !== '' &&
      form.milkType.trim() !== '' &&
      form.quantity !== '' &&
      form.rate !== '' &&
      form.entryDate !== ''
    );
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   if (!isFormValid()) return;

  //   const calculatedAmount = parseFloat(form.quantity) * parseFloat(form.rate);

  //   const payload = {
  //     ...form,
  //     amount: calculatedAmount
  //   };

  //   try {
  //     if (editingEntry) {
  //       await axios.put(`${API_URL}${editingEntry.id}`, payload);
  //       alert('Entry updated successfully');
  //     } else {
  //       await axios.post(API_URL, payload);
  //       alert('Entry added successfully');
  //     }
  //     navigate('/');
  //   } catch (error) {
  //     console.error('Submit failed:', error);
  //     alert('Failed to submit entry');
  //   }
  // };



   const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid()) return;

    const payload = {
      ...form,
      quantity: parseFloat(form.quantity),
      rate: parseFloat(form.rate),
      amount: parseFloat(calculatedAmount)
    };

    try {
      if (editingEntry) {
        // EDIT mode
        await axios.put(`${API_URL}${editingEntry.id}`, payload, {
          headers: { Authorization: `Bearer ${token}` }
        });
        alert('Entry updated successfully');
      } else {
        // CREATE mode
        await axios.post(API_URL, payload, {
          headers: { Authorization: `Bearer ${token}` }
        });
        alert('Entry created successfully');
      }

      // ✅ Redirect to list page
      navigate('/dashboard/milk');

       setTimeout(() => {
      console.log('Redirected to:', window.location.href);
    }, 0);
    } catch (err) {
      console.error(err);
      alert('Failed to save entry');
    }
  };




  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   try {
  //     if (editingEntry) {
  //       // EDIT mode
  //       await axios.put(`${API_URL}${editingEntry.id}`, form, {
  //         headers: { Authorization: `Bearer ${token}` }
  //       });
  //       alert('Entry updated successfully');
  //     } else {
  //       // CREATE mode
  //       await axios.post(API_URL, form, {
  //         headers: { Authorization: `Bearer ${token}` }
  //       });
  //       alert('Entry created successfully');
  //     }
  //     navigate('/'); // Go back to the list
  //   } catch (err) {
  //     console.error(err);
  //     alert('Failed to save entry');
  //   }
  // };

  const calculatedAmount = form.quantity && form.rate
    ? (parseFloat(form.quantity) * parseFloat(form.rate)).toFixed(2)
    : '';

  return (
    <div style={{ padding: '20px' }}>
      <h2>{editingEntry ? 'Edit Milk Entry' : 'Add Milk Entry'} Milk Entry</h2>
      <form
        onSubmit={handleSubmit}
        style={{ display: 'flex', flexDirection: 'column', maxWidth: '300px', gap: '10px' }}
      >
        <input
          type="text"
          name="customerName"
          placeholder="Customer Name"
          value={form.customerName}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="milkType"
          placeholder="Milk Type"
          value={form.milkType}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={form.quantity}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="rate"
          placeholder="Rate"
          value={form.rate}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          name="entryDate"
          value={form.entryDate}
          max={today}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="amount"
          placeholder="Amount"
          value={calculatedAmount}
          readOnly
        />
        <button type="submit" disabled={!isFormValid()}>
          {editingEntry ? 'Update' : 'Add'}
        </button>
      </form>
    </div>
  );
};

export default CreateMilkEntry;









// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import { useLocation, useNavigate } from 'react-router-dom';
// import { useAuth } from '../../../components/auth/AuthContext';

// const API_URL = 'http://localhost:8080/api/milk-entries/';

// const CreateMilkEntry = () => {
//   const { token } = useAuth();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const editingEntry = location.state?.entry || null;

//   const [form, setForm] = useState({
//     customerName: '',
//     milkType: '',
//     quantity: '',
//     rate: '',
//     entryDate: ''
//   });

//   useEffect(() => {
//     if (editingEntry) {
//       setForm(editingEntry); // Load values into form
//     }
//   }, [editingEntry]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm(prev => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       if (editingEntry) {
//         // EDIT mode
//         await axios.put(`${API_URL}${editingEntry.id}`, form, {
//           headers: { Authorization: `Bearer ${token}` }
//         });
//         alert('Entry updated successfully');
//       } else {
//         // CREATE mode
//         await axios.post(API_URL, form, {
//           headers: { Authorization: `Bearer ${token}` }
//         });
//         alert('Entry created successfully');
//       }
//       navigate('/'); // Go back to the list
//     } catch (err) {
//       console.error(err);
//       alert('Failed to save entry');
//     }
//   };

//   return (
//     <div style={{ padding: '20px' }}>
//       <h2>{editingEntry ? 'Edit Milk Entry' : 'Create Milk Entry'}</h2>
//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           name="customerName"
//           placeholder="Customer Name"
//           value={form.customerName}
//           onChange={handleChange}
//           required
//         /><br />

//         <input
//           type="text"
//           name="milkType"
//           placeholder="Milk Type"
//           value={form.milkType}
//           onChange={handleChange}
//           required
//         /><br />

//         <input
//           type="number"
//           name="quantity"
//           placeholder="Quantity"
//           value={form.quantity}
//           onChange={handleChange}
//           required
//         /><br />

//         <input
//           type="number"
//           name="rate"
//           placeholder="Rate"
//           value={form.rate}
//           onChange={handleChange}
//           required
//         /><br />

//         <input
//           type="date"
//           name="entryDate"
//           value={form.entryDate}
//           onChange={handleChange}
//           required
//         /><br />

//         <button type="submit">{editingEntry ? 'Update' : 'Create'}</button>
//         <button type="button" onClick={() => navigate('/')}>Cancel</button>
//       </form>
//     </div>
//   );
// };

// export default CreateMilkEntry;
