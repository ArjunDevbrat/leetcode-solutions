
var minimumBuckets = function(hamsters) {
    const n = hamsters.length;
    const arr = hamsters.split('');
    let count = 0;

    for (let i = 0; i < n; i++) {
        if (arr[i] !== 'H') continue;

        // Already fed by a bucket on the left
        if (i > 0 && arr[i - 1] === 'B') {
            continue;
        }

        // Place bucket on the right if possible
        if (i + 1 < n && arr[i + 1] === '.') {
            arr[i + 1] = 'B';
            count++;
        }
        // Otherwise place bucket on the left
        else if (i > 0 && arr[i - 1] === '.') {
            arr[i - 1] = 'B';
            count++;
        }
        // Cannot feed this hamster
        else {
            return -1;
        }
    }

    return count;
};

