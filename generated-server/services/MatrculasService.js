/* eslint-disable no-unused-vars */
const Service = require('./Service');

/**
* Registrar una matrícula
* Ejecuta la regla de negocio dentro de una transacción y bloquea la sección para comprobar vacantes. Requiere estudiante activo, periodo habilitado, sección existente, vacante disponible y matrícula no duplicada. 
*
* enrollmentCreate EnrollmentCreate 
* returns EnrollmentResponse
* */
const createEnrollment = ({ enrollmentCreate }) => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse({
        enrollmentCreate,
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
* Consultar una matrícula por identificador
*
* id Integer Identificador positivo de la matrícula
* returns EnrollmentResponse
* */
const getEnrollmentById = ({ id }) => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse({
        id,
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
* Listar las últimas matrículas registradas
*
* returns EnrollmentListResponse
* */
const listEnrollments = () => new Promise(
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
  createEnrollment,
  getEnrollmentById,
  listEnrollments,
};
