//ensureJwtSecret.js
/* Load environment variables from a .env 
file using the dotenv package*/
require('dotenv').config();
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const envFilePath = path.join(process.cwd(), '.env');

function ensureEnvHasKey(content, keyLine) {
    const hasKey = /(^|\r?\n)JWT_SECRET_KEY\s*=/.test(content);

    if (!hasKey) {
        return content + (content.endsWith('\n') ? '' : '\n') + keyLine;
    }
    return content.replace(
        /(^|\r?\n)JWT_SECRET_KEY\s*=\s*(?:\r?\n|$)/,
        `${process.platform === 'win32' ? '\r\n' : '\n'}${keyLine}`
    );
};

// Default to an empty options object so ensureJwtSecret() can be called with no arguments
function ensureJwtSecret({failIfMissingInProd = true} = {}) {
    const nodeEnv = (process.env.NODE_ENV || 'development').toLowerCase();
    let jwtKey = (process.env.JWT_SECRET_KEY || '').trim();

    if (jwtKey) {
        return jwtKey;
    }

    if (nodeEnv === 'production' && failIfMissingInProd) {
        console.error('[FATAL: ensureJwtSecret.js] JWT_SECRET_KEY is missing in production. Set it in the environment or .env.');
        process.exit(1);
    }
    jwtKey = crypto.randomBytes(64).toString('hex');
    const jwtSecretLine = `JWT_SECRET_KEY=${jwtKey}\n`;

    if (fs.existsSync(envFilePath)) {
        const envContent = fs.readFileSync(envFilePath, 'utf-8');
        const updated = ensureEnvHasKey(envContent, jwtSecretLine.trim());
        // Only write if content changed
        if (updated !== envContent) {
            fs.writeFileSync(envFilePath, updated, { mode: 0o600 });
            console.log('[INFO] JWT secret key saved to .env');
        }
    } else {
        fs.writeFileSync(envFilePath, jwtSecretLine, { mode: 0o600 });
        console.log('[INFO] .env created and JWT secret key added');
    }
    process.env.JWT_SECRET_KEY = jwtKey;
    return jwtKey;
}

//Export the function
module.exports = ensureJwtSecret;