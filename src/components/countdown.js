
  (function () {
    const deadline = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    function pad(n) { return String(n).padStart(2, '0'); }

    function tick() {
      const diff = deadline - Date.now();
      if (diff <= 0) {
        ['days','hours','mins','secs'].forEach(id => {
          document.getElementById('countdown-' + id).textContent = '00';
        });
        return;
      }
      const days  = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins  = Math.floor((diff % 3600000)  / 60000);
      const secs  = Math.floor((diff % 60000)    / 1000);

      document.getElementById('countdown-days').textContent  = pad(days);
      document.getElementById('countdown-hours').textContent = pad(hours);
      document.getElementById('countdown-mins').textContent  = pad(mins);
      document.getElementById('countdown-secs').textContent  = pad(secs);
    }

    tick();
    setInterval(tick, 1000);
  })();