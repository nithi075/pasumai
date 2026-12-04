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

// Photos extracted from the menu PDF (public/images)
export const gallery = [
  ['012-027', 'Traditional welcome girls'],
  ['012-035', 'Welcome with red carpet'],
  ['012-031', 'Decorated horse carriage'],
  ['012-028', 'Festive decor display'],
  ['012-029', 'Banquet seating on the lawn'],
  ['012-030', 'Buffet tents'],
  ['012-032', 'Folk dance performance'],
  ['012-033', 'Traditional drummers'],
  ['012-034', 'Illuminated entrance'],
  ['012-036', 'Event security team'],
  ['012-037', 'Fruit and vegetable carving'],
  ['012-038', 'Fresh fruit counter'],
  ['012-040', 'Chocolate fountain'],
]
