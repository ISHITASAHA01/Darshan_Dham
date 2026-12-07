type Place = {
    name: string;
    location: string;
    category: string;
};

type Outings = {
    nearby: Place[];
    farther: Place[];
    source: string;
    routeStart?: string;
    mapOnly?: boolean;
};

export const templeOutings: Partial<Record<string, Outings>> = {
    "kedarnath-temple": {
        nearby: [
            { name: "Bhairavnath Temple", location: "Kedarnath, Uttarakhand", category: "Hill shrine" },
            { name: "Gandhi Sarovar", location: "Kedarnath, Uttarakhand", category: "High-altitude trek" },
        ],
        farther: [
            { name: "Gaurikund", location: "Rudraprayag, Uttarakhand", category: "Trek base and hot spring" },
            { name: "Omkareshwar Temple", location: "Ukhimath, Uttarakhand", category: "Winter shrine" },
        ],
        source: "https://uttarakhandtourism.gov.in/public/destination/kedarnath",
        mapOnly: true,
    },
    "somnath-temple": {
        nearby: [
            { name: "Prabhas Patan Museum", location: "Somnath, Gujarat", category: "Museum" },
            { name: "Triveni Sangam", location: "Somnath, Gujarat", category: "River confluence" },
        ],
        farther: [
            { name: "Gir National Park", location: "Sasan Gir, Gujarat", category: "Wildlife" },
            { name: "Diu", location: "Dadra and Nagar Haveli and Daman and Diu", category: "Coastal town" },
        ],
        source: "https://gujarattourism.com/content/dam/gujrattourism/images/travel-itinerary/CLASSIC_TOUR.pdf",
    },
    "jagannath-temple-puri": {
        nearby: [
            { name: "Golden Beach", location: "Puri, Odisha", category: "Beach" },
            { name: "Raghurajpur Craft Village", location: "Puri district, Odisha", category: "Arts and crafts" },
        ],
        farther: [
            { name: "Konark Sun Temple", location: "Konark, Odisha", category: "Heritage site" },
            { name: "Satapada", location: "Chilika Lake, Odisha", category: "Lagoon" },
        ],
        source: "https://odishatourism.gov.in/en/destinations/puri",
    },
    "vaishno-devi-temple": {
        nearby: [
            { name: "Nau Devi Mata Mandir", location: "Katra, Jammu and Kashmir", category: "Shrine near Katra" },
            { name: "Baba Dhansar", location: "Reasi, Jammu and Kashmir", category: "Shrine near Katra" },
        ],
        farther: [
            { name: "Bhimgarh Fort", location: "Reasi, Jammu and Kashmir", category: "Historic fort" },
            { name: "Shiv Khori", location: "Ransoo, Jammu and Kashmir", category: "Cave shrine" },
        ],
        source: "https://reasi.nic.in/tourist-places/",
        routeStart: "Katra Railway Station, Jammu and Kashmir",
    },
    "tirumala-venkateswara-temple": {
        nearby: [
            { name: "Silathoranam", location: "Tirumala, Andhra Pradesh", category: "Natural rock arch" },
            { name: "Akasa Ganga", location: "Tirumala, Andhra Pradesh", category: "Waterfall" },
        ],
        farther: [
            { name: "Chandragiri Fort", location: "Chandragiri, Andhra Pradesh", category: "Historic fort" },
            { name: "Sri Venkateswara Zoological Park", location: "Tirupati, Andhra Pradesh", category: "Zoo" },
        ],
        source: "https://www.incredibleindia.gov.in/en/andhra-pradesh/tirupati/chandragiri-fort",
    },
    "krishna-janmabhoomi-mathura": {
        nearby: [
            { name: "Vishram Ghat", location: "Mathura, Uttar Pradesh", category: "Riverside ghat" },
            { name: "Government Museum", location: "Mathura, Uttar Pradesh", category: "Museum" },
        ],
        farther: [
            { name: "Prem Mandir", location: "Vrindavan, Uttar Pradesh", category: "Temple and gardens" },
            { name: "Kusum Sarovar", location: "Govardhan, Uttar Pradesh", category: "Historic reservoir" },
        ],
        source: "https://mathura.nic.in/home1/",
    },
};
