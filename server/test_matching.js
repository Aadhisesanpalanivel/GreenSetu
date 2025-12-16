const http = require('http');

const request = (path, method, data, token) => {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: '127.0.0.1',
            port: 5001,
            path: path,
            method: method,
            headers: { 'Content-Type': 'application/json' }
        };
        if (token) options.headers['Authorization'] = `Bearer ${token}`;

        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', c => body += c);
            res.on('end', () => resolve({ status: res.statusCode, body: JSON.parse(body) }));
        });
        req.on('error', reject);
        if (data) req.write(data);
        req.end();
    });
};

const run = async () => {
    // 1. Get token
    const userEmail = `matcher${Date.now()}@test.com`;
    const reg = await request('/api/auth/register', 'POST', JSON.stringify({
        name: 'Matcher', email: userEmail, password: 'password123', role: 'generator'
    }));
    const token = reg.body.token;

    // 2. Create two listings: one Organic, one Plastic (just for test)
    await request('/api/waste', 'POST', JSON.stringify({
        wasteType: 'Organic', quantity: 10, description: 'Food'
    }), token);
    await request('/api/waste', 'POST', JSON.stringify({
        wasteType: 'Plastic', quantity: 5, description: 'Bottles'
    }), token);

    // 3. Match Organic
    const res = await request('/api/waste?type=Organic', 'GET');
    console.log('Organic Matches:', res.body.length);
    const valid = res.body.every(l => l.wasteType === 'Organic');
    console.log('All are Organic:', valid);

    if (res.body.length > 0 && valid) {
        console.log('SUCCESS: Matching works');
    } else {
        console.error('FAILURE: Filtering failed');
    }
};
run();
