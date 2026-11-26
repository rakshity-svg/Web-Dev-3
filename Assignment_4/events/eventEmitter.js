const EventEmitter = require('events');

class AppEventEmitter extends EventEmitter {}

const eventEmitter = new AppEventEmitter();

eventEmitter.on('userRegistered', (data) => {
  console.log(`[EVENT] userRegistered: ${data.username} (${data.email}) - ID: ${data.id}`);
});

eventEmitter.on('userLoggedIn', (data) => {
  console.log(`[EVENT] userLoggedIn: ${data.username} (Role: ${data.role})`);
});

eventEmitter.on('noteCreated', (data) => {
  console.log(`[EVENT] noteCreated: "${data.title}" by owner ${data.owner}`);
});

eventEmitter.on('noteDeleted', (data) => {
  console.log(`[EVENT] noteDeleted: "${data.title}" (ID: ${data._id || data.id})`);
});

module.exports = eventEmitter;
