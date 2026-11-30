/**
 * The AdministracinController file is a very simple one, which does not need to be changed manually,
 * unless there's a case where business logic routes the request to an entity which is not
 * the service.
 * The heavy lifting of the Controller item is done in Request.js - that is where request
 * parameters are extracted and sent to the service, and where response is handled.
 */

const Controller = require('./Controller');
const service = require('../services/AdministracinService');
const createAdminResource = async (request, response) => {
  await Controller.handleRequest(request, response, service.createAdminResource);
};

const deleteAdminResource = async (request, response) => {
  await Controller.handleRequest(request, response, service.deleteAdminResource);
};

const getAdminResource = async (request, response) => {
  await Controller.handleRequest(request, response, service.getAdminResource);
};

const listAdminResource = async (request, response) => {
  await Controller.handleRequest(request, response, service.listAdminResource);
};

const updateAdminResource = async (request, response) => {
  await Controller.handleRequest(request, response, service.updateAdminResource);
};


module.exports = {
  createAdminResource,
  deleteAdminResource,
  getAdminResource,
  listAdminResource,
  updateAdminResource,
};
