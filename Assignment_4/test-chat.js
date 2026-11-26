const { io } = require('socket.io-client');

const URL = process.env.SERVER_URL || 'http://localhost:5000';

const client1 = io(URL);
const client2 = io(URL);

client1.on('connect', () => {
  client1.emit('joinRoom', 'general');

  setTimeout(() => {
    client1.emit('chatMessage', {
      room: 'general',
      username: 'Aditi',
      message: 'Hey team, backend is ready'
    });
  }, 400);

  setTimeout(() => {
    client1.emit('chatMessage', {
      room: 'general',
      username: 'Aditi',
      message: 'Messages arriving in real time'
    });
  }, 1200);
});

client2.on('connect', () => {
  client2.emit('joinRoom', 'general');

  setTimeout(() => {
    client2.emit('chatMessage', {
      room: 'general',
      username: 'Rohan',
      message: 'Testing chat now...'
    });
  }, 800);
});

setTimeout(() => {
  client1.disconnect();
  client2.disconnect();
  process.exit(0);
}, 2000);
