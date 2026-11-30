/* eslint-disable no-unused-vars */
const Service = require('./Service');

/**
* Exportar libro Excel consolidado
*
* returns File
* */
const exportAllReportsXlsx = () => new Promise(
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
* Obtener resumen estadístico en JSON
*
* returns ReportSummaryResponse
* */
const getReportSummary = () => new Promise(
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
* Generar reporte PDF de un recurso
*
* resource String Recurso con reporte habilitado.
* download String Use 1 para forzar descarga; por defecto el PDF se visualiza inline. (optional)
* returns File
* */
const getResourcePdf = ({ resource, download }) => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse({
        resource,
        download,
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
* Exportar un recurso a Excel
*
* resource String Recurso con reporte habilitado.
* returns File
* */
const getResourceXlsx = ({ resource }) => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse({
        resource,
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
* Descargar o visualizar reporte ejecutivo PDF
*
* download String Use 1 para forzar descarga; por defecto el PDF se visualiza inline. (optional)
* returns File
* */
const getSummaryPdf = ({ download }) => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse({
        download,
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
  exportAllReportsXlsx,
  getReportSummary,
  getResourcePdf,
  getResourceXlsx,
  getSummaryPdf,
};
