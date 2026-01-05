
// messages
let messagesDb = {
    messages: []
};
let messageCounter = 17; // Initial message counter
document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the form from submitting the traditional way
  
    // Get form elements
    const categoryInput = document.getElementById('category');
    const messageInput = document.getElementById('message');
    const sendingConfirmation = document.getElementById('SendingConfirmation');
  
    // Validate inputs
    if (categoryInput.value === "" || messageInput.value.trim() === "") {
        alert('Please fill in all required fields.');
        return;
    }

    // Display confirmation message
    sendingConfirmation.style.display = 'block';

    // Add message to the database
    messagesDb.messages.push({
        id: ++messageCounter,
        category: categoryInput.value,
        message: messageInput.value
    });
    // gha bacch nconfirmer
    console.log(messageCounter); // Log the message counter
    console.log(messagesDb.messages); // Log the messages database


    // increment the message counter
    document.getElementById('Messages').innerHTML = messageCounter;

  
    // Optionally, clear the form inputs
    categoryInput.value = "";
    messageInput.value = "";
  });

// upload documents
function handleFileUpload() {
  const fileInput = document.getElementById('fileInput');
  const fileList = document.getElementById('fileList');

  // Clear the previous file list
  fileList.innerHTML = '';

  // Get selected files
  const files = fileInput.files;

  // Display file names in the list
  for (let i = 0; i < files.length; i++) {
      const li = document.createElement('li');
      li.textContent = files[i].name;
      fileList.appendChild(li);
  }
}
function uploadFiles() {
  const fileInput = document.getElementById('fileInput');
  const description = document.getElementById('description').value;
  const files = fileInput.files;

  if (files.length === 0) {
      alert('Please select at least one file to upload.');
      return;
  }

  // Prepare form data for upload
  const formData = new FormData();
  for (let i = 0; i < files.length; i++) {
      formData.append('files[]', files[i]);
  }
  formData.append('description', description);

  // Perform the upload via fetch API
  fetch('/upload-endpoint', {
      method: 'POST',
      body: formData
  })
  .then(response => {
      if (response.ok) {
          alert('Files uploaded successfully!');
          // Optionally clear the file input and description field
          fileInput.value = '';
          document.getElementById('description').value = '';
          document.getElementById('fileList').innerHTML = '';
      } else {
          alert('Failed to upload files. Please try again.');
      }
  })
  .catch(error => {
      console.error('Error during upload:', error);
      alert('An error occurred during the upload.');
  });
}
// book consultation
document.getElementById('consultationForm').addEventListener('submit', function(event) {
  event.preventDefault(); // Prevent form submission

  const consultationDateInput = document.getElementById('consultationDate');
  const consultationTimeInput = document.getElementById('consultationTime');
  const bookingConfirmation = document.getElementById('bookingConfirmation');
  const selectedDateSpan = document.getElementById('selectedDate');
  const selectedTimeSpan = document.getElementById('selectedTime');

  const selectedDate = new Date(consultationDateInput.value);
  const selectedTime = consultationTimeInput.value;

  // Validate date (should be after today)
  const today = new Date();
  today.setHours(0, 0, 0, 0); // Reset to midnight for accurate comparison

  if (selectedDate <= today) {
      alert('Please select a date after today.');
      return;
  }

  // Validate time (should be between 9 AM and 5 PM)
  const [hours, minutes] = selectedTime.split(':').map(Number);
  if (hours < 9 || (hours > 17 || (hours === 17 && minutes > 0))) {
      alert('Please select a time between 9:00 AM and 5:00 PM.');
      return;
  }

  // Display booking confirmation
  selectedDateSpan.textContent = consultationDateInput.value;
  selectedTimeSpan.textContent = consultationTimeInput.value;
  bookingConfirmation.style.display = 'block';

  // Optionally clear the form inputs
  consultationDateInput.value = '';
  consultationTimeInput.value = '';
});
// profile updates
document.querySelector('#update form').addEventListener('submit', function(event) {
  event.preventDefault(); // Prevent the form from submitting the traditional way

  // Get form elements
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const oldPasswordInput = document.getElementById('password');
  const newPasswordInput = document.getElementById('New-password');

  // Validate inputs
  if (nameInput.value.trim() === "" || emailInput.value.trim() === "" || oldPasswordInput.value.trim() === "" || newPasswordInput.value.trim() === "") {
      alert('Please fill in all required fields.');
      return;
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(emailInput.value)) {
      alert('Please enter a valid email address.');
      return;
  }

  // Validate password length (example: minimum 8 characters)
  if (newPasswordInput.value.length < 8) {
      alert('New password must be at least 8 characters long.');
      return;
  }

  // Display confirmation message
  alert('Profile updated successfully!');

  // Optionally, clear the form inputs
  nameInput.value = "";
  emailInput.value = "";
  oldPasswordInput.value = "";
  newPasswordInput.value = "";
});
