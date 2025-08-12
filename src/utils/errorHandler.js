
export const EErrors = {
    ROUTING_ERROR: 1,
    INVALID_PARAMS: 2,
    DATABASE_ERROR: 3,
    AUTH_ERROR: 4
};

export class CustomError {
    static createError({ name = "Error", cause, message, code }) {
        const error = new Error(message, { cause });
        error.name = name;
        error.code = code;
        return error;
    }
}

export const errorHandler = (err, req, res, next) => {
    console.error(`❌ Error: ${err.name} - ${err.message}`);
    console.error(`Causa: ${err.cause || "No especificada"}`);

    switch (err.code) {
        case EErrors.INVALID_PARAMS:
            res.status(400).send({ status: "error", error: err.message });
            break;
        case EErrors.ROUTING_ERROR:
            res.status(404).send({ status: "error", error: err.message });
            break;
        case EErrors.DATABASE_ERROR:
            res.status(500).send({ status: "error", error: "Error en la base de datos" });
            break;
        case EErrors.AUTH_ERROR:
            res.status(401).send({ status: "error", error: "No autorizado" });
            break;
        default:
            res.status(500).send({ status: "error", error: "Error interno del servidor" });
            break;
    }
};
