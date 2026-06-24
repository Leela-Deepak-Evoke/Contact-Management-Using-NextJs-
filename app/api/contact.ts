import axios from "axios";
import { ContactType } from "../_components/_types/contact";

const API_URL = process.env.BACKEND_API_URL;

export const getContacts = async (userId: string) => {
    const response = await axios.get(`${API_URL}/contacts`);

    return response.data.filter(
        (contact: any) =>
            String(contact.userId) === String(userId)
    );
};

export const getContactById = async(id:string)=>{
    const response = await axios.get(`${API_URL}/contacts/${id}`);
    return response.data;
};

export const createContact = async(contact:ContactType)=>{
    const response = await axios.post(`${API_URL}/contacts`,contact);
    return response.data;
};

export const updateContact = async(id:string,contact:ContactType)=>{
    const response = await axios.put(`${API_URL}/contacts/${id}`,contact);
    return response.data;
};

export const deleteContact = async(id:string)=>{
    const response = await axios.delete(`${API_URL}/contacts/${id}`);
    return response.data;
};

