// Database of sent messages
let messagesDb = {
    messages: [
        { id: Math.floor(Math.random() * 99) + 1, recipient: "lawyer@example.com", subject: "Document Submission", body: "I have submitted the required documents." },
        { id: Math.floor(Math.random() * 99) + 1, recipient: "lawyer@example.com", subject: "Inquiry about case", body: "Hello, I would like to know the status of my case." },
        { id: Math.floor(Math.random() * 99) + 1, recipient: "lawyer@example.com", subject: "Follow-up", body: "Can you please provide an update on my case?" },
        { id: Math.floor(Math.random() * 99) + 1, recipient: "lawyer@example.com", subject: "Request for Consultation", body: "I would like to schedule a consultation regarding my case." },
        { id: Math.floor(Math.random() * 99) + 1, recipient: "lawyer@example.com", subject: "Case Update", body: "Please provide an update on the recent developments." },
        { id: Math.floor(Math.random() * 99) + 1, recipient: "lawyer@example.com", subject: "Urgent Matter", body: "I need immediate assistance with my case." },
        { id: Math.floor(Math.random() * 99) + 1, recipient: "lawyer@example.com", subject: "Feedback on Service", body: "I would like to provide feedback on the service I received." },
        { id: Math.floor(Math.random() * 99) + 1, recipient: "lawyer@example.com", subject: "Document Request", body: "Could you send me the documents related to my case?" },
        { id: Math.floor(Math.random() * 99) + 1, recipient: "lawyer@example.com", subject: "Clarification Needed", body: "I need clarification on the next steps in my case." },
        { id: Math.floor(Math.random() * 99) + 1, recipient: "lawyer@example.com", subject: "Payment Inquiry", body: "Can you provide details regarding the payment for services rendered?" },
        { id: Math.floor(Math.random() * 99) + 1, recipient: "lawyer@example.com", subject: "New Evidence", body: "I have new evidence that may help my case." },
        { id: Math.floor(Math.random() * 99) + 1, recipient: "lawyer@example.com", subject: "Case Dismissal", body: "I would like to discuss the possibility of case dismissal." },
        { id: Math.floor(Math.random() * 99) + 1, recipient: "lawyer@example.com", subject: "Settlement Offer", body: "I received a settlement offer and would like your advice." },
        { id: Math.floor(Math.random() * 99) + 1, recipient: "lawyer@example.com", subject: "Court Date Confirmation", body: "Please confirm the date of my upcoming court appearance." },
        { id: Math.floor(Math.random() * 99) + 1, recipient: "lawyer@example.com", subject: "Witness Testimony", body: "I would like to discuss the witness testimony for my case." },
        { id: Math.floor(Math.random() * 99) + 1, recipient: "lawyer@example.com", subject: "Legal Advice Needed", body: "I need legal advice regarding a contract I received." },
        { id: Math.floor(Math.random() * 99) + 1, recipient: "lawyer@example.com", subject: "Case Strategy", body: "Can we discuss the strategy for my upcoming case?" },
        
    ]
    };



// Function to display messages
function displayMessages() {
    const messageTable = document.getElementById('messageTableBody');
    messageTable.innerHTML = ''; // Clear existing messages

    messagesDb.messages.forEach(message => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${message.id}</td>
            <td>${message.recipient}</td>
            <td>${message.subject}</td>
            <td>${message.body}</td>
            <td>
                <button class="btn-update" onclick="updateMessage(${message.id})">Update</button>
                <button  class="btn-delete" onclick="deleteMessage(${message.id})">Delete</button>
            </td>
        `;
        messageTable.appendChild(row);
    });
}

// Function to update a message
let currentMessageId = null;

function updateMessage(id) {
    const message = messagesDb.messages.find(msg => msg.id === id);
    if (message) {
        currentMessageId = id;
        document.getElementById('newSubject').value = message.subject;
        document.getElementById('newBody').value = message.body;
        document.getElementById('updateMessageModal').style.display = 'block';
    }
}

// Close the modal when the user clicks on the close button
document.querySelector('.close').addEventListener('click', function() {
    document.getElementById('updateMessageModal').style.display = 'none';
});

// Handle form submission
document.getElementById('updateMessageForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const newSubject = document.getElementById('newSubject').value;
    const newBody = document.getElementById('newBody').value;

    if (newSubject && newBody) {
        const message = messagesDb.messages.find(msg => msg.id === currentMessageId);
        if (message) {
            message.subject = newSubject;
            message.body = newBody;
            displayMessages(); // Refresh the displayed messages
        }
        document.getElementById('updateMessageModal').style.display = 'none';
    }
});

// Function to delete a message
function deleteMessage(id) {
    const index = messagesDb.messages.findIndex(msg => msg.id === id);
    if (index !== -1) {
        messagesDb.messages.splice(index, 1); 
        displayMessages(); 
    }
}

// Function to reassign message IDs
function reassignMessageIds() {
    messagesDb.messages.forEach((msg, index) => {
        msg.id = index + 1; // Set ID based on the current index
    });
}

// Initial display of messages
displayMessages();