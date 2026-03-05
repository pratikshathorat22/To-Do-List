// const initialState = {
//   tasks: [],
// };

// export const taskReducer = (state = initialState, action) => {
//   switch (action.type) {
//     case "SET_TASKS":
//       return { ...state, tasks: action.payload };

//     case "ADD_TASK":
//       return { ...state, tasks: [...state.tasks, action.payload] };

//     case "UPDATE_TASK":
//       return {
//         ...state,
//         tasks: state.tasks.map((t) =>
//           t.id === action.payload.id ? action.payload : t
//         ),
//       };

//     case "DELETE_TASK":
//       return {
//         ...state,
//         tasks: state.tasks.filter((t) => t.id !== action.payload),
//       };

//     default:
//       return state;
//   }
// };
