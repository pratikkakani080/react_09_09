import { ApolloClient, HttpLink, InMemoryCache, gql } from "@apollo/client";
import { ApolloProvider } from "@apollo/client/react";

export const client = new ApolloClient({
  link: new HttpLink({ uri: "https://countries.trevorblades.com/graphql" }),
  cache: new InMemoryCache(),
});
