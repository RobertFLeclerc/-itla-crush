import {
  collection,
  addDoc,
  serverTimestamp,
  getDocs,
  query,
  where,
  doc,
  deleteDoc,
} from 'firebase/firestore'

import { auth, db } from './firebase'


export async function createConfession({
  recipient,
  message,
  anonymous,
}) {
  const user = auth.currentUser

  if (!user) {
    throw new Error('Debes iniciar sesión.')
  }

  const cleanRecipient = recipient.trim()
  const cleanMessage = message.trim()

  if (!cleanRecipient || cleanRecipient.length > 60) {
    throw new Error('El destinatario no es válido.')
  }

  if (cleanMessage.length < 10 || cleanMessage.length > 500) {
    throw new Error('El mensaje no es válido.')
  }

  const document = await addDoc(
    collection(db, 'confessions'),
    {
      authorId: user.uid,
      recipient: cleanRecipient,
      message: cleanMessage,
      anonymous: Boolean(anonymous),
      isPublic: false,
      status: 'pending',
      createdAt: serverTimestamp(),
    }
  )

  return document.id
}


export async function getMyConfessions() {
  const user = auth.currentUser

  if (!user) {
    throw new Error('Debes iniciar sesión.')
  }

  const confessionsQuery = query(
    collection(db, 'confessions'),
    where('authorId', '==', user.uid)
  )

  const snapshot = await getDocs(confessionsQuery)

  const confessions = snapshot.docs.map((document) => ({
    ...document.data(),
    id: document.id,
  }))

  return confessions.sort(
    (a, b) =>
      (b.createdAt?.toMillis() ?? 0) -
      (a.createdAt?.toMillis() ?? 0)
  )
}


export async function deleteConfession(confessionId) {
  const user = auth.currentUser

  if (!user) {
    throw new Error('Debes iniciar sesión.')
  }

  await deleteDoc(
    doc(db, 'confessions', confessionId)
  )
}