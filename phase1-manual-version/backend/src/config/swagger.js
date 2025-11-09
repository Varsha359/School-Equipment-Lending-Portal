// config/swagger.js
import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "School Equipment Lending Portal API",
            version: "1.0.0",
            description:
                "REST API documentation for Equipment Lending System built with Express and MongoDB",
        },
        servers: [
            {
                url: "http://localhost:5001/api",
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                },
            },
        },
        security: [
            {
                bearerAuth: [],
            },
        ],
    },
    apis: [path.join(__dirname, "../routes/*.js")], // <-- adjust path if needed
};

const swaggerSpec = swaggerJsdoc(options);

export { swaggerUi, swaggerSpec };
