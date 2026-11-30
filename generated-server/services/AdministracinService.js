/* eslint-disable no-unused-vars */
const Service = require('./Service');

/**
* Crear un registro en un catálogo administrativo
*
* resource String Recurso CRUD admitido por el backend.
* requestUnderscorebody Map 
* returns AdminRecordResponse
* */
const createAdminResource = ({ resource, requestUnderscorebody }) => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse({
        resource,
        requestUnderscorebody,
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
* Eliminar un registro administrativo
*
* resource String Recurso CRUD admitido por el backend.
* id Integer Identificador numérico positivo del registro.
* returns DeleteResponse
* */
const deleteAdminResource = ({ resource, id }) => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse({
        resource,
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
* Consultar un registro administrativo
*
* resource String Recurso CRUD admitido por el backend.
* id Integer Identificador numérico positivo del registro.
* returns AdminRecordResponse
* */
const getAdminResource = ({ resource, id }) => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse({
        resource,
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
* Listar registros de un catálogo administrativo
*
* resource String Recurso CRUD admitido por el backend.
* page Integer Número de página; el valor inválido se normaliza a 1 en la implementación actual. (optional)
* pageSize Integer Registros por página; la implementación limita el valor al rango 1–100. (optional)
* search String Texto de búsqueda; máximo 100 caracteres en la implementación. (optional)
* sort String Clave de ordenamiento permitida para el recurso. (optional)
* direction String  (optional)
* returns AdminListResponse
* */
const listAdminResource = ({ resource, page, pageSize, search, sort, direction }) => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse({
        resource,
        page,
        pageSize,
        search,
        sort,
        direction,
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
* Actualizar campos de un registro administrativo
* IMPORTANTE: el código actual procesa PUT como actualización parcial: actualiza únicamente los campos enviados. Esta es una deuda semántica respecto del uso REST habitual de PUT como reemplazo. Para una evolución alineada con HTTP, se recomienda introducir PATCH para la actualización parcial y reservar PUT para reemplazo completo. 
*
* resource String Recurso CRUD admitido por el backend.
* id Integer Identificador numérico positivo del registro.
* requestUnderscorebody Map 
* returns AdminRecordResponse
* */
const updateAdminResource = ({ resource, id, requestUnderscorebody }) => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse({
        resource,
        id,
        requestUnderscorebody,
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
  createAdminResource,
  deleteAdminResource,
  getAdminResource,
  listAdminResource,
  updateAdminResource,
};
