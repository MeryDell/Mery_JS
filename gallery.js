
const $ = (id) => document.getElementById(id);

const ui = {
    menuToggle: $("menu-toggle"),
    siteMenu: $("site-menu"),
    countryGrid: $("country-grid"),
    galleryWall: $("gallery-wall"),
    backToCountries: $("back-to-countries"),
    filters: $("gallery-filters"),
    previousPhoto: $("prev-photo"),
    nextPhoto: $("next-photo"),
    openLightbox: $("open-lightbox"),
    closeLightbox: $("close-lightbox"),
    thumbGrid: $("gallery-thumb-grid"),
    lightbox: $("lightbox"),
    featureImage: $("feature-image"),
    lightboxImage: $("lightbox-image"),
    galleryFeatureTitle: $("gallery-feature-title"),
    galleryFeatureCopy: $("gallery-feature-copy"),
    galleryFeatureTags: $("gallery-feature-tags"),
    galleryCountryCount: $("gallery-country-count"),
    galleryPhotoCount: $("gallery-photo-count"),
    gallerySidebarTitle: $("gallery-sidebar-title"),
    gallerySidebarCopy: $("gallery-sidebar-copy"),
    selectedCountryName: $("selected-country-name"),
    selectedCountryDescription: $("selected-country-description"),
    selectedCountryTotal: $("selected-country-total"),
    selectedCountryVisible: $("selected-country-visible"),
    selectedPhotoTitle: $("selected-photo-title"),
    selectedPhotoDescription: $("selected-photo-description"),
    selectedPhotoLocation: $("selected-photo-location"),
    selectedPhotoCategory: $("selected-photo-category"),
    galleryCollectionTitle: $("gallery-collection-title"),
    galleryCollectionCount: $("gallery-collection-count"),
    lightboxTitle: $("lightbox-title"),
    lightboxLocation: $("lightbox-location")
};

const countryDetails = {
    Armenia: {
        label: "Armenia",
        description: "Known for its rich cultural heritage, Armenia is home to ancient monasteries and stunning mountain landscapes. It is one of the earliest countries to adopt Christianity, and its unique cuisine features dishes like khorovats and dolma.",
        tags: ["Yerevan", "Sevan", "Culture + Nature"]
    },
    China: {
        label: "China",
        description: "A vast country with diverse geography and rich history, China boasts iconic landmarks such as the Great Wall and the Forbidden City. Its culinary traditions are equally varied, with regional specialties that reflect its cultural diversity.",
        tags: ["Yerevan", "Sevan", "Culture + Nature"]
    },
    Egypt: {
        label: "Egypt",
        description: "Renowned for its ancient civilization, Egypt offers a glimpse into history through its pyramids and temples. The Nile River plays a crucial role in its culture, while its vibrant street life and markets provide a lively experience for visitors.",
        tags: ["Yerevan", "Sevan", "Culture + Nature"]
    },
    France: {
        label: "France",
        description: "World-famous for its art, fashion, and gastronomy, France is a travel destination that captivates visitors with its romantic ambiance. Attractions like the Louvre, Eiffel Tower, and charming villages showcase its rich heritage.",
        tags: ["Paris", "Riviera", "Luxury"]
    },
    Georgia: {
        label: "Georgia", description: "Nestled at the crossroads of Europe and Asia, Georgia is known for its stunning landscapes and ancient history. Its unique wine-making tradition and hospitality are celebrated, making it a hidden gem for travelers.",
        tags: ["Tbilisi", "Kazbegi", "Balconies + Peaks"]
    },
    Greece: {
        label: "Greece",
        description: "With its stunning islands and rich mythology, Greece is famous for its historical sites like the Acropolis. The Mediterranean cuisine, along with beautiful beaches, attracts visitors all year round.",
        tags: ["Santorini", "Beach", "Sunrise"]
    },
    Italy: {
        label: "Italy",
        description: "A treasure trove of art and culture, Italy is celebrated for its historical cities such as Rome, Florence, and Venice. Its cuisine, featuring pasta and gelato, is loved worldwide, making it a top gastronomic destination.",
        tags: ["Amalfi", "Rome", "Culture + Sea"]
    },
    Mexico: {
        label: "Mexico",
        description: "Known for its vibrant culture and history, Mexico offers a blend of ancient ruins and modern cities. The diverse culinary scene includes tacos, mole, and a variety of regional specialties.",
        tags: ["Marrakech", "Markets", "Warm tones"]
    },
    Spain: {
        label: "Spain",
        description: "Renowned for its lively festivals and diverse regions, Spain boasts architecture from the Moorish influence to modernist designs. Spanish cuisine, featuring tapas and paella, reflects the country's rich cultural tapestry.",
        tags: ["Amalfi", "Rome", "Culture + Sea"]
    },
    Thailand: {
        label: "Thailand",
        description: "Thailand is famed for its stunning beaches, lush jungles, and vibrant street markets. Its rich cultural heritage includes Buddhist temples and delicious cuisine, particularly known for dishes like Pad Thai and Tom Yum.",
        tags: ["Phuket", "Pool", "Luxury"]
    },
    UAE: {
        label: "UAE",
        description: "A modern marvel in the Middle East, the UAE is known for its skyscrapers, luxury shopping, and vibrant culture. The city of Dubai blends tradition with contemporary lifestyle, attracting travelers from around the world.",
        tags: ["Dubai", "Design", "Premium stay"]
    },
    USA: {
        label: "USA",
        description: "A diverse and expansive country, the USA offers a wide range of experiences, from natural wonders like the Grand Canyon to bustling cities like New York and Los Angeles. Its cultural influence spans music, film, and cuisine globally.",
        tags: ["New York", "Skyline", "Urban"]
    }
};

