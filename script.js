
const { ownerName, balance: currentBalance, accountNumber } = bankAccount;
console.log(`${ownerName}, баланс: ${currentBalance} грн`);


const { temperature, humidity, windSpeed } = weather;
console.log(`Температура: ${temperature}°C, вологість: ${humidity}%`);


const { name, email } = user;
console.log(`Користувач: ${name} (${email})`);


const { title, director, year, rating } = movie;
console.log(`${title} (${year}), реж. ${director}, рейтинг: ${rating}`);