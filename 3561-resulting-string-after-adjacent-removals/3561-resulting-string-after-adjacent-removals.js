
var resultingString = function(s) {
    const stack = [];

    for (const ch of s) {
        if (stack.length > 0) {
            const top = stack[stack.length - 1];
            const diff = Math.abs(ch.charCodeAt(0) - top.charCodeAt(0));

            if (diff === 1 || diff === 25) {
                stack.pop();
                continue;
            }
        }

        stack.push(ch);
    }

    return stack.join('');
};

