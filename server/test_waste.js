const http = require('http');

const request = (path, method, data, token) => {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: '127.0.0.1',
            port: 5001,
            path: path,
            method: method,
            headers: {
                'Content-Type': 'application/json',
            }
        };

        if (data) {
            options.headers['Content-Length'] = Buffer.byteLength(data);
        }
        if (token) {
            options.headers['Authorization'] = `Bearer ${token}`;
        }

        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => {
                try {
                    const parsed = body ? JSON.parse(body) : {};
                    resolve({ status: res.statusCode, body: parsed });
                } catch (e) {
                    console.error('Parse error', body);
                    resolve({ status: res.statusCode, body });
                }
            });
        });

        req.on('error', (e) => reject(e));
        if (data) req.write(data);
        req.end();
    });
};

const runTests = async () => {
    try {
        console.log('--- Setup: Registering User ---');
        const userEmail = `wasteGen${Date.now()}@test.com`;
        const user = JSON.stringify({
            name: 'Waste Generator',
            email: userEmail,
            password: 'password123',
            role: 'generator'
        });

        const regRes = await request('/api/auth/register', 'POST', user);
        if (regRes.status !== 201) throw new Error(`Registration failed: ${regRes.status}`);
        const token = regRes.body.token;
        console.log('User registered, Token received.');

        console.log('\n--- Test 1: Create Waste Listing ---');
        const listingData = JSON.stringify({
            wasteType: 'Organic Veg Peels',
            quantity: 15,
            description: 'Fresh peels from canteen lunch prep'
        });

        const createRes = await request('/api/waste', 'POST', listingData, token);
        console.log('Create Status:', createRes.status);
        console.log('Created ID:', createRes.body._id);

        if (createRes.status !== 201) throw new Error('Create listing failed');
        const listingId = createRes.body._id;

        console.log('\n--- Test 2: Get Listings ---');
        const getRes = await request('/api/waste', 'GET', null, null);
        console.log('Get Status:', getRes.status);
        console.log('Listings Count:', getRes.body.length);

        const found = getRes.body.find(l => l._id === listingId);
        console.log('My Listing Found:', !!found);
        if (!found) throw new Error('Listing not found in GET response');

        console.log('\n--- Test 3: Delete Listing ---');
        const delRes = await request(`/api/waste/${listingId}`, 'DELETE', null, token);
        console.log('Delete Status:', delRes.status);
        if (delRes.status !== 200) throw new Error('Delete listing failed');

        // Verify deletion
        const getRes2 = await request('/api/waste', 'GET', null, null);
        const found2 = getRes2.body.find(l => l._id === listingId);
        console.log('Listing gone after delete:', !found2);
        if (found2) throw new Error('Listing still exists after delete');

        console.log('\nSUCCESS: Waste API verified');

    } catch (error) {
        console.error('\nFAILURE:', error.message);
        process.exit(1);
    }
};

runTests();
