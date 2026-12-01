import { BrowserRouter } from "react-router";
import "./App.css";
import Routing from "./components/routing";
import { ToastContainer } from "react-toastify";
import MyContextProvider from "./lib/context/myContextProvider.jsx";

function App() {
  return (
    <>
      {/* <BrowserRouter> */}
      <MyContextProvider>
        <Routing />
        <ToastContainer position="bottom-left" theme="colored" />
      </MyContextProvider>
      {/* </BrowserRouter> */}
    </>
  );
}

export default App;
