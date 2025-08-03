import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.1/firebase-app.js";
import { getDatabase, ref, set, push } from "https://www.gstatic.com/firebasejs/9.22.1/firebase-database.js";


const firebaseConfig = {
 apiKey: "YOUR_API_KEY",
  authDomain: "portfolioAruba-website.firebaseapp.com",
  databaseURL: "https://portfolioAruba-website-default-rtdb.firebaseio.com",
  projectId: "portfolioAruba-website",
  storageBucket: "portfolioAruba-website.appspot.com",
  messagingSenderId: "SENDER_ID",
  appId: "APP_ID"
};


document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const links = navLinks.querySelectorAll('a');

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });
});



const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

const form = document.querySelector('.contact-form');



form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;

  const messagesRef = ref(db, 'messages');
  const newMessageRef = push(messagesRef);

  set(newMessageRef, {
    name,
    email,
    message,
    timestamp: new Date().toISOString()
  })
  .then(() => {
    alert("Message sent!");
    form.reset();
  })
  .catch((error) => {
    console.error("Error writing to database:", error);
    alert(" Error sending message.");
  });
});