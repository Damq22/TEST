export const formatResponse = (data, message = 'Success', status = 200) => {
    return {
        status,
        message,
        data,
    };
};

export const handleError = (error, status = 500) => {
    return {
        status,
        message: error.message || 'Internal Server Error',
    };
};