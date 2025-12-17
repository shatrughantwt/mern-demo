const validate = (schema) => async (req, res, next) => {
    try {
        const parsedBody = await schema.parseAsync(req.body);
        req.body = parsedBody;   
        next();                  
    } catch (err) {
        const status = 422;
        const message = "Fill the Input Properly";
        const extraDetails =err.error[0].message;

        const error = {
            status,
            message,
            extraDetails,
        }

        console.error(error)
        next()
    }
};


export default validate;