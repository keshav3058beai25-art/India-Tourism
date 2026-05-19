// --- LOCAL JSON DATA ---
const destinationsData = [
    {
        id: 1,
        title: "Taj Mahal, Agra",
        category: "historical",
        description: "An immense mausoleum of white marble, built in Agra between 1631 and 1648 by order of the Mughal emperor Shah Jahan.",
        image: "assets/Project phtoo.jpg", // Using the hero bg placeholder
        longDesc: "The Taj Mahal is an ivory-white marble mausoleum on the right bank of the river Yamuna in the Indian city of Agra. It is considered one of the most beautiful buildings in the world and is a symbol of eternal love."
    },
    {
        id: 2,
        title: "Goa Beaches",
        category: "beaches",
        description: "Known for its striking landscape, famous beaches in India, astounding monuments and churches, and bustling Goa nightlife.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlFsewOv9a6C-Fjwh1QXHeAYWONuEfTTmkKw&s",
        longDesc: "Goa is a state in western India with coastlines stretching along the Arabian Sea. Its long history as a Portuguese colony prior to 1961 is evident in its preserved 17th-century churches and the area's tropical spice plantations."
    },
    {
        id: 3,
        title: "Kerala Backwaters",
        category: "nature",
        description: "A chain of brackish lagoons and lakes lying parallel to the Arabian Sea coast of Kerala state in southern India.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxZeAFPxWhgurpRNTZ-mZUJrnqCJEaUldZew&s",
        longDesc: "The Kerala backwaters are a network of brackish lagoons, lakes, canals, and estuaries. Houseboat cruises here are a major tourist attraction, offering a serene and peaceful experience through lush green landscapes."
    },
    {
        id: 4,
        title: "Hawa Mahal, Jaipur",
        category: "historical",
        description: "The Palace of Winds, a palace in Jaipur, India. Made with the red and pink sandstone, the palace sits on the edge of the City Palace.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7NMdnUT0RW4x1Q3ywoXNQL6tYxY1FqPhhOA&s",
        longDesc: "Hawa Mahal is a palace in Jaipur, India. Built from red and pink sandstone, its unique five-story exterior is akin to the honeycomb of a beehive with its 953 small windows called Jharokhas decorated with intricate latticework."
    },
    {
        id: 5,
        title: "Manali Mountains",
        category: "mountains",
        description: "A high-altitude Himalayan resort town in India's northern Himachal Pradesh state. It has a reputation as a backpacking center.",
        image: "https://static.wixstatic.com/media/f31e44_7c9ed89a952044c0a81a1273e4060ae0~mv2.jpg/v1/fill/w_980,h_735,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/f31e44_7c9ed89a952044c0a81a1273e4060ae0~mv2.jpg",
        longDesc: "Manali is a resort town nestled in the mountains of the Indian state of Himachal Pradesh near the northern end of the Kullu Valley. It is a popular tourist destination and serves as the gateway to Lahaul and Spiti district as well as Leh."
    },
    {
        id: 6,
        title: "India Gate, Delhi",
        category: "historical",
        description: "A war memorial located astride the Rajpath, on the eastern edge of the ceremonial axis of New Delhi, formerly called Kingsway.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZnFc6jsM7hrJZaFDr5xko6ihMlb8a4mo3kg&s",
        longDesc: "The India Gate is a war memorial located in New Delhi, India. It stands as a memorial to 70,000 soldiers of the British Indian Army who died in between 1914 and 1921 in the First World War."
    },
    {
        id: 7,
        title: "Varanasi, Uttar Pradesh",
        category: "historical",
        description: "One of the world's oldest continually inhabited cities, located on the banks of the river Ganges.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQF5m9GenPXY5LgeuRfZLWX51N4AoHqsg8eSQ&s",
        longDesc: "Varanasi is the spiritual capital of India. It is a city of temples, ghats, and spiritual energy. Taking a boat ride on the Ganges during sunrise or experiencing the evening Ganga Aarti is deeply moving."
    },
    {
        id: 8,
        title: "Hampi, Karnataka",
        category: "historical",
        description: "An ancient village in the south Indian state of Karnataka, famous for its ruins of the Vijayanagara Empire.",
        image: "https://s7ap1.scene7.com/is/image/incredibleindia/a-journey-through-masthead-hero-1?qlt=82&ts=1727368343764",
        longDesc: "Hampi is a UNESCO World Heritage Site. The ruins, dotted around an unearthly landscape of giant boulders, tell the story of a once-wealthy and prosperous empire, offering incredible architecture and scenic views."
    },
    {
        id: 9,
        title: "Andaman Islands",
        category: "beaches",
        description: "An archipelago in the Bay of Bengal known for its palm-lined, white-sand beaches, mangroves and tropical rainforests.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRu-O1gYZ_N1OShL3vtRFZ8mg73v-8Os1jNsQ&s",
        longDesc: "The Andaman Islands offer some of the best beaches in Asia, such as Radhanagar Beach. It is a paradise for scuba diving and snorkeling with its vibrant coral reefs and marine life."
    },
    {
        id: 10,
        title: "Rishikesh, Uttarakhand",
        category: "nature",
        description: "A city in India’s northern state of Uttarakhand, in the Himalayan foothills beside the Ganges River.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwGss7PNKkvq-2p_vi6pvQ-ZSGxOnZkOUH_g&s",
        longDesc: "Rishikesh is known as the 'Yoga Capital of the World'. Besides its spiritual significance, it is also famous for adventure sports like white-water rafting and bungee jumping."
    },
    {
        id: 11,
        title: "Darjeeling, West Bengal",
        category: "mountains",
        description: "A town in India's West Bengal state, in the Himalayan foothills, famed for its tea and the 'Toy Train'.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwAVlk6JswBvL6y9f_LMS5YZa-7h45A7b_gA&s",
        longDesc: "Darjeeling offers breathtaking views of Mount Kanchenjunga. The Darjeeling Himalayan Railway, a UNESCO World Heritage Site, and the sprawling tea estates make it a charming hill station."
    },
    {
        id: 12,
        title: "Udaipur, Rajasthan",
        category: "historical",
        description: "Known as the City of Lakes, set around a series of artificial lakes and known for its lavish royal residences.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQg3TiqXutrEjUqLMIFlkTKL-Gi0RPT2lIcwQ&s",
        longDesc: "Udaipur is often referred to as the Venice of the East. The City Palace, overlooking Lake Pichola, is a monumental complex of 11 palaces, courtyards and gardens, famed for its intricate peacock mosaics."
    },
    {
        id: 13,
        title: "Munnar, Kerala",
        category: "nature",
        description: "A town in the Western Ghats mountain range in India’s Kerala state, surrounded by rolling hills dotted with tea plantations.",
        image: "https://www.keralatourism.org/_next/image/?url=http%3A%2F%2F127.0.0.1%2Fktadmin%2Fimg%2Fpages%2Ftablet%2Fmunnar-blooms-blue-1743492906_7c09c3cad2add1e5fa89.webp&w=1920&q=75",
        longDesc: "Munnar is synonymous with endless stretches of tea plantations, pristine valleys, and diverse flora and fauna. The Eravikulam National Park and the Mattupetty Dam are must-visit attractions."
    },
    {
        id: 14,
        title: "Leh Ladakh",
        category: "mountains",
        description: "A region in northern India known for its stunning dramatic landscapes, crystal clear lakes, and Buddhist monasteries.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPKJVNVWAt2S1b8nbbNiz-ieoUCWIqF2kAag&s",
        longDesc: "Ladakh is a high-altitude desert featuring awe-inspiring landscapes, from the blue waters of Pangong Tso to the dramatic Nubra Valley. It is deeply influenced by Tibetan culture and is home to numerous ancient monasteries."
    },
    {
        id: 15,
        title: "Jaisalmer, Rajasthan",
        category: "historical",
        description: "The 'Golden City' located in the heart of the Thar Desert, distinguished by its yellow sandstone architecture.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQs8SljuYqY7Tdy5aCnoNfw041fo8KFByPqgg&s",
        longDesc: "Jaisalmer is defined by the magnificent Jaisalmer Fort that dominates the skyline. It offers unique experiences like camel safaris in the sweeping sand dunes of Sam."
    },
    {
        id: 16,
        title: "Ranthambore, Rajasthan",
        category: "nature",
        description: "One of the largest and most renowned national parks in Northern India, famous for its Bengal tigers.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT39Khdz6iFgSELSNcyTTHLGENiEdRYqCqHBQ&s",
        longDesc: "Ranthambore National Park is a prime wildlife destination. It provides an excellent opportunity to spot tigers in their natural jungle habitat, amidst the ruins of historic Ranthambore Fort."
    },
    {
        id: 17,
        title: "Ooty, Tamil Nadu",
        category: "mountains",
        description: "A resort town in the Western Ghats mountains, in southern India's Tamil Nadu state.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAuMq5adIjzc3ZvPJ3q6A9_y6l7aA1d_CnbA&s",
        longDesc: "Ooty, the Queen of Hill Stations, is known for its pleasant climate, tea gardens, and the Nilgiri Mountain Railway. The Ooty Lake and Botanical Gardens are major tourist spots."
    },
    {
        id: 18,
        title: "Gokarna, Karnataka",
        category: "beaches",
        description: "A small temple town on the western coast of India, known for its pristine beaches and laid-back vibe.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNriladHxZX2tmhytLblku-fZ4_hhS-P0nzQ&s",
        longDesc: "Gokarna is a more relaxed alternative to Goa. It blends a spiritual atmosphere with stunning beaches like Om Beach, Kudle Beach, and Half Moon Beach, perfect for a peaceful getaway."
    },
    {
        id: 19,
        title: "Mysore, Karnataka",
        category: "historical",
        description: "A city in India's southwestern Karnataka state, known for its heritage structures and palaces.",
        image: "https://s7ap1.scene7.com/is/image/incredibleindia/chamundeshwari-temple-mysuru-karnataka-hero?qlt=82&ts=1742170286224",
        longDesc: "Mysore is renowned for the incredibly opulent Mysore Palace, the seat of the former ruling Wodeyar dynasty. The city is also famous for its vibrant Dasara festival and silk."
    },
    {
        id: 20,
        title: "Varkala, Kerala",
        category: "beaches",
        description: "A coastal town in the southern part of Kerala known for the unique 15m high 'Northern Cliff' adjacent to the Arabian Sea.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQr5QZkaH9AoqKqYEwEXCJ9vT3GQKgo_AB1QA&s",
        longDesc: "Varkala is famous for its dramatic red cliffs overlooking the Arabian Sea. It's a popular spot for surfing, sunbathing, and experiencing Ayurvedic treatments."
    },
    {
        id: 21,
        title: "Spiti Valley, Himachal",
        category: "mountains",
        description: "A cold desert mountain valley located high in the Himalayas in the north-eastern part of the Indian state of Himachal Pradesh.",
        image: "https://bloominghimalaya.com/wp-content/uploads/2025/01/spiti.jpeg",
        longDesc: "Spiti Valley is an adventure lover's paradise. It features rugged terrain, remote Buddhist monasteries like Key Monastery, and spectacular high-altitude lakes."
    },
    {
        id: 22,
        title: "Khajuraho, Madhya Pradesh",
        category: "historical",
        description: "Famous for its groups of Hindu and Jain temples built between 950 and 1050 AD, known for their intricately carved erotic sculptures.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDhGh6O7Wsh_lbKO6t8nd0Wh_nZTYeEZNUaQ&s",
        longDesc: "The Khajuraho Group of Monuments is a UNESCO World Heritage site. The stunningly preserved temples are a masterpiece of Indian architecture and art, reflecting the liberal views of the Chandela dynasty."
    },
    {
        id: 23,
        title: "Sundarbans, West Bengal",
        category: "nature",
        description: "A vast mangrove forest area in the delta formed by the confluence of the Ganges, Brahmaputra and Meghna Rivers.",
        image: "https://www.sundarbanecotourism.com/blog/images/uploads/114023.jpg",
        longDesc: "The Sundarbans is a UNESCO World Heritage site and a biosphere reserve. It is home to the Royal Bengal Tiger, estuarine crocodiles, and a rich diversity of birdlife, best explored by boat."
    },
    {
        id: 24,
        title: "Puri, Odisha",
        category: "beaches",
        description: "A coastal city in eastern India, famous for the Jagannath Temple and its long, sandy beach.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTT1kE8DYhcdnHrShVAJTPV-mLYituFTkgWpA&s",
        longDesc: "Puri is a major pilgrimage center for Hindus, part of the Char Dham pilgrimage. Alongside its spiritual significance, the Golden Beach offers a vibrant spot for relaxation and watching the sunrise."
    }
];


