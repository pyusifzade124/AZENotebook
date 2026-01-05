/* ===== SPLASH SCREEN ===== */

setTimeout(() => {

  document.getElementById("splash").style.display = "none";

}, 2000);

/* ===== VAQT, TARİX, SALAMLAMA ===== */

function updateTimeAndGreeting() {

  const now = new Date();

  const hours = now.getHours().toString().padStart(2, "0");

  const minutes = now.getMinutes().toString().padStart(2, "0");

  document.getElementById("time").textContent = `${hours}:${minutes}`;

  const day = now.getDate().toString().padStart(2, "0");

  const month = (now.getMonth() + 1).toString().padStart(2, "0");

  const year = now.getFullYear();

  document.getElementById("date").textContent = `${day}.${month}.${year}`;

  let greeting = "Salam";

  const hour = now.getHours();

  if(hour >= 5 && hour < 12) greeting = "Sabahın xeyir";

  else if(hour >= 12 && hour < 18) greeting = "Günortan xeyir";

  else if(hour >= 18 && hour < 22) greeting = "Axşamın xeyir";

  else greeting = "Gecən xeyrə";

  document.getElementById("greeting").textContent = greeting;

}

updateTimeAndGreeting();

setInterval(updateTimeAndGreeting, 60000);

/* ===== ELEMENTLƏR ===== */

const fab = document.querySelector(".fab");

const modal = document.getElementById("note-modal");

const titleInput = document.getElementById("note-title");

const textInput = document.getElementById("note-text");

const saveBtn = document.getElementById("save-note");

const cancelBtn = document.getElementById("cancel-note");

const notesContainer = document.getElementById("notes-container");

const searchInput = document.getElementById("search-input");

let notes = JSON.parse(localStorage.getItem("notes")) || [];

let editIndex = null;

/* ===== LOCALSTORAGE SAVE ===== */

function saveNotes() {

  localStorage.setItem("notes", JSON.stringify(notes));

}

/* ===== RENDER NOTES ===== */

function renderNotes(filter="") {

  notesContainer.innerHTML = "";

  notes.forEach((note, index) => {

    // Filter funksiyası

    if(filter && !note.title.toLowerCase().includes(filter.toLowerCase()) && !note.text.toLowerCase().includes(filter.toLowerCase())) {

      return;

    }

    const div = document.createElement("div");

    div.classList.add("note");

    div.innerHTML = `

      <strong>${note.title}</strong><br>

      ${note.text}

      <div class="note-time">${note.date} ${note.time}</div>

      <button class="delete-btn">Sil</button>

    `;

    // Redaktə üçün klik

    div.addEventListener("click", (e) => {

      if(e.target.classList.contains("delete-btn")) return;

      editIndex = index;

      titleInput.value = note.title;

      textInput.value = note.text;

      modal.classList.add("show");

    });

    // Sil düyməsi

    div.querySelector(".delete-btn").addEventListener("click", () => {

      if(confirm("Qeydi silmək istədiyinizə əminsiniz?")) {

        notes.splice(index, 1);

        saveNotes();

        renderNotes(searchInput.value);

      }

    });

    notesContainer.appendChild(div);

  });

}

/* ===== + DÜYMƏ ===== */

fab.addEventListener("click", () => {

  titleInput.value = "";

  textInput.value = "";

  editIndex = null;

  modal.classList.add("show");

});

/* ===== CANCEL DÜYMƏ ===== */

cancelBtn.addEventListener("click", () => {

  modal.classList.remove("show");

});

/* ===== SAVE DÜYMƏ ===== */

saveBtn.addEventListener("click", () => {

  const title = titleInput.value.trim() || "Başlıq yoxdur";

  const text = textInput.value.trim();

  if(text === "") return;

  const now = new Date();

  const time = now.toLocaleTimeString([], {hour: "2-digit", minute:"2-digit"});

  const date = now.toLocaleDateString();

  const noteObj = {title, text, time, date};

  if(editIndex !== null) {

    notes[editIndex] = noteObj;

  } else {

    notes.unshift(noteObj); // ✅ yeni qeydlər ən üstdə

  }

  saveNotes();

  modal.classList.remove("show");

  renderNotes(searchInput.value);

});

/* ===== SEARCH ===== */

searchInput.addEventListener("input", () => {

  renderNotes(searchInput.value);

});

/* ===== PAGE LOAD ===== */

window.addEventListener("load", () => {

  renderNotes();

});