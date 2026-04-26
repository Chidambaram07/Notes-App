import { auth, db } from "./firebase-config.js";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  where,
  orderBy  // ✅ Add this
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

import {
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

let currentUser = null;

// 🔐 Check login state
onAuthStateChanged(auth, (user) => {
  if (!user) {
    window.location.href = "login.html";
  } else {
    currentUser = user;
    loadNotes();
  }
});

// ➕ Add note
window.addNote = async function () {
  const noteInput = document.getElementById("noteInput");
  const noteText = noteInput.value;

  if (!noteText.trim()) return;

  try {
    await addDoc(collection(db, "notes"), {
      text: noteText,
      userId: currentUser.uid,
      createdAt: new Date()
    });
    noteInput.value = "";
    console.log("Note added!");
  } catch (err) {
    console.error("Error adding note:", err);
  }
};

// 📋 Load notes (Realtime)
function loadNotes() {
  // ✅ Get notesList INSIDE the function, not at top level
  const notesList = document.getElementById("notesList");

  const q = query(
    collection(db, "notes"),
    where("userId", "==", currentUser.uid)
  );

  onSnapshot(q, (snapshot) => {
    notesList.innerHTML = "";

    if (snapshot.empty) {
      notesList.innerHTML = "<li>No notes yet. Add one above!</li>";
      return;
    }

    snapshot.forEach((docItem) => {
      const data = docItem.data();
      const li = document.createElement("li");
      li.innerHTML = `
        ${data.text}
        <button data-id="${docItem.id}">Delete</button>
      `;
      li.querySelector("button").addEventListener("click", async () => {
        await deleteDoc(doc(db, "notes", docItem.id));
      });
      notesList.appendChild(li);
    });

  }, (error) => {
    // ✅ This will now show you the exact error
    console.error("Firestore snapshot error:", error);
    alert("Error loading notes: " + error.message);
  });
}

// 🚪 Logout
window.logout = async function () {
  await signOut(auth);
  window.location.href = "login.html";
};