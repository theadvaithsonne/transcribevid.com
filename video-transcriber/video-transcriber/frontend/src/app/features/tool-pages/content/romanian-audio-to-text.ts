import { ToolPageContent } from '../tool-page.model';

export const CONTENT: ToolPageContent = {
  eyebrow: 'Romanian audio to text',
  h1: 'Romanian audio to text, with ă, â, î, ș and ț',
  lead: 'Turn Romanian speech from a video, a voice message or a lecture recording into text with the letters ă, â, î, ș and ț and a time on each line. Transcriere audio în text, free and with no login. For Romanian, choose High accuracy: Standard was far weaker in our test.',
  browserLead:
    'Turn Romanian speech from a video, a voice message or a lecture recording into text with the letters ă, â, î, ș and ț and a time on each line. Transcriere audio în text, free, with no login, and the file never leaves your device. For Romanian, choose High accuracy: Standard was far weaker in our test.',
  dropKind: 'video',
  dropNoun: 'Romanian video or audio',

  whyTitle: 'Romanian speech to text, with the right diacritics',
  why: [
    'Romanian is the main language of Romania and Moldova and is spoken by large communities in Italy, Spain, Germany and the United Kingdom. Romanian calls the job transcriere, as in transcriere video or transcriere audio, and people need it for a curs (lecture), a ședință (meeting), an interviu, a podcast, a YouTube video or a mesaj vocal from WhatsApp. This page gives you Romanian text with a timestamp on every line, and it opens the uploader with Romanian already chosen under Language.',
    'The two models behind our quality choices behave very differently on Romanian. On clean read speech High accuracy got between 6 and 7 words in 100 wrong and Standard about 28, more than one in four. That is why this page recommends High accuracy.',
  ],

  sections: [
    {
      title: 'The diacritics and short words to check',
      bullets: [
        {
          title: 'ș and ț: comma or cedilla.',
          text: 'The correct Romanian letters have a comma below: ș and ț. Older keyboards, fonts and encodings only had a cedilla (ş and ţ), so many websites and files still use those look-alikes. They are different characters, so a search for one will not find the other. In the test clips we looked at, the recogniser wrote the comma forms.',
        },
        {
          title: 'â and î.',
          text: 'These are one sound written two ways, so the ear cannot tell them apart. Current spelling puts î at the start and the end of a word (în, a coborî) and â inside it (român, pâine). Words built with a prefix keep î inside, as in neînțeles. A wrong choice rarely changes the meaning but looks careless in a published text, so scan every one.',
        },
        {
          title: 'Short joined forms.',
          text: 'Romanian ties small words together with hyphens: nu-și, s-a, i-am, într-o. A few sound alike but mean different things: sau (or) and s-au (as in s-au întâlnit, they met) sound the same. The recogniser chooses from context and sometimes chooses wrong, so read these places with the audio.',
        },
        {
          title: 'Endings that carry the article.',
          text: 'Romanian puts the article on the end of the noun: carte is a book, cartea the book, libelulă a dragonfly, libelulele the dragonflies. That short, quiet last syllable is where small slips appear, such as bancul for bancuri in the example below.',
        },
      ],
    },
    {
      title: 'Romanian speech, Moldova, numbers and dates',
      paragraphs: [
        'Standard Romanian is what news, lectures and most podcasts use. Accents differ between regions such as Muntenia, Moldavia, Transylvania and Oltenia, and between Romania and the Republic of Moldova, but they change the sound far more than the standard spelling. Moldova’s language has also been called Moldovan, but it is Romanian, so choose Romanian. Speech mixed with Hungarian, Russian, English or Italian words, which you will hear in Transylvania, in Moldova and among Romanians abroad, is harder, so check the foreign passages.',
        'Numbers and dates follow Romanian habits. Romanian writes 3,5 for three and a half and 1.000 for one thousand, so a transcript pasted into an English spreadsheet can be misread. A date reads 23 noiembrie 2026 or 23.11.2026, and months, weekdays and the names of languages are written with a small letter. Numbers from 20 up usually take de before the noun (25 de ani, 100 de lei), and two is doi with masculine nouns but două with feminine and neuter ones. A number may come out in digits or in words; check every price, year, phone number and name against the audio.',
      ],
    },
    {
      title: 'How accurate is Romanian transcription here?',
      paragraphs: [
        'We tested the two models behind Standard and High accuracy on 20 clean Romanian clips, people reading sentences aloud. Standard got about 28 words in 100 wrong and High accuracy between 6 and 7. The larger model made less than a quarter of the mistakes, so for Romanian it is the right default.',
        'It was a small sample of 20 clips of people reading sentences aloud in quiet rooms, measured in October 2026 on an ordinary computer, and the browser version of each model uses compact number formats, so real results may be slightly worse. We have no figure for a voice message, a call or a busy meeting. Treat even High accuracy as a first draft that needs a read-through before you publish it.',
      ],
    },
    {
      title: 'A real Romanian test clip, side by side',
      paragraphs: [
        'This is one of the 20 test clips, a sentence of about 8 seconds that means: these sediments were needed to create sandbanks and beaches, which served as a habitat for living creatures. The larger model was close, but it wrote sentimente (feelings) for sedimente (sediments) and bancul for bancuri, and it dropped a comma: fluent text that is still wrong in a way a spell checker would not catch. Standard also wrote sentimente, left out a word, garbled several others and broke viețuitoare into two words.',
      ],
      bullets: [
        {
          title: 'What was said.',
          text: '“Aceste sedimente au fost necesare pentru a crea bancuri de nisip și plaje, care au servit ca habitat pentru viețuitoare.”',
        },
        {
          title: 'What Standard wrote.',
          text: '“Aceste sentimente au fost accesate pentru a crea Bancul de insipți plaje care observa e ca habitat pentru vieță oitoare.”',
        },
        {
          title: 'What High accuracy wrote.',
          text: '“Aceste sentimente au fost necesare pentru a crea bancul de nisip și plaje care au servit ca habitat pentru viețuitoare.”',
        },
      ],
    },
  ],

  howTitle: 'How to convert Romanian audio to text',
  howToDescription:
    'Add a Romanian recording, choose High accuracy, press Transcribe, check the diacritics, names and numbers and download the transcript.',
  steps: [
    {
      title: 'Add your Romanian recording',
      text: 'Put the file in the drop box above, or press Choose a file. Phone videos, WhatsApp voice messages and MP3 or M4A recordings all work. The uploader opens with Romanian chosen under Language.',
    },
    {
      title: 'Choose High accuracy, then press Transcribe',
      text: 'For Romanian, pick High accuracy, or Best accuracy if it is offered: in our test Standard got about 28 words in 100 wrong. Then press Transcribe.',
      browser: {
        text: 'For Romanian, pick High accuracy, or Best accuracy if your device offers it (a choice it cannot run is greyed out, with the reason): in our test Standard got about 28 words in 100 wrong. Each is a larger first-time download. Then press Transcribe.',
      },
    },
    {
      title: 'Follow the progress',
      text: 'Lines appear one by one with their times while the file is processed. Enhance audio is on by default and brings up quiet speakers.',
      browser: {
        text: 'Lines appear one by one with their times while the file is processed. Enhance audio is on by default and brings up quiet speakers. The first time, your browser also downloads the speech model once and keeps it for later.',
      },
    },
    {
      title: 'Check the diacritics, names and numbers, then download',
      text: 'Read the lines marked as unsure, then look at ș and ț, at â and î, at names and at numbers, and download TXT, SRT, VTT, Markdown, JSON or PDF.',
    },
  ],

  formatsTitle: 'Files and downloads for Romanian transcripts',
  formatsIntro:
    'Whatever the recording format, only its sound is read. Romanian letters such as ă, â, î, ș and ț are kept in every download, saved as UTF-8.',
  uploadTitle: 'Files you can add',
  accepts: ['MP4', 'MP3', 'M4A', 'WAV', 'OPUS', 'OGG', 'MOV', 'WEBM'],
  downloads: [
    { name: 'TXT', use: 'Romanian text to proofread, quote and paste' },
    { name: 'SRT', use: 'Romanian subtitles (subtitrări) for players and editors' },
    { name: 'VTT', use: 'Romanian subtitles for web video' },
    { name: 'PDF', use: 'a printable transcript' },
    { name: 'Markdown', use: 'text with headings and times' },
    { name: 'JSON', use: 'lines and times for your own tools' },
  ],

  tipsTitle: 'Tips for better Romanian transcripts',
  tips: [
    {
      title: 'Choose Romanian yourself, even for Moldova.',
      text: 'Auto-detect decides from the start of the file, so a recording that opens with music or an English word can be taken for another language. Speech from Moldova is the same language: choose Romanian there too.',
    },
    {
      title: 'Use High accuracy, not Standard.',
      text: 'In our test Standard got about 28 words in 100 wrong and High accuracy between 6 and 7. A quick Standard run can show you what a clip is about, but it should not be the text you correct.',
    },
    {
      title: 'Put place names and people in the vocabulary hint.',
      text: 'Write names such as București, Iași or Chișinău, the people in the recording and any company or course words in the hint under More options, spelled as you want them.',
    },
    {
      title: 'Check ș and ț when you move the text.',
      text: 'TXT, SRT, VTT and Markdown are saved as UTF-8 with ă, â, î, ș and ț intact. If a program shows È™ or Äƒ where ș and ă should be, it opened the file as Windows-1252 text; reopen it as UTF-8.',
      browser: {
        text: 'TXT, SRT, VTT and Markdown are saved as UTF-8 with ă, â, î, ș and ț intact. If a program shows È™ or Äƒ where ș and ă should be, it opened the file as Windows-1252 text; reopen it as UTF-8. For a Romanian PDF, your browser opens its print window: choose Save as PDF there.',
      },
    },
  ],

  faqs: [
    {
      question: 'Can I convert Romanian audio to text for free?',
      answer:
        '{limits} There is no sign-up and no daily or monthly quota, so you can transcribe as many Romanian recordings as you like.',
      browser: {
        answer:
          'Yes. There is no sign-up, no limit on length and no daily or monthly quota. The recording is transcribed on your own device and is not uploaded, so a long file just takes longer, depending on your phone or computer.',
      },
    },
    {
      question: 'How accurate is Romanian speech to text?',
      answer:
        'It depends on the quality you choose. On 20 clean clips of people reading aloud, Standard got about 28 words in 100 wrong and High accuracy between 6 and 7. Noise, fast speech and names make it worse, so use High accuracy and read the result before you publish it.',
    },
    {
      question: 'Why do some Romanian texts show ş and ţ with a cedilla?',
      answer:
        'Older keyboards, fonts and encodings only had the cedilla forms, so many websites still use them. The correct Romanian letters have a comma below, ș and ț, and in the test clips we looked at the recogniser wrote those. If another tool needs the cedilla pair, use find and replace in the editor.',
    },
    {
      question: 'Can I get English text from Romanian audio?',
      answer:
        'Yes, with a caution. In More options, set Output to Translate to English, and do not use High accuracy: its model was not trained to translate and tends to write Romanian again. Standard can translate but recognises Romanian weakly, and we did not measure Best accuracy for Romanian. Read the English, especially names and numbers, before you use it.',
    },
    {
      question: 'Can I make Romanian subtitles for a video?',
      answer:
        'Yes. Transcribe the video with High accuracy, correct the text, download SRT or VTT and add that file as the subtitles in YouTube Studio or your editor. Check ș and ț once it is loaded, because an old player font can draw them as boxes. The guide to adding subtitles shows each step.',
    },
  ],

  links: [
    {
      label: 'Translate speech to English',
      path: '/translate-audio-to-english',
      note: 'Get an English draft of a Romanian interview, talk or video, and learn which quality choice can translate.',
    },
    {
      label: 'Lecture recording to text',
      path: '/lecture-to-text',
      note: 'Turn a Romanian curs or a university lecture into text with a time on each line.',
    },
    {
      label: 'How to add subtitles to a video',
      path: '/guides/how-to-add-subtitles-to-a-video',
      note: 'Put the Romanian SRT or VTT file on a video in YouTube, VLC or an editor.',
    },
    {
      label: 'Whisper accuracy by language',
      path: '/guides/whisper-accuracy-by-language',
      note: 'The test method behind the Romanian figures on this page, and the results for 16 other languages.',
    },
  ],
};
