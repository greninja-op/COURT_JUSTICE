// Test script for Judge Case Management endpoints
const axios = require('axios');

const BASE_URL = 'http://localhost:3000/api';

// Test credentials (use existing judge account)
const JUDGE_EMAIL = 'judge@court.in';
const JUDGE_PASSWORD = 'judge123';

let authToken = '';

async function login() {
    try {
        console.log('🔐 Logging in as Judge...');
        const response = await axios.post(`${BASE_URL}/auth/login`, {
            email: JUDGE_EMAIL,
            password: JUDGE_PASSWORD
        });
        
        authToken = response.data.token;
        console.log('✅ Login successful');
        console.log('Token:', authToken.substring(0, 20) + '...\n');
        return true;
    } catch (error) {
        console.error('❌ Login failed:', error.response?.data || error.message);
        return false;
    }
}

async function testGetPendingCases() {
    try {
        console.log('📋 Testing GET /api/judge/pending...');
        const response = await axios.get(`${BASE_URL}/judge/pending`, {
            headers: { Authorization: `Bearer ${authToken}` }
        });
        
        console.log('✅ Pending cases fetched successfully');
        console.log(`Found ${response.data.cases.length} pending cases`);
        
        if (response.data.cases.length > 0) {
            console.log('\nFirst pending case:');
            console.log(JSON.stringify(response.data.cases[0], null, 2));
        }
        console.log('');
        
        return response.data.cases[0]?.id; // Return first case ID for decision test
    } catch (error) {
        console.error('❌ Failed to fetch pending cases:', error.response?.data || error.message);
        return null;
    }
}

async function testGetJudgeStats() {
    try {
        console.log('📊 Testing GET /api/judge/stats...');
        const response = await axios.get(`${BASE_URL}/judge/stats`, {
            headers: { Authorization: `Bearer ${authToken}` }
        });
        
        console.log('✅ Judge stats fetched successfully');
        console.log('\nDashboard Analytics:');
        console.log(`  Pending Cases: ${response.data.stats.pendingCount}`);
        console.log(`  Today's Hearings: ${response.data.stats.todaysHearings}`);
        console.log(`  Active Caseload: ${response.data.stats.activeCaseload}`);
        console.log(`  Disposed This Year: ${response.data.stats.disposedYearly}`);
        console.log('');
    } catch (error) {
        console.error('❌ Failed to fetch judge stats:', error.response?.data || error.message);
        console.log('');
    }
}

async function testAcceptCase(caseId) {
    if (!caseId) {
        console.log('⚠️  No case ID available for accept test\n');
        return;
    }
    
    try {
        console.log(`✅ Testing PATCH /api/judge/${caseId}/decision (ACCEPT)...`);
        console.log('   This will:');
        console.log('   - Generate sequential diary number from counters table');
        console.log('   - Find next available hearing date (max 10/day, skip weekends)');
        console.log('   - Create notices for filer AND respondent (if registered)');
        console.log('');
        
        const response = await axios.patch(
            `${BASE_URL}/judge/${caseId}/decision`,
            {
                decision: 'ACCEPT'
            },
            {
                headers: { Authorization: `Bearer ${authToken}` }
            }
        );
        
        console.log('✅ Case accepted successfully');
        console.log('Response:', JSON.stringify(response.data, null, 2));
        console.log('');
        
        // Show the smart scheduling details
        if (response.data.case) {
            console.log('📅 Smart Scheduling Results:');
            console.log(`   Diary Number: ${response.data.case.diary_number}`);
            console.log(`   Hearing Date: ${response.data.case.hearing_date}`);
            console.log(`   Hearing Time: ${response.data.case.hearing_time}`);
            console.log(`   Filer Notice Sent: ${response.data.case.notices_sent.filer}`);
            console.log(`   Respondent Notice Sent: ${response.data.case.notices_sent.respondent}`);
            console.log('');
        }
    } catch (error) {
        console.error('❌ Failed to accept case:', error.response?.data || error.message);
        console.log('');
    }
}

async function testRejectCase(caseId) {
    if (!caseId) {
        console.log('⚠️  No case ID available for reject test\n');
        return;
    }
    
    try {
        console.log(`🚫 Testing PATCH /api/judge/${caseId}/decision (REJECT)...`);
        const response = await axios.patch(
            `${BASE_URL}/judge/${caseId}/decision`,
            {
                decision: 'REJECT',
                rejection_reason: 'Insufficient evidence provided'
            },
            {
                headers: { Authorization: `Bearer ${authToken}` }
            }
        );
        
        console.log('✅ Case rejected successfully');
        console.log('Response:', JSON.stringify(response.data, null, 2));
        console.log('');
    } catch (error) {
        console.error('❌ Failed to reject case:', error.response?.data || error.message);
        console.log('');
    }
}

async function runTests() {
    console.log('='.repeat(60));
    console.log('JUDGE CASE MANAGEMENT ENDPOINT TESTS');
    console.log('='.repeat(60) + '\n');
    
    // Step 1: Login
    const loginSuccess = await login();
    if (!loginSuccess) {
        console.log('Cannot proceed without authentication');
        return;
    }
    
    // Step 2: Get judge stats
    await testGetJudgeStats();
    
    // Step 3: Get pending cases
    const firstCaseId = await testGetPendingCases();
    
    // Step 3: Test accept decision (optional - comment out if you don't want to modify data)
    // await testAcceptCase(firstCaseId);
    
    // Step 4: Test reject decision (optional - comment out if you don't want to modify data)
    // await testRejectCase(firstCaseId);
    
    console.log('='.repeat(60));
    console.log('TESTS COMPLETED');
    console.log('='.repeat(60));
    console.log('\n💡 To test decision endpoints, uncomment the lines in runTests()');
}

// Run the tests
runTests().catch(console.error);
