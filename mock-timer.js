(() => {
  window.startPracticeTimer = function (display, minutes, onExpire) {
    const deadline = Date.now() + minutes * 60000;
    let interval;
    function update() {
      const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      display.textContent = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
      if (!seconds) {
        clearInterval(interval);
        onExpire();
      }
    }
    interval = setInterval(update, 250);
    update();
    return () => clearInterval(interval);
  };
})();
