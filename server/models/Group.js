
import mongoose from 'mongoose'

const pair = {
  _id: false,

  en: {
    type: String,
    required: true,
    trim: true,
  },

  ta: {
    type: String,
    default: '',
    trim: true,
  },
}

const GroupSchema = new mongoose.Schema({
  key: {
    type: String,
    required: true,
    unique: true,
  },

  en: {
    type: String,
    required: true,
    trim: true,
  },

  ta: {
    type: String,
    default: '',
    trim: true,
  },

  cols: {
    type: Boolean,
    default: false,
  },

  photos: {
    type: [String],
    default: [],
  },

  order: {
    type: Number,
    default: 0,
  },

  menus: [
    {
      _id: false,

      id: {
        type: String,
        required: true,
      },

      en: {
        type: String,
        required: true,
        trim: true,
      },

      ta: {
        type: String,
        default: '',
        trim: true,
      },

      starters: [pair],

      items: [
        {
          ...pair,

          sub: {
            type: [pair],
            default: undefined,
          },
        },
      ],
    },
  ],
})

// Shape expected by React app
GroupSchema.methods.toPublic = function () {
  const o = this.toObject()

  return {
    id: o.key,
    en: o.en,
    ta: o.ta,
    cols: o.cols,
    photos: o.photos,

    menus: o.menus.map((m) => ({
      id: m.id,
      en: m.en,
      ta: m.ta,

      starters: m.starters || [],

      items: (m.items || []).map((it) =>
        it.sub?.length
          ? {
              en: it.en,
              ta: it.ta,
              sub: it.sub,
            }
          : {
              en: it.en,
              ta: it.ta,
            }
      ),
    })),
  }
}

export default mongoose.model('Group', GroupSchema)
