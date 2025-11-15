let currentAnswer = null;

const gradeSelect = document.getElementById('grade');
const operationSelect = document.getElementById('operation');
const exerciseDiv = document.getElementById('exercise');
const resultDiv = document.getElementById('result');
const answerInput = document.getElementById('answer');

document.getElementById('generateBtn').addEventListener('click', gerarExercicio);
document.getElementById('checkBtn').addEventListener('click', verificarResposta);

// Ativa verificação ao pressionar Enter no campo de resposta
answerInput.addEventListener('keydown', function(event) {
  if (event.key === 'Enter') {
    event.preventDefault();
    verificarResposta();
  }
});

function gerarExercicio() {
  const grade = parseInt(gradeSelect.value);
  let operationChoice = operationSelect.value;
  
  // Se operação aleatória for selecionada, escolher operação automática dependendo do nível
  if (operationChoice === 'random') {
    if (grade <= 2) {
      operationChoice = Math.random() < 0.5 ? '+' : '-';
    } else if (grade <= 4) {
      operationChoice = Math.random() < 0.5 ? '*' : '/';
    } else if (grade <= 6) {
      const ops = ['+', '-', '*'];
      operationChoice = ops[Math.floor(Math.random() * ops.length)];
    } else {
      const ops = ['+', '-', '*', '/'];
      operationChoice = ops[Math.floor(Math.random() * ops.length)];
    }
  }

  resultDiv.textContent = '';
  answerInput.value = '';

  let num1, num2;

  if (grade <= 2) {
    num1 = Math.floor(Math.random() * 20) + 1;
    num2 = Math.floor(Math.random() * 20) + 1;
    if (operationChoice === '-' && num2 > num1) [num1, num2] = [num2, num1];
  } else if (grade <= 4) {
    num1 = Math.floor(Math.random() * 10) + 1;
    num2 = Math.floor(Math.random() * 10) + 1;
    if (operationChoice === '/') num1 = num1 * num2;
  } else if (grade <= 6) {
    num1 = Math.floor(Math.random() * 50) + 1;
    num2 = Math.floor(Math.random() * 50) + 1;
    if (operationChoice === '-' && num2 > num1) [num1, num2] = [num2, num1];
  } else {
    num1 = Math.floor(Math.random() * 100) + 1;
    num2 = Math.floor(Math.random() * 100) + 1;
    if (operationChoice === '-') {
      if (num2 > num1) [num1, num2] = [num2, num1];
    } else if (operationChoice === '/') {
      while (num1 % num2 !== 0) {
        num1 = Math.floor(Math.random() * 100) + 1;
        num2 = Math.floor(Math.random() * 99) + 1;
      }
    }
  }

  exerciseDiv.textContent = `Quanto é ${num1} ${operationChoice} ${num2} ?`;

  switch (operationChoice) {
    case '+': currentAnswer = num1 + num2; break;
    case '-': currentAnswer = num1 - num2; break;
    case '*': currentAnswer = num1 * num2; break;
    case '/': currentAnswer = num1 / num2; break;
  }

  answerInput.focus();
}

function verificarResposta() {
  if (answerInput.value === '') {
    resultDiv.textContent = 'Por favor, digite uma resposta.';
    resultDiv.style.color = 'red';
    return;
  }

  const userAnswer = Number(answerInput.value);
  if (userAnswer === currentAnswer) {
    resultDiv.textContent = 'Parabéns! Resposta correta. 🎉';
    resultDiv.style.color = 'green';
  } else {
    resultDiv.textContent = 'Resposta está incorreta, tente novamente.';
    resultDiv.style.color = 'red';
    answerInput.value = '';
    answerInput.focus();
  }
}

