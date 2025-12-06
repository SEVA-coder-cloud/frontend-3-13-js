const Transaction = {
  DEPOSIT: 'deposit',
  WITHDRAW: 'withdraw',
};

let transactionIdCounter = 1;

const account = {
  balance: 0,
  transactions: [],


  createTransaction(amount, type) {
    return {
      id: transactionIdCounter++,
      type,
      amount,
      date: new Date().toLocaleString('uk-UA')
    };
  },


  deposit(amount) {
    if (amount <= 0) {
      alert("Сума поповнення має бути більше 0!");
      return;
    }

    const transaction = this.createTransaction(amount, Transaction.DEPOSIT);
    this.transactions.push(transaction);
    this.balance += amount;

    alert(`Успішно внесено ${amount} грн!\nПоточний баланс: ${this.balance} грн`);
    this.showHistory();
  },


  withdraw(amount) {
    if (amount <= 0) {
      alert("Сума для зняття має бути більше 0!");
      return;
    }
    if (amount > this.balance) {
      alert(`Недостатньо коштів!\nПоточний баланс: ${this.balance} грн`);
      return;
    }

    const transaction = this.createTransaction(amount, Transaction.WITHDRAW);
    this.transactions.push(transaction);
    this.balance -= amount;

    alert(`Знято ${amount} грн.\nЗалишок: ${this.balance} грн`);
    this.showHistory();
  },


  getBalance() {
    return this.balance;
  },

  getTransactionDetails(id) {
    const transaction = this.transactions.find(t => t.id === id);
    if (!transaction) {
      console.log("Транзакцію не знайдено");
      return null;
    }
    return transaction;
  },

  getTransactionTotal(type) {
    return this.transactions
      .filter(t => t.type === type)
      .reduce((total, t) => total + t.amount, 0);
  },


  showHistory() {
    if (this.transactions.length === 0) {
      console.log("Історія порожня");
      return;
    }

    console.clear();
    console.log("%c ІСТОРІЯ ТРАНЗАКЦІЙ ", "background: #222; color: #bada55; font-size: 16px; padding: 10px;");
    this.transactions.forEach(({ id, type, amount, date }) => {
      const sign = type === Transaction.DEPOSIT ? "+" : "-";
      const color = type === Transaction.DEPOSIT ? "green" : "red";
      console.log(`%c${id}. [${date}] ${type === Transaction.DEPOSIT ? "Поповнення" : "Зняття"}: ${sign}${amount} грн`, `color: ${color}`);
    });
    console.log(`%cПоточний баланс: ${this.balance} грн`, "font-weight: bold; font-size: 14px;");
  }
};