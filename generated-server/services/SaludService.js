/* eslint-disable no-unused-vars */
const Service = require('./Service');

/**
* Verificar que el proceso API está activo
*
* returns HealthResponse
* */
const healthLive = () => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse({
      }));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
      ));
    }
  },
);
/**
* Verificar disponibilidad de API y PostgreSQL
*
* returns HealthResponse
* */
const healthReady = () => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse({
      }));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
      ));
    }
  },
);

module.exports = {
  healthLive,
  healthReady,
};
