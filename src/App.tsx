import { BrowserRouter } from "react-router";
import "./App.css";
import Routing from "./components/routing";
import { ToastContainer } from "react-toastify";
import MyContextProvider from "./lib/context/myContextProvider.jsx";
import { ApolloProvider } from "@apollo/client/react";
import { client } from "./lib/graphQl/config.js";
import { Provider } from "react-redux";
import { store } from "./lib/redux/store.js";

function App() {
  return (
    <>
      {/* <BrowserRouter> */}
      <Provider store={store}>
        <ApolloProvider client={client}>
          <MyContextProvider>
            <Routing />
            <ToastContainer position="bottom-left" theme="colored" />
          </MyContextProvider>
        </ApolloProvider>
      </Provider>
      {/* </BrowserRouter> */}
    </>
  );
}

export default App;
