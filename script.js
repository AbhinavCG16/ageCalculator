const dobInput = document.getElementById('dob');
const calculateBtn = document.getElementById('calculateBtn');
const resultDiv = document.getElementById('result');

calculateBtn.addEventListener('click', calculateAge);

function calculateAge() {
  const dobValue = dobInput.value;

  if (!dobValue) {
    showMessage('⚠️ Please select your date of birth!', 'danger');
    return;
  }

  const dob = new Date(dobValue);
  const today = new Date();

  if (dob > today) {
    showMessage('⚠️ Date of birth cannot be in the future!', 'danger');
    return;
  }

  let years = today.getFullYear() - dob.getFullYear();
  let months = today.getMonth() - dob.getMonth();
  let days = today.getDate() - dob.getDate();

  if (days < 0) {
    months--;
    const prevMonthLastDate = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    days += prevMonthLastDate;
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  showMessage(`✅ Your Age is <b>${years}</b> years, <b>${months}</b> months, and <b>${days}</b> days.`, 'info');
}

function showMessage(html, type) {
  resultDiv.className = `alert alert-${type} text-center mt-4`;
  resultDiv.innerHTML = html;
}
