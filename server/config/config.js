module.exports = {
  port: process.env.PORT || 5000,
  dataFile: require('path').join(__dirname, '..', 'data', 'todos.json')
};
