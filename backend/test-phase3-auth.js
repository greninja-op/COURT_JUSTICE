// Test Phase 3 Authentication Endpoints
// Run this with: node test-phase3-auth.js

const axios = require('axios');

const BASE_URL = 'http://localhost:3000/api/auth';

// Test data
const civilianData = {
    full_name: "Melbin KS",
    email: "melbin@gmail.com",
    password: "mypassword123",
    phone: "9876543210"
};

const lawyerData = {
    full_name: "Adv. John Doe",
    email: "john.law@court.in",
    password: "lawyerpass123",
    phone: "9876543211",
    bar_council_id: "KERALA/2024/99",
    specialization: "Criminal Defense"
};

async function testCivilianSignup() {
    console.log('\n🧪 Test 1: Civilian Signup');
    console.log('POST', BASE_URL + '/signup/civilian');
    console.log('Body:', JSON.stringify(civilianData, null, 2));
    
    try {
        const response = await axios.post(BASE_URL + '/signup/civilian', civilianData);
        console.log('✅ Success!');
        console.log('Response:', JSON.stringify(response.data, null, 2));
        return response.data.token;
    } catch (error) {
        if (error.response) {
            console.log('❌ Error:', error.response.status, error.response.data);
        } else {
            console.log('❌ Error:', error.message);
        }
        return null;
    }
}

async function testLawyerSignup() {
    console.log('\n🧪 Test 2: Lawyer Signup');
    console.log('POST', BASE_URL + '/signup/lawyer');
    console.log('Body:', JSON.stringify(lawyerData, null, 2));
    
    try {
        const response = await axios.post(BASE_URL + '/signup/lawyer', lawyerData);
        console.log('✅ Success!');
        console.log('Response:', JSON.stringify(response.data, null, 2));
        console.log('Note: Lawyer needs admin approval before login');
    } catch (error) {
        if (error.response) {
            console.log('❌ Error:', error.response.status, error.response.data);
        } else {
            console.log('❌ Error:', error.message);
        }
    }
}

async function testLogin(email, password, description) {
    console.log(`\n🧪 Test 3: Login (${description})`);
    console.log('POST', BASE_URL + '/login');
    console.log('Body:', JSON.stringify({ email, password }, null, 2));
    
    try {
        const response = await axios.post(BASE_URL + '/login', { email, password });
        console.log('✅ Success!');
        console.log('Response:', JSON.stringify(response.data, null, 2));
        return response.data.token;
    } catch (error) {
        if (error.response) {
            console.log('❌ Error:', error.response.status, error.response.data);
        } else {
            console.log('❌ Error:', error.message);
        }
        return null;
    }
}

async function testExistingUser() {
    console.log('\n🧪 Test 4: Existing User Login (qwerty@gmail.com)');
    return await testLogin('qwerty@gmail.com', '12345678', 'Existing Lawyer');
}

async function runAllTests() {
    console.log('========================================');
    console.log('Phase 3 Authentication Tests');
    console.log('========================================');
    console.log('Make sure backend is running on port 3000');
    console.log('');
    
    // Test existing user first
    await testExistingUser();
    
    // Test new civilian signup
    const civilianToken = await testCivilianSignup();
    
    // Test new lawyer signup
    await testLawyerSignup();
    
    // Test civilian login
    if (civilianToken) {
        await testLogin(civilianData.email, civilianData.password, 'New Civilian');
    }
    
    console.log('\n========================================');
    console.log('Tests Complete!');
    console.log('========================================');
    console.log('\nEndpoints Available:');
    console.log('  POST /api/auth/signup/civilian');
    console.log('  POST /api/auth/signup/lawyer');
    console.log('  POST /api/auth/login');
    console.log('\nBackward Compatible:');
    console.log('  POST /api/auth/register (civilian)');
    console.log('  POST /api/auth/register-lawyer');
}

// Check if axios is installed
try {
    require.resolve('axios');
    runAllTests();
} catch (e) {
    console.log('❌ axios not found. Installing...');
    console.log('Run: npm install axios');
    console.log('Then run this script again: node test-phase3-auth.js');
}
