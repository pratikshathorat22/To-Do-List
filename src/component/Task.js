// // // import React, { useEffect, useState } from "react";
// // // import {
// // //   getTasks,
// // //   addTaskApi,
// // //   deleteTaskApi,
// // //   updateTaskApi
// // // } from "../api/Taskapi";

// // // function Task() {
// // //   const [tasks, setTasks] = useState([]);
// // //   const [task, setTask] = useState("");

// // //   const [editId, setEditId] = useState(null);
// // //   const [editText, setEditText] = useState("");

// // //   // GET tasks
// // //   useEffect(() => {
// // //     getTasks().then(data => setTasks(data));
// // //   }, []);

// // //   // ADD task
// // //   const addTask = () => {
// // //     if (task === "") return;

// // //     addTaskApi({ title: task }).then(newTask => {
// // //       setTasks([...tasks, newTask]);
// // //       setTask("");
// // //     });
// // //   };

// // //   // DELETE task
// // //   const deleteTask = (id) => {
// // //     deleteTaskApi(id).then(() => {
// // //       setTasks(tasks.filter(t => t.id !== id));
// // //     });
// // //   };

// // //   // START edit
// // //   const startEdit = (task) => {
// // //     setEditId(task.id);
// // //     setEditText(task.title);
// // //   };

// // //   // SAVE edit
// // //   const saveEdit = (id) => {
// // //     updateTaskApi(id, { id, title: editText }).then(updatedTask => {
// // //       setTasks(
// // //         tasks.map(t => (t.id === id ? updatedTask : t))
// // //       );
// // //       setEditId(null);
// // //       setEditText("");
// // //     });
// // //   };

// // //   return (
// // //     <div className="container">
// // //       <h2>To Do List</h2>

// // //       <div className="input-box">
// // //         <input
// // //           type="text"
// // //           placeholder="Enter task"
// // //           value={task}
// // //           onChange={(e) => setTask(e.target.value)}
// // //         />
// // //         <button onClick={addTask}>Add task</button>
// // //       </div>

// // //       <ul>
// // //         {tasks.map((t) => (
// // //           <li key={t.id}>
// // //             {editId === t.id ? (
// // //               <>
// // //                 <input
// // //                   type="text"
// // //                   value={editText}
// // //                   onChange={(e) => setEditText(e.target.value)}
// // //                 />
// // //                 <button onClick={() => saveEdit(t.id)}>Save</button>
// // //               </>
// // //             ) : (
// // //               <>
// // //                 {t.title}
// // //                 <div>
// // //                   <button onClick={() => startEdit(t)}>Edit</button>
// // //                   <button onClick={() => deleteTask(t.id)}>Delete</button>
// // //                 </div>
// // //               </>
// // //             )}
// // //           </li>
// // //         ))}
// // //       </ul>
// // //     </div>
// // //   );
// // // }

// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   fetchTasks,
//   addTask,
//   updateTask,
//   deleteTask,
// } from "../redux/actions/TaskAction";

// const Task = () => {
//   const [text, setText] = useState("");
//   const [editId, setEditId] = useState(null);
//   const [error, setError] = useState("");

//   const dispatch = useDispatch();
//   const tasks = useSelector((state) => state.tasks.tasks);

//   useEffect(() => {
//     dispatch(fetchTasks());
//   }, [dispatch]);

//   const handleSubmit = () => {
    
//     if (text.trim() === "") {
//       setError("plz enter text ");
//       return;
//     }

//     if (editId !== null) {
//       dispatch(updateTask(editId, { title: text }));
//       setEditId(null);
//     } else {
//       dispatch(addTask({ title: text }));
//     }

//     setText("");
//     setError("");
//   };

//   const handleEdit = (task) => {
//     setText(task.title);
//     setEditId(task.id);
//   };

//   return (
//     <div className="container vh-100 d-flex justify-content-center align-items-center">
//       <div className="card p-4 shadow" style={{ width: "420px" }}>
//         <h4 className="text-center text-primary mb-3">Todo App</h4>

//         <input
//           type="text"
//           className="form-control mb-2"
//           placeholder="Enter task"
//           value={text}
//           onChange={(e) => setText(e.target.value)}
//         />

//         {error && <p className="text-danger">{error}</p>}

//         <button
//           className={`btn ${
//             editId !== null ? "btn-warning" : "btn-success"
//           } w-100 mb-3`}
//           onClick={handleSubmit}
//         >
//           {editId !== null ? "Update" : "Add"}
//         </button>

//         {tasks.length === 0 ? (
//           <p className="text-center text-muted">No tasks added</p>
//         ) : (
//           <ul className="list-group">
//             {tasks.map((task) => (
//               <li
//                 key={task.id}
//                 className="list-group-item d-flex justify-content-between"
//               >
//                 {task.title}
//                 <div>
//                   <button
//                     className="btn btn-sm btn-outline-primary me-2"
//                     onClick={() => handleEdit(task)}
//                   >
//                     Edit
//                   </button>
//                   <button
//                     className="btn btn-sm btn-outline-danger"
//                     onClick={() => dispatch(deleteTask(task.id))}
//                   >
//                     Delete
//                   </button>
//                 </div>
//               </li>
//             ))}
//           </ul>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Task;

