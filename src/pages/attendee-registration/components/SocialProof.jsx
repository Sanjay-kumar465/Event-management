import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const SocialProof = ({ attendeeCount, testimonials, organizer }) => {
  return (
    <div className="space-y-6">
      {/* Attendee Counter */}
      <div className="bg-card rounded-lg card-shadow p-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Users" size={32} className="text-accent" />
          </div>
          <div className="text-3xl font-bold text-foreground mb-2">{attendeeCount}</div>
          <p className="text-muted-foreground">People have already registered</p>
          <div className="flex justify-center mt-4">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="w-8 h-8 bg-accent rounded-full border-2 border-card flex items-center justify-center"
                >
                  <span className="text-xs font-medium text-accent-foreground">
                    {String.fromCharCode(64 + i)}
                  </span>
                </div>
              ))}
              <div className="w-8 h-8 bg-muted rounded-full border-2 border-card flex items-center justify-center">
                <span className="text-xs font-medium text-muted-foreground">+</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="bg-card rounded-lg card-shadow p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">What Attendees Say</h3>
        <div className="space-y-4">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="border-l-4 border-accent pl-4">
              <p className="text-sm text-muted-foreground mb-2">"{testimonial.comment}"</p>
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center">
                  <span className="text-xs font-medium text-accent-foreground">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <span className="text-xs font-medium text-foreground">{testimonial.name}</span>
                <span className="text-xs text-muted-foreground">•</span>
                <span className="text-xs text-muted-foreground">{testimonial.title}</span>
              </div>
              <div className="flex items-center mt-1">
                {[...Array(5)].map((_, i) => (
                  <Icon
                    key={i}
                    name="Star"
                    size={12}
                    className={i < testimonial.rating ? 'text-warning fill-current' : 'text-muted-foreground'}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Organizer Info */}
      <div className="bg-card rounded-lg card-shadow p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Event Organizer</h3>
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
            <Image
              src={organizer.logo}
              alt={organizer.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1">
            <h4 className="font-medium text-foreground mb-1">{organizer.name}</h4>
            <p className="text-sm text-muted-foreground mb-2">{organizer.description}</p>
            <div className="flex items-center space-x-4 text-xs text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Icon name="Calendar" size={12} />
                <span>{organizer.eventsOrganized} events</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="Star" size={12} />
                <span>{organizer.rating} rating</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="Users" size={12} />
                <span>{organizer.totalAttendees} attendees</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Signals */}
      <div className="bg-card rounded-lg card-shadow p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Why Register With Us</h3>
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <Icon name="Shield" size={20} className="text-success" />
            <div>
              <p className="text-sm font-medium text-foreground">Secure Registration</p>
              <p className="text-xs text-muted-foreground">Your data is protected with enterprise-grade security</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Icon name="RefreshCw" size={20} className="text-success" />
            <div>
              <p className="text-sm font-medium text-foreground">Easy Refund Policy</p>
              <p className="text-xs text-muted-foreground">Full refund available up to 7 days before event</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Icon name="Headphones" size={20} className="text-success" />
            <div>
              <p className="text-sm font-medium text-foreground">24/7 Support</p>
              <p className="text-xs text-muted-foreground">Get help anytime before, during, and after the event</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Icon name="Award" size={20} className="text-success" />
            <div>
              <p className="text-sm font-medium text-foreground">Quality Guarantee</p>
              <p className="text-xs text-muted-foreground">Satisfaction guaranteed or your money back</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialProof;