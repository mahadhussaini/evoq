// Simple PDF ticket generator using html2canvas and jsPDF
// In a real app, you'd use a proper PDF generation library

export const generateTicketPDF = async (registrationData, eventData, userData) => {
  // Create ticket HTML content
  const ticketHTML = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Event Ticket - ${eventData.title}</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          margin: 0;
          padding: 20px;
          background: #f5f5f5;
        }
        .ticket-container {
          max-width: 600px;
          margin: 0 auto;
          background: white;
          border-radius: 10px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }
        .ticket-header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 30px;
          text-align: center;
        }
        .ticket-title {
          font-size: 24px;
          font-weight: bold;
          margin: 0 0 10px 0;
        }
        .ticket-subtitle {
          font-size: 14px;
          opacity: 0.9;
          margin: 0;
        }
        .ticket-body {
          padding: 30px;
        }
        .ticket-info {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 30px;
        }
        .info-item {
          background: #f8f9fa;
          padding: 15px;
          border-radius: 8px;
        }
        .info-label {
          font-size: 12px;
          font-weight: bold;
          color: #666;
          text-transform: uppercase;
          margin-bottom: 5px;
        }
        .info-value {
          font-size: 16px;
          color: #333;
          margin: 0;
        }
        .ticket-qr {
          text-align: center;
          margin: 30px 0;
          padding: 20px;
          background: #f8f9fa;
          border-radius: 8px;
        }
        .qr-placeholder {
          width: 120px;
          height: 120px;
          background: #e9ecef;
          margin: 0 auto 15px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          color: #666;
        }
        .ticket-footer {
          background: #f8f9fa;
          padding: 20px 30px;
          text-align: center;
          border-top: 1px solid #e9ecef;
        }
        .ticket-id {
          font-family: monospace;
          font-size: 14px;
          color: #666;
          margin-bottom: 10px;
        }
        .ticket-note {
          font-size: 12px;
          color: #666;
          margin: 0;
        }
        .barcode {
          margin-top: 15px;
          height: 40px;
          background: repeating-linear-gradient(
            90deg,
            #000 0px,
            #000 2px,
            #fff 2px,
            #fff 4px
          );
          border-radius: 4px;
        }
      </style>
    </head>
    <body>
      <div class="ticket-container">
        <div class="ticket-header">
          <h1 class="ticket-title">${eventData.title}</h1>
          <p class="ticket-subtitle">Event Ticket</p>
        </div>

        <div class="ticket-body">
          <div class="ticket-info">
            <div class="info-item">
              <div class="info-label">Attendee</div>
              <div class="info-value">${userData.name}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Email</div>
              <div class="info-value">${userData.email}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Event Date</div>
              <div class="info-value">${new Date(eventData.date).toLocaleDateString()}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Time</div>
              <div class="info-value">${eventData.time}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Location</div>
              <div class="info-value">${eventData.location}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Tickets</div>
              <div class="info-value">${registrationData.tickets}</div>
            </div>
          </div>

          <div class="ticket-qr">
            <div class="qr-placeholder">
              QR CODE<br/>SCAN TO VERIFY
            </div>
            <div class="barcode"></div>
          </div>
        </div>

        <div class="ticket-footer">
          <div class="ticket-id">Ticket ID: ${registrationData.registrationId}</div>
          <p class="ticket-note">
            Please arrive 30 minutes before the event starts. Bring a valid ID for entry verification.
          </p>
        </div>
      </div>
    </body>
    </html>
  `;

  // Create a blob and download
  const blob = new Blob([ticketHTML], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `ticket-${registrationData.registrationId}.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  return true;
};

// Alternative: Simple text-based ticket (fallback)
export const generateSimpleTicket = (registrationData, eventData, userData) => {
  const ticketContent = `
EVENT TICKET
============

Event: ${eventData.title}
Date: ${new Date(eventData.date).toLocaleDateString()}
Time: ${eventData.time}
Location: ${eventData.location}
Venue: ${eventData.venue.name}

Attendee: ${userData.name}
Email: ${userData.email}

Ticket ID: ${registrationData.registrationId}
Number of Tickets: ${registrationData.tickets}
Total Amount: $${registrationData.totalAmount}

IMPORTANT:
- Please arrive 30 minutes before the event starts
- Bring a valid ID for entry verification
- This ticket is non-transferable

Thank you for choosing Evoq!
Generated on: ${new Date().toLocaleString()}
  `;

  const blob = new Blob([ticketContent], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `ticket-${registrationData.registrationId}.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  return true;
};