const galleryPhotos = [
    {
        title: "Amberd",
        country: "Armenia",
        location: "Yerevan, Armenia",
        category: "city",
        image: "arm1.jpg",
        tags: ["Armenia", "Yerevan", "City"]
    },
    {
        title: "Amberd",
        country: "Armenia",
        location: "Yerevan, Armenia",
        category: "city",
        image: "arm2.jpg",
        tags: ["Armenia", "Yerevan", "City"]
    },
    {
        title: "Cascade ",
        country: "Armenia",
        location: "Yerevan, Armenia",
        category: "city",
        image: "arm3.jpg",
        tags: ["Armenia", "Yerevan", "City"]
    },
    {
        title: "Tatev Monastery",
        country: "Armenia",
        location: "Yerevan, Armenia",
        category: "city",
        image: "arm4.jpg",
        tags: ["Armenia", "Yerevan", "City"]
    },
    {
        title: "Haghartsin Monastery",
        country: "Armenia",
        location: "Yerevan, Armenia",
        category: "city",
        image: "arm5.jpg",
        tags: ["Armenia", "Yerevan", "City"]
    },
    {
        title: "Noravank",
        country: "Armenia",
        location: "Yerevan, Armenia",
        category: "city",
        image: "arm6.jpg",
        tags: ["Armenia", "Yerevan", "City"]
    },
    {
        title: "Sevan",
        country: "Armenia",
        location: "Yerevan, Armenia",
        category: "city",
        image: "arm7.jpg",
        tags: ["Armenia", "Yerevan", "City"]
    },
    {
        title: "Saghmosavank Monastery",
        country: "Armenia",
        location: "Yerevan, Armenia",
        category: "city",
        image: "arm8.jpg",
        tags: ["Armenia", "Yerevan", "City"]
    },

    {
        title: "Great Wall of China ",
        country: "China",
        location: "China , Beijing",
        category: "city",
        image: "https://cdn.britannica.com/89/179589-138-3EE27C94/Overview-Great-Wall-of-China.jpg?w=800&h=450&c=crop",
        tags: ["China", "Beijing", "City"]
    },
    {
        title: "Yu Garden",
        country: "China",
        location: "China , Beijing",
        category: "city",
        image: "https://www.wendywutours.co.uk/resource/upload/437/grand-tour-of-china-desk-s.jpg.webp",
        tags: ["China", "Beijing", "City"]
    },
    {
        title: "The Lantern Festival in China",
        country: "China",
        location: "China , Beijing",
        category: "city",
        image: "https://static01.nyt.com/images/2024/07/25/multimedia/00china-travel-explainer-01-tjck/00china-travel-explainer-01-tjck-articleLarge.jpg?quality=75&auto=webp&disable=upscale",
        tags: ["China", "Beijing", "City"]
    },
    {
        title: "The Beijing Central Business District ",
        country: "China",
        location: "China , Beijing",
        category: "city",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6KM76TrQv7g1wDqJvYZ6WHo7SjumH3_T0vA&s",
        tags: ["China", "Beijing", "City"]
    },

    {
        title: "Pyramids of Giza",
        country: "Egypt",
        location: "Egypt , Cairo",
        category: "city",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMZ8rdZE33ineYoY5iLDCI4Vm-raPD9UklvA&s",
        tags: ["Egypt", "Cairo", "City"]
    },
    {
        title: "Great Sphinx of Giza",
        country: "Egypt",
        location: "Egypt , Cairo",
        category: "city",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToTTcjU18d7KX6bk0Ga1F_YvbAKfnVg4U37A&s",
        tags: ["Egypt", "Cairo", "City"]
    },
    {
        title: "Luxor Temple",
        country: "Egypt",
        location: "Egypt , Cairo",
        category: "city",
        image: "https://img.etimg.com/thumb/width-1200,height-900,imgsize-133701,resizemode-75,msid-58084960/magazines/travel/how-egypt-offers-a-captivating-canvas-of-the-past-and-the-present.jpg",
        tags: ["Egypt", "Cairo", "City"]
    },
    {
        title: "Egyptian Museum",
        country: "Egypt",
        location: "Egypt , Cairo",
        category: "city",
        image: "https://betamedia.experienceegypt.eg/media/experienceegypt/img/Original/2022/8/7/2022_8_7_18_33_56_190.jpeg",
        tags: ["Egypt", "Cairo", "City"]
    },

    {
        title: "Eiffel Tower",
        country: "France",
        location: "France , Paris",
        category: "city",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnmSmbndiNgoqq3FaJCPm-A72nYmYc4jtjtw&s",
        tags: ["France", "Paris", "City"]
    },
    {
        title: "Louvre Museum",
        country: "France",
        location: "France , Paris",
        category: "city",
        image: "https://gobargingwp-s3.s3.eu-west-1.amazonaws.com/wp-content/uploads/2019/02/Louvre-Paris.jpg",
        tags: ["France", "Paris", "City"]
    },
    {
        title: "Étretat",
        country: "France",
        location: "France , Paris",
        category: "city",
        image: "fr1.jpg",
        tags: ["France", "Paris", "City"]
    },
    {
        title: "Roque-Gageac Dordogne",
        country: "France",
        location: "France , Paris",
        category: "city",
        image: "https://hips.hearstapps.com/hmg-prod/images/gettyimages-141107216-66be05beb88e9.jpg?crop=0.668xw:1.00xh;0.133xw,0&resize=1200:*",
        tags: ["France", "Paris", "City"]
    },
    {
        title: "Mont Saint-Michel",
        country: "France",
        location: "France , Paris",
        category: "city",
        image: "fr2.jpg",
        tags: ["France", "Paris", "City"]
    },

    {
        title: "Marseille",
        country: "France",
        location: "France , Paris",
        category: "city",
        image: "fr3.jpg",
        tags: ["France", "Paris", "City"]
    },
    {
        title: "The Musée de l'Armée",
        country: "France",
        location: "France , Paris",
        category: "city",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCMg8uw6W-GAtPdz27xtTkzWbb2fjA9l9vlA&s",
        tags: ["France", "Paris", "City"]
    },
    {
        title: "Gallican Church",
        country: "France",
        location: "France , Paris",
        category: "city",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Chartres_-_Cath%C3%A9drale_%282012.01%29_01.jpg/250px-Chartres_-_Cath%C3%A9drale_%282012.01%29_01.jpg",
        tags: ["France", "Paris", "City"]
    },

    {
        title: "Dashbash Bridge",
        country: "Georgia",
        location: "Georgia , Tbilisi",
        category: "city",
        image: "geo1.jpg",
        tags: ["Georgia", "Tbilisi", "City"]
    },
    {
        title: "Bridge of Peace",
        country: "Georgia",
        location: "Georgia , Tbilisi",
        category: "city",
        image: "geo2.jpg",
        tags: ["Georgia", "Tbilisi", "City"]
    },
    {
        title: "Batumi",
        country: "Georgia",
        location: "Georgia , Tbilisi",
        category: "city",
        image: "geo3.jpg",
        tags: ["Georgia", "Batumi", "City"]
    },
    {
        title: "Abanotubani",
        country: "Georgia",
        location: "Georgia , Tbilisi",
        category: "city",
        image: "geo4.jpeg",
        tags: ["Georgia", "Tbilisi", "City"]
    },
    {
        title: "Saints Peter and Paul Catholic Church",
        country: "Georgia",
        location: "Georgia , Tbilisi",
        category: "city",
        image: "geo5.jpg",
        tags: ["Georgia", "Tbilisi", "City"]
    },
    {
        title: "Borjomi Park",
        country: "Georgia",
        location: "Georgia , Tbilisi",
        category: "city",
        image: "geo6.jpg",
        tags: ["Georgia", "Tbilisi", "City"]
    },
    {
        title: "Bolnisi Sioni",
        country: "Georgia",
        location: "Georgia , Tbilisi",
        category: "city",
        image: "geo7.jpg",
        tags: ["Georgia", "Tbilisi", "City"]
    },
    {
        title: "Saints Peter and Paul Catholic Church",
        country: "Georgia",
        location: "Georgia , Tbilisi",
        category: "city",
        image: "geo8.jpg",
        tags: ["Georgia", "Tbilisi", "City"]
    },



    {
        title: "Santorini",
        country: "Greece",
        location: "Greece , Athens",
        category: "city",
        image: "https://mandstravelmoney.com/media/342h4nmq/adobestock_50819585.jpeg?width=1100&height=720&v=1db508c50785af0",
        tags: ["Greece", "Athens", "City"]
    },
    {
        title: "Acropolis",
        country: "Greece",
        location: "Greece , Athens",
        category: "city",
        image: "https://img.etimg.com/thumb/width-1200,height-1200,imgsize-164524,resizemode-75,msid-128024715/nri/visit/greece-aims-to-cut-queues-at-ancient-sites-with-new-portal.jpg",
        tags: ["Greece", "Athens", "City"]
    },
    {
        title: "Symi",
        country: "Greece",
        location: "Greece , Athens",
        category: "city",
        image: "https://www.zicasso.com/static/f0a152d1bc93dc1a7b2fd97679e949b2/508cd/f0a152d1bc93dc1a7b2fd97679e949b2.jpg",
        tags: ["Greece", "Athens", "City"]
    },
    {
        title: "Porto Lagos",
        country: "Greece",
        location: "Greece , Athens",
        category: "city",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZecVEIMZdwSrL-ZEm8bbDIyjM6aAzGbM3Fw&s",
        tags: ["Greece", "Athens", "City"]
    },
    {
        title: "St. Marina Church",
        country: "Greece",
        location: "Greece , Athens",
        category: "city",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS__FghXqHXm2-vrLOeCRABSZnDUeEAoV22mw&s",
        tags: ["Greece", "Athens", "City"]
    },
    {
        title: "Church of Kapnikaréa",
        country: "Greece",
        location: "Greece , Athens",
        category: "city",
        image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/11/a9/d8/7b/church-of-kapnikarea.jpg?w=900&h=500&s=1",
        tags: ["Greece", "Athens", "City"]
    },
    {
        title: "Mykonos",
        country: "Greece",
        location: "Greece , Athens",
        category: "city",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsxuQVraJltGNEmTpNdIb1EfrlYYtaHRG35g&s",
        tags: ["Greece", "Athens", "City"]
    },
    {
        title: "Saloniki",
        country: "Greece",
        location: "Greece , Athens",
        category: "city",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRz5keEHsCh6Q-Q5I4cShqlnpOVqiN3dRtTkQ&s",
        tags: ["Greece", "Athens", "City"]
    },


    {
        title: "Colosseum Rome",
        country: "Italy",
        location: "Italy , Rome",
        category: "city",
        image: "https://mandstravelmoney.com/media/0v0m3qul/adobestock_119146497.jpeg?width=1100&height=720&v=1db4b11940def30",
        tags: ["Italy", "Rome", "City"]
    },
    {
        title: "Italy",
        country: "Italy",
        location: "Italy , Rome",
        category: "city",
        image: "https://cdn.britannica.com/82/195482-050-2373E635/Amalfi-Italy.jpg",
        tags: ["Italy", "Rome", "City"]
    },
    {
        title: "Ponte di Rialto",
        country: "Italy",
        location: "Italy , Rome",
        category: "city",
        image: "https://images.ctfassets.net/wv75stsetqy3/6MajgiifJgGt29NXp4bnb0/293d58388606d597ea408da6ffc0b23f/Where_Is_Italy.jpg?w=1800&h=600&q=60&fit=fill&fm=webp",
        tags: ["Italy", "Rome", "City"]
    },
    {
        title: "Duomo di Milano",
        country: "Italy",
        location: "Italy , Rome",
        category: "city",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTEgCuMBOiXg3a7preoj_fXFRjeUBapSTY6Q&s",
        tags: ["Italy", "Rome", "City"]
    },
    {
        title: "Chichen Itza",
        country: "Mexico",
        location: "Mexico , Mexico",
        category: "city",
        image: "https://www.celebritycruises.com/blog/content/uploads/2021/11/what-is-mexico-known-for-chichen-itza-hero-1920x890.jpg",
        tags: ["Mexico", "Mexico", "City"]
    },

    {
        title: "Metropolitan Cathedral",
        country: "Mexico",
        location: "Mexico , Mexico",
        category: "city",
        image: "https://www.travelandleisure.com/thmb/Z1DZUlN4Q3YMRo59fr-CSA3hVmw=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/TAL-mexico-city-lead-MEXICOCITYTG01223-99370d83a62f4d87af9a6e44636ebb07.jpg",
        tags: ["Mexico", "Mexico", "City"]
    },
    {
        title: "Cancun",
        country: "Mexico",
        location: "Mexico , Mexico",
        category: "city",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTH0EmBEkLyviWW8StMZtFoeA5i6HcNXHl4sg&s",
        tags: ["Mexico", "Mexico", "City"]
    },
    {
        title: "Taxco",
        country: "Mexico",
        location: "Mexico , Mexico",
        category: "city",
        image: "https://www.ausimm.com/globalassets/_stock-images-and-photography/adobestock_187538592_1600x700.jpg",
        tags: ["Mexico", "Mexico", "City"]
    },
    {
        title: "Parador De Toledo",
        country: "Spain",
        location: "Spain , Madrid",
        category: "city",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRc0I-GlSfEy0qmQdpO1k4ZWixY7dTFiw41hA&s",
        tags: ["Spain", "Madrid", "City"]
    },
    {
        title: "Barcelo Bilbao Nervion",
        country: "Spain",
        location: "Spain , Madrid",
        category: "city",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQp1MpEay_V7s2vxRIhVkgrdWNnx2T3v2yLYw&s",
        tags: ["Spain", "Madrid", "City"]
    },
    {
        title: "Cibeles Fountain",
        country: "Spain",
        location: "Spain , Madrid",
        category: "city",
        image: "https://cdn.sanity.io/images/nxpteyfv/goguides/3fadc6cf6592393f72528d9f36aef5cf69c22e02-1600x1066.jpg",
        tags: ["Spain", "Madrid", "City"]
    },
    {
        title: "Madrid",
        country: "Spain",
        location: "Spain , Madrid",
        category: "city",
        image: "https://media.betterroaming.com/f/252707/2048x1152/230afd2c7c/blog_image_madrid_vacation.webp",
        tags: ["Spain", "Madrid", "City"]
    },

    {
        title: "Barcelona",
        country: "Spain",
        location: "Spain , Madrid",
        category: "city",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLH_poMR8imSwxvSAqUCQa_LO9D5VZWxSpgg&s",
        tags: ["Spain", "Madrid", "City"]
    },
    {
        title: "Sagrada Familia",
        country: "Spain",
        location: "Spain , Madrid",
        category: "city",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNWeeYqcmm823NKGWDTKQx1CLdMnliH5E5Mw&s",
        tags: ["Spain", "Madrid", "City"]
    },
    {
        title: "Tossa de Mar",
        country: "Spain",
        location: "Spain , Madrid",
        category: "city",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRblZ0wCzzD6eR2_wkMR_aACv-J3uk3SVCD-w&s",
        tags: ["Spain", "Madrid", "City"]
    },
    {
        title: "Tossa de Mar",
        country: "Spain",
        location: "Spain , Madrid",
        category: "city",
        image: "https://zen.wego.com/cdn-cgi/image/format=auto,quality=75,width=768/web/cms/destinations/country/es/herodir/en/01_346515823.jpg",
        tags: ["Spain", "Madrid", "City"]
    },

    {
        title: "Big Buddha Phuket",
        country: "Thailand",
        location: "Thailand , Bangkok",
        category: "city",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6_LtXDOT_i-9nvyi8-ZrZ92yADO-aT97U4A&s",
        tags: ["Thailand", "Bangkok", "City"]
    },
    {
        title: "Grand Palace",
        country: "Thailand",
        location: "Thailand , Bangkok",
        category: "city",
        image: "https://cdn.tourradar.com/s3/serp/1500x800/4600_t8afNwa2.jpg",
        tags: ["Thailand", "Bangkok", "City"]
    },
    {
        title: "Railay Beach",
        country: "Thailand",
        location: "Thailand , Bangkok",
        category: "city",
        image: "https://www.travellers-insight.com/_next/image?url=%2Fapp%2Fuploads%2F2022%2F01%2FAsien-Thailand-Railay-Railay-Beach-West-Strand-Meer-Palmen-Boot-Klippe-Berg.jpg&w=2560&q=70",
        tags: ["Thailand", "Bangkok", "City"]
    },
    {
        title: "Phra Nang Beach",
        country: "Thailand",
        location: "Thailand , Bangkok",
        category: "city",
        image: "https://ik.imagekit.io/travalot/development/resources/attachments/2025/6/23/f6fbaa20-679d-11f0-9d53-b3954422cf0f.jpg?tr=f-webp:q-85",
        tags: ["Thailand", "Bangkok", "City"]
    },


    {
        title: "Dubai Eye",
        country: "UAE",
        location: "UAE , Abu Dhabi",
        category: "city",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJIFROwSmS8IwC9qUvmFt-vcd3xCxbq_pC7Q&s",
        tags: ["UAE", "Abu Dhabi", "City"]
    },
    {
        title: "Museum of the future in Dubai",
        country: "UAE",
        location: "UAE , Abu Dhabi",
        category: "city",
        image: "https://amazingarchitecture.com/storage/10759/museum-of-the-future-uae.jpg",
        tags: ["UAE", "Abu Dhabi", "City"]
    },
    {
        title: "Jumeirah Burj Al Arab",
        country: "UAE",
        location: "UAE , Abu Dhabi",
        category: "city",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRV2adZaL0U0WOjgBnxvohS1cxKNyEGY4jx0A&s",
        tags: ["UAE", "Abu Dhabi", "City"]
    },
    {
        title: "Dubai Marina",
        country: "UAE",
        location: "UAE , Abu Dhabi",
        category: "city",
        image: "https://media.bookmundi.com/files/uploads/bookmundi/cropped/countryfeatured/uae-1737442582.jpg?format=auto&quality=60&width=1920",
        tags: ["UAE", "Abu Dhabi", "City"]
    },
    {
        title: "Dubai Frame",
        country: "UAE",
        location: "UAE , Abu Dhabi",
        category: "city",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqKu8FEMfTugQNtMcuS-13Mr_sGjjcvVjVOg&s",
        tags: ["UAE", "Abu Dhabi", "City"]
    },
    {
        title: "Abu Dhabi",
        country: "UAE",
        location: "UAE , Abu Dhabi",
        category: "city",
        image: "https://www.worldatlas.com/r/w1200/upload/8e/73/ce/untitled-design-401.jpg",
        tags: ["UAE", "Abu Dhabi", "City"]
    },
    {
        title: "Sheikh Zayed Grand Mosque",
        country: "UAE",
        location: "UAE , Abu Dhabi",
        category: "city",
        image: "https://images.tourscanner.com/wp-content/uploads/ghost-move/ghost/things-to-do-in-Abu-Dhabi.jpg",
        tags: ["UAE", "Abu Dhabi", "City"]
    },
    {
        title: "Zayed National Museum",
        country: "UAE",
        location: "UAE , Abu Dhabi",
        category: "city",
        image: "https://imgengine.khaleejtimes.com/khaleejtimes-english/2025-12-02/6dsa5dkj/NA021225-MS-ZAYED-MEUSEUM34.jpg?width=600&height=400&q=60&format=auto",
        tags: ["UAE", "Abu Dhabi", "City"]
    },
    {
        title: "US Capitol",
        country: "USA",
        location: "USA , Washington",
        category: "city",
        image: "https://www.touristmaker.com/wp-content/uploads/2020/10/the-capitol-building.jpg",
        tags: ["USA", "Washington", "City"]
    },
    {
        title: "Central Park New York",
        country: "USA",
        location: "USA , Washington",
        category: "city",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtvWkLJX3NId68s-TNlBEb2UOvPi_tXmxsPA&s",
        tags: ["USA", "Washington", "City"]
    },
    {
        title: "US Capitol",
        country: "USA",
        location: "USA , Washington",
        category: "city",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7VKgl7xyxRUSveNWY2KCsKkSFxLMfHAq71g&s",
        tags: ["USA", "Washington", "City"]
    },
    {
        title: "Key Bridge",
        country: "USA",
        location: "USA , Washington",
        category: "city",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0jUV3uUUogHts-axF55kqdsUWhSsDpPcjfQ&s",
        tags: ["USA", "Washington", "City"]
    }

];



