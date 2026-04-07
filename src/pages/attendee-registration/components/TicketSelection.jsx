import React from 'react';
import Icon from '../../../components/AppIcon';


const TicketSelection = ({ tickets, selectedTicket, onTicketSelect, quantity, onQuantityChange }) => {
  const handleQuantityChange = (ticketId, change) => {
    const newQuantity = Math.max(0, Math.min(10, quantity[ticketId] + change));
    onQuantityChange(ticketId, newQuantity);
  };

  const getTotalPrice = () => {
    return tickets.reduce((total, ticket) => {
      const ticketQuantity = quantity[ticket.id] || 0;
      return total + (ticket.price * ticketQuantity);
    }, 0);
  };

  return (
    <div className="bg-card rounded-lg card-shadow p-6 mb-6">
      <h2 className="text-xl font-semibold text-foreground mb-4">Select Tickets</h2>
      
      <div className="space-y-4">
        {tickets.map((ticket) => (
          <div
            key={ticket.id}
            className={`border rounded-lg p-4 transition-all duration-200 ${
              selectedTicket === ticket.id
                ? 'border-accent bg-accent/5' :'border-border hover:border-accent/50'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div className="flex-1 mb-4 sm:mb-0">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-medium text-foreground">{ticket.name}</h3>
                  {ticket.popular && (
                    <span className="px-2 py-1 bg-accent text-accent-foreground text-xs font-medium rounded-full">
                      Popular
                    </span>
                  )}
                </div>
                <p className="text-muted-foreground text-sm mb-2">{ticket.description}</p>
                
                {/* Ticket Features */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {ticket.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-1">
                      <Icon name="Check" size={14} className="text-success" />
                      <span className="text-xs text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center space-x-4">
                  <div className="text-2xl font-bold text-foreground">
                    ${ticket.price.toFixed(2)}
                  </div>
                  {ticket.originalPrice && (
                    <div className="text-sm text-muted-foreground line-through">
                      ${ticket.originalPrice.toFixed(2)}
                    </div>
                  )}
                  <div className="text-sm text-muted-foreground">
                    {ticket.available} left
                  </div>
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-muted-foreground">Quantity:</span>
                  <div className="flex items-center border border-border rounded-lg">
                    <button
                      onClick={() => handleQuantityChange(ticket.id, -1)}
                      disabled={!quantity[ticket.id]}
                      className="w-8 h-8 flex items-center justify-center hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Icon name="Minus" size={14} />
                    </button>
                    <span className="w-12 text-center text-sm font-medium">
                      {quantity[ticket.id] || 0}
                    </span>
                    <button
                      onClick={() => handleQuantityChange(ticket.id, 1)}
                      disabled={quantity[ticket.id] >= 10 || quantity[ticket.id] >= ticket.available}
                      className="w-8 h-8 flex items-center justify-center hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Icon name="Plus" size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Total Summary */}
      {getTotalPrice() > 0 && (
        <div className="mt-6 pt-4 border-t border-border">
          <div className="flex justify-between items-center">
            <span className="text-lg font-medium text-foreground">Total Amount:</span>
            <span className="text-2xl font-bold text-accent">${getTotalPrice().toFixed(2)}</span>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            Taxes and fees will be calculated at checkout
          </p>
        </div>
      )}
    </div>
  );
};

export default TicketSelection;