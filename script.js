// -------Regist--------

function register() {
  const user = document.getElementById("name").value;
  const mail = document.getElementById("email").value;
  const pass = document.getElementById("password").value;
  // console.log("name",user,mail,pass);

  if (mail == "" || user == "" || pass == "") {
    alert("All values Required");
  } else {
    if (email in localStorage) {
      alert("User email already exist");
    } else {
      const userObj = {
        user,
        mail,
        pass,
      };
      localStorage.setItem(user, JSON.stringify(userObj));
      alert("User Registered successfully");
      window.location = "./Main.html";
    }
  }
}

// -------login-------

function login() {
  const user = document.getElementById("uname").value;
  const password = document.getElementById("pswd").value;
  if (user == "" || password == "") {
    alert("All value Required");
  } else {
    if (user in localStorage) {
      let newUserObj = JSON.parse(localStorage.getItem(user));
      //    console.log(newUserObj);
      if (password == newUserObj.pass) {
        localStorage.setItem("successObj", JSON.stringify(newUserObj));
        localStorage.setItem("successkey", user);
        alert("Login successfully");
        window.location = "./main.html";
      } else {
        alert("wrong password");
      }
    } else {
      alert("User not found");
    }
  }
}


// ---------main-------

        // 1. Target HTML Elements
        const balanceEl = document.getElementById('balance');
        const incomeEl = document.getElementById('income');
        const expenseEl = document.getElementById('expense');
        const listEl = document.getElementById('transaction-list');
        const form = document.getElementById('form');
        const descInput = document.getElementById('desc');
        const amountInput = document.getElementById('amount');
        const typeInput = document.getElementById('type');
        const clearBtn = document.getElementById('clearBtn');
        const userNameDisplay = document.getElementById('userNameDisplay');

        const loggedInUser = localStorage.getItem('loggedInUser') || 'Rex';

        const localStorageTransactions = JSON.parse(localStorage.getItem('transactions'));
        let transactions = localStorage.getItem('transactions') !== null ? localStorageTransactions : [];
        let chartInstance = null;

        function updateLocalStorage() {
            localStorage.setItem('transactions', JSON.stringify(transactions));
        }

        function addTransactionDOM(transaction) {
            const isIncome = transaction.type === 'income';
            const sign = isIncome ? '+' : '-';
            const icon = isIncome ? 'fa-arrow-down text-success' : 'fa-arrow-up text-danger';
            const colorClass = isIncome ? 'text-success' : 'text-danger';

            const tr = document.createElement('tr');
            tr.className = 'border-bottom';
            tr.innerHTML = `
                <td class="py-3">
                    <i class="fa-solid ${icon} small me-3"></i> ${transaction.desc}
                </td>
                <td class="text-end ${colorClass} fw-semibold py-3">${sign}$${transaction.amount.toFixed(2)}</td>
            `;
            listEl.appendChild(tr);
        }

        function updateValues() {
            const totalIncome = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
            const totalExpense = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
            const totalBalance = totalIncome - totalExpense;

            balanceEl.innerText = `$${totalBalance.toFixed(2)}`;
            incomeEl.innerText = `+$${totalIncome.toFixed(2)}`;
            expenseEl.innerText = `-$${totalExpense.toFixed(2)}`;

            updateChart(totalIncome, totalExpense);
        }

        function updateChart(income, expense) {
            const ctx = document.getElementById('myChart');

            if (chartInstance) {
                chartInstance.destroy();
            }

            const chartData = (income === 0 && expense === 0) ? [1, 0] : [income, expense];
            const chartColors = (income === 0 && expense === 0) ? ['#e9ecef', '#e9ecef'] : ['#198754', '#dc3545'];

            chartInstance = new Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: ['Income', 'Expense'],
                    datasets: [{
                        data: chartData,
                        backgroundColor: chartColors,
                        borderWidth: 0,
                        hoverOffset: 4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    cutout: '80%',
                    plugins: {
                        legend: { display: false },
                        tooltip: {
                            callbacks: {
                                label: function(context) {
                                    if (income === 0 && expense === 0) return ' No Data';
                                    return ' $' + context.raw;
                                }
                            }
                        }
                    }
                }
            });
        }

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const newTransaction = {
                id: Math.floor(Math.random() * 100000000),
                desc: descInput.value,
                type: typeInput.value,
                amount: parseFloat(amountInput.value)
            };

            transactions.push(newTransaction);
            updateLocalStorage(); // Save to storage
            init();

            descInput.value = '';
            amountInput.value = '';
            typeInput.value = '';
        });

        
        clearBtn.addEventListener('click', () => {
            if(confirm(' you want to clear all transaction history?')) {
                transactions = [];
                updateLocalStorage();
                init();
            }
        });

        
        function init() {
            listEl.innerHTML = ''; 
            transactions.forEach(addTransactionDOM); 
            updateValues(); 
        }

        // Run on load
        init();



        function logout() {
    localStorage.clear();
    window.location.href = "index.html";
}
  