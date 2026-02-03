let calculation = "";

function displayValue(buttonElement) {
  pressKey = buttonElement.innerHTML;
  displayElement = document.getElementById('display');

  console.log(pressKey);
  console.log(displayElement);

  if(pressKey === '=') {

    calculation = eval(calculation);

  } else if  (pressKey === 'Clear') {

    calculation = '';
    
  } else {
    calculation += pressKey;
    
  }

  displayElement.value = calculation;

  
}