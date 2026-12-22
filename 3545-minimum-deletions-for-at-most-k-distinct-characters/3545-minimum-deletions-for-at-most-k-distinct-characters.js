function minDeletion(s, k) {
  const freq = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) {
    freq[s.charCodeAt(i) - 97]++;
  }

  const counts = freq.filter((c) => c > 0).sort((a, b) => a - b);
  if (counts.length <= k) return 0;

  let deletions = 0;
  for (let i = 0; i < counts.length - k; i++) {
    deletions += counts[i];
  }

  return deletions;
}