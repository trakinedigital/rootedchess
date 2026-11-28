(function () {
  var boardEl = document.getElementById('board');
  var label = document.getElementById('move-label');
  var replayBtn = document.getElementById('replay');

  var START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR';
  var GLYPH = { k: '\u265A', q: '\u265B', r: '\u265C', b: '\u265D', n: '\u265E', p: '\u265F' };
  var MOVES = [
    ['e2e4', '1. e4'], ['e7e5', '1... e5'],
    ['g1f3', '2. Nf3'], ['b8c6', '2... Nc6'],
    ['f1c4', '3. Bc4'], ['f8c5', '3... Bc5'],
    ['c2c3', '4. c3'], ['g8f6', '4... Nf6'],
    ['d2d4', '5. d4'], ['e5d4', '5... exd4']
  ];
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var timer;

  function setup() {
    var squares = [];
    START.split('/').forEach(function (row) {
      row.split('').forEach(function (ch) {
        if (/\d/.test(ch)) { for (var i = 0; i < +ch; i++) squares.push(null); }
        else squares.push(ch);
      });
    });
    return squares;
  }

  function idx(name) {
    return (8 - +name[1]) * 8 + (name.charCodeAt(0) - 97);
  }

  function draw(squares, from, to) {
    boardEl.innerHTML = '';
    squares.forEach(function (p, i) {
      var r = Math.floor(i / 8), c = i % 8;
      var d = document.createElement('div');
      d.className = 'sq ' + ((r + c) % 2 ? 'd' : 'l') + (i === from || i === to ? ' hit' : '');
      if (p) {
        var s = document.createElement('span');
        var white = p === p.toUpperCase();
        s.className = 'p ' + (white ? 'w' : 'b');
        s.textContent = GLYPH[p.toLowerCase()] + '\uFE0E';
        d.appendChild(s);
      }
      boardEl.appendChild(d);
    });
  }

  function play() {
    clearTimeout(timer);
    var squares = setup();
    var step = 0;
    draw(squares);
    label.textContent = 'Italian Game';

    function next() {
      if (step >= MOVES.length) return;
      var m = MOVES[step][0];
      var from = idx(m.slice(0, 2)), to = idx(m.slice(2, 4));
      squares[to] = squares[from];
      squares[from] = null;
      draw(squares, from, to);
      label.textContent = 'Italian Game: ' + MOVES[step][1];
      step++;
      if (!reduce) timer = setTimeout(next, 1000);
      else next();
    }
    timer = setTimeout(next, reduce ? 0 : 900);
  }

  replayBtn.addEventListener('click', play);
  play();
})();