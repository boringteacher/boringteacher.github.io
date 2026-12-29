/* Boring Teacher: the mock tests in the order they were added to the site, oldest first.
   When you add a new mock, put its exact title at the END of this list.
   The leaderboard's "latest mock" is the newest one here that already has results. */
window.BT_MOCKS = [
  'Full Mock Test 06.11.2026',
  'Full Mock Test 15.12.2026',
  'Full Mock Test 16.10.2026',
  'Full Mock Test 22.12.2026',
  'Full Mock Test 29.12.2026',
  'IELTS 1 Mock Test 29.12.2026',
  'IELTS 3 Mock Test 29.12.2026'
];
window.btMockOrder = function (list) {
  var o = window.BT_MOCKS || [];
  return list.slice().sort(function (a, b) {
    var i = o.indexOf(a), j = o.indexOf(b);
    return (i - j) || String(a).localeCompare(String(b));
  });
};
