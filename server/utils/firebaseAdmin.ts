import { applicationDefault, getApps, initializeApp } from 'firebase-admin/app'
import { getAuth } from 'firebase-admin/auth'

const APP_NAME = 'pushback-admin'

export function getFirebaseAdminAuth() {
  const config = useRuntimeConfig()
  const existingApp = getApps().find(app => app.name === APP_NAME)
  const app = existingApp || initializeApp({
    credential: applicationDefault(),
    projectId: config.firebaseAdminProjectId
  }, APP_NAME)

  return getAuth(app)
}
