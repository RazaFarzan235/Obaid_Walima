// All invitation content lives here. Edit this file to change names, dates, venues, etc.

export const invitation = {
  groomName: 'Dr. Obaidullah',
  groomSubText: 'Son of Mr. & Mrs. Abdullah Abdul Rauf Shaikh',
  brideName: 'Sana Parveen',
  brideSubText: 'Daughter of Mr. & Mrs. Dr Zahid Husain Khan',

  // Walima reception date/time (used by the scratch card and the countdown)
  receptionDate: '2026-12-29',
  receptionTime: '19:00',

  openingLabel: 'THE RECEPTION CEREMONY (WALIMA) OF',

  // "In loving memory" card shown right after the opening page. Leave `residence` empty to hide the "Resi:" line.
  family: {
    bismillahArabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    bismillahEnglish: 'In the name of Allah,\nthe Most Gracious, the Most Merciful',
    memoryTitle: 'In Loving Memory Of',
    memoryNames: '(Late) Mr. Abdul Rauf Sahab\n& Mr. & Mrs. Abdullah Shaikh',
    groom: {
      name: 'Dr. Obaidullah',
      relation: 'S/O - Mr. & Mrs. Abdullah Shaikh',
      residence: '',
    },
    bride: {
      name: 'Sana Parveen',
      relation: 'D/O - Mr. & Mrs. Dr. Zahid Husain Khan',
      residence: '',
    },
  },

  welcomeMessage:
    'We cordially invite you to the Walima reception of\nDr. Obaidullah & Sana Parveen. Your gracious presence and prayers will make this blessed celebration truly memorable.',

  scratchTitle: 'Scratch to Reveal',
  scratchRevealText: 'Celebrate with us',

  countdownTitle: 'Reception Countdown',

  // Shown between the countdown and the reception details.
  blessing: {
    title: 'A Celebration of Faith & Joy',
    message:
      'By the will of Allah, we gather to celebrate the Walima of Dr. Obaidullah and Sana Parveen. We humbly seek your duas as you join us for this blessed reception.',
    arabic: 'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا',
    translation:
      '"Our Lord, grant us from among our spouses and offspring comfort to our eyes and make us a leader for the righteous."',
    reference: 'Surah Al-Furqan 25:74',
  },

  programTitle: 'Reception / Walima',
  dayProgram: [
    {
      name: 'Reception / Walima',
      dateTime: '2026-12-29T19:00',
      description:
        '7:00 PM onwards\nSona Lawn, Plot No. 340, Waman Tukaram Patil Marg, next to Bank of Maharashtra, Shivneri Nagar, Govandi / Chembur, Mumbai, Maharashtra 400088',
    },
  ],

  venue: {
    title: 'Reception / Walima Venue',
    name: 'Sona Lawn',
    address:
      'Plot No. 340, Waman Tukaram Patil Marg, next to Bank of Maharashtra, Shivneri Nagar, Govandi / Chembur, Mumbai, Maharashtra 400088',
    mapsLink:
      'https://www.google.com/maps/search/?api=1&query=Sona+Lawn+Plot+340+Waman+Tukaram+Patil+Marg+Govandi+Chembur+Mumbai+400088',
    mapsQuery: 'Sona Lawn Plot 340 Waman Tukaram Patil Marg Govandi Chembur Mumbai 400088',
  },

  viewMapsLabel: 'View on Google Maps',

  // Thank-you block at the very bottom of the page (seal date comes from `receptionDate`).
  closing: {
    title: 'With Love & Gratitude',
    message:
      "Your presence and prayers mean the world to us. Thank you for being part of our story — we can't wait to celebrate with you.",
    monogram: 'OS',
    complimentsTitle: 'With Best Compliments From',
    complimentsFrom: 'All Relatives & Friends',
  },

};

export const media = {
  heroVideo: './media/royal-violet.mp4',
  heroPoster: './media/royal-violet-poster.webp',
  welcomeBg: './media/royal-violet-welcome-bg.webp',
  generalBg: './media/royal-violet-general-bg.webp',
  endBg: './media/royal-violet-end-bg.webp',
  music: './media/track1.mp3',
};
