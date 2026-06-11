const assistantRoutes = require('./assistant.routes');
const toolsRoutes = require('./tools.routes');

function registerRoutes(app) {
  app.use('/', assistantRoutes);
  app.use('/', toolsRoutes);
}

module.exports = {
  registerRoutes
};
