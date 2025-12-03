import {
    createContext,
    useContext,
    createSignal,
    onMount
} from "solid-js";

// reate the Context
const AuthContext = createContext();

const Provider = (props) => (
    <MyContext.Provider value="new value">{props.children}</MyContext.Provider>
);

