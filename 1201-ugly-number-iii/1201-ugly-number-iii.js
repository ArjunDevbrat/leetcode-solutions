
var nthUglyNumber = function(n, a, b, c) {
    n = BigInt(n);
    a = BigInt(a);
    b = BigInt(b);
    c = BigInt(c);

    // GCD function
    function gcd(x, y) {
        while (y !== 0n) {
            let temp = y;
            y = x % y;
            x = temp;
        }
        return x;
    }

    // LCM function
    function lcm(x, y) {
        return (x / gcd(x, y)) * y;
    }

    // Calculate LCMs
    let ab = lcm(a, b);
    let bc = lcm(b, c);
    let ac = lcm(a, c);
    let abc = lcm(ab, c);

    // Count ugly numbers up to x
    function count(x) {
        return (
            x / a +
            x / b +
            x / c -
            x / ab -
            x / bc -
            x / ac +
            x / abc
        );
    }

    // Binary Search
    let low = 1n;
    let high = 2000000000n;

    while (low < high) {
        let mid = low + (high - low) / 2n;

        if (count(mid) >= n) {
            high = mid;
        } else {
            low = mid + 1n;
        }
    }

    return Number(low);
};
