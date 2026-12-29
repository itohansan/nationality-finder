export const typeDefs = `#graphql
  type Person {
    name: String!
    nationality: String
    fullName: String
    age: Int
    occupation: [String!]
    bio: String
    photo: String
  }

  type Query {
    getNationality(name: String!): Person
  }
`;
