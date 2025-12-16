const http = require('http');

const postRequest = (path, data) => {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: '127.0.0.1',
            port: 5001,
            path: path,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(data)
            }
        };

        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => {
                try {
                    const parsed = JSON.parse(body);
                    resolve({ status: res.statusCode, body: parsed });
                } catch (e) {
                    console.error('Failed to parse response:', body);
                    resolve({ status: res.statusCode, body: body });
                }
            });
        });

        req.on('error', (e) => reject(e));
        req.write(data);
        req.end();
    });
};

const runTests = async () => {
    try {
        console.log('Testing Registration...');
        const user = JSON.stringify({
            name: 'Test Generator',
            email: `test${Date.now()}@example.com`,
            password: 'password123',
            role: 'generator'
        });

        const regRes = await postRequest('/api/auth/register', user);
        console.log('Registration Status:', regRes.status);
        console.log('Registration Body:', JSON.stringify(regRes.body, null, 2));

        if (regRes.status !== 201) throw new Error(`Registration failed: ${regRes.status}`);

        console.log('\nTesting Login...');
        const loginCreds = JSON.stringify({
            email: JSON.parse(user).email,
            password: 'password123'
        });

        const loginRes = await postRequest('/api/auth/login', loginCreds);
        console.log('Login Status:', loginRes.status);
        console.log('Login Body Has Token:', !!loginRes.body.token);

        if (loginRes.status !== 200) throw new Error(`Login failed: ${loginRes.status}`);

        console.log('\nSUCCESS: Auth flow verified');
    } catch (error) {
        console.error('\nFAILURE:', error.message);
        process.exit(1);
    }
};

runTests();
