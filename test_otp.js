import { redis } from './backend/lib/redis.js';

const testSignup = async () => {
    try {
        const email = `testuser_${Date.now()}@example.com`;
        console.log(`Testing signup for ${email}`);
        
        // Step 1: Request OTP
        const res1 = await fetch('http://localhost:5000/api/auth/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: "Test User",
                email,
                password: "password123"
            })
        });
        const data1 = await res1.json();
        console.log("Step 1 Response:", data1);
        
        if (!res1.ok) throw new Error(data1.message);

        // Wait briefly
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Read OTP from Redis
        const redisDataStr = await redis.get(`signup_otp:${email}`);
        if (!redisDataStr) throw new Error("No Redis data found");
        const { otp } = JSON.parse(redisDataStr);
        console.log("Read OTP from Redis:", otp);
        
        // Step 2: Verify OTP
        const res2 = await fetch('http://localhost:5000/api/auth/verify-otp', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, otp })
        });
        const data2 = await res2.json();
        console.log("Step 2 Response:", data2);
        
        if (!res2.ok) throw new Error(data2.message);

        console.log("SIGNUP TEST SUCCESSFUL!");
        await redis.quit(); // Properly close the connection
        process.exit(0);
    } catch (e) {
        console.error("Test failed:", e.message || e);
        await redis.quit(); // Properly close the connection
        process.exit(1);
    }
}

testSignup();
