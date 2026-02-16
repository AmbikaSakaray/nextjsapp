import { Schema, model, models, Document, Types } from 'mongoose';
import Event from './event.model';

export interface IBooking extends Document {
  eventId: Types.ObjectId;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

const BookingSchema = new Schema<IBooking>(
  {
    eventId: {
      type: Schema.Types.ObjectId,
      ref: 'Event',
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Validate eventId exists and email format before saving
BookingSchema.pre('save', async function (next) {
  // Check if eventId references a valid Event document
  const eventExists = await Event.findById(this.eventId);
  if (!eventExists) {
    return next(new Error('Event does not exist'));
  }

  // Validate email format using regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(this.email)) {
    return next(new Error('Invalid email format'));
  }

  next();
});

BookingSchema.index({ eventId: 1 });

const Booking = models.Booking || model<IBooking>('Booking', BookingSchema);

export default Booking;
