try {
  console.log('Loading payment routes...');
  const paymentRoutes = require('./backend/routes/paymentRoutes');
  console.log('✅ Payment routes loaded successfully');
  console.log('Type:', typeof paymentRoutes);
} catch (error) {
  console.error('❌ Error loading payment routes:');
  console.error(error.message);
  console.error(error.stack);
}
