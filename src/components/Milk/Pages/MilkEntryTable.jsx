// import React, { useEffect, useState } from 'react';
// import axios from 'axios';

// const API_URL = 'http://localhost:8080/api/milk-entries/';

// const MilkEntryTable = () => {
//     const [entries, setEntries] = useState([]);
//     const [form, setForm] = useState({
//         customerName: '',
//         milkType: '',
//         quantity: '',
//         rate: '',
//         entryDate: ''
//     });
//     const [editId, setEditId] = useState(null);

//     useEffect(() => {
//         fetchEntries();
//     }, []);

//     const fetchEntries = async () => {
//         const res = await axios.get(API_URL);
//         // setEntries(res.data);
//         setEntries(res.data.milkentries);

//     };

//     const handleChange = (e) => {
//         setForm({ ...form, [e.target.name]: e.target.value });
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         if (editId) {
//             await axios.put(`${API_URL}${editId}`, form);
//             setEditId(null);
//         } else {
//             await axios.post(`${API_URL}`, form);
//         }
//         setForm({
//             customerName: '',
//             milkType: '',
//             quantity: '',
//             rate: '',
//             entryDate: ''
//         });
//         fetchEntries();
//     };

//     const handleEdit = (entry) => {
//         setForm(entry);
//         setEditId(entry.id);
//     };

//     // const handleDelete = async (id) => {
//     //     if (window.confirm('Are you sure you want to delete this entry?')) {
//     //         const res = await axios.delete(`${API_URL}/${id}`);
//     //         alert(res.data); // shows "Successfully deleted entry with id: X"
//     //         fetchEntries();
//     //     }
//     // };

//     const handleDelete = async (id) => {
//         if (window.confirm('Are you sure you want to delete this entry?')) {
//           try {
//             const res = await axios.delete(`${API_URL}${id}`);
//             alert(res.data);
//             fetchEntries();
//           } catch (error) {
//             console.error('Delete failed:', error);
//             alert('Failed to delete entry. See console for details.');
//           }
//         }
//       };
      

//     return (
//         <div style={{ padding: '20px' }}>
//             <h2>Milk Entries</h2>

//             <form onSubmit={handleSubmit}>
//                 <input type="text" name="customerName" placeholder="Customer Name" value={form.customerName} onChange={handleChange} required />
//                 <input type="text" name="milkType" placeholder="Milk Type" value={form.milkType} onChange={handleChange} required />
//                 <input type="number" name="quantity" placeholder="Quantity" value={form.quantity} onChange={handleChange} required />
//                 <input type="number" name="rate" placeholder="Rate" value={form.rate} onChange={handleChange} required />
//                 <input type="date" name="entryDate" value={form.entryDate} onChange={handleChange} required />
//                 <button type="submit">{editId ? 'Update' : 'Add'}</button>
//             </form>

//             <table border="1" cellPadding="10" style={{ marginTop: '20px' }}>
//                 <thead>
//                     <tr>
//                         <th>Customer Name</th>
//                         <th>Milk Type</th>
//                         <th>Quantity</th>
//                         <th>Rate</th>
//                         <th>Entry Date</th>
//                         <th>Actions</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     {entries.map((entry) => (
//                         <tr key={entry.id}>
//                             <td>{entry.customerName}</td>
//                             <td>{entry.milkType}</td>
//                             <td>{entry.quantity}</td>
//                             <td>{entry.rate}</td>
//                             <td>{entry.entryDate}</td>
//                             <td>
//                                 <button onClick={() => handleEdit(entry)}>Edit</button>
//                                 <button onClick={() => handleDelete(entry.id)}>Delete</button>
//                             </td>
//                         </tr>
//                     ))}
//                     {entries.length === 0 && (
//                         <tr>
//                             <td colSpan="6">No data available</td>
//                         </tr>
//                     )}
//                 </tbody>
//             </table>
//         </div>
//     );
// };

// export default MilkEntryTable;







// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// const API_URL = 'http://localhost:8080/api/milk-entries/';

// const MilkEntryTable = () => {
//     const [entries, setEntries] = useState([]);
//     const navigate = useNavigate();

       

//     useEffect(() => {
//         fetchEntries();
//     }, []);

//     // const fetchEntries = async () => {
//     //     const res = await axios.get(API_URL);
//     //     setEntries(res.data.milkentries || res.data); // support both response formats
//     // };
//     const fetchEntries = async () => {
//         const res = await axios.get(API_URL);
//         console.log("API response:", res.data); // debugging
      
//         // Fix: correctly extract array
//         setEntries(res.data.milkentries || res.data); // support both formats
//       };

//           const handleDelete = async (id) => {
//         if (window.confirm('Are you sure you want to delete this entry?')) {
//           try {
//             const res = await axios.delete(`${API_URL}${id}`);
//             alert(res.data);
//             fetchEntries();
//           } catch (error) {
//             console.error('Delete failed:', error);
//             alert('Failed to delete entry. See console for details.');
//           }
//         }
//       };

//           const handleEdit = (entry) => {
//         setForm(entry);
//         setEditId(entry.id);
//     };
      

//     return (
//         <div style={{ padding: '20px' }}>
//             <h2>Milk Entries</h2>
//             <button onClick={() => navigate('/create')}>Create</button>

//             <table border="1" cellPadding="10" style={{ marginTop: '20px' }}>
//                 <thead>
//                     <tr>
//                         <th>Customer Name</th>
//                         <th>Milk Type</th>
//                         <th>Quantity</th>
//                         <th>Rate</th>
//                         <th>Entry Date</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     {entries.map(entry => (
//                         <tr key={entry.id}>
//                             <td>{entry.customerName}</td>
//                             <td>{entry.milkType}</td>
//                             <td>{entry.quantity}</td>
//                             <td>{entry.rate}</td>
//                             <td>{entry.entryDate}</td>
//                             <td>
//                                  <button onClick={() => handleEdit(entry)}>Edit</button>
//                                  <button onClick={() => handleDelete(entry.id)}>Delete</button>
//                              </td>
//                         </tr>
//                     ))}
//                 </tbody>
//             </table>
//         </div>
//     );
// };

// export default MilkEntryTable;








// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// const API_URL = 'http://localhost:8080/api/milk-entries/';

// const MilkEntryTable = () => {
//   const [entries, setEntries] = useState([]);
//   const [editId, setEditId] = useState(null);
//   const [search, setSearch] = useState('');
//   const [form, setForm] = useState({
//     customerName: '',
//     milkType: '',
//     quantity: '',
//     rate: '',
//     entryDate: ''
//   });

//   const navigate = useNavigate();

//   useEffect(() => {
//     fetchEntries();
//   }, []);

//   const fetchEntries = async () => {
//     const res = await axios.get(API_URL);
//     setEntries(res.data.milkentries || res.data);
//   };
  
//   const handleDelete = async (id) => {
//     if (window.confirm('Are you sure you want to delete this entry?')) {
//       try {
//         const res = await axios.delete(`${API_URL}${id}`);
//         alert(res.data);
//         fetchEntries();
//       } catch (error) {
//         console.error('Delete failed:', error);
//         alert('Failed to delete entry.');
//       }
//     }
//   };

// //   const handleEdit = (entry) => {
// //     setEditId(entry.id);
// //     setForm(entry);
// //   };

// const handleEdit = (entry) => {
//     navigate('/create', { state: { entry } }); // 👈 Pass entry to the create page
//   };
  

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleUpdate = async (e) => {
//     e.preventDefault();
//     try {
//       await axios.put(`${API_URL}${editId}`, form);
//       alert('Entry updated successfully.');
//       setEditId(null);
//       setForm({
//         customerName: '',
//         milkType: '',
//         quantity: '',
//         rate: '',
//         entryDate: ''
//       });
//       fetchEntries();
//     } catch (error) {
//       console.error('Update failed:', error);
//       alert('Failed to update entry.');
//     }
//   };

//   return (
//     <div style={{ padding: '20px' }}>
//       <h2>Milk Entries</h2>
//       {/* <button onClick={() => navigate('/create')}>Create</button> */}

//       <div style={{ marginBottom: '10px' }}>
//         <input
//           type="text"
//           placeholder="Search by name or milk type"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           style={{ padding: '6px', width: '300px' }}
//         />
//         <button onClick={() => navigate('/create')} style={{ marginLeft: '10px' }}>
//           Create
//         </button>
//       </div>

//       <table border="1" cellPadding="10" style={{ marginTop: '20px' }}>
//         <thead>
//           <tr>
//             <th>Customer Name</th>
//             <th>Milk Type</th>
//             <th>Quantity</th>
//             <th>Rate</th>
//             <th>Amount</th> 
//             <th>Entry Date</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {entries.map((entry) => (
//             <tr key={entry.id}>
//               {editId === entry.id ? (
//                 <>
//                   <td><input name="customerName" value={form.customerName} onChange={handleChange} /></td>
//                   <td><input name="milkType" value={form.milkType} onChange={handleChange} /></td>
//                   <td><input name="quantity" type="number" value={form.quantity} onChange={handleChange} /></td>
//                   <td><input name="rate" type="number" value={form.rate} onChange={handleChange} /></td>
//                   <td>{entry.amount || (entry.quantity * entry.rate).toFixed(2)}</td> {/* Display stored or computed */}
//                   <td><input name="entryDate" type="date" value={form.entryDate} onChange={handleChange} /></td>
//                   <td>
//                     <button onClick={handleUpdate}>Save</button>
//                     <button onClick={() => setEditId(null)}>Cancel</button>
//                   </td>
//                 </>
//               ) : (
//                 <>
//                   <td>{entry.customerName}</td>
//                   <td>{entry.milkType}</td>
//                   <td>{entry.quantity}</td>
//                   <td>{entry.rate}</td>
//                   <td>{entry.amount || (entry.quantity * entry.rate).toFixed(2)}</td> {/* Display stored or computed */}
//                   <td>{entry.entryDate}</td>
//                   <td>
//                     <button onClick={() => handleEdit(entry)}>Edit</button>
//                     <button onClick={() => handleDelete(entry.id)}>Delete</button>
//                   </td>
//                 </>
//               )}
//             </tr>
//           ))}
//           {entries.length === 0 && (
//             <tr>
//               <td colSpan="6">No entries found.</td>
//             </tr>
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default MilkEntryTable;








// ---------------------------------------------without adding print button-------------------------------------------



// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// const API_URL = 'http://localhost:8080/api/milk-entries/';

// const MilkEntryTable = () => {
//   const [entries, setEntries] = useState([]);
//   const [search, setSearch] = useState('');
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetchEntries();
//   }, []);

//   const fetchEntries = async () => {
//     const res = await axios.get(API_URL);
//     setEntries(res.data.milkentries || res.data);
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm('Are you sure you want to delete this entry?')) {
//       try {
//         const res = await axios.delete(`${API_URL}${id}`);
//         alert(res.data);
//         fetchEntries();
//       } catch (error) {
//         console.error('Delete failed:', error);
//         alert('Failed to delete entry.');
//       }
//     }
//   };

//   const handleEdit = (entry) => {
//     navigate('/create', { state: { entry } });
//   };

//   const filteredEntries = entries.filter((entry) =>
//     entry.customerName.toLowerCase().includes(search.toLowerCase()) ||
//     entry.milkType.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div style={{ padding: '20px' }}>
//       <h2>Milk Entries</h2>

//       <div style={{ marginBottom: '10px' }}>
//         <input
//           type="text"
//           placeholder="Search by name or milk type"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           style={{ padding: '6px', width: '300px' }}
//         />
//         <button onClick={() => navigate('/create')} style={{ marginLeft: '10px' }}>
//           Create
//         </button>
//       </div>

//       <table border="1" cellPadding="10" style={{ marginTop: '10px' }}>
//         <thead>
//           <tr>
//             <th>Customer Name</th>
//             <th>Milk Type</th>
//             <th>Quantity</th>
//             <th>Rate</th>
//             <th>Amount</th>
//             <th>Entry Date</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {filteredEntries.length > 0 ? (
//             filteredEntries.map((entry) => (
//               <tr key={entry.id}>
//                 <td>{entry.customerName}</td>
//                 <td>{entry.milkType}</td>
//                 <td>{entry.quantity}</td>
//                 <td>{entry.rate}</td>
//                 <td>{entry.amount || (entry.quantity * entry.rate).toFixed(2)}</td>
//                 <td>{entry.entryDate}</td>
//                 <td>
//                   <button onClick={() => handleEdit(entry)}>Edit</button>
//                   <button onClick={() => handleDelete(entry.id)}>Delete</button>
//                 </td>
//               </tr>
//             ))
//           ) : (
//             <tr>
//               <td colSpan="7">No matching entries found.</td>
//             </tr>
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default MilkEntryTable;




// ----------------------------------close-----------------------------------------------------------------------------





import React, { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../components/auth/AuthContext';
import { jwtDecode } from 'jwt-decode';

const API_URL = 'http://localhost:8080/api/milk-entries/';

const MilkEntryTable = () => {
    const { token } = useAuth();
    const [userId, setUserId] = useState(null);
  const [entries, setEntries] = useState([]);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  const tableRef = useRef(null); // ref for printable content


//   useEffect(() => {
//     fetchEntries();
//   }, []);

useEffect(() => {
  console.log('Token in MilkEntryTable:', token);
    if (token) {
       const decoded = jwtDecode(token);
       const id = decoded.id; // Adjust based on your JWT payload
      console.log("Decoded User ID:", id);
    setUserId(id);
      fetchEntries(id);
    }
  }, [token]);

//   const fetchEntries = async () => {
//     const res = await axios.get(API_URL);
//     setEntries(res.data.milkentries || res.data);
//   };

const fetchEntries = async () => {
    try {
      const res = await axios.get(API_URL, {
        headers: {
          Authorization: `Bearer ${token}`, // 👈 Pass token
        },
      });
      setEntries(res.data.milkentries || res.data);
      console.log(res.data)
    } catch (error) {
      console.error('Error fetching milk entries:', error);
    }
  };



// const fetchEntries = async () => {
//   try {
//     const res = await axios.get(API_URL, {
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     });

//     const decoded = jwtDecode(token);
//     const currentUserId = decoded.id; // or .userId depending on token

//     const allEntries = res.data.milkentries || res.data;
//     const filtered = allEntries.filter(entry => entry.userId === currentUserId);

//       console.log("All Entries:", allEntries);
//       console.log("User-Specific Entries:", filtered);

//     setEntries(filtered);
//   } catch (error) {
//     console.error('Error fetching milk entries:', error);
//   }
// };


//   const handleDelete = async (id) => {
//     if (window.confirm('Are you sure you want to delete this entry?')) {
//       try {
//         const res = await axios.delete(`${API_URL}${id}`);
//         alert(res.data);
//         fetchEntries();
//       } catch (error) {
//         console.error('Delete failed:', error);
//         alert('Failed to delete entry.');
//       }
//     }
//   };

const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this entry?')) {
      try {
        const res = await axios.delete(`${API_URL}${id}`, {
          headers: {
            Authorization: `Bearer ${token}`, // 👈 Secure delete
          },
        });
        alert(res.data);
        fetchEntries();
      } catch (error) {
        console.error('Delete failed:', error);
        alert('Failed to delete entry.');
      }
    }
  };

  const handleEdit = (entry) => {
    navigate('/create', { state: { entry } });
  };

  const handlePrint = () => {
    const printContents = tableRef.current.innerHTML;
    const printWindow = window.open('', '', 'width=800,height=600');
    printWindow.document.write('<html><head><title>Milk Entry Report</title>');
    printWindow.document.write(`
      <style>
        table { border-collapse: collapse; width: 100%; }
        th, td { border: 1px solid #000; padding: 8px; text-align: left; }
        .no-print { display: none; }
      </style>
    `);
    printWindow.document.write('</head><body>');
    printWindow.document.write('<h2>Milk Entries</h2>');
    printWindow.document.write(printContents);
    printWindow.document.write('</body></html>');
    printWindow.document.close();
    printWindow.print();
  };

  const handleDownloadPdf = async () => {
    // Temporarily hide .no-print elements
    const hiddenElements = tableRef.current.querySelectorAll('.no-print');
    hiddenElements.forEach(el => (el.style.display = 'none'));
  
    const canvas = await html2canvas(tableRef.current);
    const imgData = canvas.toDataURL('image/png');
  
    const pdf = new jsPDF();
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
  
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save('milk-entries.pdf');
  
    // Restore .no-print elements
    hiddenElements.forEach(el => (el.style.display = ''));
  };
  
  

  const filteredEntries = entries.filter((entry) =>
    entry.customerName.toLowerCase().includes(search.toLowerCase()) ||
    entry.milkType.toLowerCase().includes(search.toLowerCase())
  );

  const totalQuantity = filteredEntries.reduce((sum, entry) => sum + Number(entry.quantity), 0);
  const totalAmount = filteredEntries.reduce(
    (sum, entry) => sum + (entry.amount || (entry.quantity * entry.rate)),
    0
  );

  return (
    <div style={{ padding: '20px' }}>
      <h2>Milk Entries</h2>

      <div style={{ marginBottom: '10px' }}>
        <input
          type="text"
          placeholder="Search by name or milk type"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: '6px', width: '300px' }}
        />
        <button onClick={() => navigate('/create')} style={{ marginLeft: '10px' }}>
          Create
        </button>
        <button onClick={handlePrint} style={{ marginLeft: '10px' }}>
          Print
        </button>
        <button onClick={handleDownloadPdf} style={{ marginLeft: '10px' }}>
          Download PDF
        </button>
      </div>

      <div ref={tableRef}>
        <table border="1" cellPadding="10" style={{ marginTop: '10px', width: '100%' }}>
          <thead>
            <tr>
              <th>Customer Name</th>
              <th>Milk Type</th>
              <th>Quantity</th>
              <th>Rate</th>
              <th>Amount</th>
              <th>Entry Date</th>
              <th className="no-print">Actions</th>

            </tr>
          </thead>
          {/* <tbody>
            {filteredEntries.length > 0 ? (
              filteredEntries.map((entry) => (
                <tr key={entry.id}>
                  <td>{entry.customerName}</td>
                  <td>{entry.milkType}</td>
                  <td>{entry.quantity}</td>
                  <td>{entry.rate}</td>
                  <td>{entry.amount || (entry.quantity * entry.rate).toFixed(2)}</td>
                  <td>{entry.entryDate}</td>
                  <td className="no-print">
                  <button
                   onClick={() => handleEdit(entry)}
                    title="Edit"
                    style={{ background: 'none', border: 'none',color:"green", cursor: 'pointer' }}
                    >
                    <EditIcon />
                    </button>
                  <button 
                  onClick={() => handleDelete(entry.id)} 
                  title="Delete"
                  style={{ background: 'none', border: 'none',color:"red", cursor: 'pointer' }}
                  >
                    <DeleteIcon />
                  </button>
</td>

                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7">No matching entries found.</td>
              </tr>
            )}
          </tbody> */}

