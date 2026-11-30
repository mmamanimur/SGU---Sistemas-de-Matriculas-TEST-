/* eslint-disable no-unused-vars */
const Service = require('./Service');

/**
* Obtener catálogos para el formulario de matrícula
*
* returns CatalogResponse
* */
const getCatalog = () => new Promise(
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
* Obtener indicadores y resumen académico
*
* returns DashboardResponse
* */
const getDashboard = () => new Promise(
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
  getCatalog,
  getDashboard,
};
