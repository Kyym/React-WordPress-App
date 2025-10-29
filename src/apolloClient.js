import { ApolloClient, InMemoryCache } from "@apollo/client";

const client = new ApolloClient({
  uri: "http://localhost:8000/graphql", // 🔥 your WP GraphQL endpoint
  cache: new InMemoryCache(),
});

export default client;
