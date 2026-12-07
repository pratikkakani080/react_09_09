import { BrowserRouter } from "react-router";
import "./App.css";
import Routing from "./components/routing";
import { ToastContainer } from "react-toastify";
import MyContextProvider from "./lib/context/myContextProvider.jsx";
import { ApolloProvider } from "@apollo/client/react";
import { client } from "./lib/graphQl/config.js";

function App() {
  return (
    <>
      {/* <BrowserRouter> */}
      <ApolloProvider client={client}>
        <MyContextProvider>
          <Routing />
          <ToastContainer position="bottom-left" theme="colored" />
        </MyContextProvider>
      </ApolloProvider>
      {/* </BrowserRouter> */}
    </>
  );
}

export default App;
