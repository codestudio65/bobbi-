/* ==========================================================
   Bobii Alkaline Construction & Trading
   SITE SETTINGS AND PROJECT GALLERY

   This is the one file to edit to change the gallery and the
   form/WhatsApp settings. No other code needs to be touched.
   ========================================================== */
window.BOBII_SITE = {

  /* ---- Quote form destination ----
     The form needs a real destination before it can send requests.
     Easiest option: create a free form at https://formspree.io using
     bobiialkaline@gmail.com, then paste its address here, e.g.
     'https://formspree.io/f/xxxxxxxx'
     While this is empty, the form will NOT pretend to send: it tells the
     visitor and offers to send the request by email instead. */
  formEndpoint: '',

  /* ---- WhatsApp ----
     Leave empty until the company confirms a WhatsApp number.
     Format: country code, no + or spaces, e.g. '233245952041'.
     The floating WhatsApp button stays hidden while this is empty. */
  whatsappNumber: '233554421144',   // 055 442 1144

  /* ---- Project gallery ----
     category: 'ongoing' | 'completed' | 'team'
     To use a real photograph: put the file in the images folder, set
     image and alt, and remove the line  illustrative: true
     FASTER LOADING (optional): add  thumb: 'images/small-photo.jpg'  with a
     small copy of the photo (about 600 px wide). The gallery grid then loads
     the small file, and the large one only opens when a visitor clicks it.
     Only add title, location and description for projects the company
     has confirmed. Leave location empty ('') to hide it. */
  projects: [
    {
      category: 'ongoing',
      title: 'Building under construction',
      location: '',
      description: 'Illustrative image. To be replaced with a photograph of a current project.',
      image: 'images/IMG_8120.JPG.jpeg',
      alt: 'Illustration of a concrete building frame with a tower crane',
      // illustrative: true
    },
    {
      category: 'ongoing',
      title: 'Building under construction',
      location: '',
      description: 'Illustrative image. To be replaced with a photograph of a current project.',
      image: 'images/IMG_8121.JPG.jpeg',
      alt: 'Illustration of a road roller laying a new road surface',
      // illustrative: true
    },
    {
      category: 'completed',
      title: 'Completed building',
      location: '',
      description: 'Illustrative image. To be replaced with a photograph of a completed project.',
      image: 'images/IMG_8091.JPG.jpeg',
      alt: 'Illustration of a finished two-storey building',
      // illustrative: true
    },
    {
      category: 'completed',
      title: 'Completed building',
      location: '',
      description: 'Illustrative image. To be replaced with a photograph of a completed project.',
      image: 'images/PNG image.png',
      alt: 'Illustration of a finished road with lane markings and street lights',
      // illustrative: true
    },
    {
      category: 'team',
      title: 'Construction team on site',
      location: '',
      description: 'Illustrative image. To be replaced with a photograph of the Bobii Alkaline team.',
      image: 'images/IMG_8093.JPG.jpeg',
      alt: 'Illustration of three construction workers in hard hats and safety vests',
      // illustrative: true
    },
    {
      category: 'team',
      title: 'Engineers reviewing plans',
      location: '',
      description: 'Illustrative image. To be replaced with a photograph of the Bobii Alkaline team.',
      image: 'images/IMG_6819.JPG.jpeg',
      alt: 'Illustration of two engineers reviewing building plans on a site table',
      // illustrative: true
    }
  ]
};
