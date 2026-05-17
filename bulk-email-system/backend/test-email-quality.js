/**
 * Test Email Quality Checker
 * Shows how the advanced email verification works
 */

const EmailVerifier = require('./utils/emailVerifier');

console.log('🧪 Testing Email Quality Checker\n');
console.log('═══════════════════════════════════════════════════════════\n');

const testEmails = [
  // Good emails
  { email: 'john.doe@gmail.com', expected: 'GOOD' },
  { email: 'sarah.smith123@yahoo.com', expected: 'GOOD' },
  { email: 'business.contact@outlook.com', expected: 'GOOD' },
  
  // Suspicious - only numbers
  { email: '123@gmail.com', expected: 'BAD' },
  { email: '789@gmail.com', expected: 'BAD' },
  { email: '999@yahoo.com', expected: 'BAD' },
  
  // Suspicious - sequential numbers
  { email: '123456@gmail.com', expected: 'SUSPICIOUS' },
  { email: 'user789@gmail.com', expected: 'SUSPICIOUS' },
  
  // Suspicious - test patterns
  { email: 'test123@gmail.com', expected: 'SUSPICIOUS' },
  { email: 'fake@gmail.com', expected: 'SUSPICIOUS' },
  { email: 'dummy@yahoo.com', expected: 'SUSPICIOUS' },
  
  // Suspicious - repeated characters
  { email: 'aaa@gmail.com', expected: 'SUSPICIOUS' },
  { email: '111@gmail.com', expected: 'BAD' },
  
  // Suspicious - very short
  { email: 'ab@gmail.com', expected: 'SUSPICIOUS' },
  { email: 'x@gmail.com', expected: 'SUSPICIOUS' }
];

async function testEmail(testCase) {
  const { email, expected } = testCase;
  
  console.log(`\n📧 Testing: ${email}`);
  console.log(`   Expected: ${expected}`);
  console.log('─────────────────────────────────────────────────────────');
  
  // Get quality score
  const score = EmailVerifier.getQualityScore(email);
  console.log(`   Quality Score: ${score}/100`);
  
  // Get verification result
  const result = await EmailVerifier.verify(email);
  console.log(`   Valid: ${result.valid ? '✅ YES' : '❌ NO'}`);
  console.log(`   Confidence: ${result.confidence}%`);
  
  if (result.errors.length > 0) {
    console.log(`   Errors: ${result.errors.join(', ')}`);
  }
  
  if (result.warnings.length > 0) {
    console.log(`   Warnings:`);
    result.warnings.forEach(w => console.log(`     • ${w}`));
  }
  
  // Determine result
  let actualResult;
  if (score < 40) actualResult = 'BAD';
  else if (score < 70) actualResult = 'SUSPICIOUS';
  else actualResult = 'GOOD';
  
  console.log(`   Result: ${actualResult}`);
  console.log(`   Match: ${actualResult === expected ? '✅' : '❌'}`);
}

async function runTests() {
  for (const testCase of testEmails) {
    await testEmail(testCase);
  }
  
  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('✅ All tests completed!\n');
  
  console.log('Quality Score Ranges:');
  console.log('─────────────────────────────────────────────────────────');
  console.log('90-100: Excellent - Real email, no issues');
  console.log('70-89:  Good - Minor warnings, acceptable');
  console.log('40-69:  Suspicious - Multiple warnings, low confidence');
  console.log('0-39:   Bad - Blocked, likely fake/test email');
  console.log('\nBlocked Patterns:');
  console.log('─────────────────────────────────────────────────────────');
  console.log('• Only numbers (123@gmail.com, 789@gmail.com)');
  console.log('• Sequential numbers (123456@gmail.com)');
  console.log('• Test patterns (test@, fake@, dummy@)');
  console.log('• Repeated characters (aaa@, 111@)');
  console.log('• Very short usernames (< 3 characters)');
  console.log('• Too many numbers (> 70% of username)');
}

runTests().catch(console.error);
