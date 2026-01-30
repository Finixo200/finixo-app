import { Client, Account, Databases, ID } from "appwrite";

const client = new Client();

client
  .setEndpoint("https://cloud.appwrite.io/v1")
  .setProject("finixo-app"); // yaha apna project id daalo

export const account = new Account(client);
export const databases = new Databases(client);

// IDs
export const DATABASE_ID = "mainDB";
export const PROFITS_COLLECTION = "profits";

// Save Profit Function
export const addProfit = async (userId, amount, type) => {
  try {
    const res = await databases.createDocument(
      DATABASE_ID,
      PROFITS_COLLECTION,
      ID.unique(),
      {
        userId,
        amount,
        type,
        date: new Date().toISOString(),
      }
    );

    return res;
  } catch (err) {
    console.log("Add Profit Error:", err);
  }
};
