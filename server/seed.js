// Loads the starting menu into MongoDB. (Gallery: the built-in photos live in the frontend; only photos added from /admin go to the database.)  Run once:  npm run seed
// Use `npm run seed:force` to wipe and reload (this REPLACES whatever the admin panel has).
import 'dotenv/config'
import mongoose from 'mongoose'
import Group from './models/Group.js'
import { groups } from '../src/data/menus.js'

const force = process.argv.includes('--force')

await mongoose.connect(process.env.MONGO_URI)

if (force) await Group.deleteMany({})

if (await Group.countDocuments() === 0) {
  await Group.insertMany(groups.map((g, i) => ({
    key: g.id, en: g.en, ta: g.ta, cols: !!g.cols, photos: g.photos || [], order: i,
    menus: g.menus.map((m) => ({ id: m.id, en: m.en, ta: m.ta, starters: m.starters || [], items: m.items })),
  })))
  console.log(`Menu: added ${groups.length} categories`)
} else console.log('Menu: already has data (use seed:force to reload)')


await mongoose.disconnect()
