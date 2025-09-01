import React, { useContext, useEffect } from 'react'
import "./Verify.css"
import { useNavigate, useSearchParams } from 'react-router-dom'
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';

const Verify = () => {
    const [searchParams] = useSearchParams();
    const success = searchParams.get("success");
    const orderId = searchParams.get("orderId");
    
    const { url, token } = useContext(StoreContext);
    const navigate = useNavigate();

    const verifyPayment = async () => {
        if (!success || !orderId) {
            navigate("/");
            return;
        }

        try {
            const response = await axios.post(url + "/api/order/verify", { success, orderId }, {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (response.data.success) {
                navigate("/myorders");
            } else {
                navigate("/");
            }
        } catch (error) {
            console.error("Payment verification failed:", error.response?.data || error.message);
            navigate("/");
        }
    };

    useEffect(() => {
        verifyPayment();
    }, [success, orderId]);

    return (
        <div className="verify">
            <div className="spinner"></div>
        </div>
    );
};

export default Verify;
