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
 * Get all functions for a schema.
 * @param {object} params
 * @param {string} params.tenantID
 * @param {string} params.databaseSchemaName
 * @returns {Promise<Array>}
 */
export const getAllFunctionsAPI = async ({ tenantID, databaseSchemaName }) => {
  try {
    const url =
      CONSTANTS.SERVER_HOST +
      CONSTANTS.APIS.DATABASE_FUNCTION.getAllFunctionsAPI(tenantID, databaseSchemaName);
    const headers = await _getAuthHeaders();
    const response = await axios.get(url, { headers });
    if (response.data && response.data.success === true) {
      return response.data.functions;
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
 * Get a specific function by name.
 * @param {object} params
 * @param {string} params.tenantID
 * @param {string} params.databaseSchemaName
 * @param {string} params.functionName
 * @returns {Promise<object>}
 */
export const getFunctionByNameAPI = async ({
  tenantID,
  databaseSchemaName,
  functionName,
}) => {
  try {
    const url =
      CONSTANTS.SERVER_HOST +
      CONSTANTS.APIS.DATABASE_FUNCTION.getFunctionByNameAPI(
        tenantID,
        databaseSchemaName,
        functionName
      );
    const headers = await _getAuthHeaders();
    const response = await axios.get(url, { headers });
    if (response.data && response.data.success === true) {
      return response.data.function;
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
 * Execute a function with arguments.
 * @param {object} params
 * @param {string} params.tenantID
 * @param {string} params.databaseSchemaName
 * @param {string} params.functionName
 * @param {Array} params.args
 * @returns {Promise<object>}
 */
export const executeFunctionAPI = async ({
  tenantID,
  databaseSchemaName,
  functionName,
  args = [],
}) => {
  try {
    const url =
      CONSTANTS.SERVER_HOST +
      CONSTANTS.APIS.DATABASE_FUNCTION.executeFunctionAPI(
        tenantID,
        databaseSchemaName,
        functionName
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
 * Create a new function.
 * @param {object} params
 * @param {string} params.tenantID
 * @param {string} params.databaseSchemaName
 * @param {string} params.functionName
 * @param {Array} params.parameters
 * @param {string} params.returnType
 * @param {string} params.language
 * @param {string} params.body
 * @param {string} params.volatility
 * @param {boolean} params.securityDefiner
 * @param {boolean} params.strict
 * @param {boolean} params.orReplace
 * @param {boolean} params.returnsSet
 * @returns {Promise<object>}
 */
export const createFunctionAPI = async ({
  tenantID,
  databaseSchemaName,
  functionName,
  parameters = [],
  returnType = "void",
  language = "plpgsql",
  body,
  volatility = "VOLATILE",
  securityDefiner = false,
  strict = false,
  orReplace = false,
  returnsSet = false,
}) => {
  try {
    const url =
      CONSTANTS.SERVER_HOST +
      CONSTANTS.APIS.DATABASE_FUNCTION.createFunctionAPI(tenantID, databaseSchemaName);
    const headers = await _getAuthHeaders();
    const response = await axios.post(
      url,
      {
        functionName,
        parameters,
        returnType,
        language,
        body,
        volatility,
        securityDefiner,
        strict,
        orReplace,
        returnsSet,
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
 * Update a function.
 * @param {object} params
 * @param {string} params.tenantID
 * @param {string} params.databaseSchemaName
 * @param {string} params.functionName
 * @param {Array} params.parameters
 * @param {string} params.returnType
 * @param {string} params.language
 * @param {string} params.body
 * @param {string} params.volatility
 * @param {boolean} params.securityDefiner
 * @param {boolean} params.strict
 * @param {boolean} params.returnsSet
 * @returns {Promise<object>}
 */
export const updateFunctionAPI = async ({
  tenantID,
  databaseSchemaName,
  functionName,
  parameters = [],
  returnType = "void",
  language = "plpgsql",
  body,
  volatility = "VOLATILE",
  securityDefiner = false,
  strict = false,
  returnsSet = false,
}) => {
  try {
    const url =
      CONSTANTS.SERVER_HOST +
      CONSTANTS.APIS.DATABASE_FUNCTION.updateFunctionAPI(
        tenantID,
        databaseSchemaName,
        functionName
      );
    const headers = await _getAuthHeaders();
    const response = await axios.put(
      url,
      {
        parameters,
        returnType,
        language,
        body,
        volatility,
        securityDefiner,
        strict,
        returnsSet,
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
 * Delete a function.
 * @param {object} params
 * @param {string} params.tenantID
 * @param {string} params.databaseSchemaName
 * @param {string} params.functionName
 * @param {string} params.argumentTypes
 * @param {boolean} params.cascade
 * @returns {Promise<object>}
 */
export const deleteFunctionAPI = async ({
  tenantID,
  databaseSchemaName,
  functionName,
  argumentTypes = "",
  cascade = false,
}) => {
  try {
    const url =
      CONSTANTS.SERVER_HOST +
      CONSTANTS.APIS.DATABASE_FUNCTION.deleteFunctionAPI(
        tenantID,
        databaseSchemaName,
        functionName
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
