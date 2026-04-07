import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const PaymentTab = () => {
  const [paymentMethods, setPaymentMethods] = useState([
    {
      id: 1,
      type: 'card',
      brand: 'visa',
      last4: '4242',
      expiryMonth: '12',
      expiryYear: '2025',
      isDefault: true,
      holderName: 'John Doe'
    },
    {
      id: 2,
      type: 'card',
      brand: 'mastercard',
      last4: '8888',
      expiryMonth: '08',
      expiryYear: '2026',
      isDefault: false,
      holderName: 'John Doe'
    }
  ]);

  const [billingInfo, setBillingInfo] = useState({
    companyName: 'EventHub Solutions',
    email: 'billing@eventhubsolutions.com',
    phone: '+1 (555) 987-6543',
    address: '123 Business Ave, Suite 100',
    city: 'New York',
    state: 'NY',
    zipCode: '10001',
    country: 'US',
    taxId: '12-3456789'
  });

  const [subscription, setSubscription] = useState({
    plan: 'professional',
    status: 'active',
    nextBilling: '2024-08-23',
    amount: 99.00,
    currency: 'USD',
    interval: 'monthly'
  });

  const [showAddCard, setShowAddCard] = useState(false);
  const [newCard, setNewCard] = useState({
    number: '',
    expiryMonth: '',
    expiryYear: '',
    cvc: '',
    holderName: ''
  });
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const countryOptions = [
    { value: 'US', label: 'United States' },
    { value: 'CA', label: 'Canada' },
    { value: 'UK', label: 'United Kingdom' },
    { value: 'AU', label: 'Australia' },
    { value: 'DE', label: 'Germany' },
    { value: 'FR', label: 'France' }
  ];

  const monthOptions = Array.from({ length: 12 }, (_, i) => ({
    value: (i + 1).toString().padStart(2, '0'),
    label: (i + 1).toString().padStart(2, '0')
  }));

  const yearOptions = Array.from({ length: 10 }, (_, i) => {
    const year = new Date().getFullYear() + i;
    return { value: year.toString(), label: year.toString() };
  });

  const handleBillingChange = (field, value) => {
    setBillingInfo(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNewCardChange = (field, value) => {
    setNewCard(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSaveBilling = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSaving(false);
    setIsEditing(false);
  };

  const handleAddCard = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const cardBrand = newCard.number.startsWith('4') ? 'visa' : 'mastercard';
    const newPaymentMethod = {
      id: paymentMethods.length + 1,
      type: 'card',
      brand: cardBrand,
      last4: newCard.number.slice(-4),
      expiryMonth: newCard.expiryMonth,
      expiryYear: newCard.expiryYear,
      isDefault: paymentMethods.length === 0,
      holderName: newCard.holderName
    };

    setPaymentMethods(prev => [...prev, newPaymentMethod]);
    setNewCard({ number: '', expiryMonth: '', expiryYear: '', cvc: '', holderName: '' });
    setShowAddCard(false);
    setIsSaving(false);
  };

  const handleSetDefault = (id) => {
    setPaymentMethods(prev => prev.map(method => ({
      ...method,
      isDefault: method.id === id
    })));
  };

  const handleRemoveCard = (id) => {
    setPaymentMethods(prev => prev.filter(method => method.id !== id));
  };

  const getCardIcon = (brand) => {
    switch (brand) {
      case 'visa':
        return 'CreditCard';
      case 'mastercard':
        return 'CreditCard';
      default:
        return 'CreditCard';
    }
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  return (
    <div className="space-y-8">
      {/* Current Subscription */}
      <div className="bg-card rounded-lg p-6 card-shadow">
        <h3 className="text-lg font-semibold text-foreground mb-4">Current Subscription</h3>
        <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
              <Icon name="Crown" size={24} color="white" />
            </div>
            <div>
              <h4 className="font-semibold text-foreground capitalize">{subscription.plan} Plan</h4>
              <p className="text-sm text-muted-foreground">
                ${subscription.amount}/{subscription.interval} • Next billing: {new Date(subscription.nextBilling).toLocaleDateString()}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <span className="px-2 py-1 bg-success/10 text-success text-xs font-medium rounded-full">
              {subscription.status}
            </span>
            <Button variant="outline" size="sm">
              Change Plan
            </Button>
          </div>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="bg-card rounded-lg p-6 card-shadow">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">Payment Methods</h3>
          <Button
            variant="outline"
            iconName="Plus"
            iconPosition="left"
            onClick={() => setShowAddCard(true)}
          >
            Add Card
          </Button>
        </div>

        <div className="space-y-4">
          {paymentMethods.map((method) => (
            <div key={method.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                  <Icon name={getCardIcon(method.brand)} size={20} />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-medium text-foreground capitalize">
                      {method.brand} •••• {method.last4}
                    </span>
                    {method.isDefault && (
                      <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                        Default
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Expires {method.expiryMonth}/{method.expiryYear} • {method.holderName}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {!method.isDefault && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleSetDefault(method.id)}
                  >
                    Set Default
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="Trash2"
                  onClick={() => handleRemoveCard(method.id)}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Add New Card Form */}
        {showAddCard && (
          <div className="mt-6 p-4 border border-border rounded-lg bg-muted/50">
            <h4 className="font-medium text-foreground mb-4">Add New Card</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Card Number"
                type="text"
                value={formatCardNumber(newCard.number)}
                onChange={(e) => handleNewCardChange('number', e.target.value.replace(/\s/g, ''))}
                placeholder="1234 5678 9012 3456"
                maxLength="19"
                className="md:col-span-2"
              />
              <Input
                label="Cardholder Name"
                type="text"
                value={newCard.holderName}
                onChange={(e) => handleNewCardChange('holderName', e.target.value)}
                placeholder="John Doe"
                className="md:col-span-2"
              />
              <Select
                label="Expiry Month"
                options={monthOptions}
                value={newCard.expiryMonth}
                onChange={(value) => handleNewCardChange('expiryMonth', value)}
                placeholder="MM"
              />
              <Select
                label="Expiry Year"
                options={yearOptions}
                value={newCard.expiryYear}
                onChange={(value) => handleNewCardChange('expiryYear', value)}
                placeholder="YYYY"
              />
              <Input
                label="CVC"
                type="text"
                value={newCard.cvc}
                onChange={(e) => handleNewCardChange('cvc', e.target.value)}
                placeholder="123"
                maxLength="4"
              />
            </div>
            <div className="flex justify-end space-x-2 mt-4">
              <Button
                variant="outline"
                onClick={() => setShowAddCard(false)}
                disabled={isSaving}
              >
                Cancel
              </Button>
              <Button
                variant="default"
                loading={isSaving}
                onClick={handleAddCard}
              >
                Add Card
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Billing Information */}
      <div className="bg-card rounded-lg p-6 card-shadow">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">Billing Information</h3>
          {!isEditing ? (
            <Button
              variant="outline"
              iconName="Edit"
              iconPosition="left"
              onClick={() => setIsEditing(true)}
            >
              Edit Details
            </Button>
          ) : (
            <div className="flex space-x-2">
              <Button
                variant="outline"
                onClick={() => setIsEditing(false)}
                disabled={isSaving}
              >
                Cancel
              </Button>
              <Button
                variant="default"
                loading={isSaving}
                iconName="Save"
                iconPosition="left"
                onClick={handleSaveBilling}
              >
                Save Changes
              </Button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Company Name"
            type="text"
            value={billingInfo.companyName}
            onChange={(e) => handleBillingChange('companyName', e.target.value)}
            disabled={!isEditing}
          />
          <Input
            label="Tax ID"
            type="text"
            value={billingInfo.taxId}
            onChange={(e) => handleBillingChange('taxId', e.target.value)}
            disabled={!isEditing}
          />
          <Input
            label="Email Address"
            type="email"
            value={billingInfo.email}
            onChange={(e) => handleBillingChange('email', e.target.value)}
            disabled={!isEditing}
          />
          <Input
            label="Phone Number"
            type="tel"
            value={billingInfo.phone}
            onChange={(e) => handleBillingChange('phone', e.target.value)}
            disabled={!isEditing}
          />
          <Input
            label="Address"
            type="text"
            value={billingInfo.address}
            onChange={(e) => handleBillingChange('address', e.target.value)}
            disabled={!isEditing}
            className="md:col-span-2"
          />
          <Input
            label="City"
            type="text"
            value={billingInfo.city}
            onChange={(e) => handleBillingChange('city', e.target.value)}
            disabled={!isEditing}
          />
          <Input
            label="State/Province"
            type="text"
            value={billingInfo.state}
            onChange={(e) => handleBillingChange('state', e.target.value)}
            disabled={!isEditing}
          />
          <Input
            label="ZIP/Postal Code"
            type="text"
            value={billingInfo.zipCode}
            onChange={(e) => handleBillingChange('zipCode', e.target.value)}
            disabled={!isEditing}
          />
          <Select
            label="Country"
            options={countryOptions}
            value={billingInfo.country}
            onChange={(value) => handleBillingChange('country', value)}
            disabled={!isEditing}
          />
        </div>
      </div>

      {/* Billing History */}
      <div className="bg-card rounded-lg p-6 card-shadow">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">Billing History</h3>
          <Button variant="outline" iconName="Download" iconPosition="left">
            Download All
          </Button>
        </div>

        <div className="space-y-4">
          {[
            { date: '2024-07-23', amount: 99.00, status: 'paid', invoice: 'INV-2024-007' },
            { date: '2024-06-23', amount: 99.00, status: 'paid', invoice: 'INV-2024-006' },
            { date: '2024-05-23', amount: 99.00, status: 'paid', invoice: 'INV-2024-005' },
            { date: '2024-04-23', amount: 99.00, status: 'paid', invoice: 'INV-2024-004' }
          ].map((invoice, index) => (
            <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                  <Icon name="Receipt" size={20} className="text-success" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{invoice.invoice}</p>
                  <p className="text-sm text-muted-foreground">
                    {new Date(invoice.date).toLocaleDateString()} • ${invoice.amount.toFixed(2)}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className="px-2 py-1 bg-success/10 text-success text-xs font-medium rounded-full capitalize">
                  {invoice.status}
                </span>
                <Button variant="ghost" size="sm" iconName="Download">
                  Download
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PaymentTab;