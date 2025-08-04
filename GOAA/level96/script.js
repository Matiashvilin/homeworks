const form = document.getElementById('userForm');
const output = document.getElementById('output');

form.addEventListener('submit', function(e) {
  e.preventDefault(); 

 
  const name = document.getElementById('fullName').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;


  output.innerHTML = `
    <h3>შეყვანილი ინფორმაცია:</h3>
    <p><strong>სრული სახელი:</strong> ${name}</p>
    <p><strong>ელ-ფოსტა:</strong> ${email}</p>
    <p><strong>პაროლი:</strong> ${password}</p>
  `;


  form.reset();
});
