/* eslint-disable no-useless-catch */
import axios from "axios";
import { firebaseAuth } from "../../config/firebase";
import { CONSTANTS } from "../../constants";

/**
 * Helper to get authorization headers with the current user's bearer token.
 * @returns {Promise<{authorization: string}>}
 */
const _getAuthHeaders = async () => {
  const bearerToken = await firebaseAuth.currentUser.getIdToken();
  if (!bearerToken) {
    throw CONSTANTS.ERROR_CODES.USER_AUTH_TOKEN_NOT_FOUND;
  }
  return { authorization: `Bearer ${bearerToken}` };
};

/**
 * Get all stored procedures for a schema (true procedures only).
 * @param {object} params
 * @param {string} params.tenantID
 * @param {string} params.databaseSchemaName
 * @returns {Promise<Array>}
 */
export const getAllStoredProceduresAPI = async ({
  tenantID,
  databaseSchemaName,
}) => {
  try {
    const url =
      CONSTANTS.SERVER_HOST +
      CONSTANTS.APIS.STORED_PROCEDURE.getAllStoredProceduresAPI(tenantID, databaseSchemaName);
    const headers = await _getAuthHeaders();
    const response = await axios.get(url, { headers });
    if (response.data && response.data.success === true) {
      return response.data.storedProcedures;
    } else if (response.data.error) {
      throw response.data.error;
    } else {
      throw CONSTANTS.ERROR_CODES.SERVER_ERROR;
    }
  } catch (error) {
    throw error;
  }
};

/**
 * Get a specific stored procedure by name.
 * @param {object} params
 * @param {string} params.tenantID
 * @param {string} params.databaseSchemaName
 * @param {string} params.procedureName
 * @returns {Promise<object>}
 */
export const getStoredProcedureByNameAPI = async ({
  tenantID,
  databaseSchemaName,
  procedureName,
}) => {
  try {
    const url =
      CONSTANTS.SERVER_HOST +
      CONSTANTS.APIS.STORED_PROCEDURE.getStoredProcedureByNameAPI(
        tenantID,
        databaseSchemaName,
        procedureName
      );
    const headers = await _getAuthHeaders();
    const response = await axios.get(url, { headers });
    if (response.data && response.data.success === true) {
      return response.data.storedProcedure;
    } else if (response.data.error) {
      throw response.data.error;
    } else {
      throw CONSTANTS.ERROR_CODES.SERVER_ERROR;
    }
  } catch (error) {
    throw error;
  }
};

/**
 * Execute a stored procedure (uses CALL syntax).
 * @param {object} params
 * @param {string} params.tenantID
 * @param {string} params.databaseSchemaName
 * @param {string} params.procedureName
 * @param {Array} params.args
 * @returns {Promise<object>}
 */
export const executeStoredProcedureAPI = async ({
  tenantID,
  databaseSchemaName,
  procedureName,
  args = [],
}) => {
  try {
    const url =
      CONSTANTS.SERVER_HOST +
      CONSTANTS.APIS.STORED_PROCEDURE.executeStoredProcedureAPI(
        tenantID,
        databaseSchemaName,
        procedureName
      );
    const headers = await _getAuthHeaders();
    const response = await axios.post(url, { args }, { headers });
    if (response.data && response.data.success === true) {
      return response.data.result;
    } else if (response.data.error) {
      throw response.data.error;
    } else {
      throw CONSTANTS.ERROR_CODES.SERVER_ERROR;
    }
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new stored procedure.
 * @param {object} params
 * @param {string} params.tenantID
 * @param {string} params.databaseSchemaName
 * @param {string} params.procedureName
 * @param {Array} params.parameters
 * @param {string} params.language
 * @param {string} params.body
 * @param {boolean} params.securityDefiner
 * @param {boolean} params.orReplace
 * @returns {Promise<object>}
 */
export const createStoredProcedureAPI = async ({
  tenantID,
  databaseSchemaName,
  procedureName,
  parameters = [],
  language = "plpgsql",
  body,
  securityDefiner = false,
  orReplace = false,
}) => {
  try {
    const url =
      CONSTANTS.SERVER_HOST +
      CONSTANTS.APIS.STORED_PROCEDURE.createStoredProcedureAPI(tenantID, databaseSchemaName);
    const headers = await _getAuthHeaders();
    const response = await axios.post(
      url,
      {
        procedureName,
        parameters,
        language,
        body,
        securityDefiner,
        orReplace,
      },
      { headers }
    );
    if (response.data && response.data.success === true) {
      return response.data;
    } else if (response.data.error) {
      throw response.data.error;
    } else {
      throw CONSTANTS.ERROR_CODES.SERVER_ERROR;
    }
  } catch (error) {
    throw error;
  }
};

/**
 * Update a stored procedure.
 * @param {object} params
 * @param {string} params.tenantID
 * @param {string} params.databaseSchemaName
 * @param {string} params.procedureName
 * @param {Array} params.parameters
 * @param {string} params.language
 * @param {string} params.body
 * @param {boolean} params.securityDefiner
 * @returns {Promise<object>}
 */
export const updateStoredProcedureAPI = async ({
  tenantID,
  databaseSchemaName,
  procedureName,
  parameters = [],
  language = "plpgsql",
  body,
  securityDefiner = false,
}) => {
  try {
    const url =
      CONSTANTS.SERVER_HOST +
      CONSTANTS.APIS.STORED_PROCEDURE.updateStoredProcedureAPI(
        tenantID,
        databaseSchemaName,
        procedureName
      );
    const headers = await _getAuthHeaders();
    const response = await axios.put(
      url,
      {
        parameters,
        language,
        body,
        securityDefiner,
      },
      { headers }
    );
    if (response.data && response.data.success === true) {
      return response.data;
    } else if (response.data.error) {
      throw response.data.error;
    } else {
      throw CONSTANTS.ERROR_CODES.SERVER_ERROR;
    }
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a stored procedure.
 * @param {object} params
 * @param {string} params.tenantID
 * @param {string} params.databaseSchemaName
 * @param {string} params.procedureName
 * @param {string} params.argumentTypes
 * @param {boolean} params.cascade
 * @returns {Promise<object>}
 */
export const deleteStoredProcedureAPI = async ({
  tenantID,
  databaseSchemaName,
  procedureName,
  argumentTypes = "",
  cascade = false,
}) => {
  try {
    const url =
      CONSTANTS.SERVER_HOST +
      CONSTANTS.APIS.STORED_PROCEDURE.deleteStoredProcedureAPI(
        tenantID,
        databaseSchemaName,
        procedureName
      );
    const headers = await _getAuthHeaders();
    const response = await axios.delete(url, {
      headers,
      data: { argumentTypes, cascade },
    });
    if (response.data && response.data.success === true) {
      return response.data;
    } else if (response.data.error) {
      throw response.data.error;
    } else {
      throw CONSTANTS.ERROR_CODES.SERVER_ERROR;
    }
  } catch (error) {
    throw error;
  }
};
