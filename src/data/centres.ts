// Official Dr. Mohan's Diabetes Specialities Centre Locations (8 States, 52 Centres)

export interface DiabetesCentre {
  title: string;
  slug: string;
  uri: string;
  state: string;
  address: string;
  phone: string;
  email: string;
  facilities: string;
  description: string;
  mapUrl: string;
}

export interface CentreState {
  state: string;
  slug: string;
  uri: string;
  centres: DiabetesCentre[];
}

export const CENTRE_STATES: CentreState[] = [
  {
    "state": "Andhra Pradesh",
    "slug": "andhra-pradesh",
    "uri": "/diabetes-centre-locations/andhra-pradesh/",
    "centres": [
      {
        "title": "Diabetes Centre in Tirupati",
        "slug": "diabetes-centre-in-tirupati",
        "uri": "/diabetes-centre-locations/andhra-pradesh/diabetes-centre-in-tirupati/",
        "state": "Andhra Pradesh",
        "address": "No.23-8-49/12, First Floor\nJayashankar Nagar, Air Bye Pass Road,\nTirupati – 517501\nAndhra Pradesh",
        "phone": "7825888723",
        "email": "appointments-tpt@drmohans.com",
        "facilities": "",
        "description": "",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Tirupati+No.23-8-49/12,+First+Floor+Jayashankar+Nagar,+Air+Bye+Pass+Road,+Tirupati+–+517501+Andhra+Pradesh"
      },
      {
        "title": "Diabetes Centre in Visakhapatnam",
        "slug": "diabetes-centre-in-visakhapatnam",
        "uri": "/diabetes-centre-locations/andhra-pradesh/diabetes-centre-in-visakhapatnam/",
        "state": "Andhra Pradesh",
        "address": "Chakravarthy Palace,\n2nd, 10-1-39/1, C.B.M. Compound,\nBeside MVR Mall, Asilmetta Sampath Vinayaka Road\nVisakhapatnam-530003",
        "phone": "7825888672",
        "email": "appointments-vskp@drmohans.com",
        "facilities": "",
        "description": "",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Visakhapatnam+Chakravarthy+Palace,+2nd,+10-1-39/1,+C.B.M.+Compound,+Beside+MVR+Mall,+Asilmetta+Sampath+Vinayaka+Road+Visakhapatnam-530003"
      },
      {
        "title": "Diabetes Centre in Vijayawada",
        "slug": "diabetes-centre-in-vijayawada",
        "uri": "/diabetes-centre-locations/andhra-pradesh/diabetes-centre-in-vijayawada/",
        "state": "Andhra Pradesh",
        "address": "Door no-40-5-11, Ground Floor\nRajkamal Towers, Tikkle Road\nLabbipet, Vijayawada – 520010",
        "phone": "7825888670",
        "email": "appointments-vij@drmohans.com",
        "facilities": "",
        "description": "",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Vijayawada+Door+no-40-5-11,+Ground+Floor+Rajkamal+Towers,+Tikkle+Road+Labbipet,+Vijayawada+–+520010"
      },
      {
        "title": "Diabetes Centre in Nellore",
        "slug": "diabetes-centre-in-nellore",
        "uri": "/diabetes-centre-locations/andhra-pradesh/diabetes-centre-in-nellore/",
        "state": "Andhra Pradesh",
        "address": "Dr. Mohan’s Diabetes Specialities Centre Pvt.Ltd\nNo.16/3/148, First Floor, Mini Bye Pass Road,\nRamalingapuram, Nellore – 524003",
        "phone": "7825888718",
        "email": "appointments-nlr@drmohans.com",
        "facilities": "",
        "description": "",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Nellore+Dr.+Mohan’s+Diabetes+Specialities+Centre+Pvt.Ltd+No.16/3/148,+First+Floor,+Mini+Bye+Pass+Road,+Ramalingapuram,+Nellore+–+524003"
      },
      {
        "title": "Diabetes Centre in Guntur",
        "slug": "diabetes-centre-in-guntur",
        "uri": "/diabetes-centre-locations/andhra-pradesh/diabetes-centre-in-guntur/",
        "state": "Andhra Pradesh",
        "address": "Dr. Mohan’s Diabetes Specialities Centre Pvt.Ltd\nNo.4-5-56/1A, Ground Floor\nSai Baba Road, Chandramouli Nagar\nVidya Nagar, Guntur – 522007",
        "phone": "7825888730",
        "email": "appointments-gnt@drmohans.com",
        "facilities": "",
        "description": "",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Guntur+Dr.+Mohan’s+Diabetes+Specialities+Centre+Pvt.Ltd+No.4-5-56/1A,+Ground+Floor+Sai+Baba+Road,+Chandramouli+Nagar+Vidya+Nagar,+Guntur+–+522007"
      },
      {
        "title": "Diabetes Centre in Kakinada",
        "slug": "diabetes-centre-in-kakinada",
        "uri": "/diabetes-centre-locations/andhra-pradesh/diabetes-centre-in-kakinada/",
        "state": "Andhra Pradesh",
        "address": "Door No. 2-18-20/1, Plot No. 25P, Second Floor\nMadhava Nagar, Kakinada Pitapuram Road\nBeside Collector Bungalow, opposite District Police Office,\nKakinada -533004, Andhra Pradesh",
        "phone": "7825888701",
        "email": "appointments-kaki@drmohans.com",
        "facilities": "Diabetes Care & Consultation\nDiagnostics & Laboratory Services\nDiabetes Education\nDiabetic Foot Care\nDiet & Nutrition Consultation\nEndocrinology & Multidisciplinary Care\nPediatric Diabetes Care\nWeight Management & Obesity Solutions\nAdvanced Technology (CGM, Insulin Pumps, etc.)\nDiabetic Retinopathy & Eye Care\nPharmacy & Home Delivery\nHome Care Services",
        "description": "Welcome to Dr. Mohan’s Diabetes Specialities Centre – Kakinada Branch\nIf you are searching for the best Diabetes Centre in Kakinada, look no further than Dr. Mohan’s Diabetes Specialities Centre, now proudly serving the people of Kakinada with world-class diabetic care. Led by the highly experienced Dr. Venkata Bhavesh Alluvada, the Kakinada branch offers personalised, evidence-based treatments and compassionate care for all types of diabetes and its complications.\nWhy Choose Dr. Mohan’s Diabete",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Kakinada+Door+No.+2-18-20/1,+Plot+No.+25P,+Second+Floor+Madhava+Nagar,+Kakinada+Pitapuram+Road+Beside+Collector+Bungalow,+opposite+District+Police+Office,+Kakinada+-533004,+Andhra+Pradesh"
      },
      {
        "title": "Diabetes Centre in Kurnool",
        "slug": "diabetes-centre-in-kurnool",
        "uri": "/diabetes-centre-locations/andhra-pradesh/diabetes-centre-in-kurnool/",
        "state": "Andhra Pradesh",
        "address": "46/95, First Floor, Opp-Kurnool Medical College,\nBudhavara Peta Main Road,\nHabeeb Mubarak Nagar,\nKurnool,\nAndhra Pradesh – 518002",
        "phone": "7825888709",
        "email": "appointments-krn@drmohans.com",
        "facilities": "",
        "description": "",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Kurnool+46/95,+First+Floor,+Opp-Kurnool+Medical+College,+Budhavara+Peta+Main+Road,+Habeeb+Mubarak+Nagar,+Kurnool,+Andhra+Pradesh+–+518002"
      },
      {
        "title": "Diabetes Centre in Rajahmundry",
        "slug": "diabetes-centre-in-rajahmundry",
        "uri": "/diabetes-centre-locations/andhra-pradesh/diabetes-centre-in-rajahmundry/",
        "state": "Andhra Pradesh",
        "address": "D.No.78-3-8, First floor, RTC bus Complex,\nRajahmundry – 533 101,\nEast godavari dist,\nAndhra Pradesh",
        "phone": "7825888674",
        "email": "appointments-rjmy@drmohans.com",
        "facilities": "Diabetes Care & Consultation\nDiagnostics & Laboratory Services\nDiabetes Education\nDiabetic Foot Care\nDiet & Nutrition Consultation\nEndocrinology & Multidisciplinary Care\nPediatric Diabetes Care\nWeight Management & Obesity Solutions\nAdvanced Technology (CGM, Insulin Pumps, etc.)\nDiabetic Retinopathy & Eye Care\nPharmacy & Home Delivery\nHome Care Services",
        "description": "Welcome to Dr Mohan’s Diabetes Centre, Rajahmundry\nIf you are searching for a reliable and expert diabetes centre in Rajahmundry, look no further than Dr Mohan’s Diabetes Centre Rajahmundry with world-class diabetic care, personalized treatment plans, and compassionate service, we are proud to be a trusted name for managing diabetes in the East Godavari region.\nWhy Choose Dr. Mohan’s Diabetes Centre Rajahmundry?\nAt Dr. Mohan’s Diabetes Centre in Rajahmundry, we offer comprehensive diabetes manag",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Rajahmundry+D.No.78-3-8,+First+floor,+RTC+bus+Complex,+Rajahmundry+–+533+101,+East+godavari+dist,+Andhra+Pradesh"
      },
      {
        "title": "Diabetes Centre in Kadapa",
        "slug": "diabetes-centre-in-kadapa",
        "uri": "/diabetes-centre-locations/andhra-pradesh/diabetes-centre-in-kadapa/",
        "state": "Andhra Pradesh",
        "address": "Dr. Mohan’s Diabetes Specialities Centre Pvt.Ltd\nNo.42/347-119-1, First Floor, Simhapuri colony,\nChinna Chowk, Kadapa-516001",
        "phone": "7825888720",
        "email": "appointments-kdpa@drmohans.com",
        "facilities": "Diabetes Care & Consultation\nDiagnostics & Laboratory Services\nDiabetes Education\nDiabetic Foot Care\nDiet & Nutrition Consultation\nEndocrinology & Multidisciplinary Care\nPediatric Diabetes Care\nWeight Management & Obesity Solutions\nAdvanced Technology (CGM, Insulin Pumps, etc.)\nDiabetic Retinopathy & Eye Care\nPharmacy & Home Delivery\nHome Care Services",
        "description": "Dr. Mohan’s Diabetes Centre in Kadapa – Expert Diabetes Care Led by Dr. Merugu Santosh\nYour Trusted Diabetes Centre in Kadapa\nLooking for the most reliable diabetes centre in Kadapa? Dr. Mohan’s Diabetes Specialities Centre brings over 30 years of excellence in diabetes care to Kadapa. With advanced diagnostic facilities, comprehensive treatment plans, and a skilled medical team led by Dr. Merugu Santosh, we are committed to helping patients manage diabetes effectively and live healthier lives.",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Kadapa+Dr.+Mohan’s+Diabetes+Specialities+Centre+Pvt.Ltd+No.42/347-119-1,+First+Floor,+Simhapuri+colony,+Chinna+Chowk,+Kadapa-516001"
      },
      {
        "title": "Diabetes Centre in Chittoor",
        "slug": "diabetes-centre-in-chittoor",
        "uri": "/diabetes-centre-locations/andhra-pradesh/diabetes-centre-in-chittoor/",
        "state": "Andhra Pradesh",
        "address": "No.19-565/11, 2nd Floor,\nSouthern Side, “Sai Yashus”\nVellore Road, Chittoor-517001.\nAndhra Pradesh.",
        "phone": "7825888734",
        "email": "appointments-cto@drmohans.com",
        "facilities": "Diabetes Care & Consultation\nDiagnostics & Laboratory Services\nDiabetes Education\nDiabetic Foot Care\nDiet & Nutrition Consultation\nEndocrinology & Multidisciplinary Care\nPediatric Diabetes Care\nWeight Management & Obesity Solutions\nAdvanced Technology (CGM, Insulin Pumps, etc.)\nDiabetic Retinopathy & Eye Care\nPharmacy & Home Delivery\nHome Care Services",
        "description": "Welcome to Dr. Mohan’s Diabetes Specialities Centre – The Leading Diabetes Centre in Chittoor\nIf you are searching for the most advanced and trusted diabetes centre in Chittoor, your search ends here. Dr. Mohan’s Diabetes Specialities Centre in Chittoor is part of India’s largest and most respected diabetes care network, offering personalised treatment, cutting-edge diagnostics, and compassionate support for every stage of diabetes.\nLed by the renowned Dr. V K Chaitanya Kopalle, our Chittoor bra",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Chittoor+No.19-565/11,+2nd+Floor,+Southern+Side,+“Sai+Yashus”+Vellore+Road,+Chittoor-517001.+Andhra+Pradesh."
      }
    ]
  },
  {
    "state": "Karnataka",
    "slug": "karnataka",
    "uri": "/diabetes-centre-locations/karnataka/",
    "centres": [
      {
        "title": "Diabetes Centre in Malleswaram (Bengaluru)",
        "slug": "diabetes-centre-in-malleswaram",
        "uri": "/diabetes-centre-locations/karnataka/diabetes-centre-in-malleswaram/",
        "state": "Karnataka",
        "address": "Rudhra Chambers\nNo.95, 11th Cross Street\n4th Main road, Malleswaram\nBangalore-560003",
        "phone": "7825 888 707",
        "email": "appointments-mall@drmohans.com",
        "facilities": "",
        "description": "",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Malleswaram+(Bengaluru)+Rudhra+Chambers+No.95,+11th+Cross+Street+4th+Main+road,+Malleswaram+Bangalore-560003"
      },
      {
        "title": "Diabetes Centre in JP Nagar (Bengaluru)",
        "slug": "diabetes-centre-in-jp-nagar",
        "uri": "/diabetes-centre-locations/karnataka/diabetes-centre-in-jp-nagar/",
        "state": "Karnataka",
        "address": "No. 455, First Floor, Krishna Plaza,\n9th Cross, 2nd Phase,\nJP Nagar\nBengaluru – 560078",
        "phone": "07825 888 699",
        "email": "appointments-jp@drmohans.com",
        "facilities": "",
        "description": "",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+JP+Nagar+(Bengaluru)+No.+455,+First+Floor,+Krishna+Plaza,+9th+Cross,+2nd+Phase,+JP+Nagar+Bengaluru+–+560078"
      },
      {
        "title": "Diabetes Centre in Indira Nagar (Bengaluru)",
        "slug": "diabetes-centre-in-indira-nagar",
        "uri": "/diabetes-centre-locations/karnataka/diabetes-centre-in-indira-nagar/",
        "state": "Karnataka",
        "address": "No. 1, HAL 2nd Stage\nIndIranagar 100 feet road,\nNear the Domlur flyover,\nBengaluru – 560008",
        "phone": "7825888697",
        "email": "appointments-ban@drmohans.com",
        "facilities": "",
        "description": "",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Indira+Nagar+(Bengaluru)+No.+1,+HAL+2nd+Stage+IndIranagar+100+feet+road,+Near+the+Domlur+flyover,+Bengaluru+–+560008"
      },
      {
        "title": "Diabetes Centre in Basavanagudi (Bengaluru)",
        "slug": "diabetes-centre-in-basavanagudi",
        "uri": "/diabetes-centre-locations/karnataka/diabetes-centre-in-basavanagudi/",
        "state": "Karnataka",
        "address": "G.K. Arcade, No 67,\nBull Temple Road, Basavanagudi,\nGavipuram Extention,\nBangalore – 560004.",
        "phone": "7825888738",
        "email": "appointments-bvg@drmohans.com",
        "facilities": "Diabetes Care & Consultation\nDiagnostics & Laboratory Services\nDiabetes Education\nDiabetic Foot Care\nDiet & Nutrition Consultation\nEndocrinology & Multidisciplinary Care\nPediatric Diabetes Care\nWeight Loss & Obesity Solutions\nGlucometer, CGM, Insulin Pumps\nDiabetic Retinopathy & Eye Care\nPharmacy & Home Delivery\nHome Care Services\nDiabetic Footwear",
        "description": "Dr. Mohan’s  No.1 Diabetes Centre in Basavanagudi\nWelcome to Dr. Mohan’s Diabetes Specialities Centre in Basavanagudi, the leading destination for complete and expert diabetes care in South Bengaluru. If you are searching for a trusted and comprehensive diabetes centre Basavanagudi, your search ends here. Backed by decades of experience and led by a highly qualified medical team, including Dr. Arjun S Kalasapur, our centre is committed to offering world-class treatment for all types of diabetes.",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Basavanagudi+(Bengaluru)+G.K.+Arcade,+No+67,+Bull+Temple+Road,+Basavanagudi,+Gavipuram+Extention,+Bangalore+–+560004."
      },
      {
        "title": "Diabetes Centre in Whitefield (Bengaluru)",
        "slug": "diabetes-centre-in-whitefield",
        "uri": "/diabetes-centre-locations/karnataka/diabetes-centre-in-whitefield/",
        "state": "Karnataka",
        "address": "No.2, Varthur Main Road,\nThubarahalli,\nWhitefield Post,\nBengaluru – 560066",
        "phone": "7825888705",
        "email": "appointments-wfd@drmohans.com",
        "facilities": "",
        "description": "",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Whitefield+(Bengaluru)+No.2,+Varthur+Main+Road,+Thubarahalli,+Whitefield+Post,+Bengaluru+–+560066"
      }
    ]
  },
  {
    "state": "Kerala",
    "slug": "kerala",
    "uri": "/diabetes-centre-locations/kerala/",
    "centres": [
      {
        "title": "Diabetes Centre in Calicut",
        "slug": "diabetes-centre-in-calicut",
        "uri": "/diabetes-centre-locations/kerala/diabetes-centre-in-calicut/",
        "state": "Kerala",
        "address": "Door No.11, Cherooty Road,\n2nd Floor, C H Flyover Vellayil,\nNagaram Village, Kozhikode Taluk & Dist.\nKerala – 673032",
        "phone": "7825888727, 7530012227",
        "email": "appointments-clt@drmohans.com",
        "facilities": "Diabetes Care & Consultation\nDiagnostics & Laboratory Services\nDiabetes Education\nDiabetic Foot Care\nDiet & Nutrition Consultation\nEndocrinology & Multidisciplinary Care\nPediatric Diabetes Care\nWeight Loss & Obesity Solutions\nGlucometer, CGM, Insulin Pumps\nDiabetic Retinopathy & Eye Care\nPharmacy & Home Delivery\nHome Care Services\nDiabetic Footwear",
        "description": "Dr Mohan’s Diabetes Specialities Centre – Calicut Branch\nYour Trusted Diabetes Centre in Calicut Bringing World-Class Care to Kozhikode\nDr Mohan’s Diabetes Specialities Centre, one of India’s most trusted names in diabetes care, proudly extends its legacy to North Kerala with its state-of-the-art Diabetes Centre in Calicut (Kozhikode). As a pioneer in comprehensive diabetes management, the centre stands as a beacon of hope for people living with diabetes and related metabolic disorders.\nWith dec",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Calicut+Door+No.11,+Cherooty+Road,+2nd+Floor,+C+H+Flyover+Vellayil,+Nagaram+Village,+Kozhikode+Taluk+&+Dist.+Kerala+–+673032"
      },
      {
        "title": "Diabetes Centre in Thiruvananthapuram",
        "slug": "diabetes-centre-in-thiruvananthapuram",
        "uri": "/diabetes-centre-locations/kerala/diabetes-centre-in-thiruvananthapuram/",
        "state": "Kerala",
        "address": "TC No.3/1914-4/5, 2nd Floor,\nDaniels Tower,\nM.G. Road, Pattom Post,\nThiruvananthapuram-695004",
        "phone": "07825 888 691",
        "email": "appointments-trv@drmohans.com",
        "facilities": "Diabetes Care & Consultation\nDiagnostics & Laboratory Services\nDiabetes Education\nDiabetic Foot Care\nDiet & Nutrition Consultation\nEndocrinology & Multidisciplinary Care\nPediatric Diabetes Care\nWeight Loss & Obesity Solutions\nGlucometer, CGM, Insulin Pumps\nDiabetic Retinopathy & Eye Care\nPharmacy & Home Delivery\nHome Care Services\nDiabetic Footwear",
        "description": "Dr Mohan’s Diabetes Specialities Centre – Thiruvananthapuram\nTrusted Diabetes Centre in Thiruvananthapuram for Complete Diabetes Care\nIf you’re looking for the most trusted Diabetes Centre in Thiruvananthapuram (Tirvandrum), your search ends here. Dr Mohan’s Diabetes Specialities Centre brings its nationally recognised expertise and compassionate approach to Kerala’s capital city. With decades of excellence in diabetes research, diagnosis, and treatment, our Thiruvananthapuram branch provides ho",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Thiruvananthapuram+TC+No.3/1914-4/5,+2nd+Floor,+Daniels+Tower,+M.G.+Road,+Pattom+Post,+Thiruvananthapuram-695004"
      }
    ]
  },
  {
    "state": "Odisha",
    "slug": "odisha",
    "uri": "/diabetes-centre-locations/odisha/",
    "centres": [
      {
        "title": "Diabetes Centre in Bhubaneswar",
        "slug": "diabetes-centre-in-bhubaneswar",
        "uri": "/diabetes-centre-locations/odisha/diabetes-centre-in-bhubaneswar/",
        "state": "Odisha",
        "address": "Crescent Tower,\n3rd & 4th floor, Plot No: 476 & 477,\nBomikhal, Bhubaneswar, Odisha 751010",
        "phone": "07825 888 711, 9776848279, 0674-2549268 / 269 / 369",
        "email": "appointments-bhu@drmohans.com",
        "facilities": "",
        "description": "",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Bhubaneswar+Crescent+Tower,+3rd+&+4th+floor,+Plot+No:+476+&+477,+Bomikhal,+Bhubaneswar,+Odisha+751010"
      }
    ]
  },
  {
    "state": "Puducherry",
    "slug": "puducherry",
    "uri": "/diabetes-centre-locations/puducherry/",
    "centres": [
      {
        "title": "Diabetes Centre in Puducherry",
        "slug": "diabetes-centre-in-puducherry",
        "uri": "/diabetes-centre-locations/puducherry/diabetes-centre-in-puducherry/",
        "state": "Puducherry",
        "address": "Akchaya Plaza\nNo.192, Kamaraj Salai,\nPuducherry – 605013",
        "phone": "07825 888 695",
        "email": "drmohans-pondy@drmohans.com",
        "facilities": "Diabetes Care & Consultation\nDiagnostics & Laboratory Services\nDiabetes Education\nDiabetic Foot Care\nDiet & Nutrition Consultation\nEndocrinology & Multidisciplinary Care\nPediatric Diabetes Care\nWeight Management & Obesity Solutions\nAdvanced Technology (CGM, Insulin Pumps, etc.)\nDiabetic Retinopathy & Eye Care\nPharmacy & Home Delivery\nHome Care Services",
        "description": "Welcome to Dr. Mohan’s Diabetes Centre in Puducherry\nLooking for a trusted and comprehensive diabetes centre in Puducherry? Dr. Mohan’s Diabetes Specialities Centre in Puducherry offers world-class diabetes care, combining advanced medical technology, highly experienced doctors, and personalised patient care. We are proud to bring our legacy of excellence in diabetes management to the beautiful city of Puducherry under the leadership of Dr. Vinod Kumar G R, one of the region’s most trusted diabe",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Puducherry+Akchaya+Plaza+No.192,+Kamaraj+Salai,+Puducherry+–+605013"
      }
    ]
  },
  {
    "state": "Tamil Nadu",
    "slug": "tamil-nadu",
    "uri": "/diabetes-centre-locations/tamil-nadu/",
    "centres": [
      {
        "title": "Diabetes Centre in Krishnagiri",
        "slug": "diabetes-centre-in-krishnagiri",
        "uri": "/diabetes-centre-locations/tamil-nadu/diabetes-centre-in-krishnagiri/",
        "state": "Tamil Nadu",
        "address": "Manimekalai Tower,\nHIG 84, 1st Phase,\nTNHB, Rayakottai Road,\nKattiganapalli,\nKrishnagiri – 635 001",
        "phone": "7825888732",
        "email": "appointments-gop@drmohans.com",
        "facilities": "",
        "description": "Diabetes Centre in Krishnagiri Dr. Mohan’s Diabetes Specialities Centre\nAre you searching for the most trusted and comprehensive diabetes centre in Krishnagiri? Welcome to Dr. Mohan’s Diabetes Specialities Centre, your onestop destination for worldclass diabetes care, personalised treatment, and compassionate support. Our Krishnagiri branch is committed to improving lives through advanced diabetes management and prevention.\nWhy Choose Dr. Mohan’s Best Diabetes Centre in Krishnagiri?\nAt Dr. Mohan",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Krishnagiri+Manimekalai+Tower,+HIG+84,+1st+Phase,+TNHB,+Rayakottai+Road,+Kattiganapalli,+Krishnagiri+–+635+001"
      },
      {
        "title": "Dr Mohan’s Labs Vilankurichi Road",
        "slug": "blood-test-lab-vilankurichi-road",
        "uri": "/diabetes-centre-locations/tamil-nadu/blood-test-lab-vilankurichi-road/",
        "state": "Tamil Nadu",
        "address": "190/1A, First Floor, Gandhi Street,\nVilankurichi Road, Coimbatore – 641035",
        "phone": "7539964222, 9677188888",
        "email": "vilankurichi@drmohans.com",
        "facilities": "",
        "description": "Blood Test Lab in Vilankurichi Road, Coimbatore | Dr. Mohan’s Labs\nSearching for the best blood test lab in Vilankurichi Road, Coimbatore? Dr. Mohan’s Labs is a trusted diagnostic laboratory offering all types of blood tests with accurate reports, hygienic sample collection, and fast service.\nWhether you need a routine health check-up, diabetes test, thyroid test, cholesterol test, vitamin test, or a complete body check-up, our experienced laboratory team ensures a smooth and hassle-free experie",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Dr+Mohan’s+Labs+Vilankurichi+Road+190/1A,+First+Floor,+Gandhi+Street,+Vilankurichi+Road,+Coimbatore+–+641035"
      },
      {
        "title": "Diabetes Centre in Karur",
        "slug": "diabetes-centre-in-karur",
        "uri": "/diabetes-centre-locations/tamil-nadu/diabetes-centre-in-karur/",
        "state": "Tamil Nadu",
        "address": "Ground Floor, Mylan Towers, Double Tank Rd, Tamil Nadu Housing Board Colony, Gandhigramam, Karur, Tamil Nadu 639004",
        "phone": "7825888740",
        "email": "appointments-krr@drmohans.com",
        "facilities": "",
        "description": "",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Karur+Ground+Floor,+Mylan+Towers,+Double+Tank+Rd,+Tamil+Nadu+Housing+Board+Colony,+Gandhigramam,+Karur,+Tamil+Nadu+639004"
      },
      {
        "title": "Diabetes Centre in Kanchipuram",
        "slug": "diabetes-centre-in-kanchipuram",
        "uri": "/diabetes-centre-locations/tamil-nadu/diabetes-centre-in-kanchipuram/",
        "state": "Tamil Nadu",
        "address": "Vilakadi Koil Street, Near Rangaswamy Kulam,\nChinna Kanchipuram,\nKanchipuram – 631501",
        "phone": "078258 88649",
        "email": "appointments-khpm@drmohans,com",
        "facilities": "Diabetes Care & Consultation\nDiagnostics & Laboratory Services\nDiabetes Education\nDiabetic Foot Care\nDiet & Nutrition Consultation\nEndocrinology & Multidisciplinary Care\nPediatric Diabetes Care\nWeight Management & Obesity Solutions\nAdvanced Technology (CGM, Insulin Pumps, etc.)\nDiabetic Retinopathy & Eye Care\nPharmacy & Home Delivery\nHome Care Services",
        "description": "No.1 Diabetes Centre in Kanchipuram – Dr. Mohan’s Diabetes Specialities Centre\nAre you searching for the most trusted and comprehensive diabetes centre in Kanchipuram? Welcome to Dr. Mohan’s Diabetes Specialities Centre, your one-stop destination for world-class diabetes care, personalised treatment, and compassionate support. Led by renowned diabetologist Dr. K Aravinth, our Kanchipuram branch is committed to improving lives through advanced diabetes management and prevention.\nWhy Choose Dr. Mo",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Kanchipuram+Vilakadi+Koil+Street,+Near+Rangaswamy+Kulam,+Chinna+Kanchipuram,+Kanchipuram+–+631501"
      },
      {
        "title": "Diabetes Centre in Tiruchirappalli (Trichy)",
        "slug": "diabetes-centre-in-tiruchirappalli",
        "uri": "/diabetes-centre-locations/tamil-nadu/diabetes-centre-in-tiruchirappalli/",
        "state": "Tamil Nadu",
        "address": "No.9B, Roja Street,\nAnnamalai Nagar,\nKarur Bye Pass Road, Trichy – 620018.",
        "phone": "07825 888 715",
        "email": "appointments-tri@drmohans.com",
        "facilities": "Diabetes Care & Consultation\nDiagnostics & Laboratory Services\nDiabetes Education\nDiabetic Foot Care\nDiet & Nutrition Consultation\nEndocrinology & Multidisciplinary Care\nPediatric Diabetes Care\nWeight Loss & Obesity Solutions\nGlucometer, CGM, Insulin Pumps\nDiabetic Retinopathy & Eye Care\nPharmacy & Home Delivery\nHome Care Services\nDiabetic Footwear",
        "description": "Welcome to the Leading Diabetes Centre Trichy – Dr. Mohan’s Diabetes Specialities Centre\nIf you’re searching for the best diabetes centre in Trichy, look no further than Dr. Mohan’s Diabetes Specialities Centre. Our Trichy branch is dedicated to delivering world-class diabetes care under the guidance of Dr. Saravanan K, a highly experienced diabetologist committed to improving the lives of people with diabetes.\nAs part of the renowned Dr. Mohan’s Group, our diabetes centre in Trichy offers advan",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Tiruchirappalli+(Trichy)+No.9B,+Roja+Street,+Annamalai+Nagar,+Karur+Bye+Pass+Road,+Trichy+–+620018."
      },
      {
        "title": "Diabetes Centre in Tirupur",
        "slug": "diabetes-centre-in-tiruppur",
        "uri": "/diabetes-centre-locations/tamil-nadu/diabetes-centre-in-tiruppur/",
        "state": "Tamil Nadu",
        "address": "No.311/4, First Floor, Avinashi Road\nPark Avenue, Kumar Nagar,\nTirupur – 641603",
        "phone": "078258 88725",
        "email": "appointments-tup@drmohans.com",
        "facilities": "Diabetes Care & Consultation\nDiagnostics & Laboratory Services\nDiabetes Education\nDiabetic Foot Care\nDiet & Nutrition Consultation\nEndocrinology & Multidisciplinary Care\nPediatric Diabetes Care\nWeight Loss & Obesity Solutions\nGlucometer, CGM, Insulin Pumps\nDiabetic Retinopathy & Eye Care\nPharmacy & Home Delivery\nHome Care Services\nDiabetic Footwear",
        "description": "Dr. Mohan’s Diabetes Centre, Tiruppur – Expert Diabetes Care You Can Trust\nWelcome to Dr. Mohan’s Diabetes Specialities Centre, Tiruppur, your one-stop destination for comprehensive and specialised diabetes care. As a part of India’s leading chain of diabetes hospitals, our diabetes centre in Tiruppur is committed to providing advanced treatment, personalised care, and education to help you manage diabetes effectively.\nIf you are looking for a trusted diabetes centre in Tiruppur, you have come t",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Tirupur+No.311/4,+First+Floor,+Avinashi+Road+Park+Avenue,+Kumar+Nagar,+Tirupur+–+641603"
      },
      {
        "title": "Diabetes Centre in Erode",
        "slug": "diabetes-centre-in-erode",
        "uri": "/diabetes-centre-locations/tamil-nadu/diabetes-centre-in-erode/",
        "state": "Tamil Nadu",
        "address": "374/6, First Floor,\nPerundurai Road,\nErode-638011",
        "phone": "07825 888 668",
        "email": "appointments-erod@drmohans.com",
        "facilities": "Diabetes Care & Consultation\nDiagnostics & Laboratory Services\nDiabetes Education\nDiabetic Foot Care\nDiet & Nutrition Consultation\nEndocrinology & Multidisciplinary Care\nPediatric Diabetes Care\nWeight Loss & Obesity Solutions\nGlucometer, CGM, Insulin Pumps\nDiabetic Retinopathy & Eye Care\nPharmacy & Home Delivery\nHome Care Services\nDiabetic Footwear",
        "description": "Dr. Mohan’s Diabetes Centre in Erode – Your Trusted Partner in Diabetes Care\nWelcome to Dr. Mohan’s Diabetes Centre in Erode, a state-of-the-art facility dedicated to the comprehensive care and management of diabetes and its complications. As part of the renowned Dr. Mohan’s Group, our Erode centre continues the legacy of excellence in diabetes care with world-class infrastructure, advanced diagnostics, and personalised treatment.\nUnder the expert guidance of Dr. K M Jeedhanderan, our centre off",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Erode+374/6,+First+Floor,+Perundurai+Road,+Erode-638011"
      },
      {
        "title": "Diabetes Centre in Thoothukudi",
        "slug": "diabetes-centre-in-thoothukudi",
        "uri": "/diabetes-centre-locations/tamil-nadu/diabetes-centre-in-thoothukudi/",
        "state": "Tamil Nadu",
        "address": "No.38, Jayaraj Road,\nMeenakshipuram West Street,\nThoothukudi-628002",
        "phone": "07825 888 663",
        "email": "appointments-ttn@drmohans.com",
        "facilities": "Diabetes Care & Consultation\nDiagnostics & Laboratory Services\nDiabetes Education\nDiabetic Foot Care\nDiet & Nutrition Consultation\nEndocrinology & Multidisciplinary Care\nPediatric Diabetes Care\nWeight Management & Obesity Solutions\nAdvanced Technology (CGM, Insulin Pumps, etc.)\nDiabetic Retinopathy & Eye Care\nPharmacy & Home Delivery\nHome Care Services",
        "description": "Dr. Mohan’s – Trusted Diabetes Centre Thoothukudi\nWelcome to Dr. Mohan’s Diabetes Specialities Centre in Thoothukudi, the region’s most trusted destination for advanced and comprehensive diabetes care. If you are looking for a reputed diabetes centre in Thoothukudi, Dr. Mohan’s offers the perfect blend of experience, technology, and compassion to help you lead a healthier life. Our centre is led by Dr. Juliet Fernando, a renowned diabetologist who has dedicated her career to helping patients man",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Thoothukudi+No.38,+Jayaraj+Road,+Meenakshipuram+West+Street,+Thoothukudi-628002"
      },
      {
        "title": "Diabetes Centre in Thanjavur",
        "slug": "diabetes-centre-in-thanjavur",
        "uri": "/diabetes-centre-locations/tamil-nadu/diabetes-centre-in-thanjavur/",
        "state": "Tamil Nadu",
        "address": "No:12,Karups Nagar,\nTrichy Main Road,\nThanjavur-613005",
        "phone": "7825 888 661",
        "email": "appointments-tj@drmohans.com",
        "facilities": "Diabetes Care & Consultation\nDiagnostics & Laboratory Services\nDiabetes Education\nDiabetic Foot Care\nDiet & Nutrition Consultation\nEndocrinology & Multidisciplinary Care\nPediatric Diabetes Care\nWeight Management & Obesity Solutions\nAdvanced Technology (CGM, Insulin Pumps, etc.)\nDiabetic Retinopathy & Eye Care\nPharmacy & Home Delivery\nHome Care Services",
        "description": "Welcome to the Leading Diabetes Centre in Thanjavur – Dr. Mohan’s Diabetes Specialities Centre\nIf you are searching for the most trusted diabetes centre in Thanjavur, look no further than Dr. Mohan’s Diabetes Specialities Centre. Renowned across India for our patient-centric care, evidence-based treatment protocols, and advanced diabetes management, our Thanjavur branch stands as a beacon of hope for people living with diabetes in the region.\nLed by the experienced Dr. Killivalavan D, our diabet",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Thanjavur+No:12,Karups+Nagar,+Trichy+Main+Road,+Thanjavur-613005"
      },
      {
        "title": "Diabetes Centre in Vellore",
        "slug": "diabetes-centre-in-vellore",
        "uri": "/diabetes-centre-locations/tamil-nadu/diabetes-centre-in-vellore/",
        "state": "Tamil Nadu",
        "address": "Anjanadhri Nilayam, A2/215, First Floor,\n10th East Main Road,\nGandhi Nagar,\nVellore, Tamil Nadu.",
        "phone": "7825 888 651",
        "email": "drmohans-vel@drmohans.com",
        "facilities": "Diabetes Care & Consultation\nDiagnostics & Laboratory Services\nDiabetes Education\nDiabetic Foot Care\nDiet & Nutrition Consultation\nEndocrinology & Multidisciplinary Care\nPediatric Diabetes Care\nWeight Management & Obesity Solutions\nAdvanced Technology (CGM, Insulin Pumps, etc.)\nDiabetic Retinopathy & Eye Care\nPharmacy & Home Delivery\nHome Care Services",
        "description": "Dr. Mohan’s Diabetes Specialities Centre – The Leading Diabetes Centre in Vellore\nIf you’re searching for the most trusted diabetes centre in Vellore, look no further than Dr. Mohan’s Diabetes Specialities Centre. With decades of excellence in diabetes care and a strong legacy in diabetes research and prevention, our Vellore branch continues this tradition under the expert guidance of Dr. Sudhakar M, one of the leading diabetologists in the region.\nWhy Choose Dr. Mohan’s Diabetes Centre in Vello",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Vellore+Anjanadhri+Nilayam,+A2/215,+First+Floor,+10th+East+Main+Road,+Gandhi+Nagar,+Vellore,+Tamil+Nadu."
      },
      {
        "title": "Diabetes Centre in Salem",
        "slug": "diabetes-centre-in-salem",
        "uri": "/diabetes-centre-locations/tamil-nadu/diabetes-centre-in-salem/",
        "state": "Tamil Nadu",
        "address": "Sri Vaari Shopping Mall, Second Floor,\n2/91, New Bus Stand Main Road,\nMeyyanur, Salem 636004. Tamil Nadu",
        "phone": "07825 888 665",
        "email": "appointments-salm@drmohans.com",
        "facilities": "Diabetes Care & Consultation\nDiagnostics & Laboratory Services\nDiabetes Education\nDiabetic Foot Care\nDiet & Nutrition Consultation\nEndocrinology & Multidisciplinary Care\nPediatric Diabetes Care\nWeight Management & Obesity Solutions\nAdvanced Technology (CGM, Insulin Pumps, etc.)\nDiabetic Retinopathy & Eye Care\nPharmacy & Home Delivery\nHome Care Services",
        "description": "Dr. Mohan’s Diabetes Centre in Salem – Expert Diabetes Care by Dr. E Vidya\nLeading Diabetes Centre in Salem\nIf you are searching for the best diabetes centre in Salem, look no further than Dr. Mohan’s Diabetes Specialities Centre. Located in the heart of Salem, our state-of-the-art facility is dedicated to providing world-class care for diabetes and related complications. Headed by the highly experienced Dr. E Vidya, our Salem branch ensures that every patient receives personalized, evidence-bas",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Salem+Sri+Vaari+Shopping+Mall,+Second+Floor,+2/91,+New+Bus+Stand+Main+Road,+Meyyanur,+Salem+636004.+Tamil+Nadu"
      },
      {
        "title": "Diabetes Centre in Madurai",
        "slug": "diabetes-centre-in-madurai",
        "uri": "/diabetes-centre-locations/tamil-nadu/diabetes-centre-in-madurai/",
        "state": "Tamil Nadu",
        "address": "Vikashini Building, Plot No.760,\n3rd Floor,west Main Road\n(80 Feet Road) Anna Nagar,\nMadurai – 625020",
        "phone": "07825 888 659",
        "email": "appointments-mdu@drmohans.com",
        "facilities": "Diabetes Care & Consultation\nDiagnostics & Laboratory Services\nDiabetes Education\nDiabetic Foot Care\nDiet & Nutrition Consultation\nEndocrinology & Multidisciplinary Care\nPediatric Diabetes Care\nWeight Management & Obesity Solutions\nAdvanced Technology (CGM, Insulin Pumps, etc.)\nDiabetic Retinopathy & Eye Care\nPharmacy & Home Delivery\nHome Care Services",
        "description": "Welcome to Dr. Mohan’s Diabetes Specialities Centre – The Leading Diabetes Centre in Madurai\nAt Dr. Mohan’s Diabetes Specialities Centre in Madurai, we are committed to providing world-class diabetes care with a patient-centric approach. With decades of expertise in diabetes management, our center is equipped with cutting-edge technology and a team of highly skilled doctors, diabetologists, dietitians, and diabetes educators to help patients lead healthier lives.\nWhy Choose Us?\n✔ Expert Diabetol",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Madurai+Vikashini+Building,+Plot+No.760,+3rd+Floor,west+Main+Road+(80+Feet+Road)+Anna+Nagar,+Madurai+–+625020"
      },
      {
        "title": "Diabetes Centre in Coimbatore",
        "slug": "diabetes-centre-in-coimbatore",
        "uri": "/diabetes-centre-locations/tamil-nadu/diabetes-centre-in-coimbatore/",
        "state": "Tamil Nadu",
        "address": "3rd Floor, 108/5,\nSrivari Gokul Towers,\nRace Course Road,\nCoimbatore – 641018",
        "phone": "07825 888 657",
        "email": "appointments-cbe@drmohans.com",
        "facilities": "Diabetes Care & Consultation\nDiagnostics & Laboratory Services\nDiabetes Education\nDiabetic Foot Care\nDiet & Nutrition Consultation\nEndocrinology & Multidisciplinary Care\nPediatric Diabetes Care\nWeight Management & Obesity Solutions\nAdvanced Technology (CGM, Insulin Pumps, etc.)\nDiabetic Retinopathy & Eye Care\nPharmacy & Home Delivery\nHome Care Services",
        "description": "Welcome to Dr. Mohan’s Diabetes Centre in Coimbatore\nIf you are searching for the most trusted and advanced diabetes centre in Coimbatore, Dr. Mohan’s Diabetes Specialities Centre stands out as the leading destination for comprehensive diabetes care. With decades of experience and a legacy of clinical excellence, we are committed to delivering personalized, research-backed care for every patient. Headed by expert diabetologist Dr. Gowdhamapriya, our Coimbatore branch provides holistic diabetes m",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Coimbatore+3rd+Floor,+108/5,+Srivari+Gokul+Towers,+Race+Course+Road,+Coimbatore+–+641018"
      },
      {
        "title": "Diabetes Centre in Chunampet",
        "slug": "diabetes-centre-in-chunampet",
        "uri": "/diabetes-centre-locations/tamil-nadu/diabetes-centre-in-chunampet/",
        "state": "Tamil Nadu",
        "address": "No:44, Chunampedu-Madurantakam Road\n(Near TNEB Office) Illedu Village Chunampet,\nChengalpattu District – 603401",
        "phone": "7825 888 653",
        "email": "appointments-chu@drmohans.com",
        "facilities": "Diabetes Care & Consultation\nDiagnostics & Laboratory Services\nDiabetes Education\nDiabetic Foot Care\nDiet & Nutrition Consultation\nEndocrinology & Multidisciplinary Care\nPediatric Diabetes Care\nWeight Management & Obesity Solutions\nAdvanced Technology (CGM, Insulin Pumps, etc.)\nDiabetic Retinopathy & Eye Care\nPharmacy & Home Delivery\nHome Care Services",
        "description": "Welcome to Dr. Mohan’s Diabetes Specialities Centre in Chunampet\nIf you are looking for the best diabetes centre in Chunampet, your search ends here at Dr. Mohan’s Diabetes Specialities Centre, led by Dr. Rakesh H, a dedicated and experienced diabetologist committed to transforming lives through world-class diabetes care.\nAt Dr. Mohan’s Chunampet branch, we bring the legacy of excellence, innovation, and compassionate care that the Dr. Mohan’s brand is known for. As a comprehensive diabetes cent",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Chunampet+No:44,+Chunampedu-Madurantakam+Road+(Near+TNEB+Office)+Illedu+Village+Chunampet,+Chengalpattu+District+–+603401"
      },
      {
        "title": "Diabetes Centre in Velachery",
        "slug": "diabetes-centre-in-velachery",
        "uri": "/diabetes-centre-locations/tamil-nadu/diabetes-centre-in-velachery/",
        "state": "Tamil Nadu",
        "address": "Plot No.3, Tansi Nagar,\n7th Street,\nVelachery\nChennai – 600 042",
        "phone": "07825 888 647",
        "email": "appointments-vlcy@drmohans.com",
        "facilities": "",
        "description": "Dr. Mohan’s Diabetes Specialities Centre – Velachery, Chennai\nLooking for the best diabetes centre in Velachery, Chennai? Visit Dr. Mohan’s Diabetes Specialities Centre – Velachery Branch, where expert diabetologists provide comprehensive care for Type 1, Type 2, gestational diabetes, obesity, hypertension, and diabetic complications.\n👩‍⚕️ Consulting Doctor at Velachery:Dr. Bhama Ponmani D, an experienced and compassionate diabetes specialist dedicated to helping patients achieve better health a",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Velachery+Plot+No.3,+Tansi+Nagar,+7th+Street,+Velachery+Chennai+–+600+042"
      },
      {
        "title": "Diabetes Centre in Tambaram",
        "slug": "diabetes-centre-in-tambaram",
        "uri": "/diabetes-centre-locations/tamil-nadu/diabetes-centre-in-tambaram/",
        "state": "Tamil Nadu",
        "address": "No.2, Kalidasan Street,\nEast Tambaram,\nChennai – 600059",
        "phone": "07825 888 635",
        "email": "drmohans-tam@drmohans.com",
        "facilities": "",
        "description": "Dr. Mohan’s Diabetes Specialities Centre – Best Diabetes Centre in Tambaram\nDr. Mohan’s Diabetes Specialities Centre, India’s most trusted institution in diabetes care, is now closer to you at Tambaram, Chennai. Recognised as the No.1 Diabetes Centre in Tambaram, we bring decades of expertise in diabetes treatment, research, and prevention to your neighbourhood.\nExpert Care by Leading Diabetologists\nAt the Tambaram branch, patients are guided by experienced specialists Dr. Prasanna Kumar Gupta P",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Tambaram+No.2,+Kalidasan+Street,+East+Tambaram,+Chennai+–+600059"
      },
      {
        "title": "Diabetes Centre in Selaiyur",
        "slug": "diabetes-centre-in-selaiyur",
        "uri": "/diabetes-centre-locations/tamil-nadu/diabetes-centre-in-selaiyur/",
        "state": "Tamil Nadu",
        "address": "Ruby Grand Commercial Complex\nNo.150, Agaram Road,\nFirst Floor, Selaiyur\nChennai – 600 073",
        "phone": "07825 888 641",
        "email": "appointments-sel@drmohans.com",
        "facilities": "",
        "description": "",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Selaiyur+Ruby+Grand+Commercial+Complex+No.150,+Agaram+Road,+First+Floor,+Selaiyur+Chennai+–+600+073"
      },
      {
        "title": "Diabetes Centre in Porur",
        "slug": "diabetes-centre-in-porur",
        "uri": "/diabetes-centre-locations/tamil-nadu/diabetes-centre-in-porur/",
        "state": "Tamil Nadu",
        "address": "No. 10, Arcot Road, 2nd Floor\nLakshmi Nagar (Opp-Naidu hall)\nPorur, Chennai – 600 116.",
        "phone": "07825 888 643",
        "email": "appointments-por@drmohans.com",
        "facilities": "",
        "description": "Welcome to Dr. Mohan’s Diabetes Centre in Porur\nFinding a world-class Diabetes Centre in Porur is now easier than ever for residents seeking specialized metabolic healthcare. Located strategically in the western part of Chennai, Porur has evolved into a premier destination combining robust corporate infrastructure, booming IT parks, and world-class healthcare developments. Its excellent geographical positioning makes it a critical medical gateway for both local residents and everyday commuters i",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Porur+No.+10,+Arcot+Road,+2nd+Floor+Lakshmi+Nagar+(Opp-Naidu+hall)+Porur,+Chennai+–+600+116."
      },
      {
        "title": "Diabetes Centre in OMR – Karapakkam",
        "slug": "diabetes-centre-in-omr-karapakkam",
        "uri": "/diabetes-centre-locations/tamil-nadu/diabetes-centre-in-omr-karapakkam/",
        "state": "Tamil Nadu",
        "address": "No.50, Rajiv Gandhi IT Highway\nNext to Krishna Sweets, Old Mahabalipuram Road,\nKarapakkam,\nChennai-600097",
        "phone": "07825 888 637",
        "email": "appointments-omr@drmohans.com",
        "facilities": "",
        "description": "If you are looking for a reliable diabetes hospital in OMR Karapakkam, Dr. Mohan’s Diabetes Specialities Centre is your trusted destination for world-class diabetes care. Conveniently located on the Rajiv Gandhi IT Highway in Karapakkam, our centre brings India’s most respected diabetes expertise right to the heart of Chennai’s thriving IT corridor.\nExpert Diabetes Care at Our OMR Karapakkam Centre\nDr. Mohan’s Diabetes Specialities Centre in Karapakkam is led by Dr. Prasath Jaison, an experience",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+OMR+–+Karapakkam+No.50,+Rajiv+Gandhi+IT+Highway+Next+to+Krishna+Sweets,+Old+Mahabalipuram+Road,+Karapakkam,+Chennai-600097"
      },
      {
        "title": "Diabetes Centre in Avadi",
        "slug": "diabetes-centre-in-avadi",
        "uri": "/diabetes-centre-locations/tamil-nadu/diabetes-centre-in-avadi/",
        "state": "Tamil Nadu",
        "address": "Door No.265, MTH Road,\nAvadi\nChennai-600054",
        "phone": "07825 888 645",
        "email": "appointments-avadi@drmohans.com",
        "facilities": "Diabetes Care & Consultation\nDiagnostics & Laboratory Services\nDiabetes Education\nDiabetic Foot Care\nDiet & Nutrition Consultation\nEndocrinology & Multidisciplinary Care\nPediatric Diabetes Care\nWeight Management & Obesity Solutions\nAdvanced Technology (CGM, Insulin Pumps, etc.)\nDiabetic Retinopathy & Eye Care\nPharmacy & Home Delivery\nHome Care Services",
        "description": "Welcome to Dr. Mohan’s Diabetes Centre in Avadi\nIf you are searching for the best diabetes centre in Avadi, look no further than Dr. Mohan’s Diabetes Specialities Centre. As one of India’s leading and most trusted diabetes care providers, we are proud to bring world-class, evidence-based diabetes treatment and care to the people of Avadi. Our centre is equipped with advanced diagnostic facilities and a multidisciplinary team led by Dr. I Syed Tariq, a renowned diabetologist dedicated to providin",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Avadi+Door+No.265,+MTH+Road,+Avadi+Chennai-600054"
      },
      {
        "title": "Diabetes Centre in Anna Nagar",
        "slug": "diabetes-centre-in-anna-nagar",
        "uri": "/diabetes-centre-locations/tamil-nadu/diabetes-centre-in-anna-nagar/",
        "state": "Tamil Nadu",
        "address": "TBR Tower,\nY- Block, No.221, Second Avenue\nAnna Nagar,\nChennai – 600 040",
        "phone": "07825 888 633",
        "email": "appointments-an@drmohans.com",
        "facilities": "",
        "description": "",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Anna+Nagar+TBR+Tower,+Y-+Block,+No.221,+Second+Avenue+Anna+Nagar,+Chennai+–+600+040"
      },
      {
        "title": "Diabetes Centre in Gopalapuram",
        "slug": "diabetes-centre-in-gopalapuram",
        "uri": "/diabetes-centre-locations/tamil-nadu/diabetes-centre-in-gopalapuram/",
        "state": "Tamil Nadu",
        "address": "Dr. Mohan’s Diabetes Specialities Centre – Gopalapuram\n6B, Conron Smith Rd, near Satyam Cinemas,\nGopalapuram, Chennai, Tamil Nadu 600086",
        "phone": "07825888631, 044 43968888",
        "email": "appointments-gop@drmohans.com",
        "facilities": "",
        "description": "No.1 Diabetes Centre in Chennai – Dr. Mohan’s Diabetes Specialities Centre, Gopalapuram\nWelcome to Dr. Mohan’s Diabetes Specialities Centre in Gopalapuram, the No.1 diabetes centre in Chennai, where science meets compassion in the care and management of diabetes. Situated in the heart of the city, this centre serves as the flagship branch of Dr. Mohan’s chain, delivering world-class diabetes care with a personal touch. Thousands of patients across Tamil Nadu and beyond choose us for our holistic",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Gopalapuram+Dr.+Mohan’s+Diabetes+Specialities+Centre+–+Gopalapuram+6B,+Conron+Smith+Rd,+near+Satyam+Cinemas,+Gopalapuram,+Chennai,+Tamil+Nadu+600086"
      }
    ]
  },
  {
    "state": "Telangana",
    "slug": "telangana",
    "uri": "/diabetes-centre-locations/telangana/",
    "centres": [
      {
        "title": "Diabetes Centre in Nizamabad",
        "slug": "diabetes-centre-in-nizamabad",
        "uri": "/diabetes-centre-locations/telangana/diabetes-centre-in-nizamabad/",
        "state": "Telangana",
        "address": "No.1-1-221 / 6a, Second Floor,\nVinayak Nagar, Nizamabad – 503002\nTelangana",
        "phone": "7825888736",
        "email": "appointments-nzb@drmohans.com",
        "facilities": "Diabetes Care & Consultation\nDiagnostics & Laboratory Services\nDiabetes Education\nDiabetic Foot Care\nDiet & Nutrition Consultation\nEndocrinology & Multidisciplinary Care\nPediatric Diabetes Care\nWeight Management & Obesity Solutions\nAdvanced Technology (CGM, Insulin Pumps, etc.)\nDiabetic Retinopathy & Eye Care\nPharmacy & Home Delivery\nHome Care Services",
        "description": "Welcome to Dr.Mohan’s Specialities Centre, Nizamabad\nDiabetes is a lifelong condition that demands expert care, proper monitoring, and personalised treatment. If you’re searching for the best diabetes specialities centre in Nizamabad, look no further than Dr. Mohan’s Diabetes Specialities Centre, where Dr. Harge Sudeep Kumar, a highly experienced and compassionate diabetologist, provides world-class care tailored to each patient’s needs.\nAt Dr. Mohan’s, we combine advanced technology, scientific",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Nizamabad+No.1-1-221+/+6a,+Second+Floor,+Vinayak+Nagar,+Nizamabad+–+503002+Telangana"
      },
      {
        "title": "Diabetes Centre in A.S.Rao Nagar (Hyderabad)",
        "slug": "diabetes-centre-in-a-s-rao-nagar-hyderabad",
        "uri": "/diabetes-centre-locations/telangana/diabetes-centre-in-a-s-rao-nagar-hyderabad/",
        "state": "Telangana",
        "address": "Plot No: A9, PSR Laxmi Heights,\nRukminipuri, A.S Rao Nagar,\nHyderabad,\nTelangana – 500062",
        "phone": "7825888686",
        "email": "appointments-asr@drmohans.com",
        "facilities": "Diabetes Care & Consultation\nDiagnostics & Laboratory Services\nDiabetes Education\nDiabetic Foot Care\nDiet & Nutrition Consultation\nEndocrinology & Multidisciplinary Care\nPediatric Diabetes Care\nWeight Management & Obesity Solutions\nAdvanced Technology (CGM, Insulin Pumps, etc.)\nDiabetic Retinopathy & Eye Care\nPharmacy & Home Delivery\nHome Care Services",
        "description": "Welcome to Dr. Mohan’s Diabetes Specialities Centre  A S Rao Nagar\nIf you’re looking for the best diabetes Centre in A S Rao Nagar, Dr. Mohan’s Diabetes Specialities Centre is your trusted destination. Our A S Rao Nagar branch, headed by the highly experienced Dr. T. Anusha, offers comprehensive and personalised diabetes care for all age groups.\nWhy Choose Us?\nExpert Diabetes Specialist in A S Rao Nagar – Dr. T. Anusha\nComprehensive Diabetes Management – Type 1, Type 2, Gestational Diabetes\nAdva",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+A.S.Rao+Nagar+(Hyderabad)+Plot+No:+A9,+PSR+Laxmi+Heights,+Rukminipuri,+A.S+Rao+Nagar,+Hyderabad,+Telangana+–+500062"
      },
      {
        "title": "Diabetes Centre in Secunderabad",
        "slug": "diabetes-centre-in-secunderabad",
        "uri": "/diabetes-centre-locations/telangana/diabetes-centre-in-secunderabad/",
        "state": "Telangana",
        "address": "First Floor, Flat No. A 15 & 16, Sardar Patel Road,\nShivaji Nagar, East Marredpally,Above Himalaya Book World\nSecunderabad,\nTelangana 500003",
        "phone": "7825888684",
        "email": "appointments-emp@drmohans.com",
        "facilities": "Diabetes Care & Consultation\nDiagnostics & Laboratory Services\nDiabetes Education\nDiabetic Foot Care\nDiet & Nutrition Consultation\nEndocrinology & Multidisciplinary Care\nPediatric Diabetes Care\nWeight Management & Obesity Solutions\nAdvanced Technology (CGM, Insulin Pumps, etc.)\nDiabetic Retinopathy & Eye Care\nPharmacy & Home Delivery\nHome Care Services",
        "description": "Welcome to Diabetes Centre in Secunderabad – Dr. Mohan’s Diabetes Specialities Centre\nLooking for the most trusted diabetes centre in Secunderabad? Welcome to Dr. Mohan’s Diabetes Specialities Centre, Secunderabad branch – your one-stop destination for comprehensive diabetes care. Under the expert guidance of Dr.Santhi Baddela, our centre offers cutting-edge diabetes treatments, holistic lifestyle management, and patient-centric services to help individuals lead healthier lives.\nWhy Choose Our D",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Secunderabad+First+Floor,+Flat+No.+A+15+&+16,+Sardar+Patel+Road,+Shivaji+Nagar,+East+Marredpally,Above+Himalaya+Book+World+Secunderabad,+Telangana+500003"
      },
      {
        "title": "Diabetes Centre in Kukatpally (Hyderabad)",
        "slug": "diabetes-centre-in-kukatpally-hyderabad",
        "uri": "/diabetes-centre-locations/telangana/diabetes-centre-in-kukatpally-hyderabad/",
        "state": "Telangana",
        "address": "Sivam Complex, Plot No.c/16,\nK.P.H.B Colony,\nKukatpally,\nHyderabad – 500072",
        "phone": "7825888680",
        "email": "drmohans-kuk@drmohans.com",
        "facilities": "Diabetes Care & Consultation\nDiagnostics & Laboratory Services\nDiabetes Education\nDiabetic Foot Care\nDiet & Nutrition Consultation\nEndocrinology & Multidisciplinary Care\nPediatric Diabetes Care\nWeight Management & Obesity Solutions\nAdvanced Technology (CGM, Insulin Pumps, etc.)\nDiabetic Retinopathy & Eye Care\nPharmacy & Home Delivery\nHome Care Services",
        "description": "Welcome to Dr. Mohan’s Diabetes Specialities Centre – Kukatpally Branch\nDr. Mohan’s Diabetes Specialities Centre is India’s leading name in diabetes care, with a trusted legacy of clinical excellence. Now serving the community of Kukatpally, our centre is fully equipped to provide comprehensive, compassionate, and personalised care for all types of diabetes. Under the leadership of Dr. Santhilal Adhikarla, an experienced and patient-focused diabetologist, we are committed to delivering the highe",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Kukatpally+(Hyderabad)+Sivam+Complex,+Plot+No.c/16,+K.P.H.B+Colony,+Kukatpally,+Hyderabad+–+500072"
      },
      {
        "title": "Diabetes Centre in Jubilee Hills (Hyderabad)",
        "slug": "diabetes-centre-in-jubilee-hills-hyderabad",
        "uri": "/diabetes-centre-locations/telangana/diabetes-centre-in-jubilee-hills-hyderabad/",
        "state": "Telangana",
        "address": "Door No:8-2-293/82/A/265-J/301,\nRoad Number 10, Jubilee Hills,\nHyderabad-500033",
        "phone": "7825888678",
        "email": "drmohans-jub@drmohans.com",
        "facilities": "Diabetes Care & Consultation\nDiagnostics & Laboratory Services\nDiabetes Education\nDiabetic Foot Care\nDiet & Nutrition Consultation\nEndocrinology & Multidisciplinary Care\nPediatric Diabetes Care\nWeight Management & Obesity Solutions\nAdvanced Technology (CGM, Insulin Pumps, etc.)\nDiabetic Retinopathy & Eye Care\nPharmacy & Home Delivery\nHome Care Services",
        "description": "Welcome to Dr. Mohan’s Jubilee Hills branch\nAre you looking for the best diabetes Centre in Jubilee Hills? Visit Dr. Mohan’s Diabetes Specialities Centre, one of India’s most trusted names in diabetes care, now serving patients in Jubilee Hills, Hyderabad. Under the expert guidance of Dr. S. Pavan Kumar, our centre is dedicated to providing world-class treatment, diabetes education, and compassionate support for every patient.\nWhy Choose Dr. Mohan’s Diabetes Centre – Jubilee Hills?\nDr. Mohan’s h",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Jubilee+Hills+(Hyderabad)+Door+No:8-2-293/82/A/265-J/301,+Road+Number+10,+Jubilee+Hills,+Hyderabad-500033"
      },
      {
        "title": "Diabetes Centre in Domalguda – Hyderabad",
        "slug": "diabetes-centre-in-domalguda-hyderabad",
        "uri": "/diabetes-centre-locations/telangana/diabetes-centre-in-domalguda-hyderabad/",
        "state": "Telangana",
        "address": "Door No.1-2-365/36/5&9, R. K. Mutt Road, Opp. Indira Park,\nNext to Ramakrishna Mutt, Domalguda,\nHyderabad, Telangana 500029",
        "phone": "7825888676",
        "email": "appointments-hyd@drmohans.com",
        "facilities": "Diabetes Care & Consultation\nDiagnostics & Laboratory Services\nDiabetes Education\nDiabetic Foot Care\nDiet & Nutrition Consultation\nEndocrinology & Multidisciplinary Care\nPediatric Diabetes Care\nWeight Management & Obesity Solutions\nAdvanced Technology (CGM, Insulin Pumps, etc.)\nDiabetic Retinopathy & Eye Care\nPharmacy & Home Delivery\nHome Care Services",
        "description": "Trusted Diabetes Centre in Domalguda – Dr. Mohan’s Diabetes Specialities Centre\nLooking for a reliable diabetes centre in Domalguda? Dr. Mohan’s Diabetes Specialities Centre, India’s leading name in diabetes care, is now in Domalguda to serve the community with advanced, compassionate, and patient-focused diabetes treatment. Our centre is led by a highly experienced medical team, including Dr. Vedire Abhinav, Dr. Chandrakanta Jha Choudhary, and Dr. Khaji Syed Kareemuddin, offering personalised c",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Domalguda+–+Hyderabad+Door+No.1-2-365/36/5&9,+R.+K.+Mutt+Road,+Opp.+Indira+Park,+Next+to+Ramakrishna+Mutt,+Domalguda,+Hyderabad,+Telangana+500029"
      },
      {
        "title": "Diabetes Centre in Warangal",
        "slug": "diabetes-centre-in-warangal",
        "uri": "/diabetes-centre-locations/telangana/diabetes-centre-in-warangal/",
        "state": "Telangana",
        "address": "No.1-8-591, (1-8-151 & 1-8-152-old), 3rd Floor,\n(Above Pantaloons), Nakkalagutta, Near Water Tank Main Rd,\nHanamkonda, Warangal-518002.\nTelangana.",
        "phone": "7825888639",
        "email": "appointments-wrl@drmohans.com",
        "facilities": "Diabetes Care & Consultation\nDiagnostics & Laboratory Services\nDiabetes Education\nDiabetic Foot Care\nDiet & Nutrition Consultation\nEndocrinology & Multidisciplinary Care\nPediatric Diabetes Care\nWeight Management & Obesity Solutions\nCGM Device, Insulin Pumps, etc.\nDiabetic Retinopathy & Eye Care\nPharmacy & Home Delivery\nHome Care Services",
        "description": "Welcome to the Best Diabetes Specialities centre in Warangal\nIf you’re looking for the No.1 Diabetes Specialities Centre in Warangal, your search ends here. At Dr. Mohan’s Diabetes Specialities Centre, Warangal, we offer advanced, compassionate, and comprehensive diabetes care under the expert guidance of Dr. Challagonda Ranjith Rao – one of the most trusted diabetologists in the region.\nWith the rising cases of diabetes in India, especially in cities like Warangal, it is essential to have acces",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Warangal+No.1-8-591,+(1-8-151+&+1-8-152-old),+3rd+Floor,+(Above+Pantaloons),+Nakkalagutta,+Near+Water+Tank+Main+Rd,+Hanamkonda,+Warangal-518002.+Telangana."
      },
      {
        "title": "Diabetes Centre in Dilsukh Nagar (Malakpet)",
        "slug": "diabetes-centre-in-dilsukh-nagar-malakpet",
        "uri": "/diabetes-centre-locations/telangana/diabetes-centre-in-dilsukh-nagar-malakpet/",
        "state": "Telangana",
        "address": "2nd Floor, Metro Station Musarambagh, Service Rd,\nOpp. to Malakpet Police Station, Above Karachi Bakery,\nSaleem Nagar Colony, Malakpet Extension,\nDilsukhnagar, Hyderabad, Telangana 500036",
        "phone": "07825 888 682",
        "email": "appointments-dil@drmohans.com",
        "facilities": "Diabetes Care & Consultation\nDiagnostics & Laboratory Services\nDiabetes Education\nDiabetic Foot Care\nDiet & Nutrition Consultation\nEndocrinology & Multidisciplinary Care\nPediatric Diabetes Care\nWeight Management & Obesity Solutions\nAdvanced Technology (CGM, Insulin Pumps, etc.)\nDiabetic Retinopathy & Eye Care\nPharmacy & Home Delivery\nHome Care Services",
        "description": "Welcome to Diabetes Centre in Dilsukh Nagar – Dr. Mohan’s Diabetes Specialities Centre\nIf you’re looking for the best diabetes centre in Dilsukh Nagar, Dr. Mohan’s Diabetes Specialities Centre is your go-to destination. With decades of excellence in diabetes care and research, the Dilsukh Nagar branch is committed to delivering world-class treatment and personalised care for every diabetic patient under the expert guidance of Dr. Gajja Raja Sekhar.\nWhy Choose Dr. Mohan’s Diabetes Centre in Dilsu",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Dilsukh+Nagar+(Malakpet)+2nd+Floor,+Metro+Station+Musarambagh,+Service+Rd,+Opp.+to+Malakpet+Police+Station,+Above+Karachi+Bakery,+Saleem+Nagar+Colony,+Malakpet+Extension,+Dilsukhnagar,+Hyderabad,+Telangana+500036"
      }
    ]
  },
  {
    "state": "West Bengal",
    "slug": "west-bengal",
    "uri": "/diabetes-centre-locations/west-bengal/",
    "centres": [
      {
        "title": "Diabetes Centre in Kaikhali",
        "slug": "diabetes-centre-in-kaikhali",
        "uri": "/diabetes-centre-locations/west-bengal/diabetes-centre-in-kaikhali/",
        "state": "West Bengal",
        "address": "Sathyam Towers, 4th Floor,\nV I P Road, Kaikhali,\nKolkata – 700052",
        "phone": "7825888692",
        "email": "appointments-vip@drmohans.com",
        "facilities": "Diabetes Care & Consultation\nDiagnostics & Laboratory Services\nDiabetes Education\nDiabetic Foot Care\nDiet & Nutrition Consultation\nEndocrinology & Multidisciplinary Care\nPediatric Diabetes Care\nWeight Management & Obesity Solutions\nAdvanced Technology (CGM, Insulin Pumps, etc.)\nDiabetic Retinopathy & Eye Care\nPharmacy & Home Delivery\nHome Care Services",
        "description": "Welcome to Dr. Mohan’s Diabetes Centre, Kaikhali\nAre you searching for a reliable diabetes centre in Kaikhali that offers expert care, advanced facilities, and compassionate support? Welcome to Dr. Mohan’s Diabetes Specialities Centre, now open in Kaikhali, Kolkata. As one of India’s most renowned diabetes care chains, Dr. Mohan’s brings 30+ years of excellence and proven outcomes to your neighbourhood.\nThe Kaikhali branch is headed by Dr. Soham Sanyal, a dedicated and experienced diabetologist,",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Kaikhali+Sathyam+Towers,+4th+Floor,+V+I+P+Road,+Kaikhali,+Kolkata+–+700052"
      },
      {
        "title": "Diabetes Centre in Siliguri",
        "slug": "diabetes-centre-in-siliguri",
        "uri": "/diabetes-centre-locations/west-bengal/diabetes-centre-in-siliguri/",
        "state": "West Bengal",
        "address": "H/VL/100/B/5, Sevoke Road,\nAbove Reliance Jewels,\nSiliguri, West Bengal – 734001",
        "phone": "7825888703",
        "email": "appointments-gop@drmohans.com",
        "facilities": "",
        "description": "",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Siliguri+H/VL/100/B/5,+Sevoke+Road,+Above+Reliance+Jewels,+Siliguri,+West+Bengal+–+734001"
      },
      {
        "title": "Diabetes Centre in Kolkata",
        "slug": "diabetes-centre-rash-behari-avenue-kolkata",
        "uri": "/diabetes-centre-locations/west-bengal/diabetes-centre-rash-behari-avenue-kolkata/",
        "state": "West Bengal",
        "address": "Dr. Mohan’s Diabetes Specialities Centre Pvt.Ltd\nNo : 8A, 2nd Floor, Rash Behari Avenue,\nKolkata – 700026",
        "phone": "7825888687",
        "email": "appointments-rb@drmohans.com",
        "facilities": "",
        "description": "",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Diabetes+Centre+in+Kolkata+Dr.+Mohan’s+Diabetes+Specialities+Centre+Pvt.Ltd+No+:+8A,+2nd+Floor,+Rash+Behari+Avenue,+Kolkata+–+700026"
      }
    ]
  }
];
