const PDFDocument = require('pdfkit');
const QRCode = require('qrcode');
const fs = require('fs');
const path = require('path');

async function generateTicketPDF(bookingData) {
  return new Promise(async (resolve, reject) => {
    try {
      const doc = new PDFDocument({ size: 'A4', margin: 40 });
      const fileName = `ticket_${bookingData.bookingId}.pdf`;
      const filePath = path.join(__dirname, '../temp', fileName);

      // Create temp directory if it doesn't exist
      const tempDir = path.join(__dirname, '../temp');
      if (!fs.existsSync(tempDir)) {
        fs.mkdirSync(tempDir, { recursive: true });
      }

      const stream = fs.createWriteStream(filePath);
      doc.pipe(stream);

      // Generate QR Code
      const qrCodeData = `BOOKING:${bookingData.bookingId}|FROM:${bookingData.from}|TO:${bookingData.to}|DATE:${bookingData.journeyDate}`;
      const qrCodeImage = await QRCode.toDataURL(qrCodeData);

      // Header - Company Logo Area
      doc.fillColor('#2563eb')
         .fontSize(28)
         .font('Helvetica-Bold')
         .text('🎫 BookEase', 40, 40);

      doc.fillColor('#666')
         .fontSize(10)
         .font('Helvetica')
         .text('Your Travel Partner', 40, 75);

      // Booking ID and Status
      doc.fillColor('#000')
         .fontSize(12)
         .font('Helvetica-Bold')
         .text(`Booking ID: ${bookingData.bookingId}`, 400, 45, { align: 'right' });

      doc.fillColor('#10b981')
         .fontSize(10)
         .font('Helvetica')
         .text('✓ CONFIRMED', 400, 65, { align: 'right' });

      // Divider Line
      doc.moveTo(40, 100)
         .lineTo(555, 100)
         .strokeColor('#e5e7eb')
         .stroke();

      // Journey Details Section
      doc.fillColor('#2563eb')
         .fontSize(16)
         .font('Helvetica-Bold')
         .text('Journey Details', 40, 120);

      // From and To Cities
      const yPos = 160;
      doc.fillColor('#000')
         .fontSize(24)
         .font('Helvetica-Bold')
         .text(bookingData.from, 40, yPos);

      doc.fontSize(20)
         .text('→', 250, yPos + 5);

      doc.fontSize(24)
         .text(bookingData.to, 320, yPos);

      // Journey Date and Time
      const journeyDate = new Date(bookingData.journeyDate).toLocaleDateString('en-IN', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });

      doc.fillColor('#666')
         .fontSize(11)
         .font('Helvetica')
         .text(journeyDate, 40, yPos + 35);

      // Bus Details Box
      doc.roundedRect(40, 230, 515, 120, 8)
         .fillAndStroke('#f9fafb', '#e5e7eb');

      doc.fillColor('#000')
         .fontSize(12)
         .font('Helvetica-Bold')
         .text('Bus Operator', 60, 250);

      doc.fillColor('#2563eb')
         .fontSize(16)
         .text(bookingData.busOperator || 'Premium Travels', 60, 270);

      doc.fillColor('#666')
         .fontSize(10)
         .font('Helvetica')
         .text(`Seat Type: ${bookingData.seatType || 'Sleeper'}`, 60, 295);

      // Boarding and Dropping Points
      doc.fillColor('#000')
         .fontSize(11)
         .font('Helvetica-Bold')
         .text('Boarding Point', 300, 250);

      doc.fillColor('#666')
         .fontSize(10)
         .font('Helvetica')
         .text(bookingData.boardingPoint || 'City Center', 300, 270);

      doc.fillColor('#000')
         .fontSize(11)
         .font('Helvetica-Bold')
         .text('Dropping Point', 300, 300);

      doc.fillColor('#666')
         .fontSize(10)
         .font('Helvetica')
         .text(bookingData.droppingPoint || 'City Center', 300, 320);

      // Passenger Details Section
      doc.fillColor('#2563eb')
         .fontSize(16)
         .font('Helvetica-Bold')
         .text('Passenger Details', 40, 380);

      let passengerY = 410;
      if (bookingData.passengers && bookingData.passengers.length > 0) {
        bookingData.passengers.forEach((passenger, index) => {
          doc.fillColor('#000')
             .fontSize(11)
             .font('Helvetica-Bold')
             .text(`${index + 1}. ${passenger.name}`, 60, passengerY);

          doc.fillColor('#666')
             .fontSize(10)
             .font('Helvetica')
             .text(`Age: ${passenger.age} | Gender: ${passenger.gender} | Seat: ${passenger.seatNumber || 'TBA'}`, 60, passengerY + 18);

          passengerY += 50;
        });
      }

      // Contact Details
      const contactY = passengerY + 20;
      doc.fillColor('#2563eb')
         .fontSize(16)
         .font('Helvetica-Bold')
         .text('Contact Details', 40, contactY);

      doc.fillColor('#666')
         .fontSize(10)
         .font('Helvetica')
         .text(`Email: ${bookingData.email}`, 60, contactY + 30);

      doc.text(`Phone: ${bookingData.phone}`, 60, contactY + 48);

      // QR Code
      const qrY = contactY + 80;
      const qrBuffer = Buffer.from(qrCodeImage.split(',')[1], 'base64');
      doc.image(qrBuffer, 420, qrY, { width: 120, height: 120 });

      doc.fillColor('#666')
         .fontSize(9)
         .font('Helvetica')
         .text('Scan for verification', 430, qrY + 130, { width: 100, align: 'center' });

      // Payment Summary Box
      const paymentY = qrY + 160;
      doc.roundedRect(40, paymentY, 515, 80, 8)
         .fillAndStroke('#eff6ff', '#2563eb');

      doc.fillColor('#000')
         .fontSize(12)
         .font('Helvetica-Bold')
         .text('Payment Summary', 60, paymentY + 15);

      doc.fillColor('#666')
         .fontSize(10)
         .font('Helvetica')
         .text(`Number of Seats: ${bookingData.numberOfSeats || bookingData.passengers?.length || 1}`, 60, paymentY + 38);

      if (bookingData.insurance) {
        doc.text('Travel Insurance: Included', 60, paymentY + 55);
      }

      doc.fillColor('#2563eb')
         .fontSize(16)
         .font('Helvetica-Bold')
         .text(`Total: ₹${bookingData.totalAmount}`, 400, paymentY + 30, { align: 'right' });

      // Footer
      const footerY = paymentY + 100;
      doc.moveTo(40, footerY)
         .lineTo(555, footerY)
         .strokeColor('#e5e7eb')
         .stroke();

      doc.fillColor('#999')
         .fontSize(9)
         .font('Helvetica')
         .text('Important: Please carry a valid ID proof during your journey.', 40, footerY + 15);

      doc.text('For support, contact: support@bookease.com | +91-1800-123-4567', 40, footerY + 30);

      doc.fillColor('#2563eb')
         .fontSize(8)
         .text('Powered by BookEase - Your Trusted Travel Partner', 40, footerY + 50);

      // Finalize PDF
      doc.end();

      stream.on('finish', () => {
        resolve(filePath);
      });

      stream.on('error', (error) => {
        reject(error);
      });

    } catch (error) {
      reject(error);
    }
  });
}

module.exports = generateTicketPDF;
