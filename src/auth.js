import { Client, Account, Databases, ID, Query } from "appwrite";

// ================= CONFIG =================

const client = new Client();

client
  .setEndpoint("https://fra.cloud.appwrite.io/v1")
  .setProject("finixo-app"); // <-- apna project id daalo

export const account = new Account(client);
export const databases = new Databases(client);

export const DB_ID = "users_db";
export const COLLECTION_ID = "profiles";


// ================= AUTH =================

// Register
export async function registerUser(email, password, name) {

  return await account.create(
    ID.unique(),
    email,
    password,
    name
  );
}


// Login
export async function loginUser(email, password) {

  return await account.createEmailSession(
    email,
    password
  );
}


// Logout
export async function logoutUser() {

  return await account.deleteSession("current");
}


// Get Current User
export async function getUser() {

  return await account.get();
}



// ================= PROFILE =================


// Save Profile (Wallet + Info)
export async function saveProfile(userId, data) {

  try {

    // check already exists
    const existing = await databases.listDocuments(
      DB_ID,
      COLLECTION_ID,
      [Query.equal("userId", userId)]
    );

    // Update if exists
    if (existing.documents.length > 0) {

      return await databases.updateDocument(
        DB_ID,
        COLLECTION_ID,
        existing.documents[0].$id,
        data
      );
    }

    // Else create new
    return await databases.createDocument(
      DB_ID,
      COLLECTION_ID,
      ID.unique(),
      {
        userId,
        ...data
      }
    );

  } catch (err) {

    console.log("Profile Error:", err);
  }

}



// Get Profile
export async function getProfile(userId) {

  try {

    const res = await databases.listDocuments(
      DB_ID,
      COLLECTION_ID,
      [Query.equal("userId", userId)]
    );

    return res.documents[0];

  } catch (err) {

    console.log("Get Profile Error:", err);
  }
}
