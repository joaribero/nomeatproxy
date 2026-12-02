/* Pixel avatars for the chat examples (original drawings, no photos). */
(function () {
  var P = {
    s: '#E9B48F', e: '#B98563', k: '#3A2418', g: '#1C1C1C',
    h: '#6B4A2B', d: '#2A1E18',
    m: '#C9A227', t: '#5B3A1E', b: '#8DB0D6', w: '#FFFFFF'
  };
  var A = {
    // Dwight: center-parted brown hair, glasses, mustard shirt, brown tie
    dwight: [
      '...hhhh...',
      '..hhhhhh..',
      '.hhhshhhh.',
      '.hssssssh.',
      '.sggssggs.',
      '.ssssssss.',
      '.ssskksss.',
      '..ssssss..',
      '.mmmttmmm.',
      'mmmmttmmmm'
    ],
    // Oscar: short dark hair, trimmed beard, light blue shirt
    oscar: [
      '..dddddd..',
      '.dddddddd.',
      '.dssssssd.',
      '.ssssssss.',
      '.skssssks.',
      '.ssssssss.',
      '.seekkees.',
      '..eeeeee..',
      '.bbbwwbbb.',
      'bbbbwwbbbb'
    ]
  };
  Array.prototype.forEach.call(document.querySelectorAll('canvas[data-avatar]'), function (c) {
    var map = A[c.getAttribute('data-avatar')];
    if (!map) return;
    var x = c.getContext('2d');
    map.forEach(function (row, j) {
      for (var i = 0; i < row.length; i++) { var col = P[row[i]]; if (col) { x.fillStyle = col; x.fillRect(i, j, 1, 1); } }
    });
    c.style.width = '100%'; c.style.height = '100%'; c.style.display = 'block'; c.style.imageRendering = 'pixelated';
  });
})();