const filterOptions = ["all", "beach", "city", "nature", "culture", "luxury"];
const countries = [...new Set(galleryPhotos.map((photo) => photo.country))].sort();

const state = {
    activeCountry: "all",
    activeFilter: "all",
    selectedIndex: 0,
    visiblePhotos: galleryPhotos.slice(),
    isCountryOpen: false
};

const fallbackCountry = (country) => ({
    label: country,
    flag: "\u2726",
    description: "A custom destination folder ready for more travel photos.",
    accent: "Destination folder",
    tags: [country, "Travel", "Gallery"]
});

const text = (node, value) => {
    if (node) {
        node.textContent = value;
    }
};

const clear = (node) => {
    if (node) {
        node.textContent = "";
    }
};

const chip = (label) => {
    const node = document.createElement("span");
    node.className = "chip";
    node.textContent = label;
    return node;
};

const categoryLabel = (value) => value.charAt(0).toUpperCase() + value.slice(1);
const countryInfo = (country) => countryDetails[country] || fallbackCountry(country);
const countryPhotos = (country) => country === "all" ? galleryPhotos.slice() : galleryPhotos.filter((photo) => photo.country === country);
const visiblePhotos = () => countryPhotos(state.activeCountry).filter((photo) => state.activeFilter === "all" || photo.category === state.activeFilter);

