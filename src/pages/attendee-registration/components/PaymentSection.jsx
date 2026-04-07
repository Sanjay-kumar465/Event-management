import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const PaymentSection = ({ totalAmount, onPaymentSubmit, loading }) => {
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
    billingAddress: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'US',
    saveCard: false
  });

  const [errors, setErrors] = useState({});

  const paymentMethods = [
    { value: 'card', label: 'Credit/Debit Card', icon: 'CreditCard' },
    { value: 'paypal', label: 'PayPal', icon: 'Wallet' },
    { value: 'apple', label: 'Apple Pay', icon: 'Smartphone' },
    { value: 'google', label: 'Google Pay', icon: 'Smartphone' }
  ];

  const countryOptions = [
    { value: 'US', label: 'United States' },
    { value: 'CA', label: 'Canada' },
    { value: 'UK', label: 'United Kingdom' },
    { value: 'AU', label: 'Australia' }
  ];

  const stateOptions = [
    { value: 'CA', label: 'California' },
    { value: 'NY', label: 'New York' },
    { value: 'TX', label: 'Texas' },
    { value: 'FL', label: 'Florida' }
  ];

  const handleInputChange = (field, value) => {
    setPaymentData(prev => ({
      ...prev,
      [field]: value
    }));
    
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validatePayment = () => {
    const newErrors = {};

    if (paymentMethod === 'card') {
      if (!paymentData.cardNumber.trim()) newErrors.cardNumber = 'Card number is required';
      if (!paymentData.expiryDate.trim()) newErrors.expiryDate = 'Expiry date is required';
      if (!paymentData.cvv.trim()) newErrors.cvv = 'CVV is required';
      if (!paymentData.cardholderName.trim()) newErrors.cardholderName = 'Cardholder name is required';
      if (!paymentData.billingAddress.trim()) newErrors.billingAddress = 'Billing address is required';
      if (!paymentData.city.trim()) newErrors.city = 'City is required';
      if (!paymentData.zipCode.trim()) newErrors.zipCode = 'ZIP code is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validatePayment()) {
      onPaymentSubmit({
        method: paymentMethod,
        data: paymentData,
        amount: totalAmount
      });
    }
  };

  const taxAmount = totalAmount * 0.08; // 8% tax
  const processingFee = totalAmount * 0.029; // 2.9% processing fee
  const finalTotal = totalAmount + taxAmount + processingFee;

  return (
    <div className="bg-card rounded-lg card-shadow p-6">
      <div className="flex items-center space-x-2 mb-6">
        <Icon name="CreditCard" size={24} className="text-accent" />
        <h2 className="text-xl font-semibold text-foreground">Payment Information</h2>
      </div>

      {/* Order Summary */}
      <div className="bg-muted rounded-lg p-4 mb-6">
        <h3 className="font-medium text-foreground mb-3">Order Summary</h3>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="text-foreground">${totalAmount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Tax (8%)</span>
            <span className="text-foreground">${taxAmount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Processing Fee</span>
            <span className="text-foreground">${processingFee.toFixed(2)}</span>
          </div>
          <div className="border-t border-border pt-2 mt-2">
            <div className="flex justify-between font-semibold">
              <span className="text-foreground">Total</span>
              <span className="text-accent text-lg">${finalTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Method Selection */}
      <div className="mb-6">
        <h3 className="font-medium text-foreground mb-3">Payment Method</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {paymentMethods.map((method) => (
            <button
              key={method.value}
              onClick={() => setPaymentMethod(method.value)}
              className={`p-3 border rounded-lg flex flex-col items-center space-y-2 transition-all duration-200 ${
                paymentMethod === method.value
                  ? 'border-accent bg-accent/5' :'border-border hover:border-accent/50'
              }`}
            >
              <Icon name={method.icon} size={20} className="text-muted-foreground" />
              <span className="text-xs font-medium text-foreground">{method.label}</span>
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        {paymentMethod === 'card' && (
          <div className="space-y-4">
            {/* Card Information */}
            <div>
              <h3 className="font-medium text-foreground mb-3">Card Information</h3>
              <div className="space-y-4">
                <Input
                  label="Card Number"
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  value={paymentData.cardNumber}
                  onChange={(e) => handleInputChange('cardNumber', e.target.value)}
                  error={errors.cardNumber}
                  required
                />
                
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Expiry Date"
                    type="text"
                    placeholder="MM/YY"
                    value={paymentData.expiryDate}
                    onChange={(e) => handleInputChange('expiryDate', e.target.value)}
                    error={errors.expiryDate}
                    required
                  />
                  <Input
                    label="CVV"
                    type="text"
                    placeholder="123"
                    value={paymentData.cvv}
                    onChange={(e) => handleInputChange('cvv', e.target.value)}
                    error={errors.cvv}
                    required
                  />
                </div>
                
                <Input
                  label="Cardholder Name"
                  type="text"
                  placeholder="Enter name on card"
                  value={paymentData.cardholderName}
                  onChange={(e) => handleInputChange('cardholderName', e.target.value)}
                  error={errors.cardholderName}
                  required
                />
              </div>
            </div>

            {/* Billing Address */}
            <div>
              <h3 className="font-medium text-foreground mb-3">Billing Address</h3>
              <div className="space-y-4">
                <Input
                  label="Address"
                  type="text"
                  placeholder="Enter billing address"
                  value={paymentData.billingAddress}
                  onChange={(e) => handleInputChange('billingAddress', e.target.value)}
                  error={errors.billingAddress}
                  required
                />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="City"
                    type="text"
                    placeholder="Enter city"
                    value={paymentData.city}
                    onChange={(e) => handleInputChange('city', e.target.value)}
                    error={errors.city}
                    required
                  />
                  <Input
                    label="ZIP Code"
                    type="text"
                    placeholder="Enter ZIP code"
                    value={paymentData.zipCode}
                    onChange={(e) => handleInputChange('zipCode', e.target.value)}
                    error={errors.zipCode}
                    required
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Select
                    label="State"
                    placeholder="Select state"
                    options={stateOptions}
                    value={paymentData.state}
                    onChange={(value) => handleInputChange('state', value)}
                  />
                  <Select
                    label="Country"
                    placeholder="Select country"
                    options={countryOptions}
                    value={paymentData.country}
                    onChange={(value) => handleInputChange('country', value)}
                  />
                </div>
              </div>
            </div>

            <Checkbox
              label="Save this card for future purchases"
              checked={paymentData.saveCard}
              onChange={(e) => handleInputChange('saveCard', e.target.checked)}
            />
          </div>
        )}

        {paymentMethod !== 'card' && (
          <div className="text-center py-8">
            <Icon name="ExternalLink" size={48} className="text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">
              You will be redirected to {paymentMethods.find(m => m.value === paymentMethod)?.label} to complete your payment.
            </p>
          </div>
        )}

        {/* Security Badges */}
        <div className="flex items-center justify-center space-x-4 py-4 border-t border-border mt-6">
          <div className="flex items-center space-x-2">
            <Icon name="Shield" size={16} className="text-success" />
            <span className="text-xs text-muted-foreground">SSL Secured</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Lock" size={16} className="text-success" />
            <span className="text-xs text-muted-foreground">256-bit Encryption</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="CheckCircle" size={16} className="text-success" />
            <span className="text-xs text-muted-foreground">PCI Compliant</span>
          </div>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          variant="default"
          size="lg"
          loading={loading}
          fullWidth
          iconName="CreditCard"
          iconPosition="left"
        >
          Complete Payment - ${finalTotal.toFixed(2)}
        </Button>
      </form>
    </div>
  );
};

export default PaymentSection;