import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyALywGExXl6sZmLhKN6zVlgQ8mPE0x_sig",
    authDomain: "abj-smart-business-1.firebaseapp.com",
      projectId: "abj-smart-business-1",
        storageBucket: "abj-smart-business-1.firebasestorage.app",
          messagingSenderId: "614847040220",
            appId: "1:614847040220:web:66f05a4a57fd745affc219",
              measurementId: "G-BQ1D5L95D8"
              };

              const app = initializeApp(firebaseConfig);
              export const db = getFirestore(app);