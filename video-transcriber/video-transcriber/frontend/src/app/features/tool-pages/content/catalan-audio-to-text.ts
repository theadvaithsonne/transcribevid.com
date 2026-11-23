import { ToolPageContent } from '../tool-page.model';

export const CONTENT: ToolPageContent = {
  eyebrow: 'Catalan audio to text',
  h1: 'Catalan audio to text, with accents and timestamps',
  lead: 'Turn Catalan speech from a video, a voice message or a class recording into text with the accents and apostrophes in place and a time on each line. Convertir àudio en text, free and with no login.',
  browserLead:
    'Turn Catalan speech from a video, a voice message or a class recording into text with the accents and apostrophes in place and a time on each line. Convertir àudio en text, free, with no login, and the file never leaves your device.',
  dropKind: 'video',
  dropNoun: 'Catalan video or audio',

  whyTitle: 'Catalan speech to text, with Catalan spelling',
  why: [
    'Catalan is spoken by millions of people in Catalonia, the Valencian Community, the Balearic Islands and Andorra, and also in Roussillon in France and in Alghero on Sardinia. In Catalan the job is called transcripció d’àudio, and transcriure un vídeo means to transcribe a video. You may need a classe (lesson), a reunió (meeting), an entrevista (interview) or a missatge de veu (voice message) as text, or as subtítols (subtitles). This page gives you Catalan text with a timestamp on every line, and it opens the uploader with Catalan already chosen under Language.',
    'In our measurements Catalan is one of the languages a recogniser handles best: on High accuracy it had one of the lowest error rates of all the languages we have tested, about 2 wrong words in 100, and Standard got about 8. That was read speech in a quiet room, so a real recording will do worse.',
  ],

  sections: [
    {
      title: 'Accents, apostrophes and the raised dot to check',
      bullets: [
        {
          title: 'Accents that change a word.',
          text: 'Catalan uses à, è, ò, é, í, ó, ú, the diaeresis in ï and ü, and ç. A few pairs differ only by the accent and sound alike: més (more) and mes (month), sí (yes) and si (if). The recogniser has to choose from the sentence, so search for both forms of each before you publish.',
        },
        {
          title: 'Apostrophes and hyphens.',
          text: 'Catalan shortens a word before a vowel, as in l’habitació, d’ús, n’hi ha and s’ha, and joins a pronoun to the verb with a hyphen, as in assecar-la or fer-ho. In the three sample clips we looked at, both qualities wrote the apostrophes and hyphens correctly. A missing apostrophe or hyphen is a wrong spelling, so read them once.',
        },
        {
          title: 'The raised dot in l·l.',
          text: 'A double l is written l·l, with a raised dot (the punt volat), as in col·legi and intel·ligent; ll without a dot is a different, single sound, as in llengua. The dot is awkward to type, so informal text sometimes has a full stop instead (col.legi). None of our three sample clips had an l·l word, so we cannot say how reliably it is written; look for a full stop or a plain ll in such words.',
        },
        {
          title: 'Numbers, dates and names.',
          text: 'Catalan writes a decimal comma (3,5), hyphens in compound numbers (vint-i-dos, 22) and a small letter for months and weekdays (23 de novembre, dijous). A foreign name can come back in another spelling: in a sample clip about Moldova, the line that was read had Moldàvia and both qualities wrote Moldòvia.',
        },
      ],
    },
    {
      title: 'Regional Catalan, Valencian and Spanish mixed in',
      paragraphs: [
        'Written Catalan is nearly the same everywhere, but speech differs from region to region: accents, some words and some verb endings change, and Valencian has a few spellings of its own. Valencian (valencià) is the local name of the language in the Valencian Community, and linguists generally treat it as a variety of Catalan. There is no separate Valencian choice, so choose Catalan. We did not test regional speech, so check regional words against the audio.',
        'Most people who speak Catalan in Spain speak Spanish as well, and speech can slip from one to the other. We did not measure mixed speech, so replay every place where the language changes, and use the Spanish page for a recording that is mostly in Spanish.',
      ],
    },
    {
      title: 'How accurate is Catalan transcription here?',
      paragraphs: [
        'We tested the two models behind Standard and High accuracy on 20 clean Catalan clips, people reading sentences aloud. Standard got about 8 words in 100 wrong and High accuracy about 2, roughly a quarter as many errors. Standard is fine for a quick look at a clear recording.',
        'The clips were recorded on 28 October 2026 on an ordinary computer, and the browser versions of the models use compact number formats, so real results may be slightly worse. Everyday speech, with hesitations and overlapping voices, is harder than read sentences. In another clip High accuracy changed only roba (clothes) to reba, while Standard wrote rebautida for roba humida and secar-la for assecar-la. We have no figure for Catalan voice messages, noise or Best accuracy. In our voice-note test on 16 other languages, High accuracy usually lost only a point or two, while Standard lost much more in several of them.',
      ],
    },
    {
      title: 'A Catalan test clip, as each quality wrote it',
      paragraphs: [
        'A real test clip, about ten seconds long. It means roughly: Field trips are an important part of any class. Very often a teacher would love to take her pupils to places where a bus trip is not an option.',
        'Both qualities wrote fluent Catalan with every accent in place. Against the line that was read, 2 of the 33 words differ on Standard and 1 on High accuracy. Both wrote dels (of the) where the line read als (to the), and Standard also wrote amb (with) where the line read en (by). Each version still looks plausible at a glance, which is why small words need a second look against the audio.',
      ],
      bullets: [
        {
          title: 'What the speaker read.',
          text: 'Les sortides temàtiques són una part important de qualsevol classe. Molt sovint, a una mestra li encantaria portar els seus alumnes a llocs als quals un viatge en bus no és una opció.',
        },
        {
          title: 'What Standard wrote.',
          text: 'Les sortides temàtiques són una part important de qualsevol classe. Molt sovint, a una mestra li encantaria portar els seus alumnes a llocs dels quals un viatge amb bus no és una opció.',
        },
        {
          title: 'What High accuracy wrote.',
          text: 'Les sortides temàtiques són una part important de qualsevol classe. Molt sovint, a una mestra li encantaria portar els seus alumnes a llocs dels quals un viatge en bus no és una opció.',
        },
      ],
    },
  ],

  howTitle: 'How to convert Catalan audio to text',
  howToDescription:
    'Add a Catalan recording, choose the quality, press Transcribe, check the accents, small words and names and download the transcript.',
  steps: [
    {
      title: 'Add your Catalan recording',
      text: 'Put the file in the drop box above, or press Choose a file. Phone videos, voice messages and MP3 or M4A recordings all work. The uploader opens with Catalan chosen under Language.',
    },
    {
      title: 'Choose the quality, then press Transcribe',
      text: 'Standard is fine for a clear voice. For voice messages, calls, noise or anything you will publish, High accuracy or Best accuracy is slower and makes fewer mistakes. Then press Transcribe.',
      browser: {
        text: 'Standard is fine for a clear voice. For voice messages, calls, noise or anything you will publish, High accuracy or Best accuracy is slower and makes fewer mistakes, if your device offers them (a choice it cannot run is greyed out, with the reason); each is a larger first-time download. Then press Transcribe.',
      },
    },
    {
      title: 'Follow the progress',
      text: 'Lines appear with their times while the file is processed. Enhance audio is on by default and evens out quiet speakers.',
      browser: {
        text: 'Lines appear with their times while the file is processed. Enhance audio is on by default and evens out quiet speakers. The first time, your browser also downloads the speech model once and keeps it for later.',
      },
    },
    {
      title: 'Check the accents and small words, then download',
      text: 'Read the lines marked as unsure, look at accents, apostrophes, l·l, Spanish passages and numbers, then download TXT, SRT, VTT, Markdown, JSON or PDF.',
    },
  ],

  formatsTitle: 'Files and downloads for Catalan transcripts',
  formatsIntro:
    'Whatever the recording format, only its sound is read. Accented letters, ç and the raised dot of l·l are kept in every download, saved as UTF-8.',
  uploadTitle: 'Files you can add',
  accepts: ['MP4', 'MP3', 'M4A', 'WAV', 'OPUS', 'OGG', 'MOV', 'WEBM'],
  downloads: [
    { name: 'TXT', use: 'Catalan text to read, quote and paste' },
    { name: 'SRT', use: 'Catalan subtitles (subtítols) for players and editors' },
    { name: 'VTT', use: 'Catalan subtitles for web video' },
    { name: 'PDF', use: 'a printable transcript' },
    { name: 'Markdown', use: 'text with headings and times' },
    { name: 'JSON', use: 'lines and times for your own tools' },
  ],

  tipsTitle: 'Tips for better Catalan transcripts',
  tips: [
    {
      title: 'Do not leave Catalan to auto-detect.',
      text: 'The language guess is made from the start of the file, so a recording that opens in Spanish, English or music may be labelled as something else. Choosing Catalan yourself removes the guess.',
    },
    {
      title: 'Use High accuracy for text you will keep.',
      text: 'In our test it wrote about 2 words in 100 wrong against about 8 on Standard, so wait for it when the text is for subtitles or a quotation.',
    },
    {
      title: 'Add place and person names to the hint.',
      text: 'Places such as Lleida, Eivissa and València, first names such as Núria or Gal·la, and company names come out right more often when they are in the hint under More options.',
    },
    {
      title: 'Listen for the small words.',
      text: 'In our sample clip the differences were als and dels, en and amb. A spell checker passes them, so replay such places before you publish.',
    },
  ],

  faqs: [
    {
      question: 'Can I convert Catalan audio to text for free?',
      answer:
        '{limits} There is no sign-up and no daily or monthly quota, so you can transcribe as many Catalan recordings as you like.',
      browser: {
        answer:
          'Yes. There is no sign-up, no limit on length and no daily or monthly quota. The recording is transcribed on your own device and is not uploaded, so a long file just takes longer, depending on your phone or computer.',
      },
    },
    {
      question: 'How accurate is Catalan speech to text?',
      answer:
        'Good for clear speech, and very good on High accuracy. On 20 clean clips, Standard got about 8 words in 100 wrong and High accuracy about 2. Noise, regional speech, Spanish passages and names can make it worse; check small words and numbers most.',
    },
    {
      question: 'Does it write the accents, apostrophes and l·l in Catalan?',
      answer:
        'Accents and apostrophes, yes: in the three sample clips we looked at they were written as they should be. We saw no l·l word in them, so check such words yourself and correct a full stop or a plain ll in the editor. Words that differ only by an accent, such as més and mes, can still be mixed up.',
    },
    {
      question: 'Can I transcribe Valencian, Balearic or other kinds of Catalan?',
      answer:
        'Choose Catalan under Language: there is no separate Valencian or Balearic choice, and Catalan is the one to pick for both. We did not test regional speech, so check unusual words and endings against the audio.',
    },
    {
      question: 'Can I get English text from Catalan audio?',
      answer:
        'Yes, but pick the quality with care. In More options, set Output to Translate to English and choose Standard or Best accuracy: High accuracy runs a model that was not trained to translate and may write Catalan again. We did not measure Catalan to English, so read the result.',
    },
  ],

  links: [
    {
      label: 'Translate speech to English',
      path: '/translate-audio-to-english',
      note: 'Get an English draft of a Catalan lecture, interview or video, and see which quality choice can translate.',
    },
    {
      label: 'Spanish audio to text',
      path: '/spanish-audio-to-text',
      note: 'For a recording that is mostly in Spanish, or a talk where the speaker changes language.',
    },
    {
      label: 'How to add subtitles to a video',
      path: '/guides/how-to-add-subtitles-to-a-video',
      note: 'Add your Catalan subtítols to a video in YouTube, VLC or an editing program, step by step.',
    },
    {
      label: 'Whisper accuracy by language',
      path: '/guides/whisper-accuracy-by-language',
      note: 'How the test behind the Catalan numbers works, and how 16 other languages did; Catalan got about 8 wrong words in 100 on Standard and about 2 on High accuracy.',
    },
  ],
};
