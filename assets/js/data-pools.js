window.NAMEGEN_POOLS = {
  regions: {
    in: {
      label: "India (All Regions)",
      country: "India",
      phoneFmt: "+91 90000 #####",
      streets: ["MG Road", "Station Road", "Link Road", "FC Road", "Brigade Road", "Park Street", "Anna Salai", "Civil Lines"],
      subRegions: {
        all: { label: "All India Mix" },
        north: {
          label: "North India",
          male: ["Aarav", "Vihaan", "Reyansh", "Kabir", "Ishaan", "Arjun", "Siddharth", "Raghav", "Karan", "Dev", "Harsh", "Yash", "Nikhil", "Pranav"],
          female: ["Ananya", "Saanvi", "Diya", "Meera", "Priya", "Kavya", "Niharika", "Shruti", "Riya", "Pooja", "Neha", "Kritika", "Simran", "Aditi"],
          unisex: ["Kiran", "Arya", "Noor", "Gagan", "Harpreet", "Jassi", "Sona", "Avni", "Neel", "Shaan"],
          last: ["Sharma", "Verma", "Gupta", "Kapoor", "Malhotra", "Mehta", "Khanna", "Agarwal", "Singh", "Bhatia", "Chopra", "Chauhan"],
          cities: [["New Delhi", "DL", "110001"], ["Jaipur", "RJ", "302001"], ["Lucknow", "UP", "226001"], ["Chandigarh", "CH", "160017"], ["Gurugram", "HR", "122001"]]
        },
        west: {
          label: "West India (Maharashtra / Gujarat)",
          male: ["Atharva", "Vedant", "Omkar", "Rohan", "Soham", "Tanmay", "Mihir", "Parth", "Tejas", "Pratik", "Yuvraj", "Darshan", "Jay", "Shubham"],
          female: ["Gauri", "Sayali", "Mugdha", "Vaishnavi", "Tanvi", "Ketaki", "Maitreyi", "Hetal", "Kinjal", "Mansi", "Nidhi", "Pallavi", "Roshni", "Sneha"],
          unisex: ["Tej", "Kiran", "Chaitanya", "Sagar", "Avani", "Manan", "Rahi", "Sanket"],
          last: ["Deshmukh", "Kulkarni", "Joshi", "Patil", "Pawar", "Gokhale", "Patel", "Shah", "Desai", "Parekh", "Sawant", "Shinde"],
          cities: [["Pune", "MH", "411001"], ["Mumbai", "MH", "400001"], ["Nagpur", "MH", "440001"], ["Ahmedabad", "GJ", "380001"], ["Surat", "GJ", "395003"]]
        },
        south: {
          label: "South India",
          male: ["Karthik", "Vikram", "Aravind", "Praveen", "Surya", "Nithin", "Dinesh", "Harish", "Gautam", "Madhav", "Sanjay", "Varun", "Keshav", "Ajay"],
          female: ["Lakshmi", "Divya", "Keerthi", "Anjali", "Nandini", "Deepika", "Pavithra", "Shreya", "Revathi", "Sowmya", "bhavana", "Nitya", "Varsha", "Meenakshi"],
          unisex: ["Surya", "Harsha", "Kiran", "Sai", "Shashi", "Chandra", "Pavan", "Sindhu"],
          last: ["Iyer", "Nair", "Rao", "Reddy", "Menon", "Subramanian", "Krishnamurthy", "Pillai", "Kulkarni", "Shetty", "Gowda", "Hegde"],
          cities: [["Bengaluru", "KA", "560001"], ["Chennai", "TN", "600001"], ["Hyderabad", "TS", "500001"], ["Kochi", "KL", "682001"], ["Coimbatore", "TN", "641001"]]
        },
        east: {
          label: "East India (Bengal / Odisha)",
          male: ["Subham", "Soumya", "Anirban", "Ritwik", "Arnab", "Debashish", "Sayan", "Mainak", "Biswajit", "Kaustav", "Pratyush", "Indranil"],
          female: ["Anindita", "Poulomi", "Sohini", "Debolina", "Rituparna", "Sraboni", "Taniya", "Ipsita", "Mousumi", "Suchismita", "Madhurima", "Nandita"],
          unisex: ["Soumya", "Sagar", "Piku", "Chayan", "Tithi", "Riju", "Deep"],
          last: ["Banerjee", "Chatterjee", "Mukherjee", "Sen", "Das", "Bose", "Ghosh", "Mohanty", "Patnaik", "Roy", "Sarkar", "Bhattacharya"],
          cities: [["Kolkata", "WB", "700001"], ["Bhubaneswar", "OD", "751001"], ["Patna", "BR", "800001"], ["Guwahati", "AS", "781001"], ["Ranchi", "JH", "834001"]]
        }
      }
    },
    us: {
      label: "United States",
      country: "United States",
      phoneFmt: "+1 (555) 01#-####",
      streets: ["Oak Street", "Maple Avenue", "Cedar Lane", "Pinecrest Drive", "Washington Blvd", "Lincoln Way", "Sunset Ave", "Highland Rd"],
      male: ["Liam", "Noah", "Ethan", "Mason", "Lucas", "logan", "Caleb", "Owen", "Jackson", "Benjamin", "Jack", "Daniel", "Alexander", "Nathan", "Wyatt", "Samuel"],
      female: ["Olivia", "Emma", "Sophia", "Ava", "Charlotte", "Harper", "Amelia", "Evelyn", "Abigail", "Hannah", "Grace", "Chloe", "Natalie", "Claire", "Victoria", "Nora"],
      unisex: ["Jordan", "Taylor", "Morgan", "Riley", "Avery", "Quinn", "Casey", "Rowan", "Sage", "Blair", "Skylar", "Cameron", "Drew", "Reese"],
      last: ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Martinez", "Wilson", "Anderson", "Taylor", "Thomas", "Moore", "Harris", "Clark"],
      cities: [["Austin", "TX", "78701"], ["Seattle", "WA", "98101"], ["Chicago", "IL", "60601"], ["Denver", "CO", "80202"], ["Boston", "MA", "02108"], ["Phoenix", "AZ", "85001"]]
    },
    uk: {
      label: "United Kingdom",
      country: "United Kingdom",
      phoneFmt: "+44 7700 900###",
      streets: ["High Street", "Victoria Road", "Station Road", "King's Way", "Church Lane", "Baker Street", "Mill Lane", "Queen's Crescent"],
      male: ["Oliver", "George", "Arthur", "Harry", "Leo", "Alfie", "Freddie", "Theo", "Oscar", "Charlie", "Callum", "Edward", "Henry", "Toby"],
      female: ["Olivia", "Amelia", "Isla", "Ava", "Poppy", "Freya", "Florence", "Willow", "Evie", "Sienna", "Charlotte", "Daisy", "Phoebe", "Imogen"],
      unisex: ["Charlie", "Jamie", "Robin", "Sam", "Morgan", "Alex", "Jude", "Frankie", "Bailey", "Elliot"],
      last: ["Smith", "Jones", "Taylor", "Brown", "Williams", "Davies", "Evans", "Wilson", "Thomas", "Roberts", "Walker", "Wright", "Hughes", "Bennett"],
      cities: [["London", "LDN", "SW1A 1AA"], ["Manchester", "MAN", "M1 1AE"], ["Bristol", "BRS", "BS1 4DJ"], ["Edinburgh", "EDH", "EH1 1YZ"], ["Leeds", "LDS", "LS1 1UR"]]
    },
    de: {
      label: "Germany",
      country: "Germany",
      phoneFmt: "+49 151 0000####",
      streets: ["Hauptstraße", "Bahnhofstraße", "Schillerstraße", "Goethestraße", "Lindenweg", "Berliner Allee", "Mozartstraße", "Parkweg"],
      male: ["Maximilian", "Lukas", "Felix", "Jonas", "Leon", "Niklas", "Paul", "Tim", "Moritz", "Julian", "Tobias", "Florian", "jan", "Stefan"],
      female: ["Mia", "Hannah", "Emilia", "Sophia", "Clara", "Greta", "Lea", "Lena", "Anna", "Marie", "Laura", "Julia", "Katharina", "Nina"],
      unisex: ["Kim", "Robin", "Sascha", "Alex", "Luca", "Toni", "Mika", "Chris", "Jona", "Dominik"],
      last: ["Müller", "Schmidt", "Schneider", "Fischer", "Weber", "Meyer", "Wagner", "Becker", "Schulz", "Hoffmann", "Schäfer", "Koch", "Richter", "Köhler"],
      cities: [["Berlin", "BE", "10115"], ["Munich", "BY", "80331"], ["Hamburg", "HH", "20095"], ["Frankfurt", "HE", "60311"], ["Cologne", "NW", "50667"]]
    },
    ca: {
      label: "Canada",
      country: "Canada",
      phoneFmt: "+1 (613) 555-01##",
      streets: ["Yonge Street", "King Street", "Maple Drive", "Bayview Ave", "Wellington St", "Saint-Laurent", "Robson Street"],
      male: ["Liam", "Noah", "Lucas", "Benjamin", "William", "Oliver", "Ethan", "Gabriel", "Thomas", "Leo", "Nathan", "Samuel"],
      female: ["Olivia", "Emma", "Charlotte", "Amelia", "Chloe", "Alice", "Maya", "Sophia", "Florence", "Camille", "Claire", "Hannah"],
      unisex: ["Alex", "Charlie", "Jordan", "Morgan", "Riley", "Avery", "Sasha", "Taylor", "Eden", "Noa"],
      last: ["Tremblay", "Gagnon", "Roy", "Smith", "Brown", "Wilson", "Martin", "Lee", "Campbell", "MacDonald", "Bouchard", "Anderson"],
      cities: [["Toronto", "ON", "M5V 2T6"], ["Montreal", "QC", "H2Y 1C6"], ["Vancouver", "BC", "V6B 1A1"], ["Ottawa", "ON", "K1P 1J1"], ["Calgary", "AB", "T2P 1J9"]]
    },
    au: {
      label: "Australia",
      country: "Australia",
      phoneFmt: "+61 491 570 ###",
      streets: ["George Street", "Collins Street", "Pacific Highway", "Flinders Lane", "Victoria Parade", "Macquarie Street"],
      male: ["Oliver", "Noah", "Jack", "William", "Leo", "Henry", "Charlie", "Lachlan", "Cooper", "Harrison", "Liam", "Hugo"],
      female: ["Charlotte", "Olivia", "Amelia", "Isla", "Mia", "Ava", "Grace", "Chloe", "Matilda", "Ruby", "Harper", "Willow"],
      unisex: ["Charlie", "Riley", "Sam", "Jordan", "Taylor", "Jamie", "Bailey", "Morgan", "Darcy", "Jesse"],
      last: ["Smith", "Jones", "Williams", "Brown", "Wilson", "Taylor", "Johnson", "White", "Martin", "Anderson", "Thompson", "Nguyen"],
      cities: [["Sydney", "NSW", "2000"], ["Melbourne", "VIC", "3000"], ["Brisbane", "QLD", "4000"], ["Perth", "WA", "6000"], ["Adelaide", "SA", "5000"]]
    },
    fr: {
      label: "France",
      country: "France",
      phoneFmt: "+33 6 00 00 ## ##",
      streets: ["Rue de la République", "Avenue Victor Hugo", "Rue Pasteur", "Boulevard Voltaire", "Rue Jean Jaurès"],
      male: ["Gabriel", "Léo", "Raphaël", "Arthur", "Louis", "Lucas", "Jules", "Adam", "Hugo", "Maël", "Nathan", "Antoine"],
      female: ["Jade", "Louise", "Emma", "Ambre", "Alice", "Romy", "Anna", "Léna", "Camille", "Chloé", "Juliette", "Léa"],
      unisex: ["Camille", "Sacha", "Dominique", "Claude", "Andrea", "Lou", "Charlie", "Alix"],
      last: ["Martin", "Bernard", "Thomas", "Petit", "Robert", "Richard", "Durand", "Dubois", "Moreau", "Laurent", "Simon", "Lefebvre"],
      cities: [["Paris", "IDF", "75001"], ["Lyon", "ARA", "69001"], ["Marseille", "PAC", "13001"], ["Toulouse", "OCC", "31000"], ["Bordeaux", "NAQ", "33000"]]
    },
    es: {
      label: "Spain",
      country: "Spain",
      phoneFmt: "+34 600 00 ## ##",
      streets: ["Calle Mayor", "Avenida de España", "Paseo del Prado", "Calle Alcalá", "Gran Vía", "Rambla Catalunya"],
      male: ["Mateo", "Hugo", "Martín", "Lucas", "Leo", "Daniel", "Alejandro", "Pablo", "Álvaro", "Adrián", "Diego", "Javier"],
      female: ["Lucía", "Sofía", "Martina", "María", "Julia", "Paula", "Valeria", "Daniela", "Alba", "Carmen", "Elena", "Sara"],
      unisex: ["Alex", "Andrea", "Cruz", "Ariel", "Gael", "Noa", "Sasha"],
      last: ["García", "Rodríguez", "González", "Fernández", "López", "Martínez", "Sánchez", "Pérez", "Gómez", "Martín", "Jiménez", "Ruiz"],
      cities: [["Madrid", "MD", "28001"], ["Barcelona", "CT", "08001"], ["Valencia", "VC", "46001"], ["Seville", "AN", "41001"]]
    },
    br: {
      label: "Brazil",
      country: "Brazil",
      phoneFmt: "+55 (11) 90000-####",
      streets: ["Avenida Paulista", "Rua das Flores", "Avenida Brasil", "Rua Augusta", "Avenida Atlântica"],
      male: ["Miguel", "Arthur", "Gael", "Heitor", "Theo", "Davi", "Gabriel", "Bernardo", "Pedro", "Rafael", "Lucas", "Matheus"],
      female: ["Helena", "Alice", "Laura", "Maria", "Sophia", "Manuela", "Isabella", "Luiza", "Beatriz", "Júlia", "Mariana", "Camila"],
      unisex: ["Ariel", "Cris", "Duda", "Gabi", "Rafa", "Sasha", "Yuri"],
      last: ["Silva", "Santos", "Oliveira", "Souza", "Rodrigues", "Ferreira", "Alves", "Pereira", "Lima", "Gomes", "Costa", "Ribeiro"],
      cities: [["São Paulo", "SP", "01001-000"], ["Rio de Janeiro", "RJ", "20010-000"], ["Belo Horizonte", "MG", "30110-000"], ["Curitiba", "PR", "80010-000"]]
    },
    jp: {
      label: "Japan",
      country: "Japan",
      phoneFmt: "+81 90-0000-####",
      streets: ["Sakura-dori", "Chuo-dori", "Omotesando", "Showa-dori", "Meiji-dori"],
      male: ["Haruto", "Ren", "Minato", "Yuto", "Sora", "Kaito", "Riku", "Hinata", "Kenji", "Takumi", "Daiki", "Shota"],
      female: ["Yui", "Hina", "Aoi", "Sakura", "Mei", "Rio", "Riko", "Akari", "Yuna", "Koharu", "Nanami", "Ayaka"],
      unisex: ["Ren", "Sora", "Hinata", "Haru", "Akira", "Kaede", "Nao", "Makoto", "Jun"],
      last: ["Sato", "Suzuki", "Takahashi", "Tanaka", "Watanabe", "Ito", "Yamamoto", "Nakamura", "Kobayashi", "Kato", "Yoshida", "Yamada"],
      cities: [["Tokyo", "TYO", "100-0001"], ["Osaka", "OSA", "530-0001"], ["Kyoto", "KYO", "600-8001"], ["Yokohama", "YOK", "220-0001"]]
    },
    kr: {
      label: "South Korea",
      country: "South Korea",
      phoneFmt: "+82 10-0000-####",
      streets: ["Gangnam-daero", "Jongno", "Sejong-daero", "Teheran-ro", "Itaewon-ro"],
      male: ["Min-jun", "Seo-jun", "Do-yun", "Si-woo", "Joo-won", "Ha-jun", "Ji-ho", "Hyun-woo", "Tae-hyun", "Jae-won"],
      female: ["Seo-yeon", "Seo-yun", "Ji-woo", "Ha-eun", "Ha-yun", "Min-seo", "Su-bin", "Ji-hye", "Yoo-jin", "Soo-jin"],
      unisex: ["Ji-an", "Ha-neul", "Yoon", "Seo-jin", "Hyun", "Min-kyu", "Si-a"],
      last: ["Kim", "Lee", "Park", "Choi", "Jung", "Kang", "Cho", "Yoon", "Jang", "Lim", "Han", "Shin"],
      cities: [["Seoul", "SEL", "04524"], ["Busan", "PUS", "47545"], ["Incheon", "ICN", "21554"], ["Daegu", "TAE", "41911"]]
    },
    cn: {
      label: "China",
      country: "China",
      phoneFmt: "+86 130 0000 ####",
      streets: ["Nanjing Road", "Chang'an Avenue", "Zhongshan Road", "Huaihai Road", "Renmin Road"],
      male: ["Wei", "Hao", "Jun", "Lei", "Ming", "Zhiyuan", "Jie", "Chen", "Bo", "Yuxuan"],
      female: ["Mei", "Lin", "Jing", "Yuting", "Xinyi", "Yan", "Qing", "Ruoxi", "Fang", "Xiaoyu"],
      unisex: ["An", "Lin", "Chen", "Yu", "Jia", "Rui", "Zhi", "Han"],
      last: ["Wang", "Li", "Zhang", "Liu", "Chen", "Yang", "Huang", "Zhao", "Wu", "Zhou"],
      cities: [["Shanghai", "SH", "200000"], ["Beijing", "BJ", "100000"], ["Shenzhen", "GD", "518000"], ["Chengdu", "SC", "610000"]]
    },
    ar: {
      label: "Arabic / Middle East",
      country: "United Arab Emirates",
      phoneFmt: "+971 50 000 ####",
      streets: ["Al Wasl Road", "Jumeirah Beach Road", "King Fahd Road", "Corniche Road", "Al Olaya Street"],
      male: ["Omar", "Yusuf", "Zayd", "Tariq", "Kareem", "Hassan", "Ibrahim", "Faisal", "Rami", "Nasser", "Salman", "Bilal"],
      female: ["Layla", "Amina", "Noor", "Zainab", "Salma", "Yasmin", "Mariam", "Hana", "Rania", "Farah", "Dana", "Lina"],
      unisex: ["Noor", "Rayan", "Joud", "Shams", "Wissam", "Rida", "Ehsan"],
      last: ["Al-Mansoor", "Hassan", "Farooq", "Haddad", "Khalil", "Nassar", "Mahmoud", "Saleh", "Darwish", "Sabbagh", "Qureshi"],
      cities: [["Dubai", "DXB", "00000"], ["Abu Dhabi", "AUH", "00000"], ["Riyadh", "RUH", "11564"], ["Doha", "DOH", "00000"]]
    },
    it: {
      label: "Italy",
      country: "Italy",
      phoneFmt: "+39 300 000 ####",
      streets: ["Via Roma", "Corso Vittorio Emanuele", "Via Garibaldi", "Via Mazzini", "Via Dante"],
      male: ["Leonardo", "Francesco", "Alessandro", "Lorenzo", "Mattia", "Tommaso", "Andrea", "Matteo", "Marco", "Luca"],
      female: ["Sofia", "Giulia", "Aurora", "Alice", "Ginevra", "Emma", "Giorgia", "Beatrice", "Chiara", "Elena"],
      unisex: ["Andrea", "Celeste", "Gigli", "Luca", "Nicola"],
      last: ["Rossi", "Russo", "Ferrari", "Esposito", "Bianchi", "Romano", "Colombo", "Ricci", "Marino", "Greco"],
      cities: [["Rome", "RM", "00184"], ["Milan", "MI", "20121"], ["Florence", "FI", "50122"], ["Naples", "NA", "80132"]]
    },
    nl: {
      label: "Netherlands",
      country: "Netherlands",
      phoneFmt: "+31 6 0000####",
      streets: ["Keizersgracht", "Kalverstraat", "Damrak", "Coolsingel", "Oudegracht"],
      male: ["Noah", "Sem", "Lucas", "Liam", "Daan", "Levi", "Finn", "Milan", "Bram", "Luuk"],
      female: ["Emma", "Julia", "Mila", "Sophie", "Tess", "Zoë", "Sara", "Noor", "Lotte", "Fleur"],
      unisex: ["Robin", "Sam", "Bo", "Jip", "Noa", "Quinn", "Kris"],
      last: ["De Jong", "Jansen", "De Vries", "Van den Berg", "Van Dijk", "Bakker", "Visser", "Smit", "Meijer", "De Boer"],
      cities: [["Amsterdam", "NH", "1012 JS"], ["Rotterdam", "ZH", "3011 AD"], ["Utrecht", "UT", "3511 AB"], ["Eindhoven", "NB", "5611 AA"]]
    },
    pl: {
      label: "Poland",
      country: "Poland",
      phoneFmt: "+48 500 000 ###",
      streets: ["Marszałkowska", "Krakowskie Przedmieście", "Piotrkowska", "Długa", "Floriańska"],
      male: ["Antoni", "Jan", "Aleksander", "Franciszek", "Nikodem", "Jakub", "Leon", "Stanisław", "Mikołaj", "Piotr"],
      female: ["Zofia", "Zuzanna", "Laura", "Hanna", "Maja", "Julia", "Oliwia", "Alicja", "Lena", "Pola"],
      unisex: ["Alex", "Sasza", "Kuba", "Mika"],
      last: ["Nowak", "Kowalski", "Wiśniewski", "Wójcik", "Kowalczyk", "Kamiński", "Lewandowski", "Zieliński", "Szymański", "Woźniak"],
      cities: [["Warsaw", "MZ", "00-001"], ["Kraków", "MA", "30-001"], ["Wrocław", "DS", "50-001"], ["Gdańsk", "PM", "80-001"]]
    },
    ng: {
      label: "Nigeria",
      country: "Nigeria",
      phoneFmt: "+234 800 000 ####",
      streets: ["Adeola Odeku Street", "Adetokunbo Ademola", "Awolowo Road", "Herbert Macaulay Way", "Ahmadu Bello Way"],
      male: ["Chukwuemeka", "Oluwaseun", "Ibrahim", "Tunde", "Chinedu", "Adebayo", "Kolawole", "Babatunde", "Emeka", "Damilola"],
      female: ["Chidinma", "Amina", "Folake", "Ngozi", "Yemi", "Zainab", "Adaeze", "Funke", "Temilade", "Ifeoma"],
      unisex: ["Tobi", "Dami", "Chidi", "Uche", "Kemi", "Ayo", "Seyi"],
      last: ["Okafor", "Balogun", "Adeyemi", "Ibrahim", "Okonkwo", "Adeleke", "Nwachukwu", "Suleiman", "Olatunji", "Eze"],
      cities: [["Lagos", "LA", "100001"], ["Abuja", "FC", "900001"], ["Port Harcourt", "RI", "500001"], ["Ibadan", "OY", "200001"]]
    },
    id: {
      label: "Indonesia",
      country: "Indonesia",
      phoneFmt: "+62 812-0000-####",
      streets: ["Jalan Sudirman", "Jalan Thamrin", "Jalan Malioboro", "Jalan Asia Afrika", "Jalan Diponegoro"],
      male: ["Aditya", "Bima", "Dimas", "Fajar", "Hendra", "Rizky", "Bayu", "Pratama", "Bagas", "Reza"],
      female: ["Putri", "Ayu", "Dewi", "Sari", "Nadia", "Rina", "Intan", "Lestari", "Citra", "Anisa"],
      unisex: ["Eka", "Dwi", "Tri", "Rizki", "Adi", "Indra", "Bintang"],
      last: ["Wijaya", "Santoso", "Pratama", "Saputra", "Hidayat", "Kusuma", "Nugroho", "Siregar", "Halim", "Gunawan"],
      cities: [["Jakarta", "JK", "10110"], ["Bandung", "JB", "40111"], ["Surabaya", "JI", "60111"], ["Yogyakarta", "YO", "55111"]]
    }
  },
  unisexCatalog: [
    { name: "Rowan", vibe: "Nature", origin: "Celtic / Scottish", meaning: "Rowan tree; red-berried protector", pronouns: "They / Any" },
    { name: "Sage", vibe: "Nature", origin: "Latin", meaning: "Wise & evergreen herb", pronouns: "They / Any" },
    { name: "River", vibe: "Nature", origin: "English", meaning: "Flowing water", pronouns: "They / Any" },
    { name: "Wren", vibe: "Nature", origin: "Old English", meaning: "Small agile songbird", pronouns: "They / Any" },
    { name: "Arden", vibe: "Nature", origin: "English", meaning: "Valley of the eagle", pronouns: "They / Any" },
    { name: "Briar", vibe: "Nature", origin: "English", meaning: "Thorny wild rose", pronouns: "They / Any" },
    { name: "Zephyr", vibe: "Nature", origin: "Greek", meaning: "Gentle west wind", pronouns: "They / Any" },
    { name: "Indigo", vibe: "Nature", origin: "Greek / Indian", meaning: "Deep twilight blue dye", pronouns: "They / Any" },
    { name: "Lark", vibe: "Nature", origin: "English", meaning: "Songbird of the dawn", pronouns: "They / Any" },
    { name: "Avery", vibe: "Modern", origin: "English / French", meaning: "Counselor & wise ruler", pronouns: "They / Any" },
    { name: "Quinn", vibe: "Modern", origin: "Irish", meaning: "Descendant of Conn; wisdom", pronouns: "They / Any" },
    { name: "Jordan", vibe: "Modern", origin: "Hebrew", meaning: "Flowing down", pronouns: "They / Any" },
    { name: "Morgan", vibe: "Classic", origin: "Welsh", meaning: "Sea-born / circling sea", pronouns: "They / Any" },
    { name: "Riley", vibe: "Modern", origin: "Irish / Old English", meaning: "Courageous / rye clearing", pronouns: "They / Any" },
    { name: "Sloan", vibe: "Modern", origin: "Irish", meaning: "Raider / warrior", pronouns: "They / Any" },
    { name: "Vesper", vibe: "Modern", origin: "Latin", meaning: "Evening star", pronouns: "They / Any" },
    { name: "Bellamy", vibe: "Classic", origin: "Old French", meaning: "Fine friend", pronouns: "They / Any" },
    { name: "Ellis", vibe: "Classic", origin: "Welsh / Hebrew", meaning: "Benevolent & kind", pronouns: "They / Any" },
    { name: "Blair", vibe: "Classic", origin: "Scottish", meaning: "Dweller on the plain", pronouns: "They / Any" },
    { name: "Jude", vibe: "Classic", origin: "Latin / Hebrew", meaning: "Praised one", pronouns: "They / Any" },
    { name: "Remy", vibe: "Cross-Cultural", origin: "French", meaning: "Oarsman", pronouns: "They / Any" },
    { name: "Sasha", vibe: "Cross-Cultural", origin: "Slavic / Greek", meaning: "Defender of people", pronouns: "They / Any" },
    { name: "Koa", vibe: "Cross-Cultural", origin: "Hawaiian", meaning: "Brave, fearless tree", pronouns: "They / Any" },
    { name: "Kiran", vibe: "Cross-Cultural", origin: "Sanskrit / Indian", meaning: "Ray of light", pronouns: "They / Any" },
    { name: "Noor", vibe: "Cross-Cultural", origin: "Arabic / South Asian", meaning: "Pure light", pronouns: "They / Any" },
    { name: "Arya", vibe: "Cross-Cultural", origin: "Sanskrit / Persian", meaning: "Noble & honorable", pronouns: "They / Any" },
    { name: "Sora", vibe: "Cross-Cultural", origin: "Japanese", meaning: "Open sky", pronouns: "They / Any" },
    { name: "Haru", vibe: "Cross-Cultural", origin: "Japanese", meaning: "Springtime / clear sunlight", pronouns: "They / Any" },
    { name: "Mika", vibe: "Cross-Cultural", origin: "Japanese / Finnish", meaning: "Beautiful fragrance / gift", pronouns: "They / Any" },
    { name: "Amari", vibe: "Cross-Cultural", origin: "Yoruba / Sanskrit", meaning: "Strength & eternal", pronouns: "They / Any" },
    { name: "Kai", vibe: "Cross-Cultural", origin: "Hawaiian / Frisian", meaning: "Ocean / keeper of keys", pronouns: "They / Any" },
    { name: "Tatum", vibe: "Modern", origin: "Old English", meaning: "Cheerful bringer of joy", pronouns: "They / Any" }
  ]
};