function syncGalleryVisibility() {
    ui.galleryWall?.classList.toggle("is-hidden", !state.isCountryOpen);
}

function setBackground(node, image) {
    if (node) {
        node.style.backgroundImage = image ? `url('${image}')` : "none";
    }
}

function setupNavigation() {
    if (!ui.menuToggle || !ui.siteMenu) {
        return;
    }

    ui.menuToggle.addEventListener("click", () => {
        const isOpen = ui.siteMenu.classList.toggle("is-open");
        ui.menuToggle.setAttribute("aria-expanded", String(isOpen));
        document.body.classList.toggle("menu-open", isOpen);
    });

    ui.siteMenu.addEventListener("click", (event) => {
        if (!event.target.classList.contains("nav-link")) {
            return;
        }

        ui.siteMenu.classList.remove("is-open");
        ui.menuToggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("menu-open");
    });
}

function renderCountryFolders() {
    clear(ui.countryGrid);

    countries.forEach((country) => {
        const info = countryInfo(country);
        const total = countryPhotos(country).length;
        const button = document.createElement("button");
        const icon = document.createElement("span");
        const content = document.createElement("div");
        const title = document.createElement("strong");
        const meta = document.createElement("span");
        const accent = document.createElement("small");

        button.className = `country-folder${country === state.activeCountry ? " is-active" : ""}`;
        button.type = "button";
        button.dataset.country = country;

        icon.className = "country-folder__icon";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = info.flag;

        content.className = "country-folder__content";
        title.textContent = info.label;
        meta.textContent = `${total} photo${total === 1 ? "" : "s"}`;
        accent.textContent = info.accent;

        content.append(title, meta, accent);
        button.append(icon, content);
        ui.countryGrid?.appendChild(button);
    });
}

