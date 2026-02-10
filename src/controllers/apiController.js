const { getFibonacci, getPrimes, calculateLCM, calculateHCF } = require('../utils/mathUtils');
const { getAIResponse } = require('../services/aiService');
const dotenv = require('dotenv');

dotenv.config();

const OFFICIAL_EMAIL = process.env.OFFICIAL_EMAIL || "lovish0560.be23@chitkara.edu.in";

const handleBfhlRequest = async (req, res) => {
    try {
        const body = req.body;

        // Validation: Check if body exists and is an object
        if (!body || typeof body !== 'object' || Array.isArray(body)) {
            return res.status(400).json({
                is_success: false,
                official_email: OFFICIAL_EMAIL,
                error: "Invalid request body"
            });
        }

        const keys = Object.keys(body);

        // Validation: Exactly one key required
        if (keys.length !== 1) {
            return res.status(400).json({
                is_success: false,
                official_email: OFFICIAL_EMAIL,
                error: "Request must contain exactly one valid key"
            });
        }

        const key = keys[0];
        let result;

        switch (key) {
            case 'fibonacci':
                const n = body.fibonacci;
                if (!Number.isInteger(n) || n < 0) {
                    throw new Error("Invalid input for Fibonacci: must be a non-negative integer");
                }
                result = getFibonacci(n);
                break;

            case 'prime':
                const primeArr = body.prime;
                if (!Array.isArray(primeArr) || !primeArr.every(Number.isInteger)) {
                    throw new Error("Invalid input for Prime: must be an array of integers");
                }
                result = getPrimes(primeArr);
                break;

            case 'lcm':
                const lcmArr = body.lcm;
                if (!Array.isArray(lcmArr) || lcmArr.length === 0 || !lcmArr.every(num => Number.isInteger(num) && num > 0)) {
                    throw new Error("Invalid input for LCM: must be an array of positive integers");
                }
                result = calculateLCM(lcmArr);
                break;

            case 'hcf':
                const hcfArr = body.hcf;
                if (!Array.isArray(hcfArr) || hcfArr.length === 0 || !hcfArr.every(num => Number.isInteger(num) && num > 0)) {
                    throw new Error("Invalid input for HCF: must be an array of positive integers");
                }
                result = calculateHCF(hcfArr);
                break;

            case 'AI':
                const question = body.AI;
                if (typeof question !== 'string' || question.trim().length === 0) {
                    throw new Error("Invalid input for AI: must be a non-empty string");
                }
                result = await getAIResponse(question);
                break;

            default:
                return res.status(400).json({
                    is_success: false,
                    official_email: OFFICIAL_EMAIL,
                    error: "Invalid key. Allowed keys: fibonacci, prime, lcm, hcf, AI"
                });
        }

        return res.status(200).json({
            is_success: true,
            official_email: OFFICIAL_EMAIL,
            data: result
        });

    } catch (error) {
        return res.status(400).json({
            is_success: false,
            official_email: OFFICIAL_EMAIL,
            error: error.message || "Internal Server Error"
        });
    }
};

const healthCheck = (req, res) => {
    return res.status(200).json({
        is_success: true,
        official_email: OFFICIAL_EMAIL
    });
};

module.exports = {
    handleBfhlRequest,
    healthCheck
};
