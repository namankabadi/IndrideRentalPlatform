// src/services/WalletService.js

import axios from 'axios';

const API_URL = 'http://localhost:8080/wallets';

export const createWallet = (wallet) => {
    return axios.post(API_URL, wallet);
};

export const getWalletById = (id) => {
    return axios.get(`${API_URL}/${id}`);
};

export const updateWallet = (id, wallet) => {
    return axios.put(`${API_URL}/${id}`, wallet);
};

export const deleteWallet = (id) => {
    return axios.delete(`${API_URL}/${id}`);
};
