import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  deleteUser,
} from 'firebase/auth'

import {
  doc,
  setDoc,
  getDoc,
  serverTimestamp,
} from 'firebase/firestore'

import { auth, db } from './firebase'


function usernameToEmail(username) {
  const normalized = username.trim().toLowerCase()

  if (!/^[a-z0-9_]{3,30}$/.test(normalized)) {
    throw new Error(
      'El usuario debe tener entre 3 y 30 caracteres válidos.'
    )
  }

  return `${normalized}@itlacrush.example`
}

export async function registerUser({
  firstName,
  lastName,
  username,
  password,
}) {
  const email = usernameToEmail(username)

  const credential = await createUserWithEmailAndPassword(
    auth,
    email,
    password
  )

  const user = credential.user

  try {
    await setDoc(doc(db, 'users', user.uid), {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      username: username.trim().toLowerCase(),
      createdAt: serverTimestamp(),
    })
  } catch (error) {
    try {
      await deleteUser(user)
    } catch {
      await signOut(auth)
    }

    throw error
  }

  return user
}


export async function loginUser(username, password) {
  const email = usernameToEmail(username)

  const credential = await signInWithEmailAndPassword(
    auth,
    email,
    password
  )

  return credential.user
}


export async function logoutUser() {
  await signOut(auth)
}


export async function getUserProfile(uid) {
  const snapshot = await getDoc(doc(db, 'users', uid))

  if (!snapshot.exists()) {
    return null
  }

  return {
    id: snapshot.id,
    ...snapshot.data(),
  }
}