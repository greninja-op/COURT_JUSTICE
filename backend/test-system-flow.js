const axios = require('axios');
const API_URL = 'http://localhost:3000/api';

const testFlow = async () => {
  try {
    console.log("🚀 Starting System Integration Test (Role-Based Login)...");

    const commonPassword = '#qwertyu';

    // 1. ADMIN TEST
    console.log("\n--- Testing Admin Panel ---");
    const adminLogin = await axios.post(`${API_URL}/auth/login`, { 
        email: 'admin', // Using username in the email field
        password: commonPassword 
    });
    const adminToken = adminLogin.data.token;
    console.log("✅ Admin Logged In Successfully.");

    const stats = await axios.get(`${API_URL}/admin/stats`, { 
        headers: { Authorization: `Bearer ${adminToken}` } 
    });
    console.log("📊 System Stats:", stats.data);

    // 2. JUDGE TEST
    console.log("\n--- Testing Judge Workflow ---");
    const judgeLogin = await axios.post(`${API_URL}/auth/login`, { 
        email: 'judge', 
        password: commonPassword 
    });
    const judgeToken = judgeLogin.data.token;
    console.log("✅ Judge Logged In Successfully.");

    const pendingCases = await axios.get(`${API_URL}/judge/pending`, { 
        headers: { Authorization: `Bearer ${judgeToken}` } 
    });
    console.log(`⚖️ Pending Cases Found: ${pendingCases.data.length}`);

    // 3. CIVILIAN/LAWYER CHECK (Optional Login Check)
    const lawyerLogin = await axios.post(`${API_URL}/auth/login`, { 
        email: 'lawyer', 
        password: commonPassword 
    });
    console.log("✅ Lawyer Logged In Successfully.");

    console.log("\n✨ ALL ROLE LOGINS & INITIAL API CALLS SUCCESSFUL ✨");

  } catch (error) {
    console.error("❌ TEST FAILED:");
    if (error.response) {
        console.error(`Status: ${error.response.status}`);
        console.error(`Message: ${JSON.stringify(error.response.data)}`);
    } else {
        console.error(error.message);
    }
  }
};

testFlow();