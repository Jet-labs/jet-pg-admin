const fs = require("fs").promises;
const path = require("path");

// Define the template for each file type
const controllerTemplate = (moduleName) => `
const constants = require("../../constants");
const { extractError } = require("../../utils/error.util");
const Logger = require("../../utils/logger");
const { ${moduleName}Service } = require("./${moduleName}.service");

const ${moduleName}Controller = {};
/**
 *
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 * @returns
 */
${moduleName}Controller.get = async (req, res) => {};

module.exports = { ${moduleName}Controller };
`;

const serviceTemplate = (moduleName) => `
const constants = require("../../constants");
const environmentVariables = require("../../environment");
const Logger = require("../../utils/logger");

const ${moduleName}Service = {};

${moduleName}Service.get = async () => {};

module.exports = { ${moduleName}Service };
`;

const routeTemplate = (moduleName) => `
const express = require("express");
const router = express.Router();
const { ${moduleName}Controller } = require("./${moduleName}.controller");
const { ${moduleName}Middleware } = require("./${moduleName}.middleware");

//${moduleName} routes

router.get("/",${moduleName}Middleware.middleware, ${moduleName}Controller.get);

module.exports = router;
`;

const middlewareTemplate = (moduleName) => `
const constants = require("../../constants");
const Logger = require("../../utils/logger");
const { ${moduleName}Service } = require("./${moduleName}.service");

//${moduleName} middlewares
const ${moduleName}Middleware = {};

/**
 *
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 * @param {import("express").NextFunction} next
 * @returns
 */
${moduleName}Middleware.middleware = async (req, res, next) => {};

module.exports = { ${moduleName}Middleware };
`;

// Main function to generate files
const generateModule = async (moduleName) => {
  const moduleDir = path.join(__dirname, "..", "..", "modules", moduleName);

  try {
    await fs.access(moduleDir);
    console.log(`Module "${moduleName}" already exists.`);
    return;
  } catch (error) {
    // Module directory does not exist, proceed to create it
  }

  // Create module directory
  await fs.mkdir(moduleDir, { recursive: true });

  // Create files with the respective templates
  const filesToCreate = [
    {
      path: path.join(moduleDir, `${moduleName}.controller.js`),
      content: controllerTemplate(moduleName),
    },
    {
      path: path.join(moduleDir, `${moduleName}.service.js`),
      content: serviceTemplate(moduleName),
    },
    {
      path: path.join(moduleDir, `${moduleName}.v1.routes.js`),
      content: routeTemplate(moduleName),
    },
    {
      path: path.join(moduleDir, `${moduleName}.middleware.js`),
      content: middlewareTemplate(moduleName),
    },
  ];

  await Promise.all(
    filesToCreate.map((file) => fs.writeFile(file.path, file.content))
  );

  console.log(`Module "${moduleName}" created successfully.`);
};

// Get module name from command line arguments
const moduleName = process.argv[2];
if (!moduleName) {
  console.log("Please specify a module name.");
  process.exit(1);
}

generateModule(moduleName).catch((error) => {
  console.error("Error generating module:", error);
  process.exit(1);
});
