import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

function PaymentGateway({ bookingData, onSuccess, onFailure }) {
  const [processing, setProcessing] = useState(false);

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePayment = async () => {
    try {
      setProcessing(true);

      // Create order on backend
      const orderResponse = await axios.post('http://localhost:5000/api/payment/create-order', {
        amount: bookingData.totalAmount,
        currency: 'INR',
        bookingData: {
          bookingType: bookingData.bookingType,
          customerEmail: bookingData.customerEmail
        }
      });

      if (!orderResponse.data.success) {
        toast.error('Failed to create payment order');
        setProcessing(false);
        return;
      }

      const { orderId, amount, currency, keyId, mockMode } = orderResponse.data;

      // MOCK MODE - Simulate payment without Razorpay
      if (mockMode) {
        console.log('🧪 MOCK MODE: Simulating payment...');
        
        // Show mock payment dialog
        const confirmPayment = window.confirm(
          `🧪 MOCK PAYMENT MODE\n\n` +
          `Amount: ₹${bookingData.totalAmount}\n` +
          `Order ID: ${orderId}\n\n` +
          `Click OK to simulate successful payment\n` +
          `Click Cancel to simulate failed payment`
        );

        if (!confirmPayment) {
          toast.error('Payment cancelled');
          setProcessing(false);
          if (onFailure) {
            onFailure('Payment cancelled by user');
          }
          return;
        }

        // Simulate payment success
        try {
          const verifyResponse = await axios.post(
            'http://localhost:5000/api/payment/verify-payment',
            {
              razorpay_order_id: orderId,
              razorpay_payment_id: `pay_mock_${Date.now()}`,
              razorpay_signature: 'mock_signature',
              bookingData: bookingData,
              mockMode: true
            }
          );

          if (verifyResponse.data.success) {
            toast.success('Payment successful! Booking confirmed.');
            if (onSuccess) {
              onSuccess(verifyResponse.data.booking);
            }
          } else {
            toast.error('Payment verification failed');
            if (onFailure) {
              onFailure('Verification failed');
            }
          }
        } catch (error) {
          console.error('Mock payment verification error:', error);
          toast.error('Payment verification failed');
          if (onFailure) {
            onFailure(error.message);
          }
        } finally {
          setProcessing(false);
        }
        return;
      }

      // REAL MODE - Load Razorpay and process payment
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        toast.error('Failed to load payment gateway');
        setProcessing(false);
        return;
      }

      // Razorpay options
      const options = {
        key: keyId,
        amount: amount,
        currency: currency,
        name: 'BookEase',
        description: `${bookingData.bookingType.toUpperCase()} Booking`,
        order_id: orderId,
        handler: async function (response) {
          try {
            // Verify payment on backend
            const verifyResponse = await axios.post(
              'http://localhost:5000/api/payment/verify-payment',
              {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                bookingData: bookingData
              }
            );

            if (verifyResponse.data.success) {
              toast.success('Payment successful! Booking confirmed.');
              if (onSuccess) {
                onSuccess(verifyResponse.data.booking);
              }
            } else {
              toast.error('Payment verification failed');
              if (onFailure) {
                onFailure('Verification failed');
              }
            }
          } catch (error) {
            console.error('Payment verification error:', error);
            toast.error('Payment verification failed');
            if (onFailure) {
              onFailure(error.message);
            }
          } finally {
            setProcessing(false);
          }
        },
        prefill: {
          name: bookingData.customerName,
          email: bookingData.customerEmail,
          contact: bookingData.customerPhone
        },
        notes: {
          bookingType: bookingData.bookingType,
          from: bookingData.from,
          to: bookingData.to
        },
        theme: {
          color: '#2563eb'
        },
        modal: {
          ondismiss: function() {
            setProcessing(false);
            toast.info('Payment cancelled');
            if (onFailure) {
              onFailure('Payment cancelled by user');
            }
          }
        }
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();

    } catch (error) {
      console.error('Payment error:', error);
      toast.error('Payment failed. Please try again.');
      setProcessing(false);
      if (onFailure) {
        onFailure(error.message);
      }
    }
  };

  return (
    <button
      onClick={handlePayment}
      disabled={processing}
      className="btn btn-primary btn-lg"
      style={{ width: '100%' }}
    >
      {processing ? (
        <>
          <span className="spinner" style={{ width: '16px', height: '16px', marginRight: '8px' }}></span>
          Processing...
        </>
      ) : (
        <>
          💳 Pay ₹{bookingData.totalAmount}
        </>
      )}
    </button>
  );
}

export default PaymentGateway;
