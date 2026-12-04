// Each menu is written as plain text: "English | தமிழ்" per line.
// A line that starts with "-" is a sub item of the line above it.
const parse = (text) => {
  const items = []
  text.trim().split('\n').forEach((raw) => {
    const line = raw.trim()
    if (!line) return
    if (line.startsWith('-')) {
      const [en, ta] = line.slice(1).split('|').map((s) => s.trim())
      const last = items[items.length - 1]
      ;(last.sub ||= []).push({ en, ta })
      return
    }
    const [en, ta] = line.split('|').map((s) => s.trim())
    items.push({ en, ta })
  })
  return items
}

const menu = (id, en, ta, text, starters) => ({
  id, en, ta, items: parse(text), starters: starters ? parse(starters) : [],
})

const sweets = menu('sweets', 'Sweet Varieties', 'ஸ்வீட் வகைகள்', `
Rajasthan Dry Fruits Nuts Cake | ராஜஸ்தான் டிரைபுருட்ஸ் நட்ஸ் கேக்
Agra Paan | ஆக்ரா பான்
Ajmeer Cake | அஜ்மீர் கேக்
Malai Gulla | மலாய் குல்லா
Malai Sandwich | மலாய் சாண்ட்விச்
Rajbhog | ராஜ்போக்
Papad Rasgulla | பபடர் ரஸகுல்லா
Cheese Samsam | சீஸ் சம்சம்
Andhra Pootharekulu | ஆந்திரா பூத்ரேக்ளு
Sahi Tukda | சாஷி துக்டா
Angoor Basundi | அங்கூர் பாசுந்தி
Senna Basundi | சென்னா பாசுந்தி
Badam Biscuit Cake | பாதாம் பிஸ்கட் கேக்
Badam Halwa | பாதாம் அல்வா
Badam Pista Roll | பாதாம் பிஸ்தா ரோல்
Kaju Katli | காஜீ கத்திலி
Makkan Peda | மக்கன் பேடா
Malpua | மால் பூவா
Kala Jamun | காலா ஜாமுண்
Kasi Halwa | காசி அல்வா
Ashoka Halwa | அசோகா அல்வா
Carrot Halwa | கேரட் அல்வா
Karaikudi Ukra | காரைக்குடி உக்ரா
Strawberry Paan | ஸ்ட்ராபெரி பான்
Kumkumapoo Thirattupal Halwa | குங்குமபூ திரட்டுப்பால் அல்வா
Honey Mango Malai Roll | ஹனிமேங்கோ மலாய் ரோல்
Rose Basundi | ரோஸ் பாசுந்தி
Tender Coconut Payasam | இளநீர் பாயசம்
Jackfruit Payasam | பளாப்பழமும் பாயாசம்
Phirni | பிர்னி
Mango Halwa | மாம்பழம் அல்வா
Banana Leaf Halwa | வாழை இலை அல்வா
Beetroot Halwa | பீட்ருட் அல்வா
Malabar Halwa (Cashew) | மலபார் அல்வா (முந்திரி)
Milk Paniyaram | பால் பணியாரம்
Kerala Ela Ada | கேரளா இலை அடை
Chocolate Sandesh | சாக்லேட் சந்தேஷ்
`)

