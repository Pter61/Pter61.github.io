const picker = document.querySelector('.feature-picker');
if (picker) {
  const buttons = Array.from(picker.querySelectorAll('button[aria-controls]'));
  const selectFeature = (selected) => {
    for (const button of buttons) {
      const active = button === selected;
      button.setAttribute('aria-pressed', String(active));
      document.getElementById(button.getAttribute('aria-controls')).hidden = !active;
    }
  };
  for (const button of buttons) {
    button.addEventListener('click', () => selectFeature(button));
  }
  selectFeature(buttons.find(button => '#' + button.getAttribute('aria-controls') === window.location.hash) || buttons[0]);
  picker.hidden = false;
}
