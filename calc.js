let screen = document.getElementById("screen");

function input(val) {
  screen.value += val;
}

function clearScreen() {
  screen.value = '';
}

function compute() {
  try {
    screen.value = eval(screen.value);
  } catch {
    screen.value = 'Invalid';
  }
}