function renderFilters() {
    clear(ui.filters);

    filterOptions.forEach((filter) => {
        const button = document.createElement("button");
        button.className = `filter-chip${filter === state.activeFilter ? " is-active" : ""}`;
        button.type = "button";
        button.dataset.filter = filter;
        button.textContent = categoryLabel(filter);
        ui.filters?.appendChild(button);
    });
}

function renderMeta() {
    const info = countryInfo(state.activeCountry);
    const allCountryPhotos = countryPhotos(state.activeCountry);
    const heroTags = state.isCountryOpen ? info.tags : ["Pick destination", "Open collection", "Browse photos"];

    text(ui.galleryFeatureTitle, state.isCountryOpen ? info.label : "Choose a country");
    text(ui.galleryFeatureCopy, state.isCountryOpen
        ? info.description
        : "Start with a destination card. After clicking a country, the page opens that collection and shows its photos below.");
    text(ui.gallerySidebarTitle, state.activeCountry === "all" ? "Choose a travel mood." : `Refine ${info.label}.`);
    text(ui.gallerySidebarCopy, state.activeCountry === "all"
        ? "Browse every destination, then narrow the wall by beach escapes, city scenes, nature routes, culture-led moments, and luxury stays."
        : `This folder is open. Use the filters to narrow ${info.label} by travel mood and focus on the kind of images you want to show.`);
    text(ui.selectedCountryName, info.label);
    text(ui.selectedCountryDescription, info.description);
    text(ui.selectedCountryTotal, String(allCountryPhotos.length));
    text(ui.selectedCountryVisible, String(state.visiblePhotos.length));
    text(ui.galleryCollectionTitle, `${info.label} Collection`);
    text(ui.galleryCollectionCount, `${state.visiblePhotos.length} photo${state.visiblePhotos.length === 1 ? "" : "s"}`);
    text(ui.galleryCountryCount, String(countries.length));
    text(ui.galleryPhotoCount, String(galleryPhotos.length));

    clear(ui.galleryFeatureTags);
    heroTags.forEach((tag) => ui.galleryFeatureTags?.appendChild(chip(tag)));
}

