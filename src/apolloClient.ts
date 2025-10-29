// apolloClient.ts
import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";

const client = new ApolloClient({
  link: new HttpLink({
    uri: "https://yourwordpresssite.com/graphql", // Replace with your actual WP GraphQL endpoint
  }),
  cache: new InMemoryCache(),
});

export default client;
