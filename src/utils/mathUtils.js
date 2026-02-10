
// Fibonacci - Returns series up to N
const getFibonacci = (n) => {
    if (typeof n !== 'number' || n < 0) throw new Error("Invalid input for Fibonacci");
    if (n === 0) return [0]; // Special case handling based on common sequences starting at 0
    if (n === 1) return [0, 1];
    
    // The request asks for "Fibonacci series up to N". 
    // This could mean:
    // 1. Series where numbers are <= N
    // 2. First N numbers
    // The previous prompt said "Fibonacci (int) -> Series as an array", usually implies first N or up to value N.
    // Given standard coding challenges, "up to N" often means values <= N.
    // However, if N is a count, it means first N.
    // Let's assume input is the COUNT of numbers to generate if it's small, or limit value?
    // User prompts: "fibonacci -> Integer" -> "Fibonacci series up to N"
    // Let's interpret "up to N" as values <= n.
    
    // BUT, if input is 5, usually expected 0, 1, 1, 2, 3, 5.
    // Let's stick to generating sequence where last element <= n.
    
    const series = [0, 1];
    let next = series[series.length - 1] + series[series.length - 2];
    while (next <= n) {
        series.push(next);
        next = series[series.length - 1] + series[series.length - 2];
    }
    return series;
};

// Prime - Returns array of prime numbers from input array
const getPrimes = (arr) => {
    if (!Array.isArray(arr)) throw new Error("Invalid input for Prime");
    
    const isPrime = (num) => {
        if (num <= 1) return false;
        if (num <= 3) return true;
        if (num % 2 === 0 || num % 3 === 0) return false;
        let i = 5;
        while (i * i <= num) {
            if (num % i === 0 || num % (i + 2) === 0) return false;
            i += 6;
        }
        return true;
    };

    return arr.filter(num => Number.isInteger(num) && isPrime(num));
};

// LCM - Returns Single LCM value
const calculateLCM = (arr) => {
    if (!Array.isArray(arr) || arr.length === 0) throw new Error("Invalid input for LCM");
    
    const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
    const lcm = (a, b) => (a * b) / gcd(a, b);

    return arr.reduce((acc, curr) => lcm(acc, curr));
};

// HCF - Returns Single HCF value
const calculateHCF = (arr) => {
    if (!Array.isArray(arr) || arr.length === 0) throw new Error("Invalid input for HCF");
    
    const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
    
    return arr.reduce((acc, curr) => gcd(acc, curr));
};

module.exports = {
    getFibonacci,
    getPrimes,
    calculateLCM,
    calculateHCF
};
