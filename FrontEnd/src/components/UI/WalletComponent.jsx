// src/components/WalletComponent.js

import React, { useState } from 'react';
import { createWallet, getWalletById } from '../../components/UI/WalletService';
import axios from 'axios';
import {
    Container,
    TextField,
    Button,
    Typography,
    Card,
    CardContent,
    CardActions,
    Snackbar,
    Alert,
    AlertTitle,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { motion } from 'framer-motion';

// Custom styled components
const StyledContainer = styled(Container)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
   // background: 'linear-gradient(135deg, #3a539b, #6a82fb)',
    backgroundColor:"#96a0aa",
    padding: theme.spacing(4),
}));

const StyledCard = styled(Card)(({ theme }) => ({
    maxWidth: 400,
    margin: theme.spacing(2),
    backgroundColor: '#fff',
    borderRadius: 16,
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
}));

const StyledButton = styled(Button)(({ theme }) => ({
    margin: theme.spacing(1),
    borderRadius: 20,
    backgroundColor:"#34414f",
    color: '#fff',
    '&:hover': {
        background: 'linear-gradient(135deg, #00bfff, #1e90ff)',
    },
}));

const HeaderTypography = styled(Typography)(({ theme }) => ({
    color: '34414f',
    position: 'relative',
    display: 'inline-block',
    paddingBottom: theme.spacing(1),
    marginBottom: theme.spacing(3),
    '&::after': {
        content: '""',
        position: 'absolute',
        left: '50%',
        bottom: 0,
        transform: 'translateX(-50%)',
        width: '60%',
        height: '4px',
        backgroundColor: '#fff',
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.2)',
        borderRadius: '2px',
    },
}));

const WalletComponent = ({ amountToDeduct, onPaymentSuccess }) => {
    const [walletId, setWalletId] = useState('');
    const [name, setName] = useState('');
    const [balance, setBalance] = useState('');
    const [wallet, setWallet] = useState(null);
    const [amount, setAmount] = useState((amountToDeduct ?? 0).toString());
    const [message, setMessage] = useState('');
    const [severity, setSeverity] = useState('success');
    const [open, setOpen] = useState(false);

    const handleCreateWallet = async () => {
        const walletData = { name, balance: parseFloat(balance) };
        try {
            const response = await createWallet(walletData);
            setWallet(response.data);
            setWalletId(response.data.id);
            setMessage('Wallet created successfully!');
            setSeverity('success');
            setOpen(true);
        } catch (error) {
            setMessage('Error creating wallet');
            setSeverity('error');
            setOpen(true);
        }
    };

    const handleGetWallet = async () => {
        try {
            const response = await getWalletById(walletId);
            setWallet(response.data);
            setMessage('');
        } catch (error) {
            setMessage('Wallet not found');
            setSeverity('error');
            setOpen(true);
        }
    };

    const handleUpdateWallet = async (operation) => {
        const url = `http://localhost:8080/wallets/${walletId}/${operation}`;
        try {
            const response = await axios.put(url, { balance: parseFloat(amount) });
            setWallet(response.data);
            setMessage('Wallet updated successfully!');
            setSeverity('success');
            setOpen(true);
            if (operation === 'deduct') {
                onPaymentSuccess();
            }
        } catch (error) {
            if (error.response && error.response.status === 400) {
                setMessage('Insufficient balance');
                setSeverity('warning');
            } else {
                setMessage('Error updating wallet');
                setSeverity('error');
            }
            setOpen(true);
        }
    };

    const handleClose = (event, reason) => {
        if (reason === 'clickaway') {
            return;
        }
        setOpen(false);
    };

    return (
        <StyledContainer>
            <motion.div
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <HeaderTypography variant="h4" gutterBottom>
                  <br></br><hr></hr>  Wallet
                </HeaderTypography>
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    <StyledCard>
                        <CardContent>
                            <TextField
                                fullWidth
                                label="Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                margin="normal"
                            />
                            <TextField
                                fullWidth
                                label="Initial Balance"
                                type="text"
                                value={balance}
                                onChange={(e) => setBalance(e.target.value)}
                                margin="normal"
                            />
                        </CardContent>
                        <CardActions>
                            <StyledButton variant="contained" onClick={handleCreateWallet}>
                                Create Wallet
                            </StyledButton>
                        </CardActions>
                    </StyledCard>
                    <StyledCard>
                        <CardContent>
                            <TextField
                                fullWidth
                                label="Wallet ID"
                                value={walletId}
                                onChange={(e) => setWalletId(e.target.value)}
                                margin="normal"
                            />
                        </CardContent>
                        <CardActions>
                            <StyledButton variant="contained" onClick={handleGetWallet}>
                                Get Wallet
                            </StyledButton>
                        </CardActions>
                    </StyledCard>
                    {wallet && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5 }}
                        >
                            <StyledCard>
                                <CardContent>
                                    <Typography variant="h6">Wallet Details</Typography>
                                    <Typography>ID: {wallet.id}</Typography>
                                    <Typography>Name: {wallet.name}</Typography>
                                    <Typography>Balance: {wallet.balance}</Typography>
                                    <TextField
                                        fullWidth
                                        label="Amount"
                                        type="text"
                                        value={amount}
                                        onChange={(e) => setAmount(e.target.value)}
                                        margin="normal"
                                        disabled
                                    />
                                </CardContent>
                                <CardActions>
                                    <StyledButton variant="contained" onClick={() => handleUpdateWallet('deduct')}>
                                        Deduct
                                    </StyledButton>
                                </CardActions>
                            </StyledCard>
                        </motion.div>
                    )}
                    <Snackbar
                        open={open}
                        autoHideDuration={6000}
                        onClose={handleClose}
                        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3 }}
                        >
                            <Alert
                                onClose={handleClose}
                                severity={severity}
                                variant="filled"
                                sx={{ width: '100%', color: severity === 'warning' ? '#000' : '#fff' }}
                            >
                                <AlertTitle>{severity.charAt(0).toUpperCase() + severity.slice(1)}</AlertTitle>
                                {message}
                            </Alert>
                        </motion.div>
                    </Snackbar>
                </motion.div>
            </motion.div>
        </StyledContainer>
    );
};

export default WalletComponent;
