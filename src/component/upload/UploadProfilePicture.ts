import axios from 'axios';

export const uploadProfileImage = async (file: File) => {
  const formData = new FormData();
  formData.append('image', file);

  const token = localStorage.getItem('token');
  if (!token) {
    throw new Error('Please log in to upload an image.');
  }

  const response = await axios.post(
    `http://localhost:9090/products/image`,
    formData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'multipart/form-data',
      },
    }
  );
  console.log('Upload response:', response.data);
  return response.data; // Returns the image URL
};