const chaat = menu('chaat', 'Chaat & Snack Items', 'சாட் ஐட்டம்ஸ்', `
Pani Puri | பானி பூரி
Bhel Puri | பேல் பூரி
Dahi Puri | தஹி பூரி
Kachori | கச்சோடி
Masala Puri | மசாலா பூரி
Sandwich | சாண்ட்விஜ்
Pav Bhaji | பாவ் பாஜி
Samosa | சமோசா
Chilli Bajji | மிளகாய் பஜ்ஜி
Bread Bajji | பிரட் பஜ்ஜி
Spring Potato | ஸ்பரிங் பொட்டேடோ
Veg Vanjaram Tawa Fry | வெஜ் வஞ்சிரம் தவாபிறை
Tandoori Veg Prawn 65 | தந்தூரி வெஜ் இறால் 65
Veg Chicken Fry 65 | வெஜ் சிக்கன் பிறை 65
Paneer Tikka | பண்ணீர் டிக்கா
Cashew Pakoda | முந்திரி பக்கோடா
Gobi 65 | கோபி - 65
Baby Corn 65 | பேபி கார்ன் - 65
Potato Finger Fry | பொட்டோடோ பிங்கர் பிறை
Veg Roll | வெஜ் ரோல்
Veg Lollipop | வெஜ் லாலிபாப்
Cheese Ball | சீஸ் பால்
Spring Roll | ஸ்பிரிங் ரோல்
Veg Mutton Kola | வெஜ் மட்டன் கோலா
Bread Corn Roll | பிரட் கார்ன் ரோல்
Karaikudi Kara Paniyaram | கறைக்குடி கார பணியாரம்
Moringa Flower Vada | முருங்கை பூ வடை
Aval Paniyaram | அவுல் பணியாரம்
Paneer Bajji | பன்னீர் பஜ்ஜி
Avocado Paneer Salads | அவகேடோ பன்னீர் சலைஸ்
`)

const tiffin = [
  menu('tiffin-1', 'Tiffin - 1', 'டிபன்-1', `
Pineapple Pudding | பைனாப்பிள் புட்டிங்
Medu Vada | மெதுவடை
Idli | இட்லி
Pongal | பொங்கல்
Sambar | சாம்பார்
Coconut Chutney | தேங்காய் சட்னி
Kara Chutney | கார சட்னி
Coffee | காபி
Mineral Water | மினரல் வாட்டர்
`),
  menu('tiffin-2', 'Tiffin - 2', 'டிபன்-2', `
Carrot Halwa | கேரட் அல்வா
Idli | இட்லி
Medu Vada | மெதுவடை
Idiyappam | இடியாப்பம்
Stew Kurma | ஸ்டு குருமா
Pongal | பொங்கல்
Sambar | சாம்பார்
Coconut Chutney | தேங்காய் சட்னி
Pudina Chutney | புதினா சட்னி
Coffee | காபி
Mineral Water | மினரல் வாட்டர்
`),
  menu('tiffin-3', 'Tiffin - 3', 'டிபன்-3', `
Ashoka Halwa | அசோகா அல்வா
Medu Vada | மெதுவடை
Idli | இட்லி
Pongal | பொங்கல்
Sambar | சாம்பார்
Podi Uthappam | பொடி ஊத்தாப்பம்
Mini Puri | மினி பூரி
Potato Kizhangu Masala | உருளை கிழங்கு மசாலா
Rava Kichadi | ரவா கிச்சடி
Coconut Chutney | தேங்காய் சட்னி
Kara Chutney | கார சட்னி
Garlic Podi | பூண்டு பொடி
Oil | எண்ணெய்
Coffee | காபி
Mineral Water | மினரல் வாட்டர்
`),
  menu('tiffin-4', 'Tiffin - 4', 'டிபன்-4', `
Kasi Halwa | காசி அல்வா
Malpua | மால் பூவா
Milk Paniyaram | பால் பணியாரம்
Medu Vada | மெதுவடை
Kuzhi Paniyaram | குழி பணியாரம்
Idli | இட்லி
Vada Curry | வடகறி
Idiyappam | இடியாப்பம்
Semiya Kichadi | சேமியா கிச்சடி
Stew Kurma | ஸ்டு குருமா
Poori or Sola Poori | பூரி (அ) சோளா பூரி
Potato or Chenna Masala | உருளை (அ) சென்னா மசாலா
Ghee Pongal | நெய் பொங்கல்
Masala Dosa | மசால் தோசை
Coconut Chutney | தேங்காய் சட்னி
Tomato Thokku | தக்காளி தொக்கு
Sambar | சாம்பார்
Garlic Podi | பூண்டு பொடி
Oil | எண்ணெய்
Coffee | காபி
Water Bottle | வாட்டர் பாட்டில்
`),
]

