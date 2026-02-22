// Test Phase 4 Case Filing
// Run this with: node test-phase4-cases.js

const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');
const path = require('path');

const BASE_URL = 'http://localhost:3000/api/cases';

// Create a test PDF file if it doesn't exist
function createTestPDF() {
    const testPdfPath = path.join(__dirname, 'test-petition.pdf');
    
    if (!fs.existsSync(testPdfPath)) {
        // Create a simple PDF-like file for testing
        const pdfContent = `%PDF-1.4
1 0 obj
<<
/Type /Catalog
/Pages 2 0 R
>>
endobj
2 0 obj
<<
/Type /Pages
/Kids [3 0 R]
/Count 1
>>
endobj
3 0 obj
<<
/Type /Page
/Parent 2 0 R
/Resources <<
/Font <<
/F1 <<
/Type /Font
/Subtype /Type1
/BaseFont /Helvetica
>>
>>
>>
/MediaBox [0 0 612 792]
/Contents 4 0 R
>>
endobj
4 0 obj
<<
/Length 44
>>
stream
BT
/F1 12 Tf
100 700 Td
(Test Petition Document) Tj
ET
endstream
endobj
xref
0 5
0000000000 65535 f
0000000009 00000 n
0000000058 00000 n
0000000115 00000 n
0000000317 00000 n
trailer
<<
/Size 5
/Root 1 0 R
>>
startxref
410
%%EOF`;
        
        fs.writeFileSync(testPdfPath, pdfContent);
        console.log('✅ Created test PDF file:', testPdfPath);
    }
    
    return testPdfPath;
}

async function testFileCase() {
    console.log('\n🧪 Test 1: File a New Case');
    console.log('POST', BASE_URL + '/file');
    
    try {
        const testPdfPath = createTestPDF();
        
        const formData = new FormData();
        formData.append('petition_pdf', fs.createReadStream(testPdfPath));
        formData.append('respondent_name', 'Evil Corporation Pvt Ltd');
        formData.append('title', 'Illegal Land Acquisition');
        formData.append('user_id', '1'); // Use existing user ID
        
        const response = await axios.post(BASE_URL + '/file', formData, {
            headers: formData.getHeaders()
        });
        
        console.log('✅ Success!');
        console.log('Response:', JSON.stringify(response.data, null, 2));
        return response.data.caseId;
    } catch (error) {
        if (error.response) {
            console.log('❌ Error:', error.response.status, error.response.data);
        } else {
            console.log('❌ Error:', error.message);
        }
        return null;
    }
}

async function testGetAllCases() {
    console.log('\n🧪 Test 2: Get All Cases');
    console.log('GET', BASE_URL);
    
    try {
        const response = await axios.get(BASE_URL);
        console.log('✅ Success!');
        console.log(`Found ${response.data.cases.length} cases`);
        if (response.data.cases.length > 0) {
            console.log('Latest case:', JSON.stringify(response.data.cases[0], null, 2));
        }
    } catch (error) {
        if (error.response) {
            console.log('❌ Error:', error.response.status, error.response.data);
        } else {
            console.log('❌ Error:', error.message);
        }
    }
}

async function testGetCaseById(caseId) {
    if (!caseId) {
        console.log('\n⏭️  Skipping Test 3: No case ID available');
        return;
    }
    
    console.log('\n🧪 Test 3: Get Case by ID');
    console.log('GET', BASE_URL + '/' + caseId);
    
    try {
        const response = await axios.get(BASE_URL + '/' + caseId);
        console.log('✅ Success!');
        console.log('Case:', JSON.stringify(response.data.case, null, 2));
        console.log('Evidence:', JSON.stringify(response.data.evidence, null, 2));
    } catch (error) {
        if (error.response) {
            console.log('❌ Error:', error.response.status, error.response.data);
        } else {
            console.log('❌ Error:', error.message);
        }
    }
}

async function testUpdateCase(caseId) {
    if (!caseId) {
        console.log('\n⏭️  Skipping Test 4: No case ID available');
        return;
    }
    
    console.log('\n🧪 Test 4: Update Case Status');
    console.log('PUT', BASE_URL + '/' + caseId);
    
    try {
        const response = await axios.put(BASE_URL + '/' + caseId, {
            status: 'HEARING',
            judge_notes: 'Case scheduled for hearing next week'
        });
        console.log('✅ Success!');
        console.log('Updated case:', JSON.stringify(response.data.case, null, 2));
    } catch (error) {
        if (error.response) {
            console.log('❌ Error:', error.response.status, error.response.data);
        } else {
            console.log('❌ Error:', error.message);
        }
    }
}

async function runAllTests() {
    console.log('========================================');
    console.log('Phase 4 Case Filing Tests');
    console.log('========================================');
    console.log('Make sure backend is running on port 3000');
    console.log('Make sure MinIO is running on port 9000');
    console.log('');
    
    // Test file case
    const caseId = await testFileCase();
    
    // Test get all cases
    await testGetAllCases();
    
    // Test get case by ID
    await testGetCaseById(caseId);
    
    // Test update case
    await testUpdateCase(caseId);
    
    console.log('\n========================================');
    console.log('Tests Complete!');
    console.log('========================================');
    console.log('\nPhase 4 Endpoints:');
    console.log('  POST /api/cases/file          - File new case');
    console.log('  GET  /api/cases               - Get all cases');
    console.log('  GET  /api/cases/:id           - Get case by ID');
    console.log('  PUT  /api/cases/:id           - Update case');
    console.log('  POST /api/cases/evidence      - Upload evidence');
    console.log('\nKey Features:');
    console.log('  ✅ File upload with multer');
    console.log('  ✅ SHA-256 hash generation');
    console.log('  ✅ MinIO storage integration');
    console.log('  ✅ CNR number generation');
    console.log('  ✅ Evidence tracking');
}

// Check if form-data is installed
try {
    require.resolve('form-data');
    runAllTests();
} catch (e) {
    console.log('❌ form-data not found. Installing...');
    console.log('Run: npm install form-data');
    console.log('Then run this script again: node test-phase4-cases.js');
}
