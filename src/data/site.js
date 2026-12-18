export const site = {
  name: 'Pasumai Caterers',
  nameTa: 'பசுமை கேட்டரர்ஸ்',
  taglineEn: 'Filling every occasion with great food & service',
  taglineTa: 'ஒவ்வொரு விழாவிலும் சிறந்த உணவு & சேவை',
  address: 'No.72/2, Brindavan Street Extn., West Mambalam, Chennai - 600 033.',
  phones: [
    { label: '9841282828', tel: '+919841282828' },
    { label: '9381282828', tel: '+919381282828' },
  ],
  // WhatsApp number that receives orders & hall bookings (country code + number, no +)
  whatsapp: '918667041407',
  // TODO: change to your real email / website
  email: 'info@pasumaicaterers.com',
  web: 'www.pasumaicaterers.com',
}

export const events = ['Wedding', 'Reception', 'Engagement', 'Seemantham', 'Birthday', 'Housewarming', 'Corporate', 'Other']

// Inno Hall details. Fill capacity / hallAddress when you have them - they show up on the Hall page only if filled.
export const hall = {
  name: 'Inno Hall',
  nameTa: 'இன்னோ ஹால்',
  capacity: '',      // e.g. '500 guests'
  hallAddress: '',   // leave empty to hide
  // Replace these with real Inno Hall photos (put files in public/images and use the file name without .webp)
  photos: ['012-029', '012-034', '012-035'],
}

// Gallery photos (public/images). When the admin panel/API is online, the gallery comes from the database;
// this list is the starting content (used by `npm run seed` in /server) and the offline fallback.
export const gallery = [
  ['gallery-01', 'Welcome girls in traditional Kerala sarees'],
  ['gallery-02', 'Chenda melam welcome at the entrance'],
  ['gallery-03', 'Wedding doll decor display'],
  ['gallery-04', 'Live sweet corn and snack counter'],
  ['gallery-05', 'Couple photo panel welcome wall'],
  ['gallery-06', 'Dining hall ready for service'],
  ['gallery-07', 'Chocolate fountain and popcorn stall'],
  ['gallery-08', 'Herbal tea counter'],
  ['gallery-09', 'Live tea varieties counter'],
  ['gallery-10', 'Live street-style snack tawa'],
]
