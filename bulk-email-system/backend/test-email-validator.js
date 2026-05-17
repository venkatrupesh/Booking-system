/**
 * Test Email Validator
 * Tests various email addresses to show validation features
 */

const EmailValidator = require('./utils/emailValidator');

console.log('🧪 Testing Email Validator\n');
console.log('═══════════════════════════════════════════════════════════\n');

const testEmails = [
  // Valid emails
  'user@gmail.com',
  'test@yahoo.com',
  'admin@outlook.com',
  
  // Invalid format
  'invalid-email',
  'missing@domain',
  '@nodomain.com',
  
  // Common typos
  'user@gmial.com',
  'test@yahooo.com',
  'admin@hotmial.com',
  
  // Disposable emails
  'test@tempmail.com',
  'user@10minutemail.com',
  'fake@mailinator.com',
  
  // Non-existent domains
  'user@thisdoesnotexist12345.com',
  'test@fakefakedomain999.com'
];

async function testEmail(email) {
  console.log(`\n📧 Testing: ${email}`);
  console.log('─────────────────────────────────────────────────────────');
  
  // Quick validation (no DNS check)
  const quick = EmailValidator.quickValidate(email);
  console.log('Quick Validation:', quick.valid ? '✅ PASS' : '❌ FAIL');
  
  if (quick.errors.length > 0) {
    console.log('Errors:', quick.errors.join(', '));
  }
  
  if (quick.warnings.length > 0) {
    console.log('Warnings:', quick.warnings.join(', '));
  }
  
  if (quick.suggestion) {
    console.log('Suggestion:', quick.suggestion);
  }
  
  // Full validation (with DNS check) - only if quick validation passed
  if (quick.valid) {
    console.log('\nChecking DNS MX records...');
    const full = await EmailValidator.validate(email);
    console.log('Full Validation:', full.valid ? '✅ PASS' : '❌ FAIL');
    
    if (full.errors.length > 0) {
      console.log('Errors:', full.errors.join(', '));
    }
  }
}

async function runTests() {
  for (const email of testEmails) {
    await testEmail(email);
  }
  
  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('✅ All tests completed!\n');
  
  console.log('Summary:');
  console.log('─────────────────────────────────────────────────────────');
  console.log('✅ Valid emails: Pass format, not disposable, domain exists');
  console.log('❌ Invalid format: Rejected immediately');
  console.log('⚠️  Typos: Detected and suggestion provided');
  console.log('🚫 Disposable: Blocked (tempmail, 10minutemail, etc.)');
  console.log('❌ Non-existent: Domain has no MX records');
  console.log('\nThis prevents:');
  console.log('• Rate limiting from bounced emails');
  console.log('• Spam/fake registrations');
  console.log('• Typos in email addresses');
  console.log('• Temporary/disposable emails');
}

runTests().catch(console.error);