const packagesData = [
    { id: 1, title: "Golden Triangle Tour", duration: "5 Days / 4 Nights", price: "₹25,000", image: "https://kaziranganationalparkassam.in/wp-content/uploads/2022/06/Agra-Fort-724-x-426.jpg?w=640", desc: "Explore Delhi, Agra, and Jaipur in this classic tour covering the most famous historical sites." },
    { id: 2, title: "Kerala Nature Escape", duration: "7 Days / 6 Nights", price: "₹35,000", image: "https://im.whatshot.in/img/2023/Jun/istock-1437639410-1686820848.jpg?w=375&h=375&q=60&wp=1", desc: "Experience the tranquility of Munnar tea gardens and Alleppey houseboats." },
    { id: 3, title: "Goa Beach Holiday", duration: "4 Days / 3 Nights", price: "₹18,000", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0vgLNkApxC7PWbeLjBmyohLEIaCDiJpzZPQ&s", desc: "Relax on the sandy beaches, enjoy water sports, and experience the vibrant nightlife of Goa." },
    { id: 4, title: "Leh Ladakh Adventure", duration: "8 Days / 7 Nights", price: "₹45,000", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEDs9XnMOfJ8TKmWKyKoLm6jkA1nYNJ8KHZw&s", desc: "A thrilling journey through the high passes, Pangong lake, and ancient monasteries." },
    { id: 5, title: "Mystical Varanasi", duration: "3 Days / 2 Nights", price: "₹12,000", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_bZGXam4PA1qNSRmS7OySeEbZHxpC4SAoQg&s", desc: "Witness the spiritual Ganga Aarti and explore the ancient alleys of the holy city." },
    { id: 6, title: "Andaman Island Retreat", duration: "6 Days / 5 Nights", price: "₹40,000", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFpt9QFkRR_XP3paT4-cXbmH-GWlusqupZcw&s", desc: "Scuba dive in crystal clear waters and relax on the pristine white sands of Radhanagar." },
    { id: 7, title: "Royal Rajasthan", duration: "10 Days / 9 Nights", price: "₹55,000", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe_2fJ1CoTPMVyZDOwTY98UPuT0zKFJoglmQ&s", desc: "Experience the grandeur of Udaipur, Jodhpur, Jaisalmer, and Jaipur's palaces." },
    { id: 8, title: "Himalayan Gateway (Manali)", duration: "5 Days / 4 Nights", price: "₹22,000", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQypd06ZDxr2sK4yTiLLZcodJUxhlZ1XscEVA&s", desc: "Snow-capped peaks, adventure sports, and scenic drives through the Rohtang Pass." },
    { id: 9, title: "Spiritual Rishikesh", duration: "4 Days / 3 Nights", price: "₹15,000", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjy2RMfIOiTTYthBjrTQYk5gj6wokJ9zw4Lg&s", desc: "Yoga, meditation, and thrilling white-water rafting on the Ganges river." },
    { id: 10, title: "Darjeeling Tea Trails", duration: "5 Days / 4 Nights", price: "₹24,000", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR514sgCLF8PPdcRSLP3TXbVu0yxWp12C0ttA&s", desc: "Ride the Toy Train and sip world-famous tea while gazing at Mount Kanchenjunga." },
    { id: 11, title: "Hampi Heritage Walk", duration: "3 Days / 2 Nights", price: "₹14,000", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBqLG8MwtgZlEgH6ANO4JRwehRQ1Up_mRlFg&s", desc: "Step back in time exploring the breathtaking ruins of the Vijayanagara Empire." },
    { id: 12, title: "Sundarbans Wildlife", duration: "4 Days / 3 Nights", price: "₹28,000", image: "https://i0.wp.com/kaziranganationalparkassam.in/wp-content/uploads/2021/06/pexels-photo-2689436.jpeg?ssl=1", desc: "Cruise through dense mangroves in search of the elusive Royal Bengal Tiger." },
    { id: 13, title: "Ooty & Coonoor Hills", duration: "4 Days / 3 Nights", price: "₹20,000", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQbG_gdbcDTjP95aMleUDD-1GdSM883lyRhQ&s", desc: "Enjoy the cool breeze, botanical gardens, and the famous Nilgiri Mountain Railway." },
    { id: 14, title: "Majestic Mysore", duration: "3 Days / 2 Nights", price: "₹16,000", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShHi3JzJxiNlFN-CRI9LGEVdeYM5o2BkVNSA&s", desc: "Witness the illuminated Mysore Palace and buy world-renowned silk and sandalwood." },
    { id: 15, title: "Golden Temple, Amritsar", duration: "2 Days / 1 Night", price: "₹8,000", image: "https://static.toiimg.com/thumb/61820954.cms?resizemode=75&width=1200&height=900", desc: "Experience profound peace at the Golden Temple and the patriotic fervor at Wagah Border." },
    { id: 16, title: "Spiti Valley Expedition", duration: "9 Days / 8 Nights", price: "₹50,000", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1Stwyl1UDfj7_Z535rp_ow2U3dI9HJW7uXg&s", desc: "Drive through the rugged, barren landscapes of this high-altitude cold desert." }
];

const galleryData = [
    { src: "https://media.architecturaldigest.com/photos/67acb9b0339bcbaaadeb91b5/1:1/w_4000,h_4000,c_limit/GettyImages-873536102.jpg", alt: "Taj Mahal, Agra", class: "large" },
    { src: "https://assets.theasar.com/blogs/1768561498185_top_10_places_to_visit_in_varanasi.webp", alt: "Varanasi Ghats at Sunset", class: "tall" },
    { src: "https://cdnbbsr.s3waas.gov.in/s395192c98732387165bf8e396c0f2dad2/uploads/2019/10/2019102967.jpg", alt: "Pangong Lake, Ladakh", class: "wide" },
    { src: "https://upload.wikimedia.org/wikipedia/commons/4/41/East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg", alt: "Hawa Mahal, Jaipur", class: "" },
    { src: "https://mountainsojourns.com/wp-content/uploads/Snow-Trek-In-Manali_02.jpg", alt: "Snowy Peaks of Manali", class: "tall" },
    { src: "https://static.toiimg.com/thumb/61820954.cms?resizemode=75&width=1200&height=900", alt: "Golden Temple, Amritsar", class: "wide" },
    { src: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/95/2c/a0/tea-gardens.jpg?w=1200&h=1200&s=1", alt: "Tea Gardens, Munnar", class: "" },
    { src: "https://www.andamanisland.in/storage/blogs/61c9740f7a178186_hv.jpg", alt: "Radhanagar Beach, Andaman", class: "large" },
    { src: "https://s7ap1.scene7.com/is/image/incredibleindia/city-palace-udaipur-rajasthan-1-musthead-hero?qlt=82&ts=1742174471611", alt: "City Palace, Udaipur", class: "wide" },
    { src: "https://t3.ftcdn.net/jpg/15/14/47/52/360_F_1514475298_uYOONXgMajwEdwgrA4h6pnzeNbso85JC.jpg", alt: "Ganges River, Rishikesh", class: "" },
    { src: "https://www.incredibleindia.gov.in/content/dam/incredible-india/images/trips/karnataka/hampi/4-day-trip-excursion-to-rustic-hampi/vittala-temple-hampi-karnataka-tri-iter-day1.jpg", alt: "Ancient Ruins of Hampi", class: "tall" },
    { src: "https://www.ranthamborenationalpark.com/wp-content/uploads/2020/05/featured-image11.jpg", alt: "Bengal Tiger, Ranthambore", class: "wide" },
    { src: "https://media.easemytrip.com/media/Blog/India/636933592279983958/6369335922799839582y8mG2.jpg", alt: "Toy Train, Darjeeling", class: "tall" },
    { src: "https://th-i.thgim.com/public/migration_catalog/article11567134.ece/alternates/LANDSCAPE_1200/13BGPALACE_ILLUMINATION", alt: "Mysore Palace Illuminated", class: "" },
    { src: "https://static.toiimg.com/img/105141695/Master.jpg", alt: "Nilgiri Hills, Ooty", class: "wide" },
    { src: "https://cdn.raachotrekkers.com/wp-content/uploads/2022/09/Key-or-Kee-Monastery-of-Spiti-valley-enveloped-in-light-snow.jpg", alt: "Key Monastery, Spiti Valley", class: "large" },
    { src: "https://media.easemytrip.com/media/Blog/India/637136726518786264/637136726518786264XJ4q1m.jpg", alt: "Sunset in Goa", class: "" },
    { src: "https://i.natgeofe.com/n/b9e9b8d1-fa08-4b90-96bb-310cace03847/meenakshi-amman-temple-india.jpg", alt: "Meenakshi Temple, Madurai", class: "tall" },
];


// --- DOM ELEMENTS ---
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
const themeToggle = document.getElementById('theme-toggle');
const typingText = document.getElementById('typing-text');
const destinationsGrid = document.getElementById('destinations-grid');
const packagesGrid = document.getElementById('packages-grid');
const galleryGrid = document.getElementById('gallery-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('search-input');
const backToTopBtn = document.getElementById('back-to-top');
const contactForm = document.getElementById('contact-form');
const currentYear = document.getElementById('year');

// Modals
const destModal = document.getElementById('destination-modal');
const modalBody = document.getElementById('modal-body');
const closeDestModal = document.querySelector('.close-modal');

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const closeLightbox = document.querySelector('.close-lightbox');

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    // Set Year
    if(currentYear) currentYear.textContent = new Date().getFullYear();
    
    // Check Theme
    if (localStorage.getItem('theme') === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
        if(themeToggle) themeToggle.textContent = '☀️';
    }

    if(destinationsGrid) renderDestinations(destinationsData);
    if(packagesGrid) renderPackages();
    if(galleryGrid) renderGallery();
    if(typingText) initTypingEffect();
    initScrollAnimations();
});

// --- NAVBAR & SCROLLING ---
window.addEventListener('scroll', () => {
    // Only apply scroll background change on home page if we're scrolling
    // Other pages start with scrolled class
    if(navbar && !navbar.classList.contains('scrolled') || window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            // Only remove if we are on the home page (other pages have it permanent via CSS/class)
            const isHome = document.getElementById('home');
            if(isHome) navbar.classList.remove('scrolled');
        }
    }
    
    if(backToTopBtn) {
        if (window.scrollY > 300) {                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    }
});

if(hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

if(backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// --- THEME TOGGLE ---
if(themeToggle) {
    themeToggle.addEventListener('click', () => {
        if (document.body.getAttribute('data-theme') === 'dark') {
            document.body.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            themeToggle.textContent = '🌙';
        } else {
            document.body.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            themeToggle.textContent = '☀️';
        }
    });
}

// --- TYPING EFFECT ---
const phrases = ["Explore Incredible India", "Discover Beautiful Landscapes", "Experience Rich Heritage"];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function initTypingEffect() {
    if(!typingText) return;
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
        typingText.innerHTML = currentPhrase.substring(0, charIndex - 1) + '<span class="cursor"></span>';
        charIndex--;
    } else {
        typingText.innerHTML = currentPhrase.substring(0, charIndex + 1) + '<span class="cursor"></span>';
        charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentPhrase.length) {
        typeSpeed = 2000; // Pause at end
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 500; // Pause before next
    }

    setTimeout(initTypingEffect, typeSpeed);
}

// --- RENDER FUNCTIONS ---
function renderDestinations(data) {
    if(!destinationsGrid) return;
    destinationsGrid.innerHTML = '';
    if(data.length === 0) {
        destinationsGrid.innerHTML = '<p>No destinations found.</p>';
        return;
    }
    
    data.forEach((dest, index) => {
        const card = document.createElement('div');
        card.className = 'card fade-in-up';
        card.style.animationDelay = `${index * 0.1}s`;
        card.innerHTML = `
            <img src="${dest.image}" alt="${dest.title}" class="card-img" onerror="this.src='https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80'">
            <div class="card-content">
                <span class="card-category">${dest.category}</span>
                <h3 class="card-title">${dest.title}</h3>
                <p class="card-desc">${dest.description}</p>
                <button class="btn btn-primary w-100" onclick="openDestModal(${dest.id})">View More</button>
            </div>
        `;
        destinationsGrid.appendChild(card);
    });
    // Re-initialize observer for new elements
    initScrollAnimations();
}

function renderPackages() {
    if(!packagesGrid) return;
    packagesData.forEach((pkg, index) => {
        const card = document.createElement('div');
        card.className = 'card fade-in-up';
        card.style.animationDelay = `${index * 0.1}s`;
        card.innerHTML = `
            <img src="${pkg.image}" alt="${pkg.title}" class="card-img" onerror="this.src='https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80'">
            <div class="card-content">
                <h3 class="card-title">${pkg.title}</h3>
                <p class="card-desc">${pkg.desc}</p>
                <div class="card-footer">
                    <span class="duration">⏱️ ${pkg.duration}</span>
                    <span class="price">${pkg.price}</span>
                </div>
                <button class="btn btn-primary w-100" style="margin-top: 15px;" onclick="bookPackage('${pkg.title}')">Book Now</button>
            </div>
        `;
        packagesGrid.appendChild(card);
    });
}

function renderGallery() {
    if(!galleryGrid) return;
    galleryData.forEach(item => {
        const div = document.createElement('div');
        div.className = `gallery-item ${item.class} fade-in-up`;
        div.innerHTML = `
            <img src="${item.src}" alt="${item.alt}" onerror="this.src='https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80'">
            <div class="gallery-overlay">
                <h3>${item.alt}</h3>
            </div>
        `;
        div.addEventListener('click', () => openLightbox(item.src, item.alt));
        galleryGrid.appendChild(div);
    });
}

// --- FILTER & SEARCH ---
if(filterBtns.length > 0 && searchInput) {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.getAttribute('data-filter');
            filterDestinations(filter, searchInput.value);
        });
    });

    searchInput.addEventListener('input', (e) => {
        const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');
        filterDestinations(activeFilter, e.target.value);
    });
}

function filterDestinations(category, searchTerm) {
    let filtered = destinationsData;
    
    if (category !== 'all') {
        filtered = filtered.filter(dest => dest.category === category);
    }
    
    if (searchTerm) {
        const term = searchTerm.toLowerCase();
        filtered = filtered.filter(dest => 
            dest.title.toLowerCase().includes(term) || 
            dest.description.toLowerCase().includes(term)
        );
    }
    
    renderDestinations(filtered);
}

// --- MODALS & LIGHTBOX ---
window.openDestModal = function(id) {
    if(!destModal || !modalBody) return;
    const dest = destinationsData.find(d => d.id === id);
    if (!dest) return;
    
    modalBody.innerHTML = `
        <div class="modal-body-content">
            <div class="modal-img-container">
                <img src="${dest.image}" alt="${dest.title}" onerror="this.src='https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80'">
            </div>
            <div class="modal-info">
                <span class="category">${dest.category.toUpperCase()}</span>
                <h3>${dest.title}</h3>
                <p>${dest.longDesc}</p>
                <p><strong>Highlights:</strong> Guided tours, cultural experiences, local cuisine.</p>
                <button class="btn btn-primary" onclick="openDestinationDetails(${dest.id})">Explore Details</button>
            </div>
        </div>
    `;
    
    destModal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
};

window.openDestinationDetails = function(id) {
    const dest = destinationsData.find(d => d.id === id);
    if (!dest) return;
    
    const details = generateDestinationDetailsData(dest.title);
    
    // Encoded title for the generic maps iframe
    const encodedTitle = encodeURIComponent(dest.title + ', India');
    
    modalBody.innerHTML = `
        <div class="destination-deep-dive fade-in-up" style="animation-delay: 0s; animation-fill-mode: both; animation: fadeIn 0.4s ease forwards;">
            <div class="dd-header">
                <button class="btn" onclick="openDestModal(${id})" style="padding: 5px 15px; font-size: 0.9rem;">&larr; Back</button>
                <h2 style="margin: 0; font-size: 1.8rem; flex: 1; text-align: center;">${dest.title}</h2>
                <button class="btn btn-primary" style="padding: 5px 15px; font-size: 0.9rem;" onclick="bookPackage('${dest.title} Tour')">Book Tour</button>
            </div>
            
            <div class="dd-grid">
                <!-- Culture & Fests -->
                <div class="dd-card">
                    <h3>🎭 Culture & Fests</h3>
                    <p><strong>Festivals:</strong> ${details.fests}</p>
                    <p><strong>Culture:</strong> ${details.culture}</p>
                </div>
                
                <!-- Famous Food -->
                <div class="dd-card">
                    <h3>🍛 Famous Food</h3>
                    <p style="margin-bottom: 10px;">${details.food}</p>
                    <div class="food-tags">
                        ${details.foodItems.map(item => `<span class="badge" style="margin-right: 5px; margin-bottom: 5px; display: inline-block;">${item}</span>`).join('')}
                    </div>
                </div>
                
                <!-- Map -->
                <div class="dd-card map-card">
                    <h3>🗺️ Location Map</h3>
                    <iframe 
                        src="https://maps.google.com/maps?q=${encodedTitle}&t=&z=13&ie=UTF8&iwloc=&output=embed" 
                        width="100%" height="200" style="border:0; border-radius: 8px;" allowfullscreen="" loading="lazy">
                    </iframe>
                </div>
                
                <!-- Tour Guides -->
                <div class="dd-card">
                    <h3>👨‍🏫 Tour Guides</h3>
                    <div class="guides-list">
                        ${details.guides.map(g => `
                            <div class="guide-item">
                                <div class="guide-info">
                                    <strong style="display: block;">${g.name}</strong>
                                    <span style="color: var(--gray); font-size: 0.85rem;">⭐ ${g.rating} (${g.reviews} reviews)</span>
                                    <small style="display: block; color: var(--primary-color);">${g.languages}</small>
                                </div>
                                <button class="btn" style="padding: 5px 10px; font-size: 0.8rem; border: 1px solid var(--primary-color); background: transparent; color: var(--primary-color);" onclick="alert('Connecting you with ${g.name}...')">Contact</button>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <!-- Hotels -->
                <div class="dd-card hotels-card" style="grid-column: 1 / -1;">
                    <h3>🏨 Hotels by Budget</h3>
                    <div class="hotels-grid">
                        <div class="hotel-item">
                            <div class="hotel-type budget">Budget</div>
                            <h4>${details.hotels.budget.name}</h4>
                            <p class="price" style="font-weight: bold; color: var(--secondary-color);">${details.hotels.budget.price}</p>
                            <small style="color: var(--gray);">Basic amenities, clean, central</small>
                            <button class="btn btn-primary" style="margin-top: 10px; width: 100%; padding: 8px; font-size: 0.9rem;" onclick="bookHotel('${details.hotels.budget.name}', '${details.hotels.budget.price}')">Book Now</button>
                        </div>
                        <div class="hotel-item">
                            <div class="hotel-type standard">Standard</div>
                            <h4>${details.hotels.standard.name}</h4>
                            <p class="price" style="font-weight: bold; color: var(--secondary-color);">${details.hotels.standard.price}</p>
                            <small style="color: var(--gray);">Pool, breakfast included, AC</small>
                            <button class="btn btn-primary" style="margin-top: 10px; width: 100%; padding: 8px; font-size: 0.9rem;" onclick="bookHotel('${details.hotels.standard.name}', '${details.hotels.standard.price}')">Book Now</button>
                        </div>
                        <div class="hotel-item">
                            <div class="hotel-type luxury">Luxury</div>
                            <h4>${details.hotels.luxury.name}</h4>
                            <p class="price" style="font-weight: bold; color: var(--secondary-color);">${details.hotels.luxury.price}</p>
                            <small style="color: var(--gray);">5-star service, spa, premium views</small>
                            <button class="btn btn-primary" style="margin-top: 10px; width: 100%; padding: 8px; font-size: 0.9rem;" onclick="bookHotel('${details.hotels.luxury.name}', '${details.hotels.luxury.price}')">Book Now</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
};

function generateDestinationDetailsData(title) {
    const isNorth = title.includes('Delhi') || title.includes('Agra') || title.includes('Jaipur') || title.includes('Manali') || title.includes('Ladakh');
    const isSouth = title.includes('Kerala') || title.includes('Karnataka') || title.includes('Tamil Nadu') || title.includes('Gokarna');
    const isBeach = title.includes('Goa') || title.includes('Andaman') || title.includes('Puri');
    
    let food = "Experience a blend of aromatic spices and traditional recipes.";
    let foodItems = ["Local Thali", "Street Chaat", "Masala Chai"];
    let fests = "Celebrates major Indian festivals with local flavors.";
    let culture = "A rich tapestry of history, art, and welcoming locals.";
    
    if (isNorth) {
        food = "Rich, hearty meals cooked in tandoors with generous amounts of butter and cream.";
        foodItems = ["Butter Chicken", "Chole Bhature", "Paneer Tikka"];
        fests = "Diwali, Holi, and local harvest festivals.";
        culture = "Deeply rooted in Mughal and Rajput history with magnificent architecture.";
    } else if (isSouth) {
        food = "Coconut-infused dishes, tangy tamarind flavors, and an array of seafood.";
        foodItems = ["Dosa", "Idli", "Meen Curry (Fish)"];
        fests = "Onam, Pongal, and temple festivals.";
        culture = "Known for classical dance forms, ancient temples, and Dravidian architecture.";
    } else if (isBeach) {
        food = "Fresh catches of the day, coastal spices, and refreshing tropical drinks.";
        foodItems = ["Prawn Curry", "Grilled Fish", "Coconut Water"];
        fests = "Beach carnivals, music festivals, and New Year bashes.";
        culture = "A laid-back, vibrant, and cosmopolitan coastal lifestyle.";
    }
    
    // Randomize hotels slightly based on the name hash to be deterministic per location
    const hash = title.length;
    
    return {
        food,
        foodItems,
        fests,
        culture,
        hotels: {
            budget: { name: `Backpacker's Nest ${title.split(',')[0]}`, price: '₹800 - ₹1,500/night' },
            standard: { name: `City Comfort Inn`, price: '₹2,500 - ₹4,000/night' },
            luxury: { name: `The Grand ${title.split(',')[0]} Palace`, price: '₹10,000+/night' }
        },
        guides: [
            { name: "Rahul Sharma", rating: "4.9", reviews: 120 + hash, languages: "English, Hindi" },
            { name: "Anita Desai", rating: "4.8", reviews: 85 + hash, languages: "English, Local Regional" }
        ]
    };
}

if(closeDestModal) {
    closeDestModal.addEventListener('click', () => {
        destModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
}

function openLightbox(src, alt) {
    if(!lightbox || !lightboxImg || !lightboxCaption) return;
    lightboxImg.src = src;
    lightboxCaption.textContent = alt;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

if(closeLightbox) {
    closeLightbox.addEventListener('click', () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
}

// Close modals on outside click
window.addEventListener('click', (e) => {
    if (destModal && e.target === destModal) {
        destModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    if (lightbox && e.target === lightbox) {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    const bookingModal = document.getElementById('booking-modal');
    if (bookingModal && e.target === bookingModal) {
        bookingModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    const hotelBookingModal = document.getElementById('hotel-booking-modal');
    if (hotelBookingModal && e.target === hotelBookingModal) {
        hotelBookingModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// --- DYNAMIC BOOKING MODAL ---
function createBookingModal() {
    if (document.getElementById('booking-modal')) return;
    const modalHTML = `
        <div id="booking-modal" class="modal">
            <div class="modal-content glass-panel" style="max-width: 700px; width: 90%;">
                <span class="close-modal close-booking">&times;</span>
                <div class="modal-info" style="text-align: center; width: 100%; padding: 30px;">
                    <div id="booking-header">
                        <button id="back-to-modes" class="btn" style="display: none; margin-bottom: 15px; padding: 8px 15px; font-size: 0.9rem;">&larr; Back</button>
                        <h3 id="booking-title" style="margin-bottom: 10px; font-size: 2rem;">Book Tickets</h3>
                        <p id="booking-subtitle" style="margin-bottom: 30px; color: var(--gray);">Choose your preferred mode of travel.</p>
                    </div>
                    
                    <div id="booking-options-container" class="booking-options">
                        <div class="booking-card" onclick="confirmBooking('Train')">
                            <div class="icon">🚆</div>
                            <h4>Train</h4>
                        </div>
                        <div class="booking-card" onclick="confirmBooking('Bus')">
                            <div class="icon">🚌</div>
                            <h4>Bus</h4>
                        </div>
                        <div class="booking-card" onclick="confirmBooking('Car')">
                            <div class="icon">🚗</div>
                            <h4>Cab/Car</h4>
                        </div>
                        <div class="booking-card" onclick="confirmBooking('Airplane')">
                            <div class="icon">✈️</div>
                            <h4>Flight</h4>
                        </div>
                    </div>
                    
                    <div id="schedule-container" style="display: none; text-align: left;">
                        <!-- Schedules will be injected here -->
                    </div>
                    
                    <div id="passenger-form-container" style="display: none; text-align: left;">
                        <form id="passenger-form" class="premium-form">
                            <div class="form-grid">
                                <div class="form-group full-width">
                                    <label for="p-name"><i class="icon">👤</i> Full Name</label>
                                    <input type="text" id="p-name" required placeholder="Enter passenger name">
                                </div>
                                <div class="form-group">
                                    <label for="p-age"><i class="icon">🎂</i> Age</label>
                                    <input type="number" id="p-age" required min="1" max="120" placeholder="Age">
                                </div>
                                <div class="form-group">
                                    <label for="p-gender"><i class="icon">🚻</i> Gender</label>
                                    <select id="p-gender" required style="width: 100%; padding: 12px; border: 1px solid var(--glass-border); border-radius: 8px; background: var(--bg-color); color: var(--text-color);">
                                        <option value="" disabled selected>Select</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                                <div class="form-group">
                                    <label for="p-email"><i class="icon">✉️</i> Email</label>
                                    <input type="email" id="p-email" required placeholder="Email for tickets">
                                </div>
                                <div class="form-group">
                                    <label for="p-phone"><i class="icon">📱</i> Phone</label>
                                    <input type="tel" id="p-phone" required placeholder="Mobile number">
                                </div>
                                <div class="form-group">
                                    <label for="p-date"><i class="icon">📅</i> Date of Travel</label>
                                    <input type="date" id="p-date" required style="width: 100%; padding: 12px; border: 1px solid var(--glass-border); border-radius: 8px; background: var(--bg-color); color: var(--text-color);">
                                </div>
                                <div class="form-group">
                                    <label for="p-tickets"><i class="icon">🎟️</i> Passengers</label>
                                    <input type="number" id="p-tickets" required min="1" max="100" value="1" oninput="calculateTotal()">
                                </div>
                                <div class="form-group full-width" id="seat-selection-group" style="display: none; margin-top: 10px;">
                                    <label><i class="icon">💺</i> Allocated Seats</label>
                                    <div id="allocated-seats" style="padding: 12px; background: rgba(128,128,128,0.1); border-radius: 8px; font-weight: bold; color: var(--primary-color); font-size: 1.1rem;">
                                        Seats will be auto-allocated.
                                    </div>
                                </div>
                            </div>
                            
                            <div class="price-summary-box">
                                <div class="summary-row">
                                    <span>Ticket Price (<span id="summary-provider"></span>):</span>
                                    <strong id="summary-unit-price">₹0</strong>
                                </div>
                                <div class="summary-row total">
                                    <span>Total Amount:</span>
                                    <strong id="summary-total-price">₹0</strong>
                                </div>
                            </div>
                            
                            <button type="submit" class="btn btn-primary w-100 premium-submit">Complete Booking &rarr;</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    const bookingModal = document.getElementById('booking-modal');
    document.querySelector('.close-booking').addEventListener('click', () => {
        bookingModal.classList.remove('active');
        document.body.style.overflow = 'auto';
        setTimeout(resetBookingModal, 300); // Reset after closing animation
    });
    
    document.getElementById('back-to-modes').addEventListener('click', () => {
        // If we are on the form, go back to schedule. If we are on schedule, go back to modes.
        if (document.getElementById('passenger-form-container').style.display === 'block') {
            const type = bookingModal.getAttribute('data-mode') || 'Airplane';
            confirmBooking(type);
        } else {
            resetBookingModal();
        }
    });
    
    document.getElementById('passenger-form').addEventListener('submit', submitFinalBooking);
}

function resetBookingModal() {
    document.getElementById('schedule-container').style.display = 'none';
    document.getElementById('passenger-form-container').style.display = 'none';
    document.getElementById('booking-options-container').style.display = 'flex';
    document.getElementById('back-to-modes').style.display = 'none';
    document.getElementById('booking-subtitle').textContent = 'Choose your preferred mode of travel.';
}

// Mock Schedule Data Generator
function generateScheduleData(mode, destination) {
    const sources = ['New Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata'];
    const randomSource = sources[Math.floor(Math.random() * sources.length)];
    
    // Make sure source isn't the same as destination (naive check)
    let finalSource = randomSource;
    if (destination.includes(randomSource)) {
        finalSource = sources.find(s => !destination.includes(s)) || 'Hyderabad';
    }

    const schedules = [];
    const count = Math.floor(Math.random() * 3) + 2; // 2 to 4 options

    const providers = {
        'Train': ['Rajdhani Express', 'Shatabdi Exp', 'Vande Bharat', 'Duronto Exp'],
        'Bus': ['Volvo AC Sleeper', 'State Transport', 'Garuda Travels', 'Neeta Tours'],
        'Car': ['Uber Intercity', 'Ola Outstation', 'MakeMyTrip Cabs', 'Savaari'],
        'Airplane': ['IndiGo', 'Air India', 'SpiceJet', 'Vistara']
    };

    for (let i = 0; i < count; i++) {
        const providerName = providers[mode][Math.floor(Math.random() * providers[mode].length)];
        
        // Random timings
        const depHour = Math.floor(Math.random() * 24);
        const arrHour = (depHour + Math.floor(Math.random() * 12) + 1) % 24;
        const depStr = `${depHour.toString().padStart(2, '0')}:${(Math.floor(Math.random() * 4)*15).toString().padStart(2, '0')}`;
        const arrStr = `${arrHour.toString().padStart(2, '0')}:${(Math.floor(Math.random() * 4)*15).toString().padStart(2, '0')}`;
        
        // Seats
        let totalSeats = 0;
        if(mode === 'Train') totalSeats = Math.floor(Math.random() * 500) + 300;
        else if(mode === 'Bus') totalSeats = Math.floor(Math.random() * 20) + 30;
        else if(mode === 'Airplane') totalSeats = Math.floor(Math.random() * 100) + 100;
        else if(mode === 'Car') totalSeats = 4;
        
        const bookedSeats = Math.floor(Math.random() * totalSeats);
        const emptySeats = totalSeats - bookedSeats;
        
        // Pricing logic
        let price = 0;
        if(mode === 'Airplane') {
            price = (providerName === 'Air India' || providerName === 'Vistara') ? 8000 : 4500;
            price += Math.floor(Math.random() * 3000);
        } else if(mode === 'Train') {
            price = (providerName === 'Rajdhani Express' || providerName === 'Vande Bharat') ? 3000 : 1500;
            price += Math.floor(Math.random() * 1000);
        } else if(mode === 'Bus') {
            price = (providerName === 'State Transport') ? 800 : 1500;
            price += Math.floor(Math.random() * 500);
        } else if(mode === 'Car') {
            price = (providerName === 'Savaari' || providerName === 'MakeMyTrip Cabs') ? 6000 : 4000;
            price += Math.floor(Math.random() * 2000);
        }

        schedules.push({
            id: `${mode.substring(0,1).toUpperCase()}${Math.floor(Math.random()*1000)}`,
            provider: providerName,
            source: finalSource,
            destination: destination.replace(' Tour', ''),
            departure: depStr,
            arrival: arrStr,
            totalSeats,
            bookedSeats,
            emptySeats,
            price
        });
    }
    return schedules;
}

// --- BOOKING ACTION ---
window.bookPackage = function(title) {
    createBookingModal();
    resetBookingModal(); // Ensure it starts at options
    const bookingModal = document.getElementById('booking-modal');
    const bookingTitle = document.getElementById('booking-title');
    bookingTitle.textContent = `Book: ${title}`;
    // Store title for later use
    bookingModal.setAttribute('data-package', title);
    bookingModal.classList.add('active');
    document.body.style.overflow = 'hidden';
};

window.confirmBooking = function(type) {
    const bookingModal = document.getElementById('booking-modal');
    const title = bookingModal.getAttribute('data-package').replace('Book: ', '');
    bookingModal.setAttribute('data-mode', type);
    
    // Hide options, show schedule
    document.getElementById('booking-options-container').style.display = 'none';
    document.getElementById('passenger-form-container').style.display = 'none';
    document.getElementById('back-to-modes').style.display = 'inline-block';
    document.getElementById('booking-subtitle').textContent = `Available ${type} schedules to ${title.replace(' Tour', '')}`;
    
    const scheduleContainer = document.getElementById('schedule-container');
    scheduleContainer.style.display = 'block';
    
    // Generate and render data
    const schedules = generateScheduleData(type, title);
    
    if (schedules.length === 0) {
        scheduleContainer.innerHTML = '<p style="text-align: center;">No schedules available at the moment.</p>';
        return;
    }
    
    let html = '<div class="schedule-list">';
    schedules.forEach(sch => {
        const fillPercentage = (sch.bookedSeats / sch.totalSeats) * 100;
        let availabilityColor = 'var(--secondary-color)';
        if (fillPercentage > 90) availabilityColor = 'var(--primary-color)';
        else if (fillPercentage > 70) availabilityColor = '#f39c12';
        
        html += `
            <div class="schedule-card" style="animation: fadeIn 0.5s ease forwards;">
                <div class="schedule-header">
                    <h4>${sch.provider} <span class="badge">${sch.id}</span></h4>
                </div>
                <div class="schedule-route">
                    <div class="time-block">
                        <span class="time">${sch.departure}</span>
                        <span class="city">${sch.source}</span>
                    </div>
                    <div class="route-line">
                        <span class="dot"></span>
                        <span class="line"></span>
                        <span class="icon">${type === 'Airplane' ? '✈️' : type === 'Train' ? '🚆' : type === 'Bus' ? '🚌' : '🚗'}</span>
                        <span class="line"></span>
                        <span class="dot"></span>
                    </div>
                    <div class="time-block right">
                        <span class="time">${sch.arrival}</span>
                        <span class="city">${sch.destination}</span>
                    </div>
                </div>
                <div class="schedule-seats">
                    <div class="seat-stats">
                        <span><strong>${sch.emptySeats}</strong> Seats Available</span>
                        <span>(${sch.bookedSeats}/${sch.totalSeats} Booked)</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${fillPercentage}%; background-color: ${availabilityColor}"></div>
                    </div>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 15px;">
                    <div class="price-tag" style="font-size: 1.4rem; font-weight: bold; color: var(--secondary-color);">₹${sch.price.toLocaleString('en-IN')}</div>
                    <button class="btn btn-primary" onclick="bookFinalSeat('${sch.provider}', '${sch.source}', '${sch.destination}', '${sch.departure}', ${sch.price}, ${sch.emptySeats})">Book Seat</button>
                </div>
            </div>
        `;
    });
    html += '</div>';
    
    scheduleContainer.innerHTML = html;
};

window.bookFinalSeat = function(provider, source, dest, time, price, emptySeats) {
    document.getElementById('schedule-container').style.display = 'none';
    document.getElementById('booking-subtitle').textContent = `Enter details for ${provider} at ${time}`;
    document.getElementById('passenger-form-container').style.display = 'block';
    
    // Store current booking details
    const bookingModal = document.getElementById('booking-modal');
    bookingModal.setAttribute('data-provider', provider);
    bookingModal.setAttribute('data-source', source);
    bookingModal.setAttribute('data-dest', dest);
    bookingModal.setAttribute('data-time', time);
    bookingModal.setAttribute('data-price', price);
    bookingModal.setAttribute('data-empty-seats', emptySeats);
    bookingModal.setAttribute('data-base-seat', Math.floor(Math.random() * 20) + 1);
    
    // Update summary box
    document.getElementById('summary-provider').textContent = provider;
    document.getElementById('summary-unit-price').textContent = `₹${price.toLocaleString('en-IN')}`;
    calculateTotal();
};

window.calculateTotal = function() {
    const bookingModal = document.getElementById('booking-modal');
    const price = parseInt(bookingModal.getAttribute('data-price')) || 0;
    const availableSeats = parseInt(bookingModal.getAttribute('data-empty-seats')) || 100;
    const mode = bookingModal.getAttribute('data-mode') || 'Airplane';
    const baseSeat = parseInt(bookingModal.getAttribute('data-base-seat')) || 1;
    
    let tickets = parseInt(document.getElementById('p-tickets').value) || 1;
    
    const total = price * tickets;
    document.getElementById('summary-total-price').textContent = `₹${total.toLocaleString('en-IN')}`;
    
    const seatGroup = document.getElementById('seat-selection-group');
    const allocatedSeatsDiv = document.getElementById('allocated-seats');
    
    if (mode === 'Car') {
        if(seatGroup) seatGroup.style.display = 'none';
    } else {
        if(seatGroup) seatGroup.style.display = 'block';
        if (allocatedSeatsDiv) {
            let actualTickets = Math.min(tickets, availableSeats);
            let allocated = [];
            for(let i=0; i < actualTickets; i++) {
                if(mode === 'Airplane') allocated.push(`${baseSeat + Math.floor(i/6)}${String.fromCharCode(65 + (i%6))}`);
                else if(mode === 'Train') allocated.push(`B1-${baseSeat + i}`);
                else if(mode === 'Bus') allocated.push(`W${baseSeat + i}`);
            }
            if (actualTickets === 0) {
                allocatedSeatsDiv.textContent = "No seats available";
            } else {
                allocatedSeatsDiv.textContent = allocated.join(', ');
            }
        }
    }
};

window.submitFinalBooking = function(e) {
    e.preventDefault();
    const name = document.getElementById('p-name').value;
    const requestedTickets = parseInt(document.getElementById('p-tickets').value) || 1;
    const bookingModal = document.getElementById('booking-modal');
    
    const provider = bookingModal.getAttribute('data-provider');
    const dest = bookingModal.getAttribute('data-dest');
    const mode = bookingModal.getAttribute('data-mode');
    const availableSeats = parseInt(bookingModal.getAttribute('data-empty-seats')) || 0;
    
    let bookedTickets = requestedTickets;
    let rejectedTickets = 0;
    
    if (requestedTickets > availableSeats) {
        bookedTickets = availableSeats;
        rejectedTickets = requestedTickets - availableSeats;
    }
    
    let alertMsg = "";
    if (bookedTickets === 0) {
        alertMsg = `Sorry, no seats available! 0 tickets booked, ${rejectedTickets} rejected.`;
    } else {
        const allocatedSeatsDiv = document.getElementById('allocated-seats');
        let seatsStr = "";
        if (mode !== 'Car' && allocatedSeatsDiv) {
            seatsStr = `\nAllocated Seats: ${allocatedSeatsDiv.textContent}`;
        }
        
        const price = parseInt(bookingModal.getAttribute('data-price')) || 0;
        const total = `₹${(price * bookedTickets).toLocaleString('en-IN')}`;
        
        if (rejectedTickets > 0) {
            alertMsg = `Warning: Only ${availableSeats} seats were available.\n\nSuccessfully booked ${bookedTickets} ticket(s) for ${name} on ${provider} to ${dest}.\n${rejectedTickets} ticket(s) were rejected due to capacity limit.\nTotal paid: ${total}.${seatsStr}`;
        } else {
            alertMsg = `Success! ${bookedTickets} ticket(s) booked for ${name} on ${provider} to ${dest}.\nTotal paid: ${total}.${seatsStr}\nYour confirmation has been sent to your email.`;
        }
    }
    
    alert(alertMsg);
    
    // Reset and close
    document.getElementById('passenger-form').reset();
    if (bookingModal) bookingModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    setTimeout(resetBookingModal, 300);
};

// --- HOTEL BOOKING LOGIC ---
window.bookHotel = function(name, price) {
    createHotelBookingModal();
    const modal = document.getElementById('hotel-booking-modal');
    document.getElementById('hotel-booking-title').textContent = `Book Hotel: ${name}`;
    document.getElementById('hotel-booking-price').textContent = `Total Amount: ${price}`;
    
    // Reset to showing details form
    document.getElementById('hotel-details-form').style.display = 'flex';
    document.getElementById('hotel-payment-options').style.display = 'none';
    document.getElementById('hotel-payment-form').style.display = 'none';
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
};

window.proceedToHotelPayment = function(e) {
    e.preventDefault();
    document.getElementById('hotel-details-form').style.display = 'none';
    document.getElementById('hotel-payment-options').style.display = 'flex';
};

function createHotelBookingModal() {
    if (document.getElementById('hotel-booking-modal')) return;
    const modalHTML = `
        <div id="hotel-booking-modal" class="modal">
            <div class="modal-content glass-panel" style="max-width: 550px; width: 90%; max-height: 90vh; overflow-y: auto;">
                <span class="close-modal close-hotel-booking" onclick="closeHotelBookingModal()">&times;</span>
                <div class="modal-info" style="text-align: center; width: 100%; padding: 30px;">
                    <h3 id="hotel-booking-title" style="margin-bottom: 10px; font-size: 1.8rem;">Book Hotel</h3>
                    <p id="hotel-booking-price" style="margin-bottom: 25px; font-size: 1.2rem; font-weight: bold; color: var(--secondary-color);"></p>
                    
                    <div id="hotel-details-form" style="display: flex; flex-direction: column; text-align: left;">
                        <form id="h-details-form" onsubmit="proceedToHotelPayment(event)" class="premium-form">
                            <div class="form-group full-width" style="margin-bottom: 15px;">
                                <label for="hd-name"><i class="icon">👤</i> Full Name</label>
                                <input type="text" id="hd-name" required placeholder="Enter primary guest name" style="width: 100%; padding: 12px; border-radius: 8px; border: 1px solid var(--glass-border); background: var(--bg-color); color: var(--text-color);">
                            </div>

                            <div class="form-group full-width" style="margin-bottom: 15px;">
                                <label for="hd-email"><i class="icon">✉️</i> Email</label>
                                <input type="email" id="hd-email" required placeholder="Email for confirmation" style="width: 100%; padding: 12px; border-radius: 8px; border: 1px solid var(--glass-border); background: var(--bg-color); color: var(--text-color);">
                            </div>
                            <div class="form-group full-width" style="margin-bottom: 15px;">
                                <label for="hd-mobile"><i class="icon">📱</i> Mobile Number</label>
                                <input type="tel" id="hd-mobile" required placeholder="Mobile number" style="width: 100%; padding: 12px; border-radius: 8px; border: 1px solid var(--glass-border); background: var(--bg-color); color: var(--text-color);">
                            </div>
                            <div class="form-group full-width" style="margin-bottom: 15px;">
                                <label for="hd-people"><i class="icon">👥</i> Number of People</label>
                                <input type="number" id="hd-people" required min="1" max="20" placeholder="Number of guests" style="width: 100%; padding: 12px; border-radius: 8px; border: 1px solid var(--glass-border); background: var(--bg-color); color: var(--text-color);">
                            </div>
                            <div class="form-group full-width" style="margin-bottom: 25px;">
                            <label for="hd-idproof"><i class="icon">📄</i> Govt. ID Proof</label>
                                <input type="file" id="hd-idproof" accept=".pdf" required style="width: 100%; padding: 10px; border-radius: 8px; border: 1px dashed var(--gray); background: var(--bg-color); color: var(--text-color);">
                                <small style="color: var(--gray); display: block; margin-top: 5px;">Upload Aadhar, PAN, or Passport (PDF only)</small>
                            </div>
                            <button type="submit" class="btn btn-primary w-100 premium-submit">Proceed to Payment &rarr;</button>
                        </form>
                    </div>
                    
                    <div id="hotel-payment-options" style="display: none; flex-direction: column; gap: 15px;">
                        <button class="btn" style="padding: 15px; border: 1px solid var(--glass-border); background: rgba(255, 255, 255, 0.05); color: var(--text-color); display: flex; align-items: center; justify-content: center; gap: 10px; font-size: 1.1rem; border-radius: 8px; cursor: pointer; transition: 0.3s;" onmouseover="this.style.borderColor='var(--primary-color)'" onmouseout="this.style.borderColor='var(--glass-border)'" onclick="showHotelPaymentForm('UPI')">
                            <span style="font-size: 1.4rem;">📱</span> Pay with UPI
                        </button>
                        <button class="btn" style="padding: 15px; border: 1px solid var(--glass-border); background: rgba(255, 255, 255, 0.05); color: var(--text-color); display: flex; align-items: center; justify-content: center; gap: 10px; font-size: 1.1rem; border-radius: 8px; cursor: pointer; transition: 0.3s;" onmouseover="this.style.borderColor='var(--primary-color)'" onmouseout="this.style.borderColor='var(--glass-border)'" onclick="showHotelPaymentForm('Credit Card')">
                            <span style="font-size: 1.4rem;">💳</span> Pay with Credit Card
                        </button>
                        <button class="btn" style="padding: 15px; border: 1px solid var(--glass-border); background: rgba(255, 255, 255, 0.05); color: var(--text-color); display: flex; align-items: center; justify-content: center; gap: 10px; font-size: 1.1rem; border-radius: 8px; cursor: pointer; transition: 0.3s;" onmouseover="this.style.borderColor='var(--primary-color)'" onmouseout="this.style.borderColor='var(--glass-border)'" onclick="showHotelPaymentForm('Debit Card')">
                            <span style="font-size: 1.4rem;">🏧</span> Pay with Debit Card
                        </button>
                        <button class="btn" style="padding: 15px; border: 1px solid var(--glass-border); background: rgba(255, 255, 255, 0.05); color: var(--text-color); display: flex; align-items: center; justify-content: center; gap: 10px; font-size: 1.1rem; border-radius: 8px; cursor: pointer; transition: 0.3s;" onmouseover="this.style.borderColor='var(--primary-color)'" onmouseout="this.style.borderColor='var(--glass-border)'" onclick="showHotelPaymentForm('Net Banking')">
                            <span style="font-size: 1.4rem;">🏦</span> Pay with Net Banking
                        </button>
                        <button type="button" class="btn w-100" style="background: transparent; color: var(--text-color); border: 1px solid var(--gray); margin-top: 10px;" onclick="document.getElementById('hotel-payment-options').style.display='none'; document.getElementById('hotel-details-form').style.display='flex';">← Back to Details</button>
                    </div>
                    
                    <div id="hotel-payment-form" style="display: none; text-align: left; margin-top: 10px;">
                        <h4 id="hotel-payment-method-title" style="margin-bottom: 20px; text-align: center; font-size: 1.3rem;">Enter Details</h4>
                        <form id="h-payment-form" onsubmit="submitHotelBooking(event)" class="premium-form">
                            <div class="form-group full-width" style="margin-bottom: 25px;" id="h-dynamic-input-container">
                                <!-- Dynamic Input -->
                            </div>
                            <button type="submit" class="btn btn-primary w-100 premium-submit" style="margin-bottom: 15px;">Confirm Payment</button>
                            <button type="button" class="btn w-100" style="background: transparent; color: var(--text-color); border: 1px solid var(--gray);" onclick="document.getElementById('hotel-payment-form').style.display='none'; document.getElementById('hotel-payment-options').style.display='flex';">← Back to Payment Methods</button>
                        </form>
                    </div>
                    
                    <div id="hotel-booking-success" style="display: none; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 20px;">
                        <div style="font-size: 4rem; color: #2ecc71; margin-bottom: 20px; animation: scaleIn 0.5s ease;">✅</div>
                        <h3 style="color: var(--primary-color); margin-bottom: 15px; font-size: 1.8rem;">Booking Confirmed!</h3>
                        <p id="hotel-success-message" style="margin-bottom: 25px; font-size: 1.1rem; line-height: 1.6; color: var(--text-color);"></p>
                        <button type="button" class="btn btn-primary w-100" onclick="closeHotelBookingModal()">Done</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

window.closeHotelBookingModal = function() {
    const modal = document.getElementById('hotel-booking-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
        
        // Reset form states after animation
        setTimeout(() => {
            document.getElementById('h-details-form').reset();
            document.getElementById('h-payment-form').reset();
            document.getElementById('hotel-booking-success').style.display = 'none';
            document.getElementById('hotel-payment-options').style.display = 'none';
            document.getElementById('hotel-payment-form').style.display = 'none';
            document.getElementById('hotel-details-form').style.display = 'flex';
            document.getElementById('hotel-booking-title').style.display = 'block';
            document.getElementById('hotel-booking-price').style.display = 'block';
        }, 300);
    }
};

window.showHotelPaymentForm = function(method) {
    document.getElementById('hotel-payment-options').style.display = 'none';
    document.getElementById('hotel-payment-form').style.display = 'block';
    document.getElementById('hotel-payment-method-title').textContent = `Enter ${method} Details`;
    
    const container = document.getElementById('h-dynamic-input-container');
    if (method === 'UPI') {
        container.innerHTML = `
            <div style="text-align: center; margin-bottom: 20px;">
                <p style="margin-bottom: 10px; color: var(--text-color);">Scan QR to Pay</p>
                <img src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg" alt="UPI QR" style="width: 150px; height: 150px; border-radius: 10px; border: 1px solid var(--glass-border); background: white; padding: 10px; display: inline-block;">
                <p style="margin-top: 10px; font-weight: bold; color: var(--gray);">OR</p>
            </div>
            <label for="h-method-detail"><i class="icon">📱</i> Enter UPI ID</label>
            <input type="text" id="h-method-detail" required placeholder="username@upi" style="width: 100%; padding: 12px; border-radius: 8px; border: 1px solid var(--glass-border); background: var(--bg-color); color: var(--text-color);">
        `;
    } else {
        container.innerHTML = `
            <label for="h-method-detail"><i class="icon">💳</i> Card / Account Number</label>
            <input type="text" id="h-method-detail" required placeholder="XXXX XXXX XXXX XXXX" style="width: 100%; padding: 12px; border-radius: 8px; border: 1px solid var(--glass-border); background: var(--bg-color); color: var(--text-color);">
        `;
    }
};

window.submitHotelBooking = function(e) {
    e.preventDefault();
    const hotelName = document.getElementById('hotel-booking-title').textContent.replace('Book Hotel: ', '');
    const name = document.getElementById('hd-name').value;
    const people = document.getElementById('hd-people').value;
    const email = document.getElementById('hd-email').value;
    
    // Hide payment form and title, show success screen
    document.getElementById('hotel-payment-form').style.display = 'none';
    document.getElementById('hotel-booking-title').style.display = 'none';
    document.getElementById('hotel-booking-price').style.display = 'none';
    
    const successScreen = document.getElementById('hotel-booking-success');
    successScreen.style.display = 'flex';
    
    document.getElementById('hotel-success-message').innerHTML = `
        Thank you, <strong>${name}</strong>!<br>
        Your hotel booking at <strong>${hotelName}</strong> is confirmed for <strong>${people} guest(s)</strong>.<br><br>
        The booking receipt and details have been sent to your registered email: <strong>${email}</strong>.
    `;
};

// --- FORM VALIDATION ---
if(contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        if (name && email && message) {
            alert(`Thank you, ${name}! Your message has been sent successfully. We will get back to you at ${email} soon.`);
            contactForm.reset();
        }
    });
}

// --- SCROLL ANIMATIONS ---
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: stop observing once animated
                // observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    document.querySelectorAll('.fade-in-up').forEach(el => {
        observer.observe(el);
    });
}

/* =======================================
   NEW FEATURES (Auth, Recommender, Weather)
   ======================================= */

function initializeNewFeatures() {
    initAuth();
    initRecommender();
    initWeather();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeNewFeatures);
} else {
    initializeNewFeatures();
}

// --- AUTHENTICATION LOGIC ---
function initAuth() {
    const authContainer = document.getElementById('auth-container');
    if (!authContainer) return;

    const user = JSON.parse(localStorage.getItem('indiaToursUser'));

    if (user) {
        // User is logged in
        const initials = user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
        authContainer.innerHTML = `
            <div class="user-profile" id="user-profile-btn">
                <div class="profile-icon">${initials}</div>
                <div class="profile-dropdown" id="profile-dropdown">
                    <p style="padding: 10px; margin: 0; border-bottom: 1px solid var(--glass-border); font-weight: bold;">Hi, ${user.name.split(' ')[0]}</p>
                    <button id="logout-btn">Logout</button>
                </div>
            </div>
        `;

        const profileBtn = document.getElementById('user-profile-btn');
        const dropdown = document.getElementById('profile-dropdown');
        
        profileBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdown.classList.toggle('active');
        });

        document.getElementById('logout-btn').addEventListener('click', () => {
            localStorage.removeItem('indiaToursUser');
            location.reload();
        });

        document.addEventListener('click', (e) => {
            if(!profileBtn.contains(e.target) && dropdown.classList.contains('active')) {
                dropdown.classList.remove('active');
            }
        });
    } else {
        // User is not logged in
        authContainer.innerHTML = `<button id="login-btn" class="btn btn-primary" style="padding: 8px 20px; font-size: 0.9rem;">Login</button>`;
        document.getElementById('login-btn').addEventListener('click', openAuthModal);
    }
}

function openAuthModal() {
    if (document.getElementById('auth-modal')) {
        document.getElementById('auth-modal').classList.add('active');
        document.body.style.overflow = 'hidden';
        return;
    }

    const modalHTML = `
        <div id="auth-modal" class="modal active">
            <div class="modal-content glass-panel" style="max-width: 400px; width: 90%;">
                <span class="close-modal close-auth" style="top: 15px; right: 20px;">&times;</span>
                <div class="auth-form-container">
                    <h2 id="auth-title">Login</h2>
                    <form id="auth-form" class="premium-form">
                        <div class="form-group" id="name-group" style="display: none; margin-bottom: 15px;">
                            <label>Full Name</label>
                            <input type="text" id="auth-name" placeholder="Enter your name" style="width: 100%; padding: 12px; border-radius: 8px; border: 1px solid var(--glass-border); background: var(--bg-color); color: var(--text-color);">
                        </div>
                        <div class="form-group" style="margin-bottom: 15px;">
                            <label>Email</label>
                            <input type="email" id="auth-email" required placeholder="Enter your email" style="width: 100%; padding: 12px; border-radius: 8px; border: 1px solid var(--glass-border); background: var(--bg-color); color: var(--text-color);">
                        </div>
                        <div class="form-group" style="margin-bottom: 25px;">
                            <label>Password</label>
                            <input type="password" id="auth-password" required placeholder="Enter your password" style="width: 100%; padding: 12px; border-radius: 8px; border: 1px solid var(--glass-border); background: var(--bg-color); color: var(--text-color);">
                        </div>
                        <button type="submit" class="btn btn-primary w-100" id="auth-submit-btn">Login</button>
                    </form>
                    <p class="toggle-auth">Don't have an account? <span id="toggle-auth-btn">Sign Up</span></p>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);
    document.body.style.overflow = 'hidden';

    const authModal = document.getElementById('auth-modal');
    const authForm = document.getElementById('auth-form');
    const toggleBtn = document.getElementById('toggle-auth-btn');
    const authTitle = document.getElementById('auth-title');
    const nameGroup = document.getElementById('name-group');
    const submitBtn = document.getElementById('auth-submit-btn');

    let isLogin = true;

    document.querySelector('.close-auth').addEventListener('click', () => {
        authModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    const bindToggle = () => {
        const currentToggleBtn = document.getElementById('toggle-auth-btn');
        currentToggleBtn.addEventListener('click', () => {
            isLogin = !isLogin;
            if (isLogin) {
                authTitle.textContent = 'Login';
                nameGroup.style.display = 'none';
                document.getElementById('auth-name').required = false;
                submitBtn.textContent = 'Login';
                currentToggleBtn.parentElement.innerHTML = `Don't have an account? <span id="toggle-auth-btn" style="color: var(--primary-color); cursor: pointer; font-weight: bold;">Sign Up</span>`;
            } else {
                authTitle.textContent = 'Sign Up';
                nameGroup.style.display = 'block';
                document.getElementById('auth-name').required = true;
                submitBtn.textContent = 'Sign Up';
                currentToggleBtn.parentElement.innerHTML = `Already have an account? <span id="toggle-auth-btn" style="color: var(--primary-color); cursor: pointer; font-weight: bold;">Login</span>`;
            }
            bindToggle();
        });
    };
    bindToggle();

    authForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('auth-email').value;
        let name = "User";
        
        if (!isLogin) {
            name = document.getElementById('auth-name').value;
        } else {
            name = email.split('@')[0];
        }

        localStorage.setItem('indiaToursUser', JSON.stringify({ name, email }));
        
        authModal.classList.remove('active');
        document.body.style.overflow = 'auto';
        
        // Reload page to apply navbar changes universally
        location.reload();
    });
}

// --- SEASONAL RECOMMENDER LOGIC ---
function initRecommender() {
    const btn = document.getElementById('get-recommendation-btn');
    const select = document.getElementById('month-select');
    const results = document.getElementById('recommender-results');
    if (!btn || !select || !results) return;

    // Auto-select current month
    const currentMonth = new Date().getMonth() + 1;
    select.value = currentMonth;

    const recommendations = {
        1: { name: "January", places: ["Gulmarg, Kashmir (Skiing)", "Rann of Kutch, Gujarat (Rann Utsav)", "Auli, Uttarakhand"] },
        2: { name: "February", places: ["Goa (Carnival)", "Jaisalmer, Rajasthan (Desert Festival)", "Andaman Islands"] },
        3: { name: "March", places: ["Vrindavan, UP (Holi Festival)", "Rishikesh (Yoga Festival)", "Jaipur, Rajasthan"] },
        4: { name: "April", places: ["Dalhousie, Himachal Pradesh", "Ooty, Tamil Nadu", "Darjeeling, West Bengal"] },
        5: { name: "May", places: ["Manali, Himachal Pradesh", "Spiti Valley", "Munnar, Kerala"] },
        6: { name: "June", places: ["Ladakh (Perfect weather)", "Valley of Flowers, Uttarakhand", "Mount Abu, Rajasthan"] },
        7: { name: "July", places: ["Udaipur, Rajasthan (Monsoon Magic)", "Shillong, Meghalaya", "Lonavala, Maharashtra"] },
        8: { name: "August", places: ["Munnar, Kerala (Neelakurinji)", "Cherrapunji, Meghalaya", "Kodaikanal, Tamil Nadu"] },
        9: { name: "September", places: ["Ziro, Arunachal Pradesh", "Wayanad, Kerala", "Coorg, Karnataka"] },
        10: { name: "October", places: ["Kolkata (Durga Puja)", "Mysore (Dussehra)", "Jodhpur, Rajasthan"] },
        11: { name: "November", places: ["Pushkar, Rajasthan (Camel Fair)", "Varanasi (Dev Deepawali)", "Hampi, Karnataka"] },
        12: { name: "December", places: ["Goa (New Year & Sunburn)", "Manali (White Christmas)", "Rann of Kutch, Gujarat"] }
    };

    btn.addEventListener('click', () => {
        const month = select.value;
        if (!month) {
            alert("Please select a month!");
            return;
        }

        const data = recommendations[month];
        results.innerHTML = `
            <h4>Best Places to Visit in ${data.name}</h4>
            <ul>
                ${data.places.map(place => `<li><strong>${place}</strong> - Perfect seasonal climate and events!</li>`).join('')}
            </ul>
        `;
        results.classList.remove('hidden');
        results.style.animation = 'none';
        setTimeout(() => results.style.animation = 'fadeIn 0.5s ease', 10);
    });
}

// --- WEATHER WIDGET LOGIC ---
function initWeather() {
    const grid = document.getElementById('weather-grid');
    if (!grid) return;

    // Pick 4 random destinations from actual data
    const shuffled = [...destinationsData].sort(() => 0.5 - Math.random());
    const selectedDests = shuffled.slice(0, 4);

    let html = '';
    selectedDests.forEach(dest => {
        // Determine base weather by category
        let baseTemp = 28, range = 8, icons = ['☀️', '⛅', '🌤️'], descArr = ["sunny", "partly cloudy", "clear"];
        
        if (dest.category === 'mountains') {
            baseTemp = 12; range = 10; icons = ['⛅', '❄️', '🏔️']; descArr = ["cool", "snow showers", "breezy"];
        } else if (dest.category === 'beaches') {
            baseTemp = 30; range = 4; icons = ['☀️', '🌴', '🍹']; descArr = ["sunny", "humid", "tropical"];
        } else if (dest.category === 'nature') {
            baseTemp = 22; range = 6; icons = ['⛅', '☁️', '🌦️']; descArr = ["pleasant", "cloudy", "light rain"];
        }

        const temp = baseTemp + Math.floor(Math.random() * range) - Math.floor(range / 2);
        const iconIndex = Math.floor(Math.random() * icons.length);
        const icon = icons[iconIndex];
        const desc = descArr[iconIndex];

        // Format name to display just the primary location
        const shortName = dest.title.split(',')[0];

        html += `
            <div class="weather-card">
                <div class="weather-city">${shortName}</div>
                <div class="weather-icon">${icon}</div>
                <div class="weather-temp">${temp}°C</div>
                <div class="weather-desc">${desc}</div>
            </div>
        `;
    });

    grid.innerHTML = html;
}