<tbody>
            {filteredEntries.length > 0 ? (
              <>
                {filteredEntries.map((entry) => (
                  <tr key={entry.id}>
                    <td>{entry.customerName}</td>
                    <td>{entry.milkType}</td>
                    <td>{entry.quantity}</td>
                    <td>{entry.rate}</td>
                    <td>{entry.amount || (entry.quantity * entry.rate).toFixed(2)}</td>
                    <td>{entry.entryDate}</td>
                    <td className="no-print">
                      <button
                        onClick={() => handleEdit(entry)}
                        title="Edit"
                        style={{ background: 'none', border: 'none', color: 'green', cursor: 'pointer', marginRight: '5px' }}
                      >
                        <EditIcon />
                      </button>
                      <button
                        onClick={() => handleDelete(entry.id)}
                        title="Delete"
                        style={{ background: 'none', border: 'none', color: 'red', cursor: 'pointer' }}
                      >
                        <DeleteIcon />
                      </button>
                    </td>
                  </tr>
                ))}

                {/* Totals Row */}
                <tr style={{ fontWeight: 'bold', backgroundColor: '#f2f2f2' }}>
                  <td colSpan="2">Total</td>
                  <td>{totalQuantity}</td>
                  <td></td>
                  <td>{totalAmount.toFixed(2)}</td>
                  <td></td>
                  <td className="no-print"></td>
                </tr>
              </>
            ) : (
              <tr>
                <td colSpan="7">No matching entries found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MilkEntryTable;