const lunch = [
  menu('lunch-1', 'Lunch - 1', 'லன்ஞ்-1', `
Jangiri | ஜாங்கிரி
Onion Curd Pachadi | ஆனியன் தயிர் பச்சடி
Beans Curry | பீன்ஸ் கறி
Potato Peas Fry | உருளை பட்டாணி வறுவல்
Kootu | கூட்டு
Rice | சாதம்
Special Vada | ஸ்பெஷல் வடை
Nendran Chips | நேந்திர சிப்ஸ்
Appalam | அப்பளம்
Kadamba Sambar | கதம்ப சாம்பார்
Vatha Kuzhambu | வத்தக் குழம்பு
Tomato Rasam | தக்காளி ரசம்
Paruppu Payasam | பருப்பு பாயாசம்
Thick Buttermilk | கெட்டி மோர்
Pickle | ஊறுகாய்
Water Bottle (300 ML) | வாட்டர் பாட்டில் (300 ML)
`),
  menu('lunch-2', 'Lunch - 2', 'லன்ஞ்-2', `
Gulab Jamun / Mysore Pak | குலோப்ஜாமுன் / மைசூர்பாக்
Kara Boondi Curd Pachadi | கார பூந்தி தயிர் பச்சடி
Potato Kizhangu Kara Curry | உருளை கிழங்கு காரகறி
National Poriyal | நேஷனல் பொறியல்
Kootu | கூட்டு
Rice | சாதம்
Dal | பருப்பு
Ghee | நெய்
Coconut Rice | தேங்காய் சாதம்
Special Vada | ஸ்பெஷல் வடை
Potato Chips | உருளை சிப்ஸ்
Appalam | அப்பளம்
Drumstick Sambar | முருங்கைக்காய் சாம்பார்
Vatha Kuzhambu | வத்தக்குழம்பு
Pineapple Rasam | பைனாப்பிள் ரசம்
Payasam | பாயாசம்
Thick Buttermilk | கெட்டி மோர்
Pickle | ஊறுகாய்
Ice Cream | ஐஸ்கிரீம்
Paan | பீடா
Water Bottle (300 ML) | வாட்டர் பாட்டில் (300 ML)
`),
  menu('lunch-3', 'Lunch - 3', 'லன்ஞ்-3', `
Cashew Katli | முந்திரி கத்தலி
Malai Sandwich | மலாய் சாண்ட்விச்
Special Jangiri | ஸ்பெஷல் ஜாங்கிரி
Cucumber Curd Pachadi | வெள்ளரி தயிர் பச்சடி
Potato Peas Kara Curry | உருளை பட்டாணி காரகறி
Broad Beans Coconut Curry | அவரைக்காய் தே.கறி
Banana Special Curry | வாழக்காய் ஸ்பெஷல் கறி
Avial | அவியல்
Nendran Chips | நேந்திரம் சிப்ஸ்
Special Puliyodharai (Tamarind Rice) | ஸ்பெஷல் புளியஞ்சாதம்
Masala Vada or Curd Vada | மசால் வடை (அ) தயிர் வடை
Elai Paruppu (Leaf Dal) | இலை பருப்பு
Rice | சாதம்
Ghee | நெய்
Brinjal, Drumstick & Mango Sambar | க.மு.மா. சாம்பார்
Appalam | அப்பளம்
Ladies Finger Buttermilk Kuzhambu | வெண்டக்காய் மோர் குழம்பு
Pineapple Rasam | பைனாப்பிள் ரசம்
Milk Payasam | பால் பாயசம்
Pot Curd | பானை தயிர்
Fruit | பழம்
Ice Cream (Stall) | ஐஸ்கிரீம் (ஸ்டால்)
Paan (Stall) | பீடா (ஸ்டால்)
Water Bottle (300 ML) | வாட்டர் பாட்டில் (300ML)
`),
  menu('lunch-4', 'Lunch - 4', 'லன்ஞ்-4', `
Badam Halwa | பாதாம் அல்வா
Malai Sandwich | மலாய் சாண்ட்விச்
Elai Ada | இலை அடை
Pasi Paruppu (Moong Dal) Payasam | பாசி பருப்பு பாயாசம்
Special Vada or Curd Vada | ஸ்பெஷல் வடை (அ) தயிர் வடை
Baby Corn Roast | பேபி கார்ன் ரோஸ்ட்
Broad Beans Coconut Curry | அவரைக்காய் தே.கறி
Potato Peas Fry | உருளை பட்டாணி வறுவல்
Sena Double Beans Chops | சேனை டபுள் பீன்ஸ் சாப்ஸ்
Malabar Avial | மலபார் அவியல்
Curd Pachadi | தயிர் பச்சடி
Sweet Pachadi | சுவீட் பச்சடி
Veg Pulao | வெஜ் புலாவ்
Brinjal Dalcha | கத்தரிகாய் தால்சா
Curry Leaf Rice | கருவேப்பிலை சாதம்
Chips | சிப்ஸ்
Chettinad Meen Kuzhambu | செட்டிநாடு மீன் குழம்பு
Veg Egg Kurma / Veg Omelette | வெஜ் முட்டை குருமா / வெஜ் ஆம்லெட்
Rice | சாதம்
Drumstick Sambar | முருங்கைக்காய் சாம்பார்
Vatha Kuzhambu | வத்தக் குழம்பு
Jeera Rasam | ஜீரக ரசம்
Pot Curd | பானைத் தயிர்
Appalam | அப்பளம்
Pickle | ஊறுகாய்
Ice Cream | ஐஸ்கிரீம்
Paan | பீடா
Hill Banana | மலைப்பழம்
Water Bottle (300 ML) | வாட்டர் பாட்டில் (300ML)
`),
]