function renderSelectedPhoto(photo) {
    text(ui.selectedPhotoTitle, photo.title);
    text(ui.selectedPhotoDescription, photo.description);
    text(ui.selectedPhotoLocation, photo.location);
    text(ui.selectedPhotoCategory, categoryLabel(photo.category));
    text(ui.lightboxTitle, photo.title);
    text(ui.lightboxLocation, photo.location);
    setBackground(ui.featureImage, photo.image);
    setBackground(ui.lightboxImage, photo.image);
}

function renderEmptyState() {
    clear(ui.thumbGrid);

    const emptyCard = document.createElement("div");
    const title = document.createElement("strong");
    const description = document.createElement("p");

    emptyCard.className = "gallery-empty";
    title.textContent = "No photos in this filter yet";
    description.textContent = "Choose another travel mood or add more images to this country folder.";

    emptyCard.append(title, description);
    ui.thumbGrid?.appendChild(emptyCard);

    text(ui.selectedPhotoTitle, "No photo selected");
    text(ui.selectedPhotoDescription, "This country folder does not have a photo in the current filter yet.");
    text(ui.selectedPhotoLocation, "-");
    text(ui.selectedPhotoCategory, state.activeFilter === "all" ? "-" : categoryLabel(state.activeFilter));
    text(ui.lightboxTitle, "No photo selected");
    text(ui.lightboxLocation, countryInfo(state.activeCountry).label);
    setBackground(ui.featureImage, "");
    setBackground(ui.lightboxImage, "");
}

