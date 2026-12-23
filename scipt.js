(function () {
  var pages = [].slice.call(document.querySelectorAll(".page"));
  var book = document.getElementById("book");
  var prev = document.getElementById("prev"),
    next = document.getElementById("next");
  var n = pages.length,
    cur = 0,
    side = 0;
  var mq = window.matchMedia("(max-width: 819px)");
  function mobile() {
    return mq.matches;
  }

  pages.forEach(function (p, i) {
    p.style.zIndex = n - i;
  });

  function render() {
    var m = mobile();
    if (!m) side = 0;
    pages.forEach(function (p, i) {
      var fl = i < cur || (m && i === cur && side === 1);
      p.classList.toggle("flipped", fl);
      p.style.zIndex = fl ? i : n - i;
    });
    book.classList.toggle("closed", cur === 0);
    book.classList.toggle("showback", m && side === 1);
    document.getElementById("lastPage").classList.toggle("show", cur === n - 1);
    prev.disabled = cur === 0 && side === 0;
    next.disabled = m ? cur === n - 1 && side === 1 : cur >= n - 1;
    next.textContent = cur === 0 && side === 0 ? "Open" : "Next";
  }
  function go(d) {
    if (mobile()) {
      if (d > 0) {
        if (side === 0) {
          side = 1;
        } else if (cur < n - 1) {
          cur++;
          side = 0;
        } else return;
      } else {
        if (side === 1) {
          side = 0;
        } else if (cur > 0) {
          cur--;
          side = 1;
        } else return;
      }
      render();
      return;
    }
    var t = cur + d;
    if (t < 0 || t > n - 1) return;
    cur = t;
    render();
  }
  next.addEventListener("click", function () {
    go(1);
  });
  prev.addEventListener("click", function () {
    go(-1);
  });
  pages.forEach(function (p, i) {
    p.addEventListener("click", function () {
      if (i === cur) go(1);
      else if (!mobile() && i === cur - 1) go(-1);
    });
  });

  var h = document.getElementById("hearts"),
    em = ["🤍", "💗", "✨", "🌷"];
  for (var k = 0; k < 14; k++) {
    var s = document.createElement("span");
    s.textContent = em[k % em.length];
    s.style.left = Math.random() * 100 + "vw";
    s.style.animationDuration = 9 + Math.random() * 10 + "s";
    s.style.animationDelay = -Math.random() * 14 + "s";
    s.style.fontSize = 12 + Math.random() * 16 + "px";
    h.appendChild(s);
  }
  window.addEventListener("resize", render);
  render();
})();