const iceCream = `
Ice Cream Varieties | ஐஸ்கிரீம் வகைகள்
- Vanilla | வெண்ணிலா
- Strawberry | ஸ்ட்ராபெர்ரி
- Butterscotch | பட்டர் ஸ்காட்ச்
- Abugatta | அபுகட்டா
- Cassata | கசாசட்டா
`
const fruitSalad = `
Fruit Salad | புருட் சாலட்
- Apple | ஆப்பிள்
- Pineapple | பைனாப்பிள்
- Watermelon | தர்பீஸ்
- Grapes | திராட்சை
- Fig | அத்தி
- Papaya | பப்பாளி
`
const starters56 = `
Juice - 2 Varieties | ஜூஸ் - 2வகை
Spring Potato | ஸ்பிரிங் பொட்டேடோ
`

const dinner = [
  menu('dinner-1', 'Dinner Menu - 1', 'டின்னர் மெனு - 1', `
Gulab Jamun | குலாப் ஜாமுன்
Onion Pakoda | ஆனியன் பக்கோடா
Chapathi | சப்பாத்தி
Channa Masala | சென்னா மசாலா
Cabbage, Peas Coconut Curry | கோஸ், பட்டாணி, தே.கறி
Potato Kara Curry | உருளை கார கறி
Veg Biryani | வெஜ் பிரியாணி
Onion Raita | ஆனியன் ரைத்தா
Sambar Rice | சாம்பார் சாதம்
Potato Chips | உருளை சிப்ஸ்
Rice | சாதம்
Tomato Rasam | தக்காளி ரசம்
Appalam | அப்பளப்பூ
Curd Rice | தயிர் சாதம்
Buttermilk Chilli | மோர் மிளகாய்
Pickle | ஊறுகாய்
Ice Cream | ஐஸ்கிரீம்
Paan | பீடா
Mineral Water | மினரல் வாட்டர்
`),
  menu('dinner-2', 'Dinner Menu - 2', 'டின்னர் மெனு - 2', `
Makkan Peda | மக்கன் பேடா
Gobi 65 or Spring Roll | கோபி 65 (அ) ஸ்பிரிங்ரோல்
Chapathi or Pulka | சப்பாத்தி (அ) புல்கா
Channa Masala | சென்னா மசாலா
Idiyappam | இடியாப்பம்
Veg Kurma | வெஜ் குருமா
Beans, Carrot Poriyal | பீன்ஸ், கேரட் பொரியல்
Brinjal Chops | கத்தரிக்காய் சாப்ஸ்
Veg Biryani | வெஜ் பிரியாணி
Cucumber Curd Pachadi | வெள்ளரி தயிர் பச்சடி
Sambar Rice | சாம்பார் சாதம்
Potato Chips | உருளை சிப்ஸ்
Rice | சாதம்
Pepper Rasam | மிளகு ரசம்
Appalam | அப்பளப்பூ
Curd Rice | தயிர் சாதம்
Buttermilk Chilli | மோர் மிளகாய்
Pickle | ஊறுகாய்
Fruit Salad | புருட் சாலட்
Ice Cream | ஐஸ் கிரீம்
Paan | பீடா
Water Bottle | வாட்டர் பாட்டில்
`),
  menu('dinner-3', 'Dinner Menu - 3', 'டின்னர் மெனு - 3', `
Litchi Rabdi | லிச்சி ரபடி
Fruit Roll or Mango Roll | புருட் ரோல் (அ) மேங்கோ ரோல்
Gobi 65 | கோபி 65
Spring Roll | ஸ்பிரிங் ரோல்
Idli | இட்லி
Coconut Chutney | தேங்காய் சட்னி
Chapathi | சப்பாத்தி
Paneer Gravy | பன்னீர் கிரேவி
Idiyappam | இடியாப்பம்
Sola Poori | சோளா பூரி
Kurma | குருமா
National Poriyal | நேஷனல் பொறியல்
Brinjal Mochai Chops | கத்தரி மொச்சை சாப்ஸ்
Veg Biryani | வெஜ் பிரியாணி
Curd Pachadi | தயிர் பச்சடி
Sambar Rice | சாம்பார் சாதம்
Chips | சிப்ஸ்
Rice | சாதம்
Rasam | ரசம்
Appalam | அப்பளப்பூ
Curd Rice | தயிர் சாதம்
Pickle | ஊறுகாய்
Buttermilk Chilli | மோர் மிளகாய்
Paan | பீடா
Ice Cream | ஐஸ்கிரீம்
Fruits | பழங்கள்
Water Bottle (300 ML) | வாட்டர் பாட்டில் (300ML)
`),
  menu('dinner-4', 'Dinner Menu - 4', 'டின்னர் மெனு - 4', `
Veg Soup | வெஜ் சூப்
King Sweet | கிங் ஸ்வீட்
Mango Roll | மேங்கோ ரோல்
Litchi Rabdi | லிச்சி ரபடி
Gobi 65 | கோபி 65
Spring Roll | ஸ்பிரிங் ரோல்
Ladies Finger Roast | வெண்டைக்காய் ரோஸ்ட்
Idli | இட்லி
Coconut Chutney | தேங்காய் சட்னி
Ragi Idiyappam | ராகி இடியாப்பம்
Kurma | குருமா
Mini Uthappam | மினி ஊத்தாப்பம்
Kara Chutney | கார சட்னி
Triangle Chapathi | முக்கோண சப்பாத்தி
Paneer Gravy | பன்னீர் கிரேவி
Sola Poori | சோளா பூரி
Stuffed Parotta | ஸ்டப்டு பரோட்டா
Cashew Pepper Gravy | முந்திரி பெப்பர் கிரேவி
Beans Carrot Poriyal | பீன்ஸ் கேரட் பொரியல்
Sena Chops | சேனை சாப்ஸ்
Veg Biryani | வெஜ் பிரியாணி
White Onion Curd Pachadi | வெள்ளை வெங்காயம் தயிர் பச்சடி
Sambar Rice | சாம்பார் சாதம்
Potato Chips | உருளை சிப்ஸ்
Rice | சாதம்
Tomato Rasam | தக்காளி ரசம்
Appalam | அப்பளப்பூ
Curd Rice | தயிர் சாதம்
Pickle | ஊறுகாய்
Buttermilk Chilli | மோர் மிளகாய்
Ice Cream | ஐஸ்கிரீம்
Calcutta Paan | கல்கத்தா பீடா
Water Bottle (300 ML) | வாட்டர் பாட்டில் (300ML)
`),
  menu('dinner-5', 'Dinner Menu - 5', 'டின்னர் மெனு - 5', `
Tomato Soup | தக்காளி சூப்
Drumstick Soup | முருங்கை சூப்
King Sweet | கிங் ஸ்வீட்
Litchi Angoor Rabdi or Kesar Paadi | லிச்சி அங்கூர் ரபடி (அ) கேசர் பாடி
Elai Ada | இலை அடை
Mango Roll | மேங்கோ ரோல்
Tender Coconut Payasam | இளநீர் பாயசம்
Veg Lollipop | வெஜ் லாலிபாப்
Gobi 65 or Baby Corn 65 | கோபி 65 (அ) பேபி கார்ன் 65
Veg Spring Roll | வெஜ் ஸ்பிரிங் ரோல்
Ladies Finger Fry | வெண்டைக்காய் பிரை
Vegetable Idli | வெஜிடபுள் இட்லி
Coconut Chutney | தேங்காய் சட்னி
Triangle Chapathi | முக்கோண சப்பாத்தி
Paneer Butter Masala | பன்னீர் பட்டர் மசாலா
Mini Masala Dosa | மினி மசாலா தோசை
Pudina Chutney | புதினா சட்னி
Rumali Roti | ருமாலி ரொட்டி
Chilli Paneer Manchurian | சில்லி பன்னீர் மஞ்சூரியன்
Chilli Parotta or Sola Poori | சில்லி பரோட்டா (அ) சோளா பூரி
Cashew Pepper Masala | முந்திரி பெப்பர் மசாலா
Beans Carrot Poriyal | பீன்ஸ் கேரட் பொரியல்
Potato Oil Fry | உருளை ஆயில் பிரை
Jackfruit Biryani or Veg Biryani | பலாக்காய் பிரியாணி (அ) வெஜ் பிரியாணி
White Onion Curd Pachadi | வெள்ளை வெங்காயம் தயிர் பச்சடி
Sambar Rice | சாம்பார் சாதம்
Potato Chips | உருளை சிப்ஸ்
Rice | சாதம்
Jeera Rasam | சீரக ரசம்
Curd Rice | தயிர் சாதம்
Vatha Kuzhambu | வத்த குழம்பு
Mango, Ginger Pickle | மா, இஞ்சி ஊறுகாய்
Mango Thokku | மாங்காய் தொக்கு
Aquafina Water Bottle (500 ML) | அக்குவாபினா வாட்டர் பாட்டில்(500ML)
${iceCream}
Carrot Halwa | கேரட் அல்வா
Calcutta Paan | கல்கத்தா பீடா
${fruitSalad}
`, starters56),
  menu('dinner-6', 'Dinner Special Menu - 6', 'டின்னர் ஸ்பெஷல் மெனு - 6', `
Tomato Soup | தக்காளி சூப்
Drumstick Soup or Mushroom Soup | முருங்கை சூப் (அ) காளான் சூப்
King Sweet | கிங் ஸ்வீட்
Badam Halwa or Agra Paan | பாதாம் அல்வா (அ) ஆக்ராபான்
Mango Roll | மேங்கோ ரோல்
Butter Rasgulla, Kesar Paadi or Kamal Pak | பட்டர் ரசகுல்லா (அ) கேசர் பாடி (அ) கமல் பாக்
Elai Ada | இலை அடை
Tender Coconut or Nungu Payasam (served in pot) | இளநீர் (அ) நுங்கு பாயசம் (பானை)
Cashew Pakoda | முந்திரி பக்கோடா
Gobi 65 or Baby Corn 65 | கோபி 65 (அ) பேபி கார்ன் 65
Paneer Tikka or Veg Lollipop | பன்னீர் டிக்கா (அ) வெஜ் லாலிபாப்
Veg Spring Roll | வெஜ் ஸ்பிரிங் ரோல்
French Fries or Ladies Finger Roast | பிரெஞ்ச் பிரைஸ் (அ) வெண்டைக்காய் ரோஸ்ட்
Cashew Idli or Tender Coconut Idli | முந்திரி இட்லி (அ) இளநீர் இட்லி
Pudina Chutney | புதினா சட்னி
Ragi Idiyappam or Appam | ராகி இடியாப்பம் (அ) ஆப்பம்
Paya or Baby Corn Capsicum Gravy | பாயா (அ) பேபிகார்ன் குடைமிளகாய் கிரேவி
Veg Uthappam | வெஜ் ஊத்தாப்பம்
Masala Dosa | மசால் தோசை
Onion Podi Dosa | ஆனியன் பொடி தோசை
Ghee Roast | நெய் ரோஸ்ட்
Coconut Chutney | தேங்காய் சட்னி
Veg Meen Kuzhambu, Veg Era Gravy or Sambar | வெஜ் மீன் குழம்பு (அ) வெஜ் எரா கிரேவி (அ) சாம்பார்
Triangle Chapathi or Rumali Roti | முக்கோண சப்பாத்தி (அ) ருமாலி ரொட்டி
Paneer Butter Masala | பன்னீர் பட்டர் மசாலா
Sola Poori or Palak Poori | சோளா பூரி (அ) பாலக் பூரி
Stuffed Parotta or Chilli Parotta | ஸ்டப்டு பரோட்டா (அ) சில்லி பரோட்டா
Cashew Pepper Gravy or Mushroom Pepper Gravy | முந்திரி பெப்பர் கிரேவி (அ) மஸ்ரும் பெப்பர் கிரேவி
Fried Rice or Noodles | பிரைடு ரைஸ் (அ) நூடுல்ஸ்
Sauce (Chilli & Tomato) | சாஸ் (சில்லி & டொமேட்டோ)
Jackfruit Biryani or Mushroom Biryani | பலாக்காய் பிரியாணி (அ) மஸ்ரும் பிரியாணி
White Onion Curd Pachadi | வெ.வெ தயிர் பச்சடி
Samai (Little Millet) Sambar Rice | சாமை சாம்பார் சாதம்
Potato Chips | உருளை சிப்ஸ்
Rice (Raw & Parboiled) | சாதம் (பச்சை & புழுங்கல்)
Jeera Rasam | சீரக ரசம்
Varagu (Kodo Millet) Curd Rice | வரகு தயிர் சாதம்
Vatha Kuzhambu | வத்த குழம்பு
Mango, Ginger Pickle | மா, இஞ்சி ஊறுகாய்
Tomato Pickle | தக்காளி ஊறுகாய்
Aquafina Water Bottle (500 ML) | அக்குவாபினா வாட்டர் பாட்டில்(500ML)
${iceCream}
Carrot Halwa | கேரட் அல்வா
Calcutta Paan Stall | கல்கத்தா பீடா ஸ்டால்
Hill Banana | மலை வாழைப்பழம்
${fruitSalad}
`, starters56),
]

