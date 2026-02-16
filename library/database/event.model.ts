import { Schema, model, models, Document } from 'mongoose';

export interface IEvent extends Document {
  title: string;
  slug: string;
  description: string;
  overview: string;
  image: string;
  venue: string;
  location: string;
  date: string;
  time: string;
  mode: string;
  audience: string;
  agenda: string[];
  organizer: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

const EventSchema = new Schema<IEvent>(
  {
    title: {
      type: String,
      required: true,
    },
    slug: {
      type: String,
      unique: true,
    },
    description: {
      type: String,
      required: true,
    },
    overview: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    venue: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    date: {
      type: String,
      required: true,
    },
    time: {
      type: String,
      required: true,
    },
    mode: {
      type: String,
      required: true,
    },
    audience: {
      type: String,
      required: true,
    },
    agenda: {
      type: [String],
      required: true,
    },
    organizer: {
      type: String,
      required: true,
    },
    tags: {
      type: [String],
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Generate slug from title using lowercase and hyphens
EventSchema.pre('save', function (next) {
  if (this.isModified('title')) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  // Normalize date to ISO format (YYYY-MM-DD)
  if (this.isModified('date')) {
    const parsedDate = new Date(this.date);
    if (!isNaN(parsedDate.getTime())) {
      this.date = parsedDate.toISOString().split('T')[0];
    }
  }

  // Normalize time to HH:mm format
  if (this.isModified('time')) {
    const timeMatch = this.time.match(/(\d{1,2}):?(\d{2})?/);
    if (timeMatch) {
      const hours = timeMatch[1].padStart(2, '0');
      const minutes = (timeMatch[2] || '00').padStart(2, '0');
      this.time = `${hours}:${minutes}`;
    }
  }

  // Validate required fields
  const requiredFields = [
    'title',
    'description',
    'overview',
    'image',
    'venue',
    'location',
    'date',
    'time',
    'mode',
    'audience',
    'organizer',
  ];

  for (const field of requiredFields) {
    if (!this[field as keyof IEvent]) {
      return next(new Error(`${field} is required`));
    }
  }

  if (!this.agenda || this.agenda.length === 0) {
    return next(new Error('agenda must contain at least one item'));
  }

  if (!this.tags || this.tags.length === 0) {
    return next(new Error('tags must contain at least one item'));
  }

  next();
});

EventSchema.index({ slug: 1 }, { unique: true });

const Event = models.Event || model<IEvent>('Event', EventSchema);

export default Event;
