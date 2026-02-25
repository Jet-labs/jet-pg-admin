const Logger = require("../../utils/logger.util");

const databaseTableMiddleware = {};

/**
 * Middleware to log database table operations.
 */
databaseTableMiddleware.logOperation = (req, res, next) => {
    Logger.log("info", {
        message: `Database operation: ${req.method} ${req.originalUrl}`,
        params: {
            userID: req.user?.userID,
            params: req.params,
            query: req.query,
        },
    });
    next();
};

module.exports = databaseTableMiddleware;