const seemantham = menu('seemantham', 'Seemantham Meal - 7th or 9th Month', 'சீமந்த சாப்பாடு - 7ம் (அ) 9ம் மாதம்', `
Gulab Jamun | குலோப்ஜாமூன்
Special Athirasam | ஸ்பெஷல் அதிரசம்
Jangiri | ஜாங்கிரி
Curd Vada | தயிர் வடை
Paruppu Payasam | பருப்பு பாயாசம்
Cucumber Curd Pachadi | வெள்ளரி தயிர் பச்சடி
Beans Poriyal | பின்ஸ் பொறியல்
Potato Peas Fry | உருளை பட்டாணி வறுவல்
Malabar Avial | மலபார் அவியல்
Pudina Thuvaiyal | புதினா துவையல்
Potato Chips | உருளை சிப்ஸ்
Pudina Rice | புதினா சாதம்
Tamarind Rice | புளி சாதம்
Lemon Rice | லெமன் சாதம்
Mango Rice | மாங்காய் சாதம்
Coconut Rice | தேங்காய் சாதம்
Sambar Rice | சாம்பார் சாதம்
Curry Leaf Rice | கருவேப்பிலை சாதம்
Tomato Rice | தக்காளி சாதம்
Curd Rice | தயிர் சாதம்
Vatha Kuzhambu | வத்தக்குழம்பு
Rice | சாதம்
Tomato Rasam | தக்காளி ரசம்
Appalam | அப்பளம்
Hill Banana | மலைப்பழம்
Mango Pickle | மாங்காய் ஊறுகாய்
Ice Cream | ஐஸ்கிரீம்
Paan (Stall) | பீடா (ஸ்டால்)
Water Bottle (300 ML) | வாட்டர் பாட்டில் (300ML)
`)