function renderThumbs(currentPhoto) {
    clear(ui.thumbGrid);

    state.visiblePhotos.forEach((photo, index) => {
        const button = document.createElement("button");
        const image = document.createElement("div");
        const copy = document.createElement("div");
        const title = document.createElement("strong");
        const location = document.createElement("span");

        button.className = `gallery-thumb${photo.title === currentPhoto.title ? " is-active" : ""}`;
        button.type = "button";
        button.dataset.index = index;

        image.className = "gallery-thumb__image";
        image.style.backgroundImage = `url('${photo.image}')`;
        copy.className = "gallery-thumb__copy";
        title.textContent = photo.title;
        location.textContent = photo.location;

        copy.append(title, location);
        button.append(image, copy);
        ui.thumbGrid?.appendChild(button);
    });
}

function renderGallery() {
    state.visiblePhotos = visiblePhotos();
    renderCountryFolders();
    renderFilters();
    renderMeta();

    if (!state.visiblePhotos.length) {
        renderEmptyState();
        return;
    }

    state.selectedIndex %= state.visiblePhotos.length;
    const currentPhoto = state.visiblePhotos[state.selectedIndex];
    renderSelectedPhoto(currentPhoto);
    renderThumbs(currentPhoto);
}

function selectCountry(country) {
    state.activeCountry = country;
    state.activeFilter = "all";
    state.selectedIndex = 0;
    state.isCountryOpen = country !== "all";
    syncGalleryVisibility();
    renderGallery();

    if (state.isCountryOpen) {
        ui.galleryWall?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
}

function stepPhoto(step) {
    if (!state.visiblePhotos.length) {
        return;
    }

    state.selectedIndex = (state.selectedIndex + step + state.visiblePhotos.length) % state.visiblePhotos.length;
    renderGallery();
}

function openLightbox() {
    if (!state.visiblePhotos.length || !ui.lightbox) {
        return;
    }

    ui.lightbox.classList.add("is-open");
    ui.lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("menu-open");
}

function closeLightbox() {
    if (!ui.lightbox) {
        return;
    }

    ui.lightbox.classList.remove("is-open");
    ui.lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("menu-open");
}

function applyInitialSelection() {
    const params = new URLSearchParams(window.location.search);
    const requestedCountry = params.get("country");
    const requestedPhoto = Number(params.get("photo"));

    if (requestedCountry && countries.includes(requestedCountry)) {
        state.activeCountry = requestedCountry;
    }

    if (!Number.isNaN(requestedPhoto) && requestedPhoto >= 0 && requestedPhoto < galleryPhotos.length) {
        state.activeCountry = galleryPhotos[requestedPhoto].country;
    }

    state.isCountryOpen = state.activeCountry !== "all";
}

function bindEvents() {
    ui.countryGrid?.addEventListener("click", (event) => {
        const button = event.target.closest("[data-country]");
        if (button) {
            selectCountry(button.dataset.country);
        }
    });

    ui.filters?.addEventListener("click", (event) => {
        const button = event.target.closest("[data-filter]");
        if (!button) {
            return;
        }

        state.activeFilter = button.dataset.filter;
        state.selectedIndex = 0;
        renderGallery();
    });

    ui.thumbGrid?.addEventListener("click", (event) => {
        const button = event.target.closest("[data-index]");
        if (!button) {
            return;
        }

        state.selectedIndex = Number(button.dataset.index);
        renderGallery();
    });

    ui.previousPhoto?.addEventListener("click", () => stepPhoto(-1));
    ui.nextPhoto?.addEventListener("click", () => stepPhoto(1));
    ui.openLightbox?.addEventListener("click", openLightbox);
    ui.closeLightbox?.addEventListener("click", closeLightbox);

    ui.backToCountries?.addEventListener("click", () => {
        closeLightbox();
        selectCountry("all");
        $("country-library")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    ui.lightbox?.addEventListener("click", (event) => {
        if (event.target === ui.lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeLightbox();
        }
    });
}

setupNavigation();
applyInitialSelection();
syncGalleryVisibility();
renderGallery();
bindEvents();

