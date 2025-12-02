import { useEffect, useState } from 'react';
import axios from 'axios';
import { showToastSuccess } from './alert';

interface SubscribeButtonProps {
  vendorId: number;
}

const SubscribeButton = ({ vendorId }: SubscribeButtonProps) => {
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [checkingStatus, setCheckingStatus] = useState(true);

  const token = localStorage.getItem('token');

  useEffect(() => {
    const checkSubscription = async () => {
      if (!token) return;

      try {
        const response = await axios.get(`http://localhost:9090/api/v1/subscriptions/check?vendorId=${vendorId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setSubscribed(response.data.subscribed);
      } catch (err) {
        console.error('Error checking subscription status:', err);
      } finally {
        setCheckingStatus(false);
      }
    };

    checkSubscription();
  }, [vendorId, token]);

  const handleSubscribe = async () => {
    try {
      setLoading(true);

      if (!token) {
        alert('You must be logged in to subscribe.');
        return;
      }

      if (!subscribed) {
        await axios.post(`http://localhost:9090/api/v1/subscriptions`, {
          vendorId,
        }, {
          headers: { Authorization: `Bearer ${token}` },
        });
        showToastSuccess("Subscribed successfully");
      } else {
        await axios.delete(`http://localhost:9090/api/v1/subscriptions?vendorId=${vendorId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        showToastSuccess("Unsubscribed");
      }

      setSubscribed(!subscribed);
    } catch (err) {
      console.error('Subscription error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (checkingStatus) {
    return (
      <button
        disabled
        className="bg-gray-100 px-4 py-1 rounded-2xl mt-2 text-sm text-gray-500 animate-pulse"
      >
        Checking...
      </button>
    );
  }

  return (
    <button
      onClick={handleSubscribe}
      disabled={loading}
      className={`relative px-4 py-1 mt-2 rounded-2xl text-sm font-semibold transition duration-300
        ${subscribed ? 'bg-gray-200 text-black hover:bg-gray-300' : 'bg-[rgb(184,142,47)] text-white hover:bg-[rgb(164,122,27)]'}
      `}
    >
      <span className={`transition-all duration-300 ${loading ? 'opacity-0' : 'opacity-100'}`}>
        {subscribed ? 'Subscribed' : 'Subscribe'}
      </span>
      {loading && (
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-xs text-gray-500 animate-pulse">
          ...
        </span>
      )}
    </button>
  );
};

export default SubscribeButton;
