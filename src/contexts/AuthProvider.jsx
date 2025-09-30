/* eslint-disable react/prop-types */
import { useReducer } from "react";
import AuthContext from "./AuthContext";

const initialState = {
  user: null,
  isAuth: false,
};

function reducer(state, action) {
  switch (action.type) {
    case "login":
      return { ...state, user: action.payload, isAuth: true };
    case "logout":
      return { ...state, user: null, isAuth: false };
    default:
      throw new Error("Unknown Action!");
  }
}

const FAKE_USER = {
  name: "hamdi",
  email: "hamdi@example.com",
  password: "12345",
  avatar: "../avatar.png",
};

function AuthProvider({ children }) {
  const [{ isAuth }, dispatch] = useReducer(reducer, initialState);

  function login(email, password) {
    if (email === FAKE_USER.email && password === FAKE_USER.password) {
      dispatch({ type: "login", payload: FAKE_USER });
    }
  }

  function logout() {
    dispatch({ type: "logout" });
  }

  return (
    <AuthContext.Provider value={{ user: FAKE_USER, isAuth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
