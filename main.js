function createTestList() {
  document.body.innerHTML = `
  <button id="myButton">Button</button>
  
  <ul id="testList">
  <li>Item 1</li>
  <li>Item 2</li>
  <li>Item 3</li>
  </ul>
  `
}
createTestList()
// 1
function handleButtonClick(buttonId, message) {
  let button = document.getElementById(buttonId);
  let alert = () => console.log(message);
  button.onclick = alert;
};

handleButtonClick('myButton', 'Button clicked!');

// 2
function trackMousePosition() {
  document.addEventListener('mousemove', function (event) {
    console.log(`Mouse X: [${event.clientX}], Mouse Y: [${event.clientY}]`);
  });
}

trackMousePosition()

// 3
function setupEventDelegation(selector) {
  let list = document.querySelector(selector);
  list.addEventListener('click', function (event) {
    let item = event.target.closest('li');
    if (item) {
      let result = item.textContent.trim();
      console.log(`Item clicked: ${result}`)
    }
  })
}

setupEventDelegation('#testList');
