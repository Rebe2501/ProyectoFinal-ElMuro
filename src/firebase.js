import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: 'AIzaSyD5ySpCMlTnfB7SukHVd5PtPTuO817_G2k',
  authDomain: 'el-muro-corcho.firebaseapp.com',
  databaseURL: 'https://el-muro-corcho-default-rtdb.firebaseio.com',
  projectId: 'el-muro-corcho',
  storageBucket: 'el-muro-corcho.firebasestorage.app',
  messagingSenderId: '495976582208',
  appId: '1:495976582208:web:33f75d0b6739fd75d863a5',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);
