import axios from 'axios';

const FASTAPI_URL = 'https://fastapi-app-9b98.onrender.com/predict_tech/';

export const predictTechArticle = async (title, content) => {
    try {
        const response = await axios.post(FASTAPI_URL, {
            title: title,
            description: content
        });
        // console.log(response.data);
        return response.data; 
    } catch (error) {
        console.error('Error calling FastAPI:', error);
        throw new Error('Failed to connect to FastAPI');
    }
};
