require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');

const token = process.env.BOT_TOKEN;
if (!token) {
  console.error('BOT_TOKEN не задан в .env');
  process.exit(1);
}

const greetings = ['Привет', 'Здравствуйте', 'Добрый день', 'Hola, amigo!'];

function randomGreeting() {
  return greetings[Math.floor(Math.random() * greetings.length)];
}

const bot = new TelegramBot(token, { polling: true });

bot.on('message', (msg) => {
  bot.sendMessage(msg.chat.id, randomGreeting());
});

console.log('Бот запущен');
