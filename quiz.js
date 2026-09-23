const questions = [
  {
    question: 'What is cybercrime?',
    answers: [
      'Any criminal activity carried out using computers, networks, or digital devices',
      'A type of software update',
      'A security tool that blocks all online threats',
      'A legal online shopping activity'
    ],
    correct: 0
  },
  {
    question: 'What is the safest action when you receive a suspicious email claiming to be from your bank?',
    answers: [
      'Reply with your account details to confirm it is real',
      'Click the link immediately to verify the message',
      'Ignore it and contact the bank using an official website or phone number',
      'Forward it to everyone in your contact list'
    ],
    correct: 2
  },
  {
    question: 'What does phishing usually try to do?',
    answers: [
      'Teach people how to use the internet safely',
      'Steal personal information such as passwords or bank details',
      'Improve a device battery life',
      'Delete all social media accounts'
    ],
    correct: 1
  },
  {
    question: 'Which password is the strongest choice?',
    answers: [
      'Password123',
      '12345678',
      'P@ssw0rd!Cyber2026',
      'Your name and birthdate'
    ],
    correct: 2
  },
  {
    question: 'Why is it risky to share your OTP or verification code with anyone?',
    answers: [
      'It helps you log in faster',
      'It proves you are a trusted user',
      'It can let a scammer access your account',
      'It only works on public Wi-Fi'
    ],
    correct: 2
  },
  {
    question: 'What is social engineering?',
    answers: [
      'Using technology to repair social media accounts',
      'Manipulating people into revealing confidential information',
      'Creating fake websites for online shopping',
      'Making your password longer'
    ],
    correct: 1
  },
  {
    question: 'What should you do if your social media account is hacked?',
    answers: [
      'Change your password immediately and enable two-factor authentication',
      'Share the account details with friends to fix it',
      'Leave the account open and ignore it',
      'Download random apps to secure it'
    ],
    correct: 0
  },
  {
    question: 'Why is public Wi-Fi risky for online banking?',
    answers: [
      'It is always encrypted',
      'Hackers may intercept unprotected data or fake login pages',
      'It blocks all cyber threats automatically',
      'It only works for school accounts'
    ],
    correct: 1
  },
  {
    question: 'Which sign best indicates a fake or malicious website?',
    answers: [
      'A familiar company name and a valid website address',
      'Spelling mistakes, urgent warnings, and a strange domain name',
      'A clean design and a contact page',
      'A website that loads slowly'
    ],
    correct: 1
  },
  {
    question: 'What is the best way to reduce the risk of ransomware?',
    answers: [
      'Open all attachments in email',
      'Update your software, back up files, and avoid unknown downloads',
      'Disable antivirus software',
      'Share suspicious files with your friends'
    ],
    correct: 1
  }
];

const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const nextBtn = document.getElementById('nextBtn');
const statusEl = document.getElementById('status');
const timerEl = document.getElementById('timer');
const scoreEl = document.getElementById('score');
const resultTextEl = document.getElementById('resultText');
const certificationLink = document.getElementById('certificationLink');
const questionTimeLimit = 15;
let currentIndex = 0;
let score = 0;
let answered = false;
let quizStarted = false;
let timerInterval;
let preparationInterval;

function renderQuestion(startTimer = false) {
  clearInterval(timerInterval);
  clearInterval(preparationInterval);
  answered = false;
  const current = questions[currentIndex];
  questionEl.textContent = current.question;
  statusEl.textContent = `Question ${currentIndex + 1} of ${questions.length}`;
  let timeRemaining = questionTimeLimit;
  timerEl.classList.remove('timer-warning');
  timerEl.textContent = quizStarted ? `${timeRemaining}s` : 'Press Start';
  answersEl.innerHTML = '';
  current.answers.forEach((answer, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer';
    button.textContent = answer;
    button.disabled = !quizStarted;
    button.addEventListener('click', () => selectAnswer(button, index === current.correct));
    answersEl.appendChild(button);
  });
  nextBtn.textContent = !quizStarted ? 'Start quiz' : (currentIndex === questions.length - 1 ? 'See result' : 'Next');
  if (startTimer) beginQuestionTimer();
}

function beginQuestionTimer() {
  let timeRemaining = questionTimeLimit;
  timerInterval = setInterval(() => {
    timeRemaining -= 1;
    timerEl.textContent = `${timeRemaining}s`;
    if (timeRemaining <= 5) {
      timerEl.classList.add('timer-warning');
    }
    if (timeRemaining === 0) {
      clearInterval(timerInterval);
      showNextQuestion();
    }
  }, 1000);
}

function startQuiz() {
  quizStarted = true;
  nextBtn.disabled = true;
  timerEl.classList.add('timer-starting');
  let preparationTime = 3;
  timerEl.textContent = `Starting in ${preparationTime}`;
  preparationInterval = setInterval(() => {
    preparationTime -= 1;
    timerEl.textContent = preparationTime > 0 ? `Starting in ${preparationTime}` : 'Go!';
    if (preparationTime === 0) {
      clearInterval(preparationInterval);
      timerEl.classList.remove('timer-starting');
      [...answersEl.children].forEach((item) => {
        item.disabled = false;
      });
      nextBtn.disabled = false;
      timerEl.textContent = `${questionTimeLimit}s`;
      beginQuestionTimer();
    }
  }, 1000);
}

function selectAnswer(button, isCorrect) {
  if (answered) return;
  answered = true;
  [...answersEl.children].forEach((item, index) => {
    item.disabled = true;
    if (index === questions[currentIndex].correct) item.classList.add('correct');
  });
  if (!isCorrect) button.classList.add('wrong');
  if (isCorrect) score += 1;
  scoreEl.textContent = `${Math.round((score / questions.length) * 100)}%`;
}

function showNextQuestion() {
  clearInterval(timerInterval);
  if (currentIndex < questions.length - 1) {
    currentIndex += 1;
    renderQuestion(true);
    return;
  }
  questionEl.textContent = 'Quiz complete!';
  answersEl.innerHTML = '<p>Review the checklist and continue learning to strengthen your online safety habits.</p>';
  statusEl.textContent = 'Completed';
  resultTextEl.textContent = `You scored ${Math.round((score / questions.length) * 100)}%. Continue to the certification questionnaire to complete your learning check.`;
  certificationLink.hidden = false;
  timerEl.classList.remove('timer-warning');
  timerEl.textContent = '';
  nextBtn.textContent = 'Restart';
  nextBtn.onclick = () => {
    clearInterval(timerInterval);
    currentIndex = 0;
    score = 0;
    quizStarted = false;
    scoreEl.textContent = '0%';
    resultTextEl.textContent = 'Take the quiz to see how well you understand digital privacy.';
    certificationLink.hidden = true;
    nextBtn.onclick = null;
    renderQuestion();
  };
}

nextBtn.addEventListener('click', () => {
  if (!quizStarted) {
    startQuiz();
    return;
  }
  if (!answered) return;
  showNextQuestion();
});

renderQuestion();