const services = menu('services', 'Other Services', 'இதர சேவைகள்', `
Popcorn | பாப்கார்ன்
Cotton Candy | பஞ்சுமிட்டாய்
Balloon | பலூன்
Jumping | ஜம்பிங்
Aarthi Plate | ஆரத்தி பிளேட்
Chocolate Fountain | சாக்லேட் பவுன்டென்
Mickey Mouse | மிக்கி மவுஸ்
Mehendi | மெகந்தி
Bangles | வளையல்
Tattoos | டாட்டுஸ்
Cartoon | கார்டுன்
Parrot Astrology (Kili Josiyam) | கிளி ஜோசியம்
Gun Shooting | கன்ஷூட்டிங்
`)

export const staff = parse(`
Reception Girls | ரிசப்ஸன் கேர்ள்ஸ்
Welcome Boys | வெல்கம் பாய்ஸ்
Bouncers | பவுன்சர்ஸ்
Drivers | டிரைவர்ஸ்
`)
export { services }

// Groups shown as tabs on the Menu page. Photo ids are files in /public/images.
export const groups = [
  { id: 'sweets', en: 'Sweets', ta: 'ஸ்வீட்ஸ்', menus: [sweets], cols: true,
    photos: ['002-000', '002-001', '002-002', '002-003', '002-004', '002-005'] },
  { id: 'chaat', en: 'Chaat & Snacks', ta: 'சாட் ஐட்டம்ஸ்', menus: [chaat], cols: true,
    photos: ['011-024', '011-022', '011-025', '011-023', '011-026'] },
  { id: 'tiffin', en: 'Tiffin', ta: 'டிபன்', menus: tiffin,
    photos: ['004-009', '004-010', '005-011'] },
  { id: 'lunch', en: 'Lunch', ta: 'லன்ஞ்', menus: lunch,
    photos: ['004-009', '004-008', '004-010', '004-006', '004-007', '005-012', '005-013'] },
  { id: 'dinner', en: 'Dinner', ta: 'டின்னர்', menus: dinner,
    photos: ['006-015', '006-014', '006-016'] },
  { id: 'seemantham', en: 'Seemantham', ta: 'சீமந்தம்', menus: [seemantham], cols: true,
    photos: ['010-017', '010-020', '010-018', '010-019', '010-021'] },
]

export const countItems = (g) => g.menus.reduce((n, m) => n + m.items.length, 0)
