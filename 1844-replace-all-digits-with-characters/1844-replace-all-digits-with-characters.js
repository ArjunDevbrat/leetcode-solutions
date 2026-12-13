/**
 * @param {string} s
 * @return {string}
 */
var replaceDigits = function(s) {
    const chars = s.split('');

    for (let i = 1; i < chars.length; i += 2) {
        const prevCharCode = chars[i - 1].charCodeAt(0);
        const shiftAmount = Number(chars[i]);
        chars[i] = String.fromCharCode(prevCharCode + shiftAmount);
    }

    return chars.join('');
};

// Example usage:
console.log(replaceDigits("a1c1e1"));    // "abcdef"
console.log(replaceDigits("a1b2c3d4e")); // "abbdcfdhe"