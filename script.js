// Add a new contact
function addContact() {
  let nameInput = document.getElementById("inputname");
  let phoneInput = document.getElementById("inputnumber");
  let contactList = document.getElementById("Contactlist");

  let name = nameInput.value.trim();
  let phone = phoneInput.value.trim();

  if (name === "" || phone === "") {
    alert("Please enter both name and phone number!");
    return;
  }

  // Create contact item
  let contactItem = document.createElement("div");
  contactItem.className = "contact-item";

  contactItem.innerHTML = `
    <div class=" row d-flex p-3">
      <div class="col-3 contact-name">${name}</div>
      <div class="col-3 contact-phone">${phone}</div>
    <div class="col-3">
      <button class="btn btn-sm btn-primary me-2" onclick="editContact(this)">Edit</button></div>
    <div class="col-3"> <button class="btn btn-sm btn-danger" onclick="deleteContact(this)">Delete</button>
    </div>
        </div>
  `;

  // Add to list
  contactList.appendChild(contactItem);

  // Clear input fields
  nameInput.value = "";
  phoneInput.value = "";
}

// Edit an existing contact (Name + Phone)
function editContact(button) {
  let contactItem = button.closest(".contact-item");
  let nameElement = contactItem.querySelector(".contact-name");
  let phoneElement = contactItem.querySelector(".contact-phone");

  // Ask for new name & phone
  let newName = prompt("Edit Name:", nameElement.textContent);
  let newPhone = prompt("Edit Phone Number:", phoneElement.textContent);

  if (newName && newName.trim() !== "") {
    nameElement.textContent = newName;
  }
  if (newPhone && newPhone.trim() !== "") {
    phoneElement.textContent = newPhone;
  }
}
// Delete a contact
function deleteContact(button) {
  let contactItem = button.closest(".contact-item");
  contactItem.remove();
}