const persons = [
  {
    id: 1,
    name: "Abdulla Qodiriy",
    profession: "Yozuvchi",
    image: "https://i.pravatar.cc/80?img=1",
    title: "Adabiyot yo'lim",
    text: "Men adabiyotga yoshligimdan qiziqardim. Birinchi hikoyamni 16 yoshimda yozdim. O'sha paytdan buyon so'z san'ati hayotimning mazmuniga aylandi. Har bir asarim — bu mening ichki dunyomning aksi, jamiyatga aytmoqchi bo'lgan gapim.",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 2,
    name: "Zulfiya Isroilova",
    profession: "Rassom",
    image: "https://i.pravatar.cc/80?img=2",
    title: "Rang-barang hayot",
    text: "Rasmga muhabbatim otamdan o'tgan. U ham chizardi, lekin kasb qilmadi. Men esa o'sha tug'ma istedodni rivojlantirishga qaror qildim. Birinchi ko'rgazmam 2005-yilda bo'ldi — 12 ta asar, hammasi sotildi.",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 3,
    name: "Mirzo Ulug'bek",
    profession: "Musiqachi",
    image: "https://i.pravatar.cc/80?img=3",
    title: "Musiqa va ruh",
    text: "Musiqa — bu til. Har bir nota — so'z. Har bir kuy — gap. Men bu tilda gaplashishni o'rgandim va endi bu tilsiz yashashni tasavvur qilolmayman.",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 4,
    name: "Dilnoza Yusupova",
    profession: "Aktyor",
    image: "https://i.pravatar.cc/80?img=4",
    title: "Sahna — mening uyim",
    text: "Birinchi marta sahnaga chiqqanimda tizzalarim qaltirar, ovozim titrar edi. Lekin jamoatchilik qarashini sezganda hamma narsa yo'qoldi. Faqat rol, faqat obraz qoldi.",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 5,
    name: "Bahodir Yo'ldoshev",
    profession: "Haykaltarosh",
    image: "https://i.pravatar.cc/80?img=5",
    title: "Tosh va hayot",
    text: "Tosh ichida allaqachon shakl yashiringan. Mening ishim uni ochish, xolos. Har bir haykalim — bu men va moddiy olam o'rtasidagi dialog.",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 6,
    name: "Kamola Toshmatova",
    profession: "Fotograf",
    image: "https://i.pravatar.cc/80?img=6",
    title: "Lahza qo'lga olish",
    text: "Fotografiya — vaqtni to'xtatish san'ati. Har bir surat — bu abadiyatga olib ketilgan bir sekund. Men shu bir sekundlar uchun yashay men.",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 7,
    name: "Jasur Ergashev",
    profession: "Rejissyor",
    image: "https://i.pravatar.cc/80?img=7",
    title: "Kino va xayol",
    text: "Film — bu harakatdagi rasm, jonli adabiyot. Rejissyor esa bularning birlashtiruvchisi. Men har bir filmimda bir haqiqatni aytmoqchiman.",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 8,
    name: "Nasiba Xoliqova",
    profession: "Xoreograf",
    image: "https://i.pravatar.cc/80?img=8",
    title: "Tana tili",
    text: "Raqsda so'z yo'q, lekin hamma narsa aytiladi. Qo'l harakati, nigoh, nafas olish — bular mening lug'atim. Xoreografiya orqali men insonlar bilan gaplashaman.",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 9,
    name: "Sherzod Nishonov",
    profession: "Grafik dizayner",
    image: "https://i.pravatar.cc/80?img=9",
    title: "Vizual dunyo",
    text: "Dizayn — bu estetika va funksiyaning uyg'unligi. Chiroyli narsa foydali ham bo'lishi kerak. Mana shu falsafa bilan men har bir loyihamga yondashaman.",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 10,
    name: "Lola Mirzayeva",
    profession: "Adiba",
    image: "https://i.pravatar.cc/80?img=10",
    title: "So'z qudrati",
    text: "Birinchi romanim yozilgunga qadar 7 yil sarfladim. Yuz marta o'zgartirdim, ming marta shubhalangim. Lekin nashr bo'lgach, o'quvchilarning reaktsiyasi hamma azobni unuttirdi.",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 11,
    name: "Otabek Sobirov",
    profession: "Kompozitor",
    image: "https://i.pravatar.cc/80?img=11",
    title: "Nota va umr",
    text: "Kompozitsiya — bu matematik va hissiy olamlarning kesishgan joyi. Har bir simfoniyam — bu bir qadam, bir kashfiyot.",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 12,
    name: "Gulnora Rashidova",
    profession: "Keramist",
    image: "https://i.pravatar.cc/80?img=12",
    title: "Tuproq va qo'l",
    text: "Keramika — qadimiy san'at. Tuproqdan kosa yasash — bu yer bilan aloqani his etish. Men ajdodlar an'anasini zamonaviy shakllarda davom ettiraman.",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 13,
    name: "Firdavs Tursunov",
    profession: "Teatr rejissyori",
    image: "https://i.pravatar.cc/80?img=13",
    title: "Sahna va jamiyat",
    text: "Teatr — jamiyat ko'zgusi. Men sahnada shunday voqealarni ko'rsatmoqchimanki, tomoshabin o'zini ko'rsin. O'ylashin. O'zgarsin.",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 14,
    name: "Malika Hamidova",
    profession: "Naqqosh",
    image: "https://i.pravatar.cc/80?img=14",
    title: "Naqsh va an'ana",
    text: "Naqsh — bu o'zbek ruhining ifodasi. Har bir chiziq, har bir rang — ajdodlardan meros. Men bu merosni asrab-avaylab kelgusiga uzatmoqchiman.",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 15,
    name: "Bobur Xasanov",
    profession: "Animator",
    image: "https://i.pravatar.cc/80?img=15",
    title: "Jonli rasm",
    text: "Animatsiya — harakatga keltirish qudrati. Men chizgan belgilar bir kunda minglab bolalarni kuldirayotganda, hayotimning ma'nosi yanada ravshan bo'ladi.",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 16,
    name: "Sarvinoz Umarova",
    profession: "Kuychi",
    image: "https://i.pravatar.cc/80?img=16",
    title: "Ovoz va qalb",
    text: "Ovoz — eng tabiiy cholg'u. Men unga 5 yoshdan chiqa boshladim. Hozir ham sahna oldida qaltiraydi, lekin bu hayajon emas — bu muhabbat.",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 17,
    name: "Eldor Yoqubov",
    profession: "Kaligraf",
    image: "https://i.pravatar.cc/80?img=17",
    title: "Xat san'ati",
    text: "Kaligrafi — sabr va go'zallikning uyg'unligi. Har bir harfni chizishda nafas tortiladi. Bu meditatsiya, bu ibodat, bu san'at.",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 18,
    name: "Nargiza Isoqova",
    profession: "Bastakor",
    image: "https://i.pravatar.cc/80?img=18",
    title: "Kuy yaratish",
    text: "Kuy yaratish — bu hissiyotni ovozga aylantirish. Men ba'zan tushimda ham kuy eshitaman. O'sha tun bahridagiga tong otgunga qadar yozib qo'yaman.",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 19,
    name: "Akbar Matchonov",
    profession: "Haykaltarosh",
    image: "https://i.pravatar.cc/80?img=19",
    title: "Bronza va azaliyat",
    text: "Bronza asrlar davomida yashaydi. Men yaratgan har bir haykal mening o'limdan keyin ham gapiradi. Bu — mening abadiylik bilan dialogim.",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 20,
    name: "Zuhra Nazarova",
    profession: "Liboschi",
    image: "https://i.pravatar.cc/80?img=20",
    title: "Kiyim va identlik",
    text: "Libos — bu o'z-o'zini ifoda etish. Men har bir kollektsiyamda o'zbek milliy naqshlarini zamonaviy shaklga solishga harakat qilaman.",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 21,
    name: "Sanjar Qodirov",
    profession: "Musiqachi",
    image: "https://i.pravatar.cc/80?img=21",
    title: "Do'tar va dunyo",
    text: "Do'tar — bu mening tanam. Uning tori uzilganda, men ham singanday bo'laman. Bu cholg'u bilan men butun dunyoni quchoqlayapman.",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 22,
    name: "Mohira Tojiboyeva",
    profession: "Rassom",
    image: "https://i.pravatar.cc/80?img=22",
    title: "Rang va his",
    text: "Rang — bu til. Ko'k — bu tinchlik, qizil — bu ehtiros, sariq — bu quvonch. Men bu ranglar bilan odamlar bilan gaplashaman.",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 23,
    name: "Hamid Sultonov",
    profession: "Yozuvchi",
    image: "https://i.pravatar.cc/80?img=23",
    title: "Qalam va haqiqat",
    text: "Yozuvchi — jamiyatning vijdoni. Men yozadigan har bir so'z uchun mas'uliyat sezaman. Bu mas'uliyat meni kuchliroq qiladi.",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 24,
    name: "Dilrabo Qosimova",
    profession: "Xoreograf",
    image: "https://i.pravatar.cc/80?img=24",
    title: "Raqsda ozodlik",
    text: "Raqsda men erkinman. Kundalik hayotning chegaralari yo'q, faqat musiqa va harakat bor. Bu erkinlikni men o'quvchilarimga ham bermoqchiman.",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 25,
    name: "Ulmas Pulatov",
    profession: "Fotograf",
    image: "https://i.pravatar.cc/80?img=25",
    title: "Ko'z va obiektiv",
    text: "Kamera — mening ko'zim. Uni ko'targanim sari dunyo yangilanadi. Har bir surat — yangi kashfiyot, yangi savol, yangi javob.",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 26,
    name: "Feruza Haydarova",
    profession: "Aktyor",
    image: "https://i.pravatar.cc/80?img=26",
    title: "Ming bir obraz",
    text: "Hayotimda ming xil insonni yashadim — sahna orqali. Biri baxtsiz, biri baxtli, biri qo'rqoq, biri jasur. Bular hammasi men.",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 27,
    name: "Nodir Xolmatov",
    profession: "Dizayner",
    image: "https://i.pravatar.cc/80?img=27",
    title: "Shakl va ma'no",
    text: "Har bir dizayn — bu muammo yechimi. Nafaqat chiroyli ko'rinish, balki funksional va qulay bo'lishi kerak. Mana shu balansni topish — mening quvonchim.",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 28,
    name: "Shahlo Nazarova",
    profession: "Adiba",
    image: "https://i.pravatar.cc/80?img=28",
    title: "Hikoya va hayot",
    text: "Har bir insonda bir roman bor. Men ularni tinglashni, qog'ozga tushirishni yaxshi ko'raman. Mening romanlarim — bu ko'plab insonlarning haqiqiy qissalari.",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 29,
    name: "Bekzod Salimov",
    profession: "Rejissyor",
    image: "https://i.pravatar.cc/80?img=29",
    title: "Kamera orqasida",
    text: "Rejissyor hech qachon kadrda ko'rinmaydi, lekin uning ruhi har bir kadrda bor. Men shu ko'rinmaslik orqali gaplashishni yaxshi ko'raman.",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 30,
    name: "Ozoda Yunusova",
    profession: "Musiqachi",
    image: "https://i.pravatar.cc/80?img=30",
    title: "Simfoniya va umr",
    text: "Hayot — katta simfoniya. Biz hammamiz undagi notalar. Mening vazifam — o'z notamni to'g'ri chalish va umum garmoniyasiga hissa qo'shish.",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
];

export { persons };