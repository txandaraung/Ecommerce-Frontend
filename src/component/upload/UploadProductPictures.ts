import axios from 'axios';

export const uploadProductImages = async (files: File[]) => {
  const formData = new FormData();
  files.forEach((file) => formData.append('images', file));

  const token = localStorage.getItem('token');
  if (!token) {
    throw new Error('Please log in to upload images.');
  }

  const response = await axios.post(`http://localhost:9090/api/upload/product`, formData, {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'multipart/form-data',
    },
  });
  console.log('Upload response:', response.data);
  return response.data as string[]; // Returns an array of image URLs
};