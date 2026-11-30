/**
 * The ReportesController file is a very simple one, which does not need to be changed manually,
 * unless there's a case where business logic routes the request to an entity which is not
 * the service.
 * The heavy lifting of the Controller item is done in Request.js - that is where request
 * parameters are extracted and sent to the service, and where response is handled.
 */

const Controller = require('./Controller');
const service = require('../services/ReportesService');
const exportAllReportsXlsx = async (request, response) => {
  await Controller.handleRequest(request, response, service.exportAllReportsXlsx);
};

const getReportSummary = async (request, response) => {
  await Controller.handleRequest(request, response, service.getReportSummary);
};

const getResourcePdf = async (request, response) => {
  await Controller.handleRequest(request, response, service.getResourcePdf);
};

const getResourceXlsx = async (request, response) => {
  await Controller.handleRequest(request, response, service.getResourceXlsx);
};

const getSummaryPdf = async (request, response) => {
  await Controller.handleRequest(request, response, service.getSummaryPdf);
};


module.exports = {
  exportAllReportsXlsx,
  getReportSummary,
  getResourcePdf,
  getResourceXlsx,
  getSummaryPdf,
};
