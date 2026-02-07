import { createContext, useReducer } from "react";
export const provid = createContext({
  items: {},
  handler1: () => {},
  handler2: () => {},
});
let Reducer = (state, action) => {
  let newItems = state;
  if (action.type == "NEW_ITEM") {
    newItems = [
      ...newItems,
      { name: action.payload.todoName, date: action.payload.todoDate },
    ];
  } else if (action.type == "DELETE_ITEM") {
    newItems = newItems.filter((i) => {
      return (
        i.name !== action.payload.todoName && i.date !== action.payload.todoDate
      );
    });
  }
  return newItems;
};
let ContextProvider = ({ children }) => {
  const [items, Dispatcher] = useReducer(Reducer, []);

  let handler1 = (todoName, todoDate) => {
    if (todoName !== "" && todoDate !== "") {
      const action = {
        type: "NEW_ITEM",
        payload: {
          todoName,
          todoDate,
        },
      };
      Dispatcher(action);
    }
  };
  let handler2 = (el) => {
    const action = {
      type: "DELETE_ITEM",
      payload: {
        todoName: el.name,
        todoDate: el.date,
      },
    };
    Dispatcher(action);
  };

  return (
    <provid.Provider value={{ items, handler1, handler2 }}>
      {children}
    </provid.Provider>
  );
};

export default ContextProvider;
