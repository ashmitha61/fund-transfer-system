import { useEffect, useState } from 'react';

function OTPModal({ otp, isOpen, onClose, onVerify, onResend }) {
  const [value, setValue] = useState('');
  const [timeLeft, setTimeLeft] = useState(30);
  const [attempts, setAttempts] = useState(0);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    setValue('');
    setTimeLeft(30);
    setAttempts(0);

    const timer = window.setInterval(() => {
      setTimeLeft((currentTime) => (currentTime > 0 ? currentTime - 1 : 0));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isOpen, otp]);

  if (!isOpen) {
    return null;
  }

  const handleSubmit = () => {
    if (timeLeft === 0) {
      onClose('OTP has expired. Please resend a new code.');
      return;
    }

    if (value === otp) {
      onVerify();
      return;
    }

    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);

    if (nextAttempts >= 3) {
      onClose('OTP verification failed after 3 attempts.');
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-card otp-card">
        <h3>OTP Verification</h3>
        <p className="helper-text">Demo OTP: <strong>{otp}</strong></p>
        <p className="helper-text">Time left: {timeLeft} seconds</p>
        <input
          type="text"
          value={value}
          onChange={(event) => setValue(event.target.value.replace(/\D/g, '').slice(0, 6))}
          placeholder="Enter 6-digit OTP"
        />
        <div className="modal-actions">
          <button className="ghost-button" type="button" onClick={() => onClose()}>
            Cancel
          </button>
          <button
            className="ghost-button"
            type="button"
            onClick={() => {
              setValue('');
              setAttempts(0);
              setTimeLeft(30);
              onResend();
            }}
          >
            Resend OTP
          </button>
          <button className="primary-button" type="button" onClick={handleSubmit} disabled={timeLeft === 0 || attempts >= 3}>
            Verify
          </button>
        </div>
        {attempts > 0 && <p className="error-text">Wrong OTP attempt {attempts} of 3.</p>}
      </div>
    </div>
  );
}

export default OTPModal